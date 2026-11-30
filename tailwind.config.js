/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        ink: "#16233A",
        "ink-dark": "#0F1B2D",
        muted: "#5B6472",
        canvas: "#F5F6F8",
        // Marca: cyan principal y lima como acento puntual. Los "-ink" son las variantes AA para texto sobre fondo claro.
        cyan: "#1FB2D6",
        "cyan-ink": "#08718C",
        lime: "#A3D63A",
        "lime-ink": "#4D7F0E",
        danger: "#B42318",
        // Landings RIGI (handoff "sala de control"): valores en las variables de .hub-theme (globals.css).
        hub: {
          ink: "var(--ink)",
          "ink-2": "var(--ink-2)",
          surface: "var(--surface)",
          "surface-2": "var(--surface-2)",
          line: "var(--line)",
          "line-2": "var(--line-2)",
          text: "var(--text)",
          muted: "var(--text-muted)",
          subtle: "var(--text-subtle)",
          amber: "var(--amber)",
          "amber-ink": "var(--amber-ink)",
          live: "var(--live)",
          paper: "var(--paper)",
          "paper-line": "var(--paper-line)",
          "paper-muted": "var(--paper-muted)",
        },
      },
      maxWidth: {
        site: "1200px",
      },
      boxShadow: {
        card: "0 12px 32px -20px rgba(22, 35, 58, 0.25)",
        "card-hover": "0 18px 40px -18px rgba(22, 35, 58, 0.3)",
      },
      fontFamily: {
        sans: ["var(--font-inter)", "Inter", "system-ui", "sans-serif"],
        heading: ["var(--font-heading)", "Manrope", "system-ui", "sans-serif"],
        display: ["var(--font-display)", "system-ui", "sans-serif"],
        plex: ["var(--font-plex)", "system-ui", "sans-serif"],
        "plex-mono": ["var(--font-plex-mono)", "ui-monospace", "monospace"],
      },
      fontSize: {
        xs: ["0.8125rem", { lineHeight: "1.5384" }],
        sm: ["0.875rem", { lineHeight: "1.5715" }],
        base: ["1rem", { lineHeight: "1.6" }],
        lg: ["1.125rem", { lineHeight: "1.6" }],
        xl: ["1.25rem", { lineHeight: "1.55" }],
        "2xl": ["1.5rem", { lineHeight: "1.4" }],
        "3xl": ["1.875rem", { lineHeight: "1.3", letterSpacing: "-0.01em" }],
        "4xl": ["2.25rem", { lineHeight: "1.15", letterSpacing: "-0.02em" }],
        "5xl": ["3rem", { lineHeight: "1.08", letterSpacing: "-0.02em" }],
        "6xl": ["3.75rem", { lineHeight: "1.03", letterSpacing: "-0.02em" }],
      },
    },
  },
  plugins: [require("@tailwindcss/forms")],
};
