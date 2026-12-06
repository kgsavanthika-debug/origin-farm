import { Link } from "react-router-dom";
import { ArrowUpRight } from "lucide-react";
import { usePageMeta } from "../hooks/usePageMeta";
import { PageHero } from "../components/PageHero";
import { FadeUp } from "../components/Reveal";
import { useEnquiry } from "../components/EnquiryContext";
import { PRODUCTS } from "../data/products";
import { whatsappLink, WHATSAPP_ICON_PATH } from "../data/site";

export default function Products() {
    usePageMeta(
        "Our Products — Origin.farm",
        "Live goats, farm mutton, free-range chicken and pasture-raised eggs — raised on open pasture at Origin.farm and enquired directly. No prices, availability confirmed by the farm.",
    );
    const { openEnquiry } = useEnquiry();

    return (
        <>
            <PageHero
                eyebrow="Our Products"
                title={<>Four things, done honestly.</>}
                lead="Everything we offer is raised on our own land. No prices, no middlemen — enquire directly and the farm confirms availability personally."
            />

            <section className="py-24 lg:py-32" data-testid="products-index">
                <div className="wrap space-y-24 lg:space-y-32">
                    {PRODUCTS.map((product, i) => (
                        <FadeUp key={product.slug}>
                            <article
                                className="grid items-center gap-12 lg:grid-cols-2"
                                data-testid={`products-row-${product.slug}`}
                            >
                                <div
                                    className={`relative ${i % 2 === 1 ? "lg:order-2" : ""}`}
                                >
                                    <Link
                                        to={`/products/${product.slug}`}
                                        aria-label={`View ${product.name}`}
                                        className="group relative block overflow-hidden rounded-2xl border border-beige/40"
                                    >
                                        <img
                                            src={product.hero}
                                            alt={product.heroAlt}
                                            loading={i === 0 ? "eager" : "lazy"}
                                            className="aspect-[4/3] w-full object-cover transition-transform duration-[1200ms] ease-out group-hover:scale-[1.05]"
                                        />
                                        <span className="absolute left-5 top-5 rounded-full bg-forest/85 px-4 py-1.5 font-sans text-[11px] font-semibold tracking-[0.2em] text-gold backdrop-blur-sm">
                                            {product.number}
                                        </span>
                                    </Link>
                                </div>
                                <div className={i % 2 === 1 ? "lg:order-1" : ""}>
                                    <p className="eyebrow">{product.number} — Our Products</p>
                                    <h2 className="mt-5 font-serif text-4xl font-light text-forest sm:text-5xl">
                                        {product.name}
                                    </h2>
                                    <p className="mt-2 font-serif text-lg italic text-deep/60">
                                        {product.tagline}
                                    </p>
                                    <p className="mt-6 font-sans text-base leading-relaxed text-deep/80">
                                        {product.blurb}
                                    </p>
                                    <ul className="mt-6 space-y-2.5">
                                        {product.highlights.slice(0, 3).map((h) => (
                                            <li
                                                key={h}
                                                className="flex items-start gap-3 font-sans text-sm text-deep/80"
                                            >
                                                <span
                                                    className="mt-1.5 inline-block h-1.5 w-1.5 shrink-0 rotate-45 bg-gold"
                                                    aria-hidden="true"
                                                />
                                                {h}
                                            </li>
                                        ))}
                                    </ul>
                                    <div className="mt-9 flex flex-wrap items-center gap-4">
                                        <a
                                            href={whatsappLink(product.name)}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            data-testid={`products-whatsapp-${product.slug}`}
                                            className="btn-primary !px-6 !py-3.5"
                                        >
                                            <svg viewBox="0 0 24 24" fill="currentColor" className="h-4 w-4" aria-hidden="true">
                                                <path d={WHATSAPP_ICON_PATH} />
                                            </svg>
                                            Enquire on WhatsApp
                                        </a>
                                        <Link
                                            to={`/products/${product.slug}`}
                                            data-testid={`products-discover-${product.slug}`}
                                            className="btn-outline-dark !px-6 !py-3.5"
                                        >
                                            Discover
                                            <ArrowUpRight size={16} />
                                        </Link>
                                    </div>
                                </div>
                            </article>
                        </FadeUp>
                    ))}
                </div>
            </section>

            <section className="bg-forest py-20 lg:py-24">
                <div className="wrap flex flex-col items-start justify-between gap-8 lg:flex-row lg:items-center">
                    <FadeUp>
                        <h2 className="font-serif text-3xl font-light text-cream sm:text-4xl">
                            Not sure where to start?
                        </h2>
                        <p className="mt-3 max-w-xl font-sans text-sm leading-relaxed text-cream/75">
                            Tell us what you're looking for — household, chef or
                            bulk — and we'll answer personally, usually within a
                            day.
                        </p>
                    </FadeUp>
                    <FadeUp delay={0.1}>
                        <button
                            type="button"
                            onClick={() => openEnquiry()}
                            data-testid="products-general-enquiry-button"
                            className="btn-gold"
                        >
                            Send a General Enquiry
                        </button>
                    </FadeUp>
                </div>
            </section>
        </>
    );
}
