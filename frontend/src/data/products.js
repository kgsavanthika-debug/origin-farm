import { IMG } from "./site";

export const PRODUCTS = [
    {
        slug: "live-goats",
        number: "01",
        name: "Live Goats",
        shortName: "Goats",
        tagline: "Raised on open pasture, the way goats are meant to live.",
        blurb:
            "Healthy, free-range goats grazed on natural forage — available for households, festivals and bulk enquiry, confirmed directly by the farm.",
        description: [
            "Our goats spend their days on open pasture, grazing on natural forage and growing at nature's own pace. Every animal is raised without added hormones or routine antibiotics, watched over daily by people who know each one by sight.",
            "Whether you are enquiring for a family occasion, a festival, or a bulk order for your business, availability is confirmed directly by the farm — personally, and always honest.",
        ],
        highlights: [
            "Free-range grazing on natural forage",
            "No added hormones, no routine antibiotics",
            "Healthy, well-cared-for herd, checked daily",
            "Bulk and festival enquiries welcome",
        ],
        hero: "/images/live-goats.jpeg",
        heroAlt: "Live goats grazing on green pasture at Origin.farm",
        gallery: [
            { src: IMG.goatsIndoor, alt: "Goats in the farm shelter at Origin.farm" },
            { src: IMG.mistyValley, alt: "Livestock grazing in the misty valley beside the farm" },
            { src: IMG.pastureGate, alt: "Open pasture land at Origin.farm" },
        ],
    },
    {
        slug: "mutton",
        number: "02",
        name: "Mutton",
        shortName: "Mutton",
        tagline: "Slow-raised, naturally matured, prepared to order.",
        blurb:
            "Farm-raised mutton from our own stock — cleaned, dressed and cut to your preference. Enquire for household orders or hospitality supply.",
        description: [
            "Our mutton comes only from animals raised on our own land — slow-grown on pasture and natural feed, never rushed. The result is meat with genuine depth of flavour that needs nothing added to it.",
            "Every order is cleaned and dressed to your preference, and availability is confirmed directly by the farm before you commit to anything.",
        ],
        highlights: [
            "Only from our own farm-raised stock",
            "Cleaned and dressed to your preference",
            "Natural diet — nothing added, nothing hidden",
            "Bulk and hospitality supply available",
        ],
        hero: "/images/mutton.jpeg",
        heroAlt: "Fresh farm mutton cuts with fine marbling",
        gallery: [
            { src: IMG.sheepHerd, alt: "Sheep flock grazing on green pasture at the farm" },
            { src: IMG.lambClose, alt: "A young lamb on the farm's pasture" },
            { src: IMG.farmSunrise, alt: "Sunrise over the farm's grazing land" },
        ],
    },
    {
        slug: "chicken",
        number: "03",
        name: "Chicken",
        shortName: "Chicken",
        tagline: "Pasture-raised birds with real, honest flavour.",
        blurb:
            "Free-range chicken raised on natural grain and open pasture, without antibiotics or growth promoters. Daily supply, enquired directly.",
        description: [
            "Our chickens live outdoors the way chickens should — scratching through pasture, taking sun, eating natural grain and greens. No antibiotics, no growth promoters, no cages.",
            "The difference shows at the table: firm, flavourful meat that tastes of the farm. Supply runs daily and is confirmed directly by the farm for every order.",
        ],
        highlights: [
            "Pasture-raised on natural grain and greens",
            "No antibiotics, no growth promoters",
            "Firm, flavourful, honest meat",
            "Daily farm supply — availability confirmed directly",
        ],
        hero: "/images/chicken.jpeg",
        heroAlt: "Free-range chickens foraging on green pasture at Origin.farm",
        gallery: [
            { src: IMG.henPasture, alt: "A brown hen on the farm's green pasture" },
            { src: IMG.chickenFlock, alt: "The farm's flock of free-range chickens" },
            { src: "https://images.unsplash.com/photo-1620136717591-841a4da27e23?q=85&w=1200&auto=format&fit=crop", alt: "A farm rooster at Origin.farm" },
        ],
    },
    {
        slug: "eggs",
        number: "04",
        name: "Eggs",
        shortName: "Eggs",
        tagline: "Golden yolks, gathered by hand every morning.",
        blurb:
            "Pasture-raised farm eggs with rich golden yolks — collected by hand each morning and supplied fresh to households and bulk buyers.",
        description: [
            "Our hens roam the same open pasture as the rest of the farm, and it shows in the eggs: deep golden yolks, firm whites, and a freshness you can see the moment you crack one.",
            "Collected by hand every morning and supplied fresh, with availability confirmed directly by the farm for households, bakeries and bulk buyers alike.",
        ],
        highlights: [
            "From pasture-raised, free-roaming hens",
            "Hand-collected fresh every morning",
            "Rich golden yolks, firm whites",
            "Household, bakery and bulk supply",
        ],
        hero: "/images/eggs.jpeg",
        heroAlt: "Fresh pasture-raised farm eggs in a basket",
        gallery: [
            {
                src: "https://images.pexels.com/photos/36860782/pexels-photo-36860782.jpeg?auto=compress&cs=tinysrgb&w=1200",
                alt: "Brown farm eggs resting on burlap",
            },
            {
                src: "https://images.unsplash.com/photo-1498654077810-12c21d4d6dc3?q=85&w=1200&auto=format&fit=crop",
                alt: "Fresh farm eggs in close-up",
            },
            { src: IMG.henPasture, alt: "The hens that lay Origin.farm eggs, on pasture" },
        ],
    },
];

export const getProduct = (slug) => PRODUCTS.find((p) => p.slug === slug);
