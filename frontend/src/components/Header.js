import { useEffect, useState } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";
import { Menu, Phone, X } from "lucide-react";
import { Logo } from "./Logo";
import { EASE } from "./Reveal";
import { SITE, WHATSAPP_ICON_PATH } from "../data/site";
import { useEnquiry } from "./EnquiryContext";

const NAV = [
    { label: "Home", to: "/" },
    { label: "Our Story", to: "/story" },
    { label: "Our Products", to: "/products" },
    { label: "Our Farm", to: "/farm" },
    { label: "Contact", to: "/contact" },
];

export const Header = () => {
    const [scrolled, setScrolled] = useState(false);
    const [menuOpen, setMenuOpen] = useState(false);
    const { pathname } = useLocation();
    const { openEnquiry } = useEnquiry();

    useEffect(() => {
        const onScroll = () => setScrolled(window.scrollY > 40);
        onScroll();
        window.addEventListener("scroll", onScroll, { passive: true });
        return () => window.removeEventListener("scroll", onScroll);
    }, []);

    useEffect(() => {
        setMenuOpen(false);
    }, [pathname]);

    useEffect(() => {
        document.body.style.overflow = menuOpen ? "hidden" : "";
        window.__lenis?.[menuOpen ? "stop" : "start"]?.();
        return () => {
            document.body.style.overflow = "";
        };
    }, [menuOpen]);

    const isHome = pathname === "/";
    const solid = scrolled || !isHome || menuOpen;
    const lightText = isHome && !scrolled && !menuOpen;

    return (
        <>
            <header
                data-testid="site-header"
                className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${
                    solid
                        ? "border-b border-beige/30 bg-cream/90 backdrop-blur-md"
                        : "border-b border-transparent bg-transparent"
                }`}
            >
                <div className="wrap flex h-20 items-center justify-between lg:h-24">
                    <Link
                        to="/"
                        aria-label="Origin.farm home"
                        data-testid="header-logo-link"
                    >
                        <Logo light={lightText} />
                    </Link>

                    <nav
                        aria-label="Primary"
                        className="hidden items-center gap-9 lg:flex"
                    >
                        {NAV.map((item) => (
                            <NavLink
                                key={item.to}
                                to={item.to}
                                data-testid={`nav-link-${item.label.toLowerCase().replace(/ /g, "-")}`}
                                className={({ isActive }) =>
                                    `group relative font-sans text-[13px] font-medium uppercase tracking-[0.18em] transition-colors duration-300 ${
                                        lightText
                                            ? "text-cream/85 hover:text-cream"
                                            : "text-deep/75 hover:text-forest"
                                    } ${isActive ? "!text-forest" : ""}`
                                }
                            >
                                {({ isActive }) => (
                                    <>
                                        {item.label}
                                        <span
                                            className={`absolute -bottom-2 left-0 h-px bg-gold transition-all duration-500 ${
                                                isActive ? "w-full" : "w-0 group-hover:w-full"
                                            }`}
                                        />
                                    </>
                                )}
                            </NavLink>
                        ))}
                        <button
                            type="button"
                            onClick={() => openEnquiry()}
                            data-testid="header-enquire-button"
                            className="rounded-full bg-forest px-7 py-3 font-sans text-[13px] font-semibold uppercase tracking-[0.18em] text-gold transition-all duration-300 hover:-translate-y-0.5 hover:shadow-[0_16px_36px_-16px_rgba(47,62,40,0.8)]"
                        >
                            Enquire Now
                        </button>
                    </nav>

                    <button
                        type="button"
                        onClick={() => setMenuOpen(!menuOpen)}
                        aria-label={menuOpen ? "Close menu" : "Open menu"}
                        aria-expanded={menuOpen}
                        data-testid="mobile-menu-toggle"
                        className={`flex h-11 w-11 items-center justify-center rounded-full border transition-colors duration-300 lg:hidden ${
                            lightText
                                ? "border-cream/40 text-cream"
                                : "border-forest/25 text-forest"
                        }`}
                    >
                        {menuOpen ? <X size={20} /> : <Menu size={20} />}
                    </button>
                </div>
            </header>

            <AnimatePresence>
                {menuOpen && (
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        transition={{ duration: 0.4, ease: EASE }}
                        className="fixed inset-0 z-40 flex flex-col bg-forest lg:hidden"
                        data-testid="mobile-menu"
                    >
                        <div className="flex flex-1 flex-col justify-center gap-2 px-8 pt-24">
                            {NAV.map((item, i) => (
                                <span key={item.to} className="block overflow-hidden">
                                    <motion.span
                                        initial={{ y: "110%" }}
                                        animate={{ y: "0%" }}
                                        exit={{ y: "110%" }}
                                        transition={{ duration: 0.7, delay: 0.06 * i, ease: EASE }}
                                        className="block"
                                    >
                                        <NavLink
                                            to={item.to}
                                            data-testid={`mobile-nav-link-${item.label.toLowerCase().replace(/ /g, "-")}`}
                                            className={({ isActive }) =>
                                                `block py-2 font-serif text-4xl font-light ${
                                                    isActive ? "text-gold" : "text-cream"
                                                }`
                                            }
                                        >
                                            {item.label}
                                        </NavLink>
                                    </motion.span>
                                </span>
                            ))}
                        </div>
                        <div className="space-y-4 px-8 pb-12">
                            <button
                                type="button"
                                onClick={() => {
                                    setMenuOpen(false);
                                    openEnquiry();
                                }}
                                data-testid="mobile-enquire-button"
                                className="w-full rounded-full bg-beige py-4 font-sans text-sm font-semibold uppercase tracking-[0.18em] text-forest"
                            >
                                Enquire Now
                            </button>
                            <div className="flex items-center justify-between pt-2">
                                <a
                                    href={SITE.phoneHref}
                                    data-testid="mobile-phone-link"
                                    className="inline-flex items-center gap-2 font-sans text-sm text-cream/85"
                                >
                                    <Phone size={15} className="text-beige" />
                                    {SITE.phoneDisplay}
                                </a>
                                <a
                                    href={SITE.whatsappBase}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    data-testid="mobile-whatsapp-link"
                                    aria-label="Chat on WhatsApp"
                                    className="flex h-11 w-11 items-center justify-center rounded-full border border-cream/25 text-cream"
                                >
                                    <svg viewBox="0 0 24 24" fill="currentColor" className="h-5 w-5" aria-hidden="true">
                                        <path d={WHATSAPP_ICON_PATH} />
                                    </svg>
                                </a>
                            </div>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </>
    );
};
