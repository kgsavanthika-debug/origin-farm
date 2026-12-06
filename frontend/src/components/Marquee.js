const ITEMS = [
    "Where Love Grows",
    "Ethical Animal Husbandry",
    "Regenerative Pastures",
    "No Added Hormones",
    "Raised By Our Family",
    "Direct From Farm To You",
];

export const Marquee = () => (
    <section
        aria-label="Origin.farm values"
        className="overflow-hidden border-y border-cream/10 bg-forest py-6"
        data-testid="brand-marquee"
    >
        <div className="marquee-track items-center">
            {[false, true].map((isCopy) => (
                <div
                    key={isCopy ? "copy" : "original"}
                    aria-hidden={isCopy || undefined}
                    className="flex items-center"
                >
                    {ITEMS.map((item) => (
                        <span key={item} className="flex items-center">
                            <span className="whitespace-nowrap font-serif text-xl font-light italic tracking-wide text-beige sm:text-2xl">
                                {item}
                            </span>
                            <span className="mx-10 inline-block h-1.5 w-1.5 rotate-45 bg-gold" />
                        </span>
                    ))}
                </div>
            ))}
        </div>
    </section>
);
