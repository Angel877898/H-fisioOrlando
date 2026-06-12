/** @type {import('tailwindcss').Config} */
export default {
  content: ["./src/**/*.{astro,html,js,jsx,ts,tsx,vue,svelte}"],
  theme: {
    extend: {
      // Los colores se controlan desde src/config/site.ts mediante variables CSS.
      // Así, cambiando un solo archivo cambia toda la paleta del sitio.
      colors: {
        brand: "rgb(var(--brand) / <alpha-value>)", // acento principal
        brandDark: "rgb(var(--brand-dark) / <alpha-value>)", // acento secundario (café)
        ink: "rgb(var(--ink) / <alpha-value>)", // texto oscuro / navy
        muted: "rgb(var(--muted) / <alpha-value>)", // texto secundario
        cream: "rgb(var(--cream) / <alpha-value>)", // fondo cálido
        surface: "rgb(var(--surface) / <alpha-value>)", // tarjetas / blanco
      },
      fontFamily: {
        // Fuente sans para cuerpo y títulos en negrita.
        sans: ["Plus Jakarta Sans", "system-ui", "sans-serif"],
        // Fuente serif para palabras de acento en cursiva.
        serif: ["Fraunces", "Georgia", "serif"],
      },
      borderRadius: {
        "4xl": "2rem",
      },
      boxShadow: {
        soft: "0 10px 40px -12px rgb(var(--ink) / 0.18)",
        card: "0 8px 30px -10px rgb(var(--ink) / 0.12)",
      },
    },
  },
  plugins: [],
};
