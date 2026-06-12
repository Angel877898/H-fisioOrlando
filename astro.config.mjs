// @ts-check
import { defineConfig } from "astro/config";
import react from "@astrojs/react";
import tailwind from "@astrojs/tailwind";

// https://astro.build/config
export default defineConfig({
  // Cambia esto por el dominio final de cada cliente (para SEO y sitemap).
  site: "https://www.ejemplo.com",
  integrations: [
    react(),
    tailwind({
      // Aplicamos nuestros propios estilos base en global.css.
      applyBaseStyles: false,
    }),
  ],
});
