import { Link } from "react-router-dom";
import { ArrowUpRight, MapPin } from "lucide-react";
import { usePageMeta } from "../hooks/usePageMeta";
import { PageHero } from "../components/PageHero";
import { FadeUp } from "../components/Reveal";
import { SITE, IMG } from "../data/site";

const RHYTHMS = [
    {
        time: "Morning",
        title: "Gathered at dawn",
        text: "Eggs are collected by hand while the pastures are still cool and the hens are beginning their day.",
    },
    {
        time: "Day",
        title: "Grazing in the open",
        text: "Goats, sheep and poultry spend the day on open pasture — foraging, scratching and growing at nature's pace.",
    },
    {
        time: "Evening",
        title: "Care and shelter",
        text: "Every animal is checked over as it comes into shelter — clean bedding, fresh water, and a quiet night.",
    },
];

const GALLERY = [
    { src: IMG.farmSunrise, alt: "Sunrise over Origin.farm grazing land" },
    { src: IMG.pastureGate, alt: "Open pasture and gate at the farm" },
    { src: IMG.goatsIndoor, alt: "Goats in the farm's shelter" },
    { src: IMG.mistyField, alt: "Morning mist across the fields" },
    { src: IMG.chickenFlock, alt: "The free-range flock on pasture" },
    { src: IMG.mistyValley, alt: "The green valley beside the farm" },
];

export default function Farm() {
    usePageMeta(
        "Our Farm — Origin.farm",
        "Visit Origin.farm in Tamil Nadu: open pasture, natural shelters and free-roaming livestock. See the land where our goats, chicken and eggs come from.",
    );
    return (
        <>
            <PageHero
                eyebrow="Our Farm — Tamil Nadu, India"
                title={<>The land we love.</>}
                lead="Origin.farm sits on open green country where pasture, animals and family share the same daily rhythm. This is where everything we offer is raised."
                image="/images/farm.jpeg"
                imageAlt="Sunrise over the grazing land of Origin.farm"
            />

            <section className="py-24 lg:py-32">
                <div className="wrap grid items-center gap-14 lg:grid-cols-2">
                    <div>
                        <FadeUp>
                            <p className="eyebrow">The Land</p>
                            <h2 className="mt-5 font-serif text-4xl font-light leading-tight text-forest sm:text-5xl">
                                Open pasture, natural shelter, honest rhythms.
                            </h2>
                        </FadeUp>
                        <FadeUp delay={0.1}>
                            <p className="mt-7 font-sans text-base leading-relaxed text-deep/80">
                                Our land is kept green and living the traditional
                                way — rotationally grazed pasture, natural shade,
                                clean water and shelters open to the air. There
                                are no crowded sheds and no concrete yards here.
                            </p>
                            <p className="mt-5 font-sans text-base leading-relaxed text-deep/80">
                                The same land feeds everything on the farm: the
                                goats graze it, the hens range across it, and the
                                eggs and meat that leave our gate carry its
                                character with them.
                            </p>
                        </FadeUp>
                    </div>
                    <FadeUp delay={0.15}>
                        <div className="overflow-hidden rounded-2xl border border-beige/40">
                            <img
                                src={IMG.mistyField}
                                alt="Morning mist over the farm's fields"
                                loading="lazy"
                                className="aspect-[4/3] w-full object-cover"
                            />
                        </div>
                    </FadeUp>
                </div>
            </section>

            <section className="bg-beige/20 py-24 lg:py-32">
                <div className="wrap">
                    <FadeUp>
                        <p className="eyebrow">A Day At Origin.farm</p>
                        <h2 className="mt-5 font-serif text-4xl font-light text-forest sm:text-5xl">
                            Rhythm over routine.
                        </h2>
                    </FadeUp>
                    <div className="mt-16 grid gap-12 md:grid-cols-3">
                        {RHYTHMS.map((r, i) => (
                            <FadeUp key={r.time} delay={0.12 * i}>
                                <div className="border-t border-beige pt-8">
                                    <span className="eyebrow">{r.time}</span>
                                    <h3 className="mt-4 font-serif text-2xl text-forest">
                                        {r.title}
                                    </h3>
                                    <p className="mt-4 font-sans text-sm leading-relaxed text-deep/75">
                                        {r.text}
                                    </p>
                                </div>
                            </FadeUp>
                        ))}
                    </div>
                </div>
            </section>

            <section className="py-24 lg:py-32">
                <div className="wrap">
                    <FadeUp>
                        <p className="eyebrow">Farm Gallery</p>
                        <h2 className="mt-5 font-serif text-4xl font-light text-forest sm:text-5xl">
                            See it for yourself.
                        </h2>
                    </FadeUp>
                    <div className="mt-14 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:gap-6">
                        {GALLERY.map((img, i) => (
                            <FadeUp key={img.src} delay={0.05 * i}>
                                <div className="group overflow-hidden rounded-xl border border-beige/40">
                                    <img
                                        src={img.src}
                                        alt={img.alt}
                                        loading="lazy"
                                        className="aspect-square w-full object-cover transition-transform duration-[1200ms] ease-out group-hover:scale-[1.06]"
                                    />
                                </div>
                            </FadeUp>
                        ))}
                    </div>
                </div>
            </section>

            <section className="bg-forest py-20 lg:py-24">
                <div className="wrap flex flex-col items-start justify-between gap-8 lg:flex-row lg:items-center">
                    <FadeUp>
                        <h2 className="font-serif text-3xl font-light text-cream sm:text-4xl">
                            We love visitors.
                        </h2>
                        <p className="mt-3 max-w-xl font-sans text-sm leading-relaxed text-cream/75">
                            Arrange a farm visit through the contact page, or open
                            our exact Google Maps pin to find the farm entrance.
                        </p>
                    </FadeUp>
                    <FadeUp delay={0.1}>
                        <div className="flex flex-wrap gap-4">
                            <a
                                href={SITE.mapsPin}
                                target="_blank"
                                rel="noopener noreferrer"
                                data-testid="farm-maps-pin-button"
                                className="btn-gold"
                            >
                                <MapPin size={16} />
                                Open Exact Farm Pin
                            </a>
                            <Link
                                to="/contact"
                                data-testid="farm-contact-button"
                                className="btn-outline-light"
                            >
                                Arrange A Visit
                                <ArrowUpRight size={16} />
                            </Link>
                        </div>
                    </FadeUp>
                </div>
            </section>
        </>
    );
}
