import { useRef } from "react";
import { Link } from "react-router-dom";
import {
    motion,
    useMotionValue,
    useScroll,
    useSpring,
    useTransform,
} from "framer-motion";
import { ArrowUpRight, MapPin, Phone } from "lucide-react";
import { usePageMeta } from "../hooks/usePageMeta";
import { FadeUp, LineMask, EASE } from "../components/Reveal";
import { Marquee } from "../components/Marquee";
import { ProductCard } from "../components/ProductCard";
import { useEnquiry } from "../components/EnquiryContext";
import { SITE, IMG, WHATSAPP_ICON_PATH, whatsappLink } from "../data/site";
import { PRODUCTS } from "../data/products";

const Hero = () => {
    const ref = useRef(null);
    const { scrollYProgress } = useScroll({
        target: ref,
        offset: ["start start", "end start"],
    });
    const imgY = useTransform(scrollYProgress, [0, 1], ["0%", "22%"]);
    const imgScale = useTransform(scrollYProgress, [0, 1], [1.05, 1.18]);
    const contentOpacity = useTransform(scrollYProgress, [0, 0.75], [1, 0]);

    const mx = useMotionValue(0);
    const my = useMotionValue(0);
    const bx = useSpring(mx, { stiffness: 55, damping: 16 });
    const by = useSpring(my, { stiffness: 55, damping: 16 });

    const onMove = (e) => {
        const r = ref.current?.getBoundingClientRect();
        if (!r) return;
        mx.set(((e.clientX - r.left) / r.width - 0.5) * 24);
        my.set(((e.clientY - r.top) / r.height - 0.5) * 24);
    };

    return (
        <section
            ref={ref}
            onMouseMove={onMove}
            className="relative flex min-h-[100svh] items-end overflow-hidden bg-forest"
            data-testid="home-hero"
        >
            <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 1.8, ease: EASE }}
                className="absolute inset-0"
            >
                <motion.img
                    src={IMG.hero}
                    alt="Golden-hour light over the pastures of Origin.farm"
                    style={{ y: imgY, scale: imgScale }}
                    className="h-full w-full object-cover"
                />
            </motion.div>
            <div
                className="absolute inset-0 bg-gradient-to-t from-forest via-forest/40 to-forest/25"
                aria-hidden="true"
            />

            <motion.div
                style={{ opacity: contentOpacity }}
                className="wrap relative z-10 pb-24 pt-44 lg:pb-28"
            >
                <LineMask delay={0.25}>
                    <p className="eyebrow flex items-center gap-4">
                        <span className="inline-block h-px w-10 bg-gold" aria-hidden="true" />
                        A heritage farm in Tamil Nadu, India
                    </p>
                </LineMask>
                <h1 className="mt-6 font-serif text-[clamp(3.8rem,11vw,9.5rem)] font-light leading-[0.95] text-cream">
                    <LineMask delay={0.45}>Where</LineMask>
                    <LineMask delay={0.62}>
                        <span className="italic text-beige">Love Grows</span>
                    </LineMask>
                </h1>
                <LineMask delay={0.85}>
                    <p className="mt-8 max-w-xl font-sans text-base leading-relaxed text-cream/85 sm:text-lg">
                        Live goats, mutton, chicken and farm eggs — raised slowly
                        on open pasture, and always enquired directly, family to
                        family.
                    </p>
                </LineMask>
                <motion.div
                    initial={{ opacity: 0, y: 24 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.9, delay: 1.15, ease: EASE }}
                    className="mt-10 flex flex-wrap items-center gap-4"
                >
                    <Link
                        to="/products"
                        data-testid="hero-explore-products-button"
                        className="btn-gold"
                    >
                        Explore Our Products
                        <ArrowUpRight size={17} />
                    </Link>
                    <Link
                        to="/contact"
                        data-testid="hero-contact-farm-button"
                        className="btn-outline-light"
                    >
                        Contact Our Farm
                    </Link>
                </motion.div>
            </motion.div>

            <motion.div
                style={{ x: bx, y: by }}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 1.4, delay: 1.3 }}
                className="absolute bottom-24 right-10 z-10 hidden lg:block"
                aria-hidden="true"
            >
                <div className="relative h-32 w-32">
                    <svg viewBox="0 0 120 120" className="animate-spin-slow h-full w-full">
                        <defs>
                            <path
                                id="badge-circle"
                                d="M60,60 m-46,0 a46,46 0 1,1 92,0 a46,46 0 1,1 -92,0"
                            />
                        </defs>
                        <text
                            className="fill-gold font-sans text-[10px] uppercase"
                            style={{ letterSpacing: "3.5px" }}
                        >
                            <textPath href="#badge-circle">
                                where love grows · origin.farm · from our family ·
                            </textPath>
                        </text>
                        <circle cx="60" cy="60" r="3" fill="#d6b98a" />
                    </svg>
                </div>
            </motion.div>

            <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 1, delay: 1.6 }}
                className="absolute bottom-0 left-1/2 z-10 hidden -translate-x-1/2 flex-col items-center gap-3 pb-8 sm:flex"
                aria-hidden="true"
            >
                <span className="font-sans text-[10px] uppercase tracking-widest2 text-cream/60">
                    Scroll
                </span>
                <span className="block h-12 w-px overflow-hidden bg-cream/20">
                    <motion.span
                        animate={{ y: [-48, 48] }}
                        transition={{ duration: 2.2, repeat: Infinity, ease: "easeInOut" }}
                        className="block h-1/2 w-px bg-gold"
                    />
                </span>
            </motion.div>
        </section>
    );
};

