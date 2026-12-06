export const LogoMark = ({ className = "h-9 w-9" }) => (
    <svg viewBox="0 0 64 64" className={className} aria-hidden="true">
        <rect width="64" height="64" rx="14" fill="#2f3e28" />
        <circle cx="29" cy="32" r="13" fill="none" stroke="#faf5e9" strokeWidth="4" />
        <circle cx="48" cy="44" r="4.5" fill="#d6b98a" />
    </svg>
);

export const Logo = ({ light = false, className = "" }) => (
    <span className={`inline-flex items-center gap-3 ${className}`}>
        <LogoMark className="h-9 w-9 rounded-lg" />
        <span
            className={`font-serif text-[1.65rem] font-medium leading-none tracking-wide transition-colors duration-300 ${
                light ? "text-cream" : "text-forest"
            }`}
        >
            origin<span className="text-gold">.</span>farm
        </span>
    </span>
);
