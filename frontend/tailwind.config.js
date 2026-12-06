/** @type {import('tailwindcss').Config} */
module.exports = {
    content: ["./public/index.html", "./src/**/*.{js,jsx,ts,tsx}"],
    theme: {
        extend: {
            colors: {
                forest: "#2f3e28",
                deep: "#3e4a34",
                cream: "#faf5e9",
                beige: "#c9ae7d",
                gold: "#d6b98a",
            },
            fontFamily: {
                serif: ['"Cormorant Garamond"', "Georgia", "serif"],
                sans: ["Inter", "ui-sans-serif", "system-ui", "sans-serif"],
            },
            letterSpacing: {
                widest2: "0.3em",
            },
        },
    },
    plugins: [],
};

// keep shadcn variable-based mappings alongside the brand palette
module.exports.theme.extend.colors = {
    ...module.exports.theme.extend.colors,
    background: "hsl(var(--background))",
    foreground: "hsl(var(--foreground))",
    card: { DEFAULT: "hsl(var(--card))", foreground: "hsl(var(--card-foreground))" },
    popover: { DEFAULT: "hsl(var(--popover))", foreground: "hsl(var(--popover-foreground))" },
    primary: { DEFAULT: "hsl(var(--primary))", foreground: "hsl(var(--primary-foreground))" },
    secondary: { DEFAULT: "hsl(var(--secondary))", foreground: "hsl(var(--secondary-foreground))" },
    muted: { DEFAULT: "hsl(var(--muted))", foreground: "hsl(var(--muted-foreground))" },
    accent: { DEFAULT: "hsl(var(--accent))", foreground: "hsl(var(--accent-foreground))" },
    destructive: { DEFAULT: "hsl(var(--destructive))", foreground: "hsl(var(--destructive-foreground))" },
    border: "hsl(var(--border))",
    input: "hsl(var(--input))",
    ring: "hsl(var(--ring))",
};
