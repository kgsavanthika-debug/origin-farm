import { Phone, Mail, MapPin, Instagram, Clock } from "lucide-react";
import { usePageMeta } from "../hooks/usePageMeta";
import { PageHero } from "../components/PageHero";
import { FadeUp } from "../components/Reveal";
import { EnquiryForm } from "../components/EnquiryForm";
import { SITE, WHATSAPP_ICON_PATH } from "../data/site";

const METHODS = [
    {
        icon: "phone",
        label: "Call The Farm",
        value: SITE.phoneDisplay,
        href: SITE.phoneHref,
        testid: "contact-phone-link",
        external: false,
    },
    {
        icon: "whatsapp",
        label: "WhatsApp",
        value: SITE.whatsappNumber,
        href: SITE.whatsappBase,
        testid: "contact-whatsapp-link",
        external: true,
    },
    {
        icon: "instagram",
        label: "Instagram",
        value: SITE.instagramHandle,
        href: SITE.instagramUrl,
        testid: "contact-instagram-link",
        external: true,
    },
    {
        icon: "mail",
        label: "Email",
        value: SITE.email,
        href: `mailto:${SITE.email}`,
        testid: "contact-email-link",
        external: false,
    },
];

const iconFor = (name) => {
    if (name === "whatsapp")
        return (
            <svg viewBox="0 0 24 24" fill="currentColor" className="h-5 w-5" aria-hidden="true">
                <path d={WHATSAPP_ICON_PATH} />
            </svg>
        );
    if (name === "phone") return <Phone size={19} aria-hidden="true" />;
    if (name === "instagram") return <Instagram size={19} aria-hidden="true" />;
    if (name === "mail") return <Mail size={19} aria-hidden="true" />;
    return null;
};

export default function Contact() {
    usePageMeta(
        "Contact & Enquiries — Origin.farm",
        "Reach Origin.farm directly: +91 78455 25500, WhatsApp, Instagram @origin.farm.tv, or send an enquiry form. Find our exact farm location on Google Maps.",
    );

    return (
        <>
            <PageHero
                eyebrow="Contact & Enquiries"
                title={<>Let's talk.</>}
                lead="Call, message, or send the form below — every enquiry reaches the farm directly and is answered personally, usually within a day."
            />

            <section className="py-24 lg:py-32" data-testid="contact-section">
                <div className="wrap grid gap-14 lg:grid-cols-5">
                    <div className="space-y-4 lg:col-span-2">
                        {METHODS.map((m, i) => (
                            <FadeUp key={m.label} delay={0.06 * i}>
                                <a
                                    href={m.href}
                                    {...(m.external
                                        ? { target: "_blank", rel: "noopener noreferrer" }
                                        : {})}
                                    data-testid={m.testid}
                                    className="group flex items-center gap-5 rounded-2xl border border-beige/50 bg-cream p-6 transition-all duration-500 hover:-translate-y-1 hover:border-gold"
                                >
                                    <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-forest text-cream transition-colors duration-300 group-hover:bg-beige group-hover:text-forest">
                                        {iconFor(m.icon)}
                                    </span>
                                    <span>
                                        <span className="block font-sans text-[11px] font-semibold uppercase tracking-[0.18em] text-deep/55">
                                            {m.label}
                                        </span>
                                        <span className="mt-1 block font-serif text-xl text-forest">
                                            {m.value}
                                        </span>
                                    </span>
                                </a>
                            </FadeUp>
                        ))}

                        <FadeUp delay={0.3}>
                            <div className="rounded-2xl border border-gold/60 bg-beige/20 p-6">
                                <p className="eyebrow">The Farm</p>
                                <p className="mt-3 flex items-start gap-3 font-sans text-sm leading-relaxed text-deep">
                                    <MapPin size={17} className="mt-0.5 shrink-0 text-forest" aria-hidden="true" />
                                    <span>
                                        {SITE.region}
                                        <a
                                            href={SITE.mapsPin}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            data-testid="contact-maps-pin-link"
                                            className="mt-1 block font-semibold text-forest underline underline-offset-4 transition-colors duration-300 hover:text-beige"
                                        >
                                            Open the exact farm pin on Google Maps
                                        </a>
                                    </span>
                                </p>
                                <p className="mt-4 flex items-start gap-3 font-sans text-sm leading-relaxed text-deep">
                                    <Clock size={17} className="mt-0.5 shrink-0 text-forest" aria-hidden="true" />
                                    Calls answered during farm hours. For the
                                    fastest reply, message us on WhatsApp.
                                </p>
                            </div>
                        </FadeUp>
                    </div>

                    <FadeUp delay={0.15} className="lg:col-span-3">
                        <div className="rounded-2xl border border-beige/50 bg-beige/15 p-8 lg:p-12">
                            <h2 className="font-serif text-3xl font-light text-forest sm:text-4xl">
                                Send an enquiry.
                            </h2>
                            <p className="mt-3 font-sans text-sm leading-relaxed text-deep/75">
                                For any product — household, chef, bulk, or a farm visit.
                            </p>
                            <div className="mt-8">
                                <EnquiryForm />
                            </div>
                        </div>
                    </FadeUp>
                </div>
            </section>

            <section className="pb-24 lg:pb-32" data-testid="contact-map-section">
                <div className="wrap">
                    <FadeUp>
                        <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
                            <div>
                                <p className="eyebrow">Find Us</p>
                                <h2 className="mt-4 font-serif text-3xl font-light text-forest sm:text-4xl">
                                    Our exact farm location.
                                </h2>
                            </div>
                            <a
                                href={SITE.mapsPin}
                                target="_blank"
                                rel="noopener noreferrer"
                                data-testid="contact-map-open-button"
                                className="btn-outline-dark !px-6 !py-3"
                            >
                                <MapPin size={16} />
                                Open in Google Maps
                            </a>
                        </div>
                        <iframe
                            title="Origin.farm exact location on Google Maps"
                            src={SITE.mapsEmbed}
                            loading="lazy"
                            referrerPolicy="no-referrer-when-downgrade"
                            data-testid="contact-map-embed"
                            className="h-[420px] w-full rounded-2xl border border-beige/50 lg:h-[520px]"
                        />
                    </FadeUp>
                </div>
            </section>
        </>
    );
}
