import { Link, useParams } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowLeft, ArrowUpRight, BadgeCheck } from "lucide-react";
import { usePageMeta } from "../hooks/usePageMeta";
import { FadeUp, LineMask, EASE } from "../components/Reveal";
import { useEnquiry } from "../components/EnquiryContext";
import { PRODUCTS, getProduct } from "../data/products";
import { whatsappLink, WHATSAPP_ICON_PATH } from "../data/site";
import NotFound from "./NotFound";

export default function ProductDetail({ slugOverride }) {
    const { slug: paramSlug } = useParams();
    const slug = slugOverride || paramSlug;
    const product = getProduct(slug);
    const { openEnquiry } = useEnquiry();

    usePageMeta(
        product
            ? `${product.name} — Origin.farm`
            : "Not Found — Origin.farm",
        product
            ? `${product.tagline} Enquire directly about ${product.name} from Origin.farm — availability confirmed personally by the farm.`
            : undefined,
    );

    return (
        <AnimatePresence mode="wait">
            {product ? (
                <motion.article
                    key={slug}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.4, ease: EASE }}
                >
                    <section className="bg-forest pt-32 lg:pt-40" data-testid={`product-hero-${slug}`}>
                        <div className="wrap grid items-center gap-14 pb-20 pt-6 lg:grid-cols-12 lg:pb-28">
                            <div className="lg:col-span-7">
                                <FadeUp>
                                    <Link
                                        to="/products"
                                        data-testid={`product-back-${slug}`}
                                        className="inline-flex items-center gap-2 font-sans text-xs font-semibold uppercase tracking-[0.18em] text-cream/60 transition-colors duration-300 hover:text-gold"
                                    >
                                        <ArrowLeft size={14} />
                                        All Products
                                    </Link>
                                    <p className="eyebrow mt-8 !text-gold">
                                        {product.number} — Our Products
                                    </p>
                                </FadeUp>
                                <h1 className="mt-4 font-serif text-5xl font-light text-cream sm:text-6xl lg:text-7xl">
                                    <LineMask delay={0.1}>{product.name}</LineMask>
                                </h1>
                                <LineMask delay={0.3}>
                                    <p className="mt-3 font-serif text-xl italic text-beige sm:text-2xl">
                                        {product.tagline}
                                    </p>
                                </LineMask>
                                <FadeUp delay={0.4}>
                                    {product.description.map((para) => (
                                        <p
                                            key={para.slice(0, 24)}
                                            className="mt-5 max-w-xl font-sans text-base leading-relaxed text-cream/80"
                                        >
                                            {para}
                                        </p>
                                    ))}
                                </FadeUp>
                                <FadeUp delay={0.5}>
                                    <div className="mt-10 flex flex-wrap items-center gap-4">
                                        <a
                                            href={whatsappLink(product.name)}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            data-testid={`product-whatsapp-${slug}`}
                                            className="btn-gold"
                                        >
                                            <svg viewBox="0 0 24 24" fill="currentColor" className="h-4 w-4" aria-hidden="true">
                                                <path d={WHATSAPP_ICON_PATH} />
                                            </svg>
                                            Enquire on WhatsApp
                                        </a>
                                        <button
                                            type="button"
                                            onClick={() => openEnquiry(product.name)}
                                            data-testid={`product-form-enquiry-${slug}`}
                                            className="btn-outline-light"
                                        >
                                            Enquire By Form
                                        </button>
                                    </div>
                                </FadeUp>
                            </div>
                            <div className="lg:col-span-5">
                                <FadeUp delay={0.25}>
                                    <div className="overflow-hidden rounded-2xl border border-gold/40">
                                        <img
                                            src={product.hero}
                                            alt={product.heroAlt}
                                            className="aspect-[4/5] w-full object-cover"
                                        />
                                    </div>
                                </FadeUp>
                            </div>
                        </div>
                    </section>

                    <section className="py-24 lg:py-32">
                        <div className="wrap">
                            <FadeUp>
                                <h2 className="font-serif text-4xl font-light text-forest sm:text-5xl">
                                    What makes it special.
                                </h2>
                            </FadeUp>
                            <div className="mt-14 grid gap-8 sm:grid-cols-2">
                                {product.highlights.map((h, i) => (
                                    <FadeUp key={h} delay={0.08 * i}>
                                        <div className="flex h-full items-start gap-5 rounded-2xl border border-beige/50 bg-beige/15 p-8">
                                            <BadgeCheck
                                                size={22}
                                                className="mt-0.5 shrink-0 text-forest"
                                                aria-hidden="true"
                                            />
                                            <p className="font-sans text-base leading-relaxed text-deep">
                                                {h}
                                            </p>
                                        </div>
                                    </FadeUp>
                                ))}
                            </div>
                            <FadeUp delay={0.2}>
                                <p className="mt-12 rounded-2xl border border-gold/60 bg-beige/20 p-8 text-center font-serif text-xl italic text-forest sm:text-2xl">
                                    Availability is always confirmed directly by
                                    the farm — no listings, no middlemen.
                                </p>
                            </FadeUp>
                        </div>
                    </section>

                    <section className="pb-24 lg:pb-32">
                        <div className="wrap">
                            <FadeUp>
                                <p className="eyebrow">From The Farm</p>
                                <h2 className="mt-5 font-serif text-4xl font-light text-forest sm:text-5xl">
                                    Around our land.
                                </h2>
                            </FadeUp>
                            <div className="mt-14 grid gap-6 sm:grid-cols-3">
                                {product.gallery.map((img, i) => (
                                    <FadeUp key={img.src} delay={0.08 * i}>
                                        <div className="group overflow-hidden rounded-xl border border-beige/40">
                                            <img
                                                src={img.src}
                                                alt={img.alt}
                                                loading="lazy"
                                                className="aspect-[4/5] w-full object-cover transition-transform duration-[1200ms] ease-out group-hover:scale-[1.06]"
                                            />
                                        </div>
                                    </FadeUp>
                                ))}
                            </div>
                        </div>
                    </section>

                    <section className="bg-beige/20 py-20 lg:py-24">
                        <div className="wrap">
                            <FadeUp>
                                <p className="eyebrow">Continue Exploring</p>
                                <div className="mt-8 grid gap-6 sm:grid-cols-3">
                                    {PRODUCTS.filter((p) => p.slug !== slug).map(
                                        (other) => (
                                            <Link
                                                key={other.slug}
                                                to={`/products/${other.slug}`}
                                                data-testid={`product-next-${other.slug}`}
                                                className="group flex items-center justify-between rounded-2xl border border-beige/50 bg-cream p-7 transition-all duration-500 hover:-translate-y-1 hover:border-gold"
                                            >
                                                <div>
                                                    <span className="eyebrow">{other.number}</span>
                                                    <p className="mt-2 font-serif text-2xl text-forest">
                                                        {other.name}
                                                    </p>
                                                </div>
                                                <ArrowUpRight
                                                    size={20}
                                                    className="text-beige transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1"
                                                />
                                            </Link>
                                        ),
                                    )}
                                </div>
                            </FadeUp>
                        </div>
                    </section>
                </motion.article>
            ) : (
                <NotFound />
            )}
        </AnimatePresence>
    );
}
