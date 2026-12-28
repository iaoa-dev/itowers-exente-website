// Theme values recovered from the previously published stylesheet.
/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      fontFamily: { display: ['"Cormorant Garamond"', "serif"] },
      colors: {
        brand: {
          forest: "#1A3622", leaf: "#2A5934", gold: "#C5A059", ivory: "#FDFBF7",
          sage: "#E8EBE4", ink: "#111827", mute: "#4B5563",
        },
        background: "hsl(var(--background))",
        foreground: "hsl(var(--foreground))",
        border: "hsl(var(--border))",
      },
      borderRadius: {
        lg: "var(--radius)", md: "calc(var(--radius) - 2px)", sm: "calc(var(--radius) - 4px)",
      },
      keyframes: {
        "fade-up": { "0%": { opacity: "0", transform: "translateY(20px)" }, "100%": { opacity: "1", transform: "translateY(0)" } },
        "subtle-zoom": { "0%": { transform: "scale(1)" }, "100%": { transform: "scale(1.08)" } },
      },
      animation: { "fade-up": "fade-up 0.8s ease-out both", "subtle-zoom": "subtle-zoom 18s ease-out forwards" },
    },
  },
  plugins: [],
};
