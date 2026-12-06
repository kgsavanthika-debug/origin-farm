import { Link } from "react-router-dom";
import { ArrowUpRight } from "lucide-react";
import { usePageMeta } from "../hooks/usePageMeta";
import { PageHero } from "../components/PageHero";
import { FadeUp } from "../components/Reveal";
import { SITE, IMG } from "../data/site";

const PRINCIPLES = [
    {
        n: "01",
        title: "Raise slowly",
        text: "Our animals grow at nature's pace — on open pasture, in clean air, never rushed or forced. Patience is the first ingredient in everything we raise.",
    },
    {
        n: "02",
        title: "Feed honestly",
        text: "Natural forage and clean feed. No added hormones, no routine antibiotics, no shortcuts. What goes into the animal is what comes out at your table.",
    },
    {
        n: "03",
        title: "Care for the land",
        text: "Rotational grazing keeps our pasture green and alive. The same land that feeds our animals is the land we hope to hand on in better shape than we found it.",
    },
    {
        n: "04",
        title: "Answer personally",
        text: "No shop, no middlemen, no listings. When you enquire, you reach our family directly, and availability is confirmed by the farm itself, every time.",
    },
];

export default function Story() {
    usePageMeta(
        "Our Story — Origin.farm",
        "The story behind Origin.farm — a family-run farm in Tamil Nadu founded by Anandh on a simple belief: food raised with love tastes of that love.",
    );
    return (
        <>
            <PageHero
                eyebrow="Our Story"
                title={<>Where love grows.</>}
                lead="Origin.farm began with one family and one belief: that food raised with care simply tastes of that care."
                image="/images/farm.jpeg"
                imageAlt="Open pasture and gate at Origin.farm"
            />

            <section className="py-24 lg:py-32" data-testid="story-founder">
                <div className="wrap grid gap-14 lg:grid-cols-12">
                    <div className="lg:col-span-5">
                        <FadeUp>
                            <p className="eyebrow">The Founder</p>
                            <h2 className="mt-5 font-serif text-4xl font-light leading-tight text-forest sm:text-5xl">
                                A farm built on patience.
                            </h2>
                            <p className="mt-8 font-serif text-2xl italic text-forest">
                                {SITE.founder}
                                <span className="ml-3 font-sans text-xs font-semibold uppercase not-italic tracking-[0.18em] text-beige">
                                    {SITE.founderRole}, {SITE.name}
                                </span>
                            </p>
                        </FadeUp>
                    </div>
                    <div className="space-y-6 lg:col-span-7">
                        <FadeUp delay={0.1}>
                            <p className="font-sans text-base leading-relaxed text-deep/80 sm:text-lg">
                                {SITE.name} is run by {SITE.founder} and his
                                family in {SITE.region}. It is not a shop and it
                                is not a brand built in an office — it is a
                                working farm, and everything we offer comes from
                                our own land and our own hands.
                            </p>
                        </FadeUp>
                        <FadeUp delay={0.2}>
                            <p className="font-sans text-base leading-relaxed text-deep/80">
                                We raise live goats, mutton, free-range chicken
                                and pasture-raised eggs the way farming used to
                                be done: slowly, outdoors, and with real
                                attention to every animal. We believe that is
                                simply the right way to do it — and that you can
                                taste the difference.
                            </p>
                        </FadeUp>
                        <FadeUp delay={0.3}>
                            <p className="font-sans text-base leading-relaxed text-deep/80">
                                We don't list prices and we don't sell through
                                intermediaries. You talk to the farm, we confirm
                                what is available, and we agree the details
                                together — family to family.
                            </p>
                        </FadeUp>
                    </div>
                </div>
            </section>

            <section className="bg-forest py-24 lg:py-32" data-testid="story-principles">
                <div className="wrap">
                    <FadeUp>
                        <p className="eyebrow">What We Believe</p>
                        <h2 className="mt-5 max-w-2xl font-serif text-4xl font-light leading-tight text-cream sm:text-5xl">
                            Four principles we farm by.
                        </h2>
                    </FadeUp>
                    <div className="mt-16 grid gap-12 md:grid-cols-2 lg:grid-cols-4">
                        {PRINCIPLES.map((p, i) => (
                            <FadeUp key={p.n} delay={0.1 * i}>
                                <div className="border-t border-cream/20 pt-8">
                                    <span className="font-serif text-5xl font-light italic text-gold">
                                        {p.n}
                                    </span>
                                    <h3 className="mt-5 font-serif text-2xl text-cream">
                                        {p.title}
                                    </h3>
                                    <p className="mt-4 font-sans text-sm leading-relaxed text-cream/75">
                                        {p.text}
                                    </p>
                                </div>
                            </FadeUp>
                        ))}
                    </div>
                </div>
            </section>

            <section className="py-24 lg:py-32" data-testid="story-promise">
                <div className="wrap grid items-center gap-14 lg:grid-cols-2">
                    <FadeUp>
                        <div className="relative">
                            <div
                                className="absolute -left-4 -top-4 h-full w-full rounded-2xl border border-gold"
                                aria-hidden="true"
                            />
                            <img
                                src={IMG.mistyField}
                                alt="Morning mist over the fields of Origin.farm"
                                loading="lazy"
                                className="relative aspect-[4/3] w-full rounded-2xl object-cover"
                            />
                        </div>
                    </FadeUp>
                    <div>
                        <FadeUp>
                            <p className="eyebrow">Our Promise</p>
                            <h2 className="mt-5 font-serif text-4xl font-light leading-tight text-forest sm:text-5xl">
                                From our soil to your table.
                            </h2>
                        </FadeUp>
                        <FadeUp delay={0.1}>
                            <p className="mt-7 font-sans text-base leading-relaxed text-deep/80">
                                Everything you see on this site was raised on
                                our own land. If we cannot supply something
                                honestly, we will tell you so — and if you would
                                like to see where it comes from, you are always
                                welcome to visit.
                            </p>
                        </FadeUp>
                        <FadeUp delay={0.2}>
                            <div className="mt-8 flex flex-wrap gap-4">
                                <Link
                                    to="/products"
                                    data-testid="story-products-link"
                                    className="btn-primary"
                                >
                                    Explore Our Products
                                    <ArrowUpRight size={17} />
                                </Link>
                                <Link
                                    to="/farm"
                                    data-testid="story-farm-link"
                                    className="btn-outline-dark"
                                >
                                    Visit Our Farm
                                </Link>
                            </div>
                        </FadeUp>
                    </div>
                </div>
            </section>
        </>
    );
}
