import { Link } from "react-router-dom";
import { Phone, Mail, MapPin, Instagram } from "lucide-react";
import { LogoMark } from "./Logo";
import { SITE, WHATSAPP_ICON_PATH } from "../data/site";
import { PRODUCTS } from "../data/products";
import { FadeUp } from "./Reveal";

const exploreLinks = [
    { label: "Home", to: "/" },
    { label: "Our Story", to: "/story" },
    { label: "Our Products", to: "/products" },
    { label: "Our Farm", to: "/farm" },
    { label: "Contact", to: "/contact" },
];

export const Footer = () => (
    <footer className="bg-forest text-cream">
        <div className="wrap py-20 lg:py-24">
            <FadeUp>
                <div className="flex flex-col gap-6 border-b border-cream/15 pb-14 lg:pb-20">
                    <span className="font-serif text-[13vw] font-light leading-[0.95] text-cream sm:text-6xl lg:text-8xl">
                        origin<span className="text-gold">.</span>farm
                    </span>
                    <p className="font-serif text-xl italic text-beige lg:text-2xl">
                        {SITE.tagline}
                    </p>
                </div>
            </FadeUp>

            <div className="grid gap-12 py-14 sm:grid-cols-2 lg:grid-cols-4 lg:py-16">
                <div className="space-y-5">
                    <span className="eyebrow">Explore</span>
                    <ul className="space-y-3">
                        {exploreLinks.map((l) => (
                            <li key={l.to}>
                                <Link
                                    to={l.to}
                                    data-testid={`footer-link-${l.label.toLowerCase().replace(/ /g, "-")}`}
                                    className="font-sans text-sm text-cream/80 transition-colors duration-300 hover:text-gold"
                                >
                                    {l.label}
                                </Link>
                            </li>
                        ))}
                    </ul>
                </div>

                <div className="space-y-5">
                    <span className="eyebrow">Our Products</span>
                    <ul className="space-y-3">
                        {PRODUCTS.map((p) => (
                            <li key={p.slug}>
                                <Link
                                    to={`/products/${p.slug}`}
                                    data-testid={`footer-product-${p.slug}`}
                                    className="font-sans text-sm text-cream/80 transition-colors duration-300 hover:text-gold"
                                >
                                    {p.name}
                                </Link>
                            </li>
                        ))}
                    </ul>
                </div>

                <div className="space-y-5">
                    <span className="eyebrow">Talk To Us</span>
                    <ul className="space-y-4 font-sans text-sm text-cream/80">
                        <li>
                            <a
                                href={SITE.phoneHref}
                                data-testid="footer-phone-link"
                                className="inline-flex items-center gap-3 transition-colors duration-300 hover:text-gold"
                            >
                                <Phone size={15} className="shrink-0 text-beige" />
                                {SITE.phoneDisplay}
                            </a>
                        </li>
                        <li>
                            <a
                                href={SITE.whatsappBase}
                                target="_blank"
                                rel="noopener noreferrer"
                                data-testid="footer-whatsapp-link"
                                className="inline-flex items-center gap-3 transition-colors duration-300 hover:text-gold"
                            >
                                <svg viewBox="0 0 24 24" fill="currentColor" className="h-4 w-4 shrink-0 text-beige" aria-hidden="true">
                                    <path d={WHATSAPP_ICON_PATH} />
                                </svg>
                                WhatsApp {SITE.whatsappNumber}
                            </a>
                        </li>
                        <li>
                            <a
                                href={SITE.instagramUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                                data-testid="footer-instagram-link"
                                className="inline-flex items-center gap-3 transition-colors duration-300 hover:text-gold"
                            >
                                <Instagram size={15} className="shrink-0 text-beige" />
                                {SITE.instagramHandle}
                            </a>
                        </li>
                        <li>
                            <a
                                href={`mailto:${SITE.email}`}
                                data-testid="footer-email-link"
                                className="inline-flex items-center gap-3 transition-colors duration-300 hover:text-gold"
                            >
                                <Mail size={15} className="shrink-0 text-beige" />
                                {SITE.email}
                            </a>
                        </li>
                        <li>
                            <a
                                href={SITE.mapsPin}
                                target="_blank"
                                rel="noopener noreferrer"
                                data-testid="footer-maps-link"
                                className="inline-flex items-start gap-3 transition-colors duration-300 hover:text-gold"
                            >
                                <MapPin size={15} className="mt-0.5 shrink-0 text-beige" />
                                <span>
                                    {SITE.region}
                                    <span className="mt-1 block text-xs text-cream/55">
                                        Exact farm pin on Google Maps
                                    </span>
                                </span>
                            </a>
                        </li>
                    </ul>
                </div>

                <div className="space-y-6">
                    <span className="eyebrow">The Founder</span>
                    <p className="font-sans text-sm leading-relaxed text-cream/80">
                        Every enquiry is answered personally, by our family — the
                        way it should be.
                    </p>
                    <div className="flex items-center gap-4">
                        <LogoMark className="h-10 w-10 rounded-lg" />
                        <div>
                            <p className="font-serif text-2xl text-cream">
                                {SITE.founder}
                            </p>
                            <p className="eyebrow mt-1 !text-gold">
                                {SITE.founderRole}, {SITE.name}
                            </p>
                        </div>
                    </div>
                </div>
            </div>

            <div className="flex flex-col items-center justify-between gap-4 border-t border-cream/15 pt-8 sm:flex-row">
                <p className="font-sans text-xs text-cream/55">
                    © {new Date().getFullYear()} {SITE.name} — {SITE.tagline}. All
                    rights reserved.
                </p>
                <div className="flex items-center gap-6">
                    <Link
                        to="/privacy"
                        data-testid="footer-privacy-link"
                        className="font-sans text-xs text-cream/55 transition-colors duration-300 hover:text-gold"
                    >
                        Privacy Policy
                    </Link>
                    <Link
                        to="/terms"
                        data-testid="footer-terms-link"
                        className="font-sans text-xs text-cream/55 transition-colors duration-300 hover:text-gold"
                    >
                        Terms &amp; Conditions
                    </Link>
                </div>
            </div>
        </div>
    </footer>
);
