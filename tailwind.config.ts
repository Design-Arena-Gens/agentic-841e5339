import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}"
  ],
  theme: {
    extend: {
      colors: {
        "bacir-blue": "#45A3FF",
        "bacir-deep": "#05060F",
        "bacir-slate": "#1A2233",
        "bacir-glow": "#0F1E3D"
      },
      boxShadow: {
        neon: "0 0 25px rgba(69, 163, 255, 0.45)",
        "soft-neon": "0 0 15px rgba(69, 163, 255, 0.35)"
      },
      backgroundImage: {
        "grid-glow": "radial-gradient(circle at center, rgba(69,163,255,0.3), rgba(5,6,15,0.9) 55%)",
        "holo-gradient": "linear-gradient(135deg, rgba(69,163,255,0.6), rgba(255,255,255,0.2))"
      },
      animation: {
        "float-slow": "float 6s ease-in-out infinite",
        "pulse-glow": "pulse 2.4s ease-in-out infinite",
        "typing-dot": "typingDot 1.2s infinite ease-in-out"
      },
      keyframes: {
        float: {
          "0%, 100%": { transform: "translateY(-4px)" },
          "50%": { transform: "translateY(4px)" }
        },
        pulse: {
          "0%, 100%": { opacity: "0.6", boxShadow: "0 0 25px rgba(69,163,255,0.35)" },
          "50%": { opacity: "1", boxShadow: "0 0 35px rgba(69,163,255,0.75)" }
        },
        typingDot: {
          "0%, 80%, 100%": { opacity: "0.2", transform: "translateY(0)" },
          "40%": { opacity: "1", transform: "translateY(-3px)" }
        }
      }
    }
  },
  plugins: []
};

export default config;
