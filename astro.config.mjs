// @ts-check
import { defineConfig } from "astro/config";
import react from "@astrojs/react";
import tailwind from "@astrojs/tailwind";
import sitemap from "@astrojs/sitemap";

import cloudflare from "@astrojs/cloudflare";

// https://astro.build/config
export default defineConfig({
  // Dominio final del cliente (para SEO, URLs absolutas y sitemap).
  site: "https://elfisioorlando.com",

  integrations: [
    react(),
    tailwind({
      // Aplicamos nuestros propios estilos base en global.css.
      applyBaseStyles: false,
    }),
    // Genera sitemap-index.xml y sitemap-0.xml al hacer build.
    sitemap(),
  ],

  output: "hybrid",
  adapter: cloudflare()
});