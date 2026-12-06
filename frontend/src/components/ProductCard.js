import { Link } from "react-router-dom";
import { ArrowUpRight } from "lucide-react";
import { FadeUp } from "./Reveal";
import { whatsappLink, WHATSAPP_ICON_PATH } from "../data/site";

export const ProductCard = ({ product, index = 0 }) => (
    <FadeUp delay={0.08 * (index % 2)} className="h-full">
        <article
            data-testid={`product-card-${product.slug}`}
            className="group flex h-full flex-col overflow-hidden rounded-2xl border border-beige/40 bg-cream transition-all duration-500 hover:-translate-y-1.5 hover:border-gold hover:shadow-[0_32px_60px_-30px_rgba(47,62,40,0.45)]"
        >
            <Link
                to={`/products/${product.slug}`}
                className="relative block aspect-[4/3] overflow-hidden"
                aria-label={`View ${product.name}`}
            >
                <img
                    src={product.hero}
                    alt={product.heroAlt}
                    loading={index > 1 ? "lazy" : "eager"}
                    className="h-full w-full object-cover transition-transform duration-[1200ms] ease-out group-hover:scale-[1.06]"
                />
                <span className="absolute left-5 top-5 rounded-full bg-forest/85 px-4 py-1.5 font-sans text-[11px] font-semibold tracking-[0.2em] text-gold backdrop-blur-sm">
                    {product.number}
                </span>
            </Link>
            <div className="flex flex-1 flex-col gap-4 p-7 lg:p-8">
                <div className="flex items-start justify-between gap-4">
                    <div>
                        <h3 className="font-serif text-3xl font-light text-forest">
                            {product.name}
                        </h3>
                        <p className="mt-1 font-serif text-base italic text-deep/60">
                            {product.tagline}
                        </p>
                    </div>
                </div>
                <p className="flex-1 font-sans text-sm leading-relaxed text-deep/75">
                    {product.blurb}
                </p>
                <div className="flex items-center justify-between border-t border-beige/40 pt-5">
                    <Link
                        to={`/products/${product.slug}`}
                        data-testid={`product-card-discover-${product.slug}`}
                        className="inline-flex items-center gap-2 font-sans text-xs font-semibold uppercase tracking-[0.18em] text-forest transition-colors duration-300 hover:text-beige"
                    >
                        Discover
                        <ArrowUpRight size={15} />
                    </Link>
                    <a
                        href={whatsappLink(product.name)}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`Enquire about ${product.name} on WhatsApp`}
                        data-testid={`product-card-whatsapp-${product.slug}`}
                        className="flex h-11 w-11 items-center justify-center rounded-full bg-forest text-cream transition-all duration-300 hover:scale-105 hover:bg-beige hover:text-forest"
                    >
                        <svg viewBox="0 0 24 24" fill="currentColor" className="h-5 w-5" aria-hidden="true">
                            <path d={WHATSAPP_ICON_PATH} />
                        </svg>
                    </a>
                </div>
            </div>
        </article>
    </FadeUp>
);