const Intro = () => (
    <section className="py-24 lg:py-32" data-testid="home-intro">
        <div className="wrap grid gap-12 lg:grid-cols-12">
            <div className="lg:col-span-5">
                <FadeUp>
                    <p className="eyebrow">The Farm</p>
                    <h2 className="mt-5 font-serif text-4xl font-light leading-tight text-forest sm:text-5xl">
                        A family-run farm, built on patience.
                    </h2>
                </FadeUp>
            </div>
            <div className="space-y-8 lg:col-span-7">
                <FadeUp delay={0.1}>
                    <p className="font-sans text-base leading-relaxed text-deep/80 sm:text-lg">
                        Origin.farm raises goats, poultry and eggs the honest way
                        — on open pasture, at nature's pace, with nothing added
                        and nothing hidden. We are not a shop; we are a farm.
                        Every product you see here came from our own land and our
                        own hands.
                    </p>
                </FadeUp>
                <FadeUp delay={0.2}>
                    <div className="flex flex-wrap gap-x-10 gap-y-4">
                        {["Farm-Direct, Always", "No Added Hormones", "Family-Run"].map(
                            (item) => (
                                <span
                                    key={item}
                                    className="inline-flex items-center gap-3 font-sans text-sm font-medium text-forest"
                                >
                                    <span className="inline-block h-1.5 w-1.5 rotate-45 bg-gold" aria-hidden="true" />
                                    {item}
                                </span>
                            ),
                        )}
                    </div>
                </FadeUp>
            </div>
        </div>
    </section>
);

const ProductsSection = () => (
    <section className="bg-beige/20 py-24 lg:py-32" data-testid="home-products">
        <div className="wrap">
            <div className="flex flex-wrap items-end justify-between gap-6">
                <FadeUp>
                    <p className="eyebrow">Our Products</p>
                    <h2 className="mt-5 font-serif text-4xl font-light text-forest sm:text-5xl">
                        Four things, done honestly.
                    </h2>
                </FadeUp>
                <FadeUp delay={0.15}>
                    <Link
                        to="/products"
                        data-testid="home-view-all-products"
                        className="inline-flex items-center gap-2 font-sans text-xs font-semibold uppercase tracking-[0.18em] text-forest transition-colors duration-300 hover:text-beige"
                    >
                        View all products
                        <ArrowUpRight size={15} />
                    </Link>
                </FadeUp>
            </div>
            <div className="mt-14 grid gap-8 sm:grid-cols-2">
                {PRODUCTS.map((product, i) => (
                    <ProductCard key={product.slug} product={product} index={i} />
                ))}
            </div>
        </div>
    </section>
);

