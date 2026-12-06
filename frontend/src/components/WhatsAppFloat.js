import { useEffect, useState } from "react";
import { SITE, WHATSAPP_ICON_PATH } from "../data/site";

export const WhatsAppFloat = () => {
    const [visible, setVisible] = useState(false);

    useEffect(() => {
        const onScroll = () => setVisible(window.scrollY > 240);
        onScroll();
        window.addEventListener("scroll", onScroll, { passive: true });
        return () => window.removeEventListener("scroll", onScroll);
    }, []);

    return (
        <a
            href={SITE.whatsappBase}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`Chat with ${SITE.name} on WhatsApp`}
            data-testid="whatsapp-float-button"
            className={`whatsapp-pulse fixed bottom-6 right-6 z-40 flex h-14 w-14 items-center justify-center rounded-full bg-forest text-cream shadow-[0_20px_40px_-14px_rgba(47,62,40,0.6)] transition-all duration-500 hover:scale-105 hover:bg-beige hover:text-forest ${
                visible ? "translate-y-0 opacity-100" : "pointer-events-none translate-y-6 opacity-0"
            }`}
        >
            <svg viewBox="0 0 24 24" fill="currentColor" className="h-6 w-6" aria-hidden="true">
                <path d={WHATSAPP_ICON_PATH} />
            </svg>
        </a>
    );
};
