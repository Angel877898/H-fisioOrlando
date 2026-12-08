# El Fisio Orlando — Physiotherapy Landing Page

Landing page for a physiotherapist in San Luis Potosí, Mexico, offering in-person care, online consultations and guided recovery programs.

**Live site:** [elfisioorlando.com](https://elfisioorlando.com)

## Features

- **Guided recovery programs** with embedded exercise videos
- **WhatsApp booking** with a prefilled message, from every call to action and a floating button
- **Patient screening section** that explains who the programs are and are not for
- **FAQ accordion** built as a React island
- **Location** section with an embedded Google Map
- **SEO:** meta and Open Graph tags, canonical URL, schema.org `MedicalBusiness` data, sitemap and `robots.txt`
- **Config-driven content**, so the same codebase can serve as a template for other health professionals

## Tech stack

| Area | Tools |
| --- | --- |
| Framework | [Astro](https://astro.build) 4 (static output) |
| Interactivity | React 18 |
| Styling | Tailwind CSS 3 |
| Language | TypeScript |

## Getting started

Requires Node.js 18.17 or later.

```bash
npm install
npm run dev      # http://localhost:4321
```

| Command | Description |
| --- | --- |
| `npm run dev` | Start the development server |
| `npm run build` | Build the static site into `dist/` |
| `npm run preview` | Preview the production build |

## Project structure

```
src/
├── components/     # Page sections and UI primitives
├── config/
│   ├── site.ts     # All content, contact details and brand colors
│   ├── theme.ts    # Colors to CSS variables, WhatsApp links
│   └── types.ts    # Typed shape of the configuration
├── layouts/        # Base HTML, SEO and structured data
├── pages/          # index.astro assembles the sections
└── styles/         # Global styles
public/             # Images and robots.txt
```

## Customization

Content lives in [`src/config/site.ts`](src/config/site.ts):

- **Text and sections:** edit the corresponding object (`hero`, `programs`, `faq`, and so on).
- **Brand colors:** change the hex values in `theme`.
- **WhatsApp:** set `contact.whatsapp` (country code and number, digits only) and `contact.whatsappMessage`. Any link pointing to `#agenda` opens WhatsApp.
- **Images:** add them to `public/img/` and update `brand`.
- **Domain:** update `site` in `astro.config.mjs` and the sitemap URL in `public/robots.txt`.

To add, remove or reorder sections, edit [`src/pages/index.astro`](src/pages/index.astro).