const About = () => (
    <section className="py-24 lg:py-32" data-testid="home-about">
        <div className="wrap grid items-center gap-14 lg:grid-cols-2">
            <FadeUp>
                <div className="relative">
                    <div
                        className="absolute -left-4 -top-4 h-full w-full rounded-2xl border border-gold"
                        aria-hidden="true"
                    />
                    <img
                        src={IMG.pastureGate}
                        alt="Open pasture land at Origin.farm"
                        loading="lazy"
                        className="relative aspect-[4/3] w-full rounded-2xl object-cover"
                    />
                </div>
            </FadeUp>
            <div>
                <FadeUp>
                    <p className="eyebrow">About Origin.farm</p>
                    <h2 className="mt-5 font-serif text-4xl font-light leading-tight text-forest sm:text-5xl">
                        Farming the way it used to be.
                    </h2>
                </FadeUp>
                <FadeUp delay={0.1}>
                    <p className="mt-7 font-sans text-base leading-relaxed text-deep/80">
                        Behind Origin.farm is one family and one belief: that food
                        raised with care simply tastes of that care. Our animals
                        graze open pasture, our hens roam free, and our eggs are
                        gathered by hand each morning.
                    </p>
                </FadeUp>
                <FadeUp delay={0.2}>
                    <p className="mt-5 font-sans text-base leading-relaxed text-deep/80">
                        We don't list prices and we don't sell through intermediaries.
                        When you enquire, you reach the farm directly — and we
                        confirm availability personally, every time.
                    </p>
                </FadeUp>
                <FadeUp delay={0.3}>
                    <p className="mt-8 font-serif text-2xl italic text-forest">
                        {SITE.founder}
                        <span className="ml-3 font-sans text-xs font-semibold uppercase not-italic tracking-[0.18em] text-beige">
                            {SITE.founderRole}, {SITE.name}
                        </span>
                    </p>
                    <Link
                        to="/story"
                        data-testid="home-read-story-link"
                        className="mt-8 inline-flex items-center gap-2 font-sans text-xs font-semibold uppercase tracking-[0.18em] text-forest underline-offset-4 transition-colors duration-300 hover:text-beige hover:underline"
                    >
                        Read our story
                        <ArrowUpRight size={15} />
                    </Link>
                </FadeUp>
            </div>
        </div>
    </section>
);

const GALLERY = [
    { src: IMG.farmSunrise, alt: "Sunrise over the grazing land", tall: true },
    { src: IMG.goatsIndoor, alt: "Goats in the farm shelter" },
    { src: IMG.henPasture, alt: "Hens roaming the pasture" },
    { src: IMG.mistyField, alt: "Morning mist over the fields", tall: true },
    { src: IMG.mistyValley, alt: "Livestock in the green valley" },
    { src: IMG.sheepHerd, alt: "The flock on open grass" },
];

const Gallery = () => (
    <section className="py-24 lg:py-32" data-testid="home-gallery">
        <div className="wrap">
            <div className="flex flex-wrap items-end justify-between gap-6">
                <FadeUp>
                    <p className="eyebrow">Farm Gallery</p>
                    <h2 className="mt-5 font-serif text-4xl font-light text-forest sm:text-5xl">
                        Life on the farm.
                    </h2>
                </FadeUp>
                <FadeUp delay={0.15}>
                    <Link
                        to="/farm"
                        data-testid="home-gallery-farm-link"
                        className="inline-flex items-center gap-2 font-sans text-xs font-semibold uppercase tracking-[0.18em] text-forest transition-colors duration-300 hover:text-beige"
                    >
                        Visit Our Farm
                        <ArrowUpRight size={15} />
                    </Link>
                </FadeUp>
            </div>
            <div className="mt-14 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:gap-6">
                {GALLERY.map((img, i) => (
                    <FadeUp
                        key={img.src}
                        delay={0.05 * i}
                        className={img.tall ? "row-span-2 h-full" : "h-full"}
                    >
                        <div className="group h-full overflow-hidden rounded-xl border border-beige/40">
                            <img
                                src={img.src}
                                alt={img.alt}
                                loading="lazy"
                                className={`w-full object-cover transition-transform duration-[1200ms] ease-out group-hover:scale-[1.06] ${
                                    img.tall ? "h-full min-h-[320px]" : "h-full min-h-[160px]"
                                }`}
                            />
                        </div>
                    </FadeUp>
                ))}
            </div>
        </div>
    </section>
);

const PHILOSOPHY = [
    {
        n: "01",
        title: "Raise Slowly",
        text: "Our animals grow at nature's pace — on pasture, in open air, never rushed or forced.",
    },
    {
        n: "02",
        title: "Feed Honestly",
        text: "Natural forage and clean feed. Nothing added, nothing hidden, no shortcuts taken.",
    },
    {
        n: "03",
        title: "Serve With Love",
        text: "Every enquiry is answered personally by our family, and availability is confirmed by the farm itself.",
    },
];

