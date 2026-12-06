import os
import re
import ipaddress
import logging
import uuid
import httpx
from datetime import datetime, timezone
from html import escape
from html.parser import HTMLParser
from urllib.parse import urlparse
from pathlib import Path

from dotenv import load_dotenv
from fastapi import FastAPI, APIRouter, HTTPException
from pydantic import BaseModel, Field, EmailStr, field_validator
from starlette.middleware.cors import CORSMiddleware
from motor.motor_asyncio import AsyncIOMotorClient

ROOT_DIR = Path(__file__).parent
load_dotenv(ROOT_DIR / ".env")

mongo_url = os.environ["MONGO_URL"]
client = AsyncIOMotorClient(mongo_url)
db = client[os.environ["DB_NAME"]]

app = FastAPI(title="Origin.farm API")
api_router = APIRouter(prefix="/api")

CORS_ORIGINS = os.environ.get("CORS_ORIGINS", "*")
app.add_middleware(
    CORSMiddleware,
    allow_origins=[o.strip() for o in CORS_ORIGINS.split(",")],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

logging.basicConfig(level=logging.INFO)
logger = logging.getLogger("originfarm")

# ---------------------------------------------------------------------------
# Emergent managed email (Resend proxy) — recipients, subject and body are
# always server-side constants/templates. No caller-supplied recipients (G4).
# ---------------------------------------------------------------------------
EMAIL_BASE_URL = "https://integrations.emergentagent.com"
EMAIL_KEY = os.environ["EMERGENT_EMAIL_KEY"]
EMAIL_FROM_NAME = os.environ["EMAIL_FROM_NAME"]
EMAIL_REPLY_TO = os.environ.get("EMAIL_REPLY_TO")
OWNER_EMAIL = os.environ["OWNER_EMAIL"]

_SHORTENERS = ("bit.ly", "tinyurl.com", "t.co", "is.gd", "cutt.ly", "goo.gl", "rebrand.ly")
_CRED_ASK = ("reply with your password", "reply with the code", "send your password", "cvv",
             "send us your password", "enter your password below", "confirm your card number",
             "your full card number", "seed phrase", "recovery phrase", "verify your card",
             "social security number", "confirm your bank details")
_HOSTISH = re.compile(r"\b(?:https?://)?((?:[a-z0-9-]+\.)+[a-z]{2,})", re.I)


def _host_ok(host: str) -> bool:
    if not host or "xn--" in host:
        return False
    try:
        ipaddress.ip_address(host)
        return False
    except ValueError:
        pass
    return not any(host == s or host.endswith("." + s) for s in _SHORTENERS)


def _same_site(shown: str, real: str) -> bool:
    return shown == real or real.endswith("." + shown) or shown.endswith("." + real)


class _EmailScan(HTMLParser):
    def __init__(self):
        super().__init__()
        self.tags, self.urls, self.anchors = set(), [], []
        self._href, self._text = None, []

    def handle_starttag(self, tag, attrs):
        self.tags.add(tag.lower())
        self.urls += [v for k, v in attrs if k.lower() in ("href", "src") and v]
        if tag.lower() == "a":
            self._href = dict((k.lower(), v) for k, v in attrs).get("href")
            self._text = []

    def handle_data(self, data):
        if self._href is not None:
            self._text.append(data)

    def handle_endtag(self, tag):
        if tag.lower() == "a" and self._href is not None:
            self.anchors.append((self._href, "".join(self._text)))
            self._href, self._text = None, []


def _assert_safe_email(subject: str, html: str) -> None:
    scan = _EmailScan()
    scan.feed(html)
    if scan.tags & {"form", "input", "textarea", "select"}:
        raise ValueError("No forms or input fields in email (G2)")
    body = f"{subject}\n{html}".lower()
    for p in _CRED_ASK:
        if p in body:
            raise ValueError(f"Email asks the recipient for credentials: {p!r} (G2)")
    for url in scan.urls:
        low = url.strip().lower()
        if low.startswith(("mailto:", "tel:", "cid:", "#")):
            continue
        if not low.startswith("https://"):
            raise ValueError(f"Email links/assets must be absolute https: {url!r} (G3)")
        host = urlparse(low).hostname or ""
        if not _host_ok(host) or urlparse(low).username is not None:
            raise ValueError(f"Shortened, numeric-host or credential-bearing URL: {url!r} (G3)")
    for href, text in scan.anchors:
        real = urlparse(href.strip().lower()).hostname or ""
        if not real:
            continue
        for m in _HOSTISH.finditer(text):
            if not _same_site(m.group(1).lower(), real):
                raise ValueError(f"Anchor text {m.group(1)!r} does not match link host {real!r} (G3)")


async def send_email(*, to: str, subject: str, html: str, reply_to: str | None = None) -> str | None:
    _assert_safe_email(subject, html)
    payload = {"to": [to], "subject": subject, "html": html, "from_name": EMAIL_FROM_NAME}
    if reply_to or EMAIL_REPLY_TO:
        payload["contact_email"] = reply_to or EMAIL_REPLY_TO
    async with httpx.AsyncClient(timeout=30) as http:
        resp = await http.post(
            f"{EMAIL_BASE_URL}/api/v1/email/send",
            headers={"X-Email-Key": EMAIL_KEY},
            json=payload,
        )
    resp.raise_for_status()
    return resp.json().get("id")


# ---------------------------------------------------------------------------
# Enquiries
# ---------------------------------------------------------------------------
ENQUIRY_TYPES = {"household", "chef-restaurant", "bulk-wholesale", "farm-visit"}
PRODUCT_INTERESTS = {"Live Goats", "Mutton", "Chicken", "Eggs", "General Enquiry"}


class EnquiryCreate(BaseModel):
    name: str = Field(min_length=2, max_length=120)
    email: EmailStr
    phone: str = Field(min_length=7, max_length=24)
    enquiry_type: str
    product_interest: str
    quantity: str = Field(default="", max_length=120)
    message: str = Field(default="", max_length=2000)

    @field_validator("phone")
    @classmethod
    def digits_only(cls, v: str) -> str:
        if not re.sub(r"[\s\-()+]", "", v).isdigit():
            raise ValueError("Phone number must contain only digits and common separators")
        return v

    @field_validator("enquiry_type")
    @classmethod
    def valid_type(cls, v: str) -> str:
        if v not in ENQUIRY_TYPES:
            raise ValueError("Invalid enquiry type")
        return v

    @field_validator("product_interest")
    @classmethod
    def valid_product(cls, v: str) -> str:
        if v not in PRODUCT_INTERESTS:
            raise ValueError("Invalid product interest")
        return v


def enquiry_email_html(enq: dict) -> str:
    rows = [
        ("Enquiry ID", enq["enquiry_id"][:8].upper()),
        ("Name", enq["name"]),
        ("Email", enq["email"]),
        ("Phone", enq["phone"]),
        ("Enquiry Type", enq["enquiry_type"].replace("-", " ").title()),
        ("Product Interest", enq["product_interest"]),
        ("Quantity / Notes", enq.get("quantity") or "—"),
        ("Message", enq.get("message") or "—"),
    ]
    row_html = "".join(
        f'<tr>'
        f'<td style="padding:10px 16px;border-bottom:1px solid #e8e0cd;font-family:Arial,sans-serif;font-size:13px;color:#c9ae7d;text-transform:uppercase;letter-spacing:1px;vertical-align:top">{escape(label)}</td>'
        f'<td style="padding:10px 16px;border-bottom:1px solid #e8e0cd;font-family:Arial,sans-serif;font-size:14px;color:#3e4a34">{escape(str(value))}</td>'
        f'</tr>'
        for label, value in rows
    )
    return (
        '<table role="presentation" width="100%" bgcolor="#faf5e9"><tr><td style="padding:32px 24px" align="center">'
        '<table role="presentation" width="560" bgcolor="#ffffff"><tr><td style="padding:0">'
        '<table role="presentation" width="100%" bgcolor="#2f3e28"><tr><td style="padding:28px 32px" align="center">'
        f'<span style="font-family:Georgia,serif;font-size:26px;color:#faf5e9;letter-spacing:2px">origin<span style="color:#d6b98a">.</span>farm</span><br/>'
        '<span style="font-family:Arial,sans-serif;font-size:11px;color:#c9ae7d;text-transform:uppercase;letter-spacing:3px">New product enquiry</span>'
        '</td></tr></table>'
        f'<table role="presentation" width="100%">{row_html}</table>'
        '<table role="presentation" width="100%"><tr><td style="padding:20px 32px" align="center">'
        f'<a href="https://origin.farm" style="font-family:Arial,sans-serif;font-size:13px;color:#2f3e28">origin.farm</a>'
        f'<p style="font-family:Arial,sans-serif;font-size:11px;color:#8a8f7e;margin:8px 0 0">Sent by the {escape(EMAIL_FROM_NAME)} website. We never ask for your password or card details by email.</p>'
        '</td></tr></table>'
        '</td></tr></table>'
        '</td></tr></table>'
    )


@api_router.get("/health")
async def health():
    return {"status": "ok", "service": "origin.farm"}


@api_router.post("/enquiries")
async def create_enquiry(payload: EnquiryCreate):
    enquiry_id = str(uuid.uuid4())
    doc = {
        "enquiry_id": enquiry_id,
        **payload.model_dump(),
        "created_at": datetime.now(timezone.utc).isoformat(),
    }
    try:
        await db.enquiries.insert_one(doc)
    except Exception as exc:
        logger.error("Failed to store enquiry: %s", exc)
        raise HTTPException(status_code=500, detail="Could not save your enquiry. Please try again.")

    email_sent = False
    try:
        await send_email(
            to=OWNER_EMAIL,
            subject=f"New enquiry {enquiry_id[:8].upper()} — {payload.product_interest}",
            html=enquiry_email_html(doc),
            reply_to=EMAIL_REPLY_TO,
        )
        email_sent = True
    except Exception as exc:
        logger.warning("Email send failed for enquiry %s: %s", enquiry_id, exc)

    return {"status": "success", "enquiry_id": enquiry_id, "email_sent": email_sent}


app.include_router(api_router)
