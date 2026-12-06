import { useEffect } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { X } from "lucide-react";
import { useEnquiry } from "./EnquiryContext";
import { EnquiryForm } from "./EnquiryForm";
import { EASE } from "./Reveal";
import { SITE } from "../data/site";

export const EnquiryModal = () => {
    const { open, product, closeEnquiry } = useEnquiry();

    useEffect(() => {
        if (open) {
            document.body.style.overflow = "hidden";
            window.__lenis?.stop?.();
        } else {
            document.body.style.overflow = "";
            window.__lenis?.start?.();
        }
        return () => {
            document.body.style.overflow = "";
            window.__lenis?.start?.();
        };
    }, [open]);

    useEffect(() => {
        const onKey = (e) => e.key === "Escape" && closeEnquiry();
        window.addEventListener("keydown", onKey);
        return () => window.removeEventListener("keydown", onKey);
    }, [closeEnquiry]);

    return (
        <AnimatePresence>
            {open && (
                <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.3, ease: EASE }}
                    className="fixed inset-0 z-[70] flex justify-end"
                    data-testid="enquiry-modal"
                >
                    <div
                        className="absolute inset-0 bg-forest/60 backdrop-blur-sm"
                        onClick={closeEnquiry}
                        aria-hidden="true"
                    />
                    <motion.aside
                        initial={{ x: "100%" }}
                        animate={{ x: 0 }}
                        exit={{ x: "100%" }}
                        transition={{ duration: 0.55, ease: EASE }}
                        className="relative z-10 flex h-full w-full max-w-xl flex-col overflow-y-auto bg-cream shadow-2xl"
                        role="dialog"
                        aria-modal="true"
                        aria-label="Send an enquiry to Origin.farm"
                        data-lenis-prevent
                    >
                        <div className="flex items-start justify-between gap-6 bg-forest px-8 py-8 lg:px-10">
                            <div>
                                <p className="eyebrow">Origin.farm — {SITE.region}</p>
                                <h2 className="mt-3 font-serif text-3xl font-light text-cream lg:text-4xl">
                                    Enquire <span className="italic text-gold">directly</span>
                                </h2>
                                <p className="mt-2 font-sans text-sm text-cream/70">
                                    Tell us what you're looking for — we answer
                                    personally.
                                </p>
                            </div>
                            <button
                                type="button"
                                onClick={closeEnquiry}
                                aria-label="Close enquiry form"
                                data-testid="enquiry-modal-close-button"
                                className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-cream/30 text-cream transition-colors duration-300 hover:bg-cream/10"
                            >
                                <X size={18} />
                            </button>
                        </div>
                        <div className="px-8 py-8 lg:px-10">
                            <EnquiryForm defaultProduct={product} onSuccess={closeEnquiry} />
                        </div>
                    </motion.aside>
                </motion.div>
            )}
        </AnimatePresence>
    );
};
