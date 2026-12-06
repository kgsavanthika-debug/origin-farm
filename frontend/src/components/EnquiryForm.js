import { useState } from "react";
import { toast } from "sonner";
import { PRODUCTS } from "../data/products";

const ENQUIRY_TYPES = [
    { value: "household", label: "Household Enquiry" },
    { value: "chef-restaurant", label: "Chef / Restaurant" },
    { value: "bulk-wholesale", label: "Bulk / Wholesale" },
    { value: "farm-visit", label: "Farm Visit" },
];

export const EnquiryForm = ({ defaultProduct = "General Enquiry", onSuccess }) => {
    const [form, setForm] = useState({
        name: "",
        email: "",
        phone: "",
        enquiry_type: "household",
        product_interest: defaultProduct,
        quantity: "",
        message: "",
    });
    const [loading, setLoading] = useState(false);
    const [reference, setReference] = useState(null);

    const set = (key) => (e) => setForm({ ...form, [key]: e.target.value });

    const submit = async (e) => {
        e.preventDefault();
        setLoading(true);
        try {
            const res = await fetch(
                `${process.env.REACT_APP_BACKEND_URL}/api/enquiries`,
                {
                    method: "POST",
                    headers: { "Content-Type": "application/json" },
                    body: JSON.stringify(form),
                },
            );
            const data = await res.json();
            if (!res.ok) throw new Error(data.detail || "Something went wrong");
            setReference(data.enquiry_id);
            toast.success("Enquiry received — thank you!", {
                description: `Reference ${data.enquiry_id.slice(0, 8).toUpperCase()}. The farm will reply personally, usually within a day.`,
            });
            setForm({
                name: "",
                email: "",
                phone: "",
                enquiry_type: "household",
                product_interest: defaultProduct,
                quantity: "",
                message: "",
            });
            onSuccess?.();
        } catch (err) {
            toast.error("Could not send your enquiry", {
                description:
                    "Please try again, or reach us directly on WhatsApp at +91 78455 25500.",
            });
        } finally {
            setLoading(false);
        }
    };

    if (reference) {
        return (
            <div
                data-testid="enquiry-form-success"
                className="rounded-2xl border border-beige/50 bg-cream p-8 text-center"
            >
                <p className="font-serif text-3xl text-forest">Thank you.</p>
                <p className="mt-3 font-sans text-sm leading-relaxed text-deep/80">
                    Your enquiry has reached the farm. Reference{" "}
                    <strong className="text-forest">
                        {reference.slice(0, 8).toUpperCase()}
                    </strong>{" "}
                    — we will reply personally, usually within a day.
                </p>
                <button
                    type="button"
                    onClick={() => setReference(null)}
                    data-testid="enquiry-form-send-another"
                    className="mt-6 font-sans text-xs font-semibold uppercase tracking-[0.18em] text-beige underline-offset-4 hover:underline"
                >
                    Send another enquiry
                </button>
            </div>
        );
    }

    return (
        <form onSubmit={submit} className="space-y-5" data-testid="enquiry-form">
            <div className="grid gap-5 sm:grid-cols-2">
                <div>
                    <label className="field-label" htmlFor="enq-name">Full Name</label>
                    <input
                        id="enq-name"
                        required
                        minLength={2}
                        value={form.name}
                        onChange={set("name")}
                        placeholder="Your name"
                        className="field-input"
                        data-testid="enquiry-form-name-input"
                    />
                </div>
                <div>
                    <label className="field-label" htmlFor="enq-phone">Phone / WhatsApp</label>
                    <input
                        id="enq-phone"
                        required
                        value={form.phone}
                        onChange={set("phone")}
                        placeholder="+91 ..."
                        className="field-input"
                        data-testid="enquiry-form-phone-input"
                    />
                </div>
            </div>
            <div>
                <label className="field-label" htmlFor="enq-email">Email Address</label>
                <input
                    id="enq-email"
                    type="email"
                    required
                    value={form.email}
                    onChange={set("email")}
                    placeholder="you@example.com"
                    className="field-input"
                    data-testid="enquiry-form-email-input"
                />
            </div>
            <div className="grid gap-5 sm:grid-cols-2">
                <div>
                    <label className="field-label" htmlFor="enq-type">Enquiry Type</label>
                    <select
                        id="enq-type"
                        value={form.enquiry_type}
                        onChange={set("enquiry_type")}
                        className="field-input"
                        data-testid="enquiry-form-type-select"
                    >
                        {ENQUIRY_TYPES.map((t) => (
                            <option key={t.value} value={t.value}>{t.label}</option>
                        ))}
                    </select>
                </div>
                <div>
                    <label className="field-label" htmlFor="enq-product">Product Interest</label>
                    <select
                        id="enq-product"
                        value={form.product_interest}
                        onChange={set("product_interest")}
                        className="field-input"
                        data-testid="enquiry-form-product-select"
                    >
                        {["General Enquiry", ...PRODUCTS.map((p) => p.name)].map((p) => (
                            <option key={p} value={p}>{p}</option>
                        ))}
                    </select>
                </div>
            </div>
            <div>
                <label className="field-label" htmlFor="enq-quantity">
                    Quantity &amp; Delivery Preference <span className="normal-case text-deep/40">(optional)</span>
                </label>
                <input
                    id="enq-quantity"
                    value={form.quantity}
                    onChange={set("quantity")}
                    placeholder="e.g. 2 goats, delivered Saturday"
                    className="field-input"
                    data-testid="enquiry-form-quantity-input"
                />
            </div>
            <div>
                <label className="field-label" htmlFor="enq-message">
                    Your Message <span className="normal-case text-deep/40">(optional)</span>
                </label>
                <textarea
                    id="enq-message"
                    rows={4}
                    value={form.message}
                    onChange={set("message")}
                    placeholder="Tell us what you're looking for..."
                    className="field-input resize-none"
                    data-testid="enquiry-form-message-input"
                />
            </div>
            <button
                type="submit"
                disabled={loading}
                data-testid="enquiry-form-submit"
                className="btn-primary w-full disabled:cursor-not-allowed disabled:opacity-60"
            >
                {loading ? "Sending…" : "Send Enquiry To The Farm"}
            </button>
            <p className="text-center font-sans text-xs leading-relaxed text-deep/55">
                Availability is always confirmed directly by the farm. We reply
                personally — usually within a day.
            </p>
        </form>
    );
};
