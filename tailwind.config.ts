// tailwind.config.ts
import type { Config } from "tailwindcss";

const config: Config = {
  // Force class-based theming so <html class="dark"> controls the site
  darkMode: ["class"],

  // Scan BOTH root and /src layouts so nothing is missed
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
  ],

  theme: {
    extend: {
      // Map semantic tokens so you can use bg-background / text-foreground
      colors: {
        background: "var(--background)",
        foreground: "var(--foreground)",

        prestige: {
          black: "#0A0A0A",
          gold: "#FACC15",
          white: "#FFFFFF",
          paper: "#111111",
          gray: "#6B7280",
        },
        // Brand aliases
        "prestige-black": "#0A0A0A",
        "prestige-gold": "#FACC15",
        "prestige-white": "#FFFFFF",
        "prestige-gray": "#6B7280",
        "brand-light": "#E5E7EB",
      },

      fontFamily: {
        serif: ["Playfair Display", "serif"],
        sans: ["Inter", "sans-serif"],
      },

      fontSize: {
        base: ["16px", "1.6"],
        lg: ["18px", "1.7"],
        xl: ["20px", "1.7"],
        "2xl": ["24px", "1.4"],
        "3xl": ["30px", "1.3"],
        "4xl": ["36px", "1.2"],
        "5xl": ["48px", "1.1"],
        "6xl": ["60px", "1.0"],
      },

      boxShadow: {
        card: "0 8px 24px rgba(0,0,0,0.12)",
        gold: "0 4px 14px 0 rgba(250, 204, 21, 0.25)",
        "gold-lg": "0 10px 25px -3px rgba(250, 204, 21, 0.3)",
      },

      backgroundImage: {
        "hero-pattern":
          "linear-gradient(rgba(10,10,10,0.8), rgba(10,10,10,0.8)), url('/images/prestige_banner.webp')",
      },

      animation: {
        "fade-in": "fadeIn 0.5s ease-in-out",
        "slide-up": "slideUp 0.6s ease-out",
      },

      keyframes: {
        fadeIn: {
          "0%": { opacity: "0" },
          "100%": { opacity: "1" },
        },
        slideUp: {
          "0%": { transform: "translateY(20px)", opacity: "0" },
          "100%": { transform: "translateY(0)", opacity: "1" },
        },
      },
    },
  },

  plugins: [],
};

export default config;