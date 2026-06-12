# Plantilla web para profesionales de la salud · Astro + React + Tailwind

Plantilla **100% reutilizable** para crear sitios informativos de médicos/clínicas
de forma rápida. Toda la información del cliente vive en **un solo archivo**.

---

## 🚀 Crear un sitio nuevo en 4 pasos

1. **Copia la carpeta completa** del proyecto y renómbrala (ej. `dra-lopez-web`).
2. **Edita `src/config/site.ts`** — ahí están todos los textos, colores, FAQ,
   ubicación, contacto y datos profesionales. Es el único archivo que tocas.
3. **Reemplaza las imágenes** en `public/img/`:
   - `logo.svg` → logo del profesional
   - `favicon.svg` → ícono de pestaña (puede ser el mismo logo)
   - `hero.jpg` → foto principal (recomendado vertical ~640×800)
   - `about.jpg` → foto de la sección "Sobre mí"
4. Instala y arranca:
   ```bash
   npm install
   npm run dev
   ```
   Abre http://localhost:4321

Para publicar:
```bash
npm run build      # genera el sitio estático en /dist
npm run preview    # previsualiza el build
```

---

## 🎨 Cambiar la paleta de marca

En `src/config/site.ts`, dentro de `theme`, cambia los HEX:

```ts
theme: {
  brand: "#EE7A2D",      // acento principal (botones, énfasis)
  brandDark: "#8A5A2B",  // acento secundario / café
  ink: "#1E2A44",        // texto oscuro / navy
  muted: "#5B6473",      // texto secundario
  cream: "#FBF3E7",      // fondo cálido
  surface: "#FFFFFF",    // tarjetas
}
```

Todo el sitio se re-pinta solo (se inyectan como variables CSS).

---

## 📍 Cambiar el mapa

1. Ve a Google Maps → busca la dirección.
2. **Compartir → Insertar un mapa** → copia solo la URL del `src="..."`.
3. Pégala en `location.mapEmbedUrl` dentro de `site.ts`.
4. En `location.directionsUrl` pon el enlace normal de "Cómo llegar".

---

## 💬 Botón "Agenda tu consulta"

Cualquier botón cuyo `href` sea `"#agenda"` se convierte automáticamente en un
enlace de **WhatsApp** con mensaje precargado. Configúralo en:

```ts
contact: {
  whatsapp: "528681538573",            // país + número, sin signos
  whatsappMessage: "Hola, quiero agendar una consulta.",
  phone: "+52 868 153 8573",
}
```

---

## 🧩 Estructura del proyecto

```
src/
├── config/
│   ├── site.ts      ← ⭐ EDITA AQUÍ (datos del cliente)
│   ├── types.ts        (tipos, no se edita)
│   └── theme.ts        (colores → CSS + WhatsApp, no se edita)
├── styles/global.css   (estilos base + utilidades)
├── layouts/BaseLayout.astro
├── components/
│   ├── Navbar.astro
│   ├── Hero.astro
│   ├── About.astro       (Sobre mí)
│   ├── Process.astro     (Proceso)
│   ├── Faq.tsx           (acordeón en React)
│   ├── FaqSection.astro
│   ├── Location.astro    (Ubicación + mapa)
│   ├── CtaBanner.astro
│   ├── Practice.astro    (datos del consultorio)
│   ├── Footer.astro
│   ├── WhatsAppFloat.astro
│   └── ui/ (Icon, SectionHeading)
└── pages/index.astro     (ensambla las secciones)
```

Para **agregar o quitar una sección**, edítala en `src/pages/index.astro`.

---

## ✏️ Quitar o agregar secciones rápido

- **Quitar** la sección de consultorio: borra `<Practice />` de `index.astro`.
- **Reordenar**: cambia el orden de los componentes en `index.astro`.
- **Más FAQ / pasos / condiciones**: agrega elementos a los arreglos en `site.ts`.

---

## 🌐 Dónde publicar (gratis o barato)

El build es estático (`/dist`), funciona en cualquier hosting:
**Netlify, Vercel, Cloudflare Pages** (arrastra `/dist` o conecta el repo).

---

## ♿ Incluido de fábrica

- Diseño responsivo (móvil y escritorio).
- Foco visible por teclado y respeto a `prefers-reduced-motion`.
- SEO básico (title, description, Open Graph, theme-color).
- Botón flotante de WhatsApp.
- Animaciones suaves al hacer scroll.

> Recuerda: los datos médicos, cédulas y avisos sanitarios son responsabilidad
> del profesional (ver cláusula NOVENA del contrato).
