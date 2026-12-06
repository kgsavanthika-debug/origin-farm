import { LineMask, FadeIn } from "./Reveal";

export const PageHero = ({ eyebrow, title, lead, image, imageAlt }) => (
    <section className="relative overflow-hidden border-b border-beige/30 bg-cream pt-36 lg:pt-44">
        <div className="wrap grid items-end gap-12 pb-16 lg:grid-cols-12 lg:pb-24">
            <div className={image ? "lg:col-span-7" : "lg:col-span-9"}>
                {eyebrow && (
                    <FadeIn delay={0.1}>
                        <p className="eyebrow">{eyebrow}</p>
                    </FadeIn>
                )}
                <h1 className="mt-6 font-serif text-5xl font-light leading-[1.05] text-forest sm:text-6xl lg:text-7xl">
                    <LineMask delay={0.15}>{title}</LineMask>
                </h1>
                {lead && (
                    <FadeIn delay={0.5}>
                        <p className="mt-8 max-w-xl font-sans text-base leading-relaxed text-deep/80 sm:text-lg">
                            {lead}
                        </p>
                    </FadeIn>
                )}
            </div>
            {image && (
                <div className="lg:col-span-5">
                    <FadeIn delay={0.35}>
                        <div className="overflow-hidden rounded-2xl border border-beige/40">
                            <img
                                src={image}
                                alt={imageAlt}
                                className="aspect-[4/3] w-full object-cover"
                            />
                        </div>
                    </FadeIn>
                </div>
            )}
        </div>
    </section>
);