const Philosophy = () => (
    <section className="bg-forest py-24 lg:py-32" data-testid="home-philosophy">
        <div className="wrap">
            <FadeUp>
                <p className="eyebrow">Our Farming Philosophy</p>
                <h2 className="mt-5 max-w-2xl font-serif text-4xl font-light leading-tight text-cream sm:text-5xl">
                    Three promises we make to every animal — and every customer.
                </h2>
            </FadeUp>
            <div className="mt-16 grid gap-12 md:grid-cols-3">
                {PHILOSOPHY.map((item, i) => (
                    <FadeUp key={item.n} delay={0.12 * i}>
                        <div className="border-t border-cream/20 pt-8">
                            <span className="font-serif text-5xl font-light italic text-gold">
                                {item.n}
                            </span>
                            <h3 className="mt-5 font-serif text-2xl text-cream">
                                {item.title}
                            </h3>
                            <p className="mt-4 font-sans text-sm leading-relaxed text-cream/75">
                                {item.text}
                            </p>
                        </div>
                    </FadeUp>
                ))}
            </div>
        </div>
    </section>
);

const ContactStrip = () => (
    <section className="py-24 lg:py-32" data-testid="home-contact">
        <div className="wrap grid items-center gap-14 lg:grid-cols-2">
            <div>
                <FadeUp>
                    <p className="eyebrow">Contact &amp; Location</p>
                    <h2 className="mt-5 font-serif text-4xl font-light text-forest sm:text-5xl">
                        Come say hello.
                    </h2>
                    <a
                        href={SITE.phoneHref}
                        data-testid="home-phone-link"
                        className="mt-8 block font-serif text-4xl font-light text-forest underline-offset-8 transition-colors duration-300 hover:text-beige hover:underline sm:text-5xl"
                    >
                        {SITE.phoneDisplay}
                    </a>
                </FadeUp>
                <FadeUp delay={0.1}>
                    <div className="mt-8 space-y-4 font-sans text-sm text-deep/80">
                        <a
                            href={whatsappLink("anything on the farm")}
                            target="_blank"
                            rel="noopener noreferrer"
                            data-testid="home-whatsapp-link"
                            className="flex items-center gap-3 transition-colors duration-300 hover:text-forest"
                        >
                            <svg viewBox="0 0 24 24" fill="currentColor" className="h-4 w-4 text-beige" aria-hidden="true">
                                <path d={WHATSAPP_ICON_PATH} />
                            </svg>
                            WhatsApp {SITE.whatsappNumber}
                        </a>
                        <a
                            href={SITE.instagramUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            data-testid="home-instagram-link"
                            className="flex items-center gap-3 transition-colors duration-300 hover:text-forest"
                        >
                            <MapPin size={16} className="text-beige" aria-hidden="true" />
                            Instagram {SITE.instagramHandle}
                        </a>
                        <p className="flex items-center gap-3">
                            <Phone size={16} className="text-beige" aria-hidden="true" />
                            Calls answered during farm hours
                        </p>
                    </div>
                    <a
                        href={SITE.mapsPin}
                        target="_blank"
                        rel="noopener noreferrer"
                        data-testid="home-maps-pin-link"
                        className="mt-8 inline-flex items-center gap-2 font-sans text-xs font-semibold uppercase tracking-[0.18em] text-forest underline-offset-4 hover:text-beige hover:underline"
                    >
                        <MapPin size={15} />
                        Open the exact farm pin
                    </a>
                </FadeUp>
            </div>
            <FadeUp delay={0.15}>
                <iframe
                    title="Origin.farm location on Google Maps"
                    src={SITE.mapsEmbed}
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                    data-testid="home-map-embed"
                    className="h-[380px] w-full rounded-2xl border border-beige/50 lg:h-[440px]"
                />
            </FadeUp>
        </div>
    </section>
);

export default function Home() {
    usePageMeta(
        "Origin.farm — Where Love Grows | Farm-Fresh Goats, Mutton, Chicken & Eggs",
        "Origin.farm is a family-run farm in Tamil Nadu raising live goats, mutton, free-range chicken and pasture-raised eggs. Enquire directly by phone or WhatsApp.",
    );
    return (
        <>
            <Hero />
            <Marquee />
            <Intro />
            <ProductsSection />
            <About />
            <Gallery />
            <Philosophy />
            <ContactStrip />
        </>
    );
}
