import { site } from "./site";

/** Convierte "#EE7A2D" -> "238 122 45" para usar con rgb(var(--x) / alpha) */
function hexToRgb(hex: string): string {
  const h = hex.replace("#", "").trim();
  const full =
    h.length === 3
      ? h
          .split("")
          .map((c) => c + c)
          .join("")
      : h;
  const r = parseInt(full.slice(0, 2), 16);
  const g = parseInt(full.slice(2, 4), 16);
  const b = parseInt(full.slice(4, 6), 16);
  return `${r} ${g} ${b}`;
}

/**
 * Variables de marca como cadena para el atributo style del <html>.
 * Al vivir en el elemento raíz, todos los componentes las heredan.
 */
export function themeVars(): string {
  const t = site.theme;
  return [
    `--brand:${hexToRgb(t.brand)}`,
    `--brand-dark:${hexToRgb(t.brandDark)}`,
    `--ink:${hexToRgb(t.ink)}`,
    `--muted:${hexToRgb(t.muted)}`,
    `--cream:${hexToRgb(t.cream)}`,
    `--surface:${hexToRgb(t.surface)}`,
  ].join(";");
}

/** Enlace de WhatsApp con mensaje precargado */
export function whatsappUrl(): string {
  const phone = (site.contact.whatsapp || "").replace(/\D/g, "");
  const msg = encodeURIComponent(site.contact.whatsappMessage || "");
  return `https://wa.me/${phone}?text=${msg}`;
}

/**
 * Resuelve el href de un CTA. Si apunta a "#agenda" lo manda a WhatsApp;
 * si es un ancla interna (#...) lo deja igual; cualquier otra cosa pasa tal cual.
 */
export function resolveHref(href: string): string {
  if (href === "#agenda") return whatsappUrl();
  return href;
}
