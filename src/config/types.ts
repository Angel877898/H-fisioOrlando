// ============================================================
//  TIPOS DEL SITIO
//  No necesitas editar este archivo. Solo da autocompletado y
//  evita errores al editar src/config/site.ts
// ============================================================

export interface NavLink {
  label: string;
  href: string;
}

export interface CtaButton {
  label: string;
  href: string;
}

export interface HeroBadge {
  /** Texto principal de la tarjeta flotante (ej. "+500") */
  title: string;
  /** Subtítulo (ej. "pacientes en seguimiento") */
  subtitle: string;
}

export interface ProcessStep {
  /** Nombre de icono de lucide-react (ej. "Calendar", "User", "Users", "Smartphone") */
  icon: string;
  title: string;
  description: string;
}

export interface Credential {
  /** Nombre de icono lucide-react (ej. "Award", "BadgeCheck", "Moon") */
  icon: string;
  label: string;
}

export interface FaqItem {
  question: string;
  answer: string;
}

/** Un video de un programa (TikTok o YouTube). */
export interface ProgramVideo {
  /** Plataforma del video. */
  platform: "youtube" | "tiktok";
  /**
   * YouTube: el ID de 11 caracteres (lo que va después de "v=" o "youtu.be/").
   * TikTok: el ID numérico del video (el número largo al final de la URL).
   */
  id: string;
  /** Título corto que se muestra bajo la miniatura. */
  title: string;
  /**
   * Miniatura opcional en /public (ej. "/img/programs/p1-1.jpg").
   * En YouTube se genera sola; en TikTok conviene poner una propia.
   */
  thumbnail?: string;
}

/** Un programa de recuperación con su lista de videos. */
export interface Program {
  /** Etiqueta tipo "Programa 1" (opcional). */
  badge?: string;
  /** Nombre de icono lucide (ej. "PlayCircle"). */
  icon?: string;
  title: string;
  description: string;
  videos: ProgramVideo[];
}

/** Una opción del bloque "Empieza aquí / ¿Qué necesitas hoy?". */
export interface ChooserOption {
  icon: string;
  /** Etiqueta superior (ej. "RECOMENDADO"). */
  tag?: string;
  title: string;
  text: string;
  cta: CtaButton;
  /** Resalta la tarjeta como opción principal. */
  highlight?: boolean;
}

export interface ContactRow {
  /** Nombre de icono lucide-react (ej. "Phone", "MessageCircle", "Home") */
  icon: string;
  label: string;
  value: string;
  /** Opcional: convierte el valor en enlace */
  href?: string;
}

export interface DataField {
  label: string;
  value: string;
}

export interface FooterLink {
  label: string;
  href: string;
}

export interface SocialLinksSection {
  /** Título de la sección (ej. "Mis redes sociales") */
  title: string;
  instagram?: string;
  tiktok?: string;
  youtube?: string;
}

export interface SiteConfig {
  // --- Metadatos / SEO ---
  meta: {
    lang: string;
    title: string;
    description: string;
    /** URL del favicon dentro de /public (ej. "/img/favicon.svg") */
    favicon: string;
    /** URL absoluta para compartir en redes (opcional) */
    ogImage?: string;
    /** Palabras clave para SEO (opcional) */
    keywords?: string[];
  };

  /** Redes sociales del profesional (para SEO y enlaces). Opcional. */
  social?: {
    /** Nombre de icono lucide (ej. "Youtube", "Music2"). */
    icon: string;
    label: string;
    href: string;
  }[];

  // --- Tema visual (paleta de marca). Solo cambia estos HEX. ---
  theme: {
    /** Acento principal (botones, énfasis). HEX. */
    brand: string;
    /** Acento secundario / café. HEX. */
    brandDark: string;
    /** Color de texto oscuro / navy. HEX. */
    ink: string;
    /** Texto secundario. HEX. */
    muted: string;
    /** Fondo cálido (crema). HEX. */
    cream: string;
    /** Superficie de tarjetas (normalmente blanco). HEX. */
    surface: string;
  };

  // --- Identidad del profesional ---
  brand: {
    /** Nombre corto que aparece junto al logo (ej. "Dr. Dam") */
    name: string;
    /** Bajada bajo el nombre (ej. "INTERNISTA · GLP-1") */
    tagline: string;
    /** Ruta del logo en /public (ej. "/img/logo.svg") */
    logo: string;
    /** Foto principal del hero en /public */
    heroImage: string;
    /** Foto de la sección "Sobre mí" en /public */
    aboutImage: string;
  };

  // --- Contacto (se reutiliza en botones de WhatsApp, etc.) ---
  contact: {
    /** Número en formato internacional sin signos, ej. "528681538573" */
    whatsapp: string;
    /** Mensaje precargado del enlace de WhatsApp */
    whatsappMessage: string;
    /** Teléfono visible, ej. "+52 868 153 8573" */
    phone: string;
    email?: string;
  };

  // --- Navegación superior ---
  nav: NavLink[];
  /** Botón naranja del navbar */
  navCta: CtaButton;

  // --- Sección HERO ---
  hero: {
    /** Pastilla superior con punto (ej. "MÉDICO INTERNISTA · GLP-1") */
    eyebrow: string;
    /** Título dividido en partes; la parte marcada como cursiva usa la serif */
    titleLine1: string;
    titleAccent: string; // se renderiza en cursiva serif
    /** Texto introductorio (admite **negritas** simples) */
    intro: string;
    primaryCta: CtaButton;
    secondaryCta?: CtaButton;
    /** Lista de credenciales con icono */
    bullets: Credential[];
    /** Tarjetas flotantes sobre la imagen */
    floatingBadgeTop?: HeroBadge;
    floatingBadgeBottom?: { title: string; subtitle: string };
  };

  // --- Tira de condiciones / especialidades ---
  conditions: string[];

  // --- Bloque "Empieza aquí / ¿Qué necesitas hoy?" (opcional) ---
  chooser?: {
    eyebrow: string;
    title: string;
    titleAccent?: string;
    options: ChooserOption[];
  };

  // --- Sección PROGRAMAS con videos (opcional) ---
  programs?: {
    eyebrow: string;
    title: string;
    titleAccent?: string;
    subtitle: string;
    items: Program[];
    /** Nota al pie (ej. aviso de adaptar cargas). */
    note?: string;
    cta?: CtaButton;
  };

  // --- Bloque FILTRO (para ti si / no es para ti si) (opcional) ---
  filter?: {
    eyebrow: string;
    title: string;
    titleAccent?: string;
    subtitle?: string;
    forTitle: string;
    forItems: string[];
    notForTitle: string;
    notForItems: string[];
  };

  // --- Sección PROCESO ---
  process: {
    eyebrow: string;
    title: string;
    titleAccent?: string;
    subtitle: string;
    steps: ProcessStep[];
    cta?: CtaButton;
  };

  // --- Sección SOBRE MÍ ---
  about: {
    eyebrow: string;
    title: string;
    titleAccent?: string;
    /** Párrafos de la biografía */
    paragraphs: string[];
    /** Firma debajo del texto */
    signatureName: string;
    signatureMeta: string;
  };

  // --- Sección PREGUNTAS FRECUENTES ---
  faq: {
    title: string;
    titleAccent?: string;
    /** Tarjeta lateral con CTA */
    sideCard: {
      title: string;
      text: string;
      cta: CtaButton;
    };
    items: FaqItem[];
  };

  // --- Sección UBICACIÓN ---
  location: {
    eyebrow: string;
    title: string;
    titleAccent?: string;
    subtitle: string;
    /** URL del iframe de Google Maps (modo "Insertar un mapa") */
    mapEmbedUrl: string;
    /** Enlace "Cómo llegar" (Google Maps) */
    directionsUrl: string;
    addressShort: string;
    /** Ciudad para SEO local / datos estructurados (ej. "San Luis Potosí") */
    city?: string;
    /** Estado o región (ej. "San Luis Potosí") */
    region?: string;
    /** País ISO (ej. "MX") */
    country?: string;
  };

  // --- Sección de redes sociales (opcional) ---
  socialLinks?: SocialLinksSection;

  // --- Banner CTA final ---
  ctaBanner: {
    title: string;
    titleAccent?: string;
    text: string;
    cta: CtaButton;
  };

  // --- Bloque de datos profesionales / consultorio ---
  practice: {
    eyebrow: string;
    title: string;
    consultTitle: string;
    contactRows: ContactRow[];
    professionalTitle: string;
    professionalFields: DataField[];
    medicalNoticeTitle: string;
    medicalNotice: string;
  };

  // --- Pie de página ---
  footer: {
    /** Descripción corta bajo el nombre */
    blurb: string;
    /** Líneas de credenciales (cédulas, avisos) */
    credentialLines: string[];
    linksTitle: string;
    links: FooterLink[];
    contactTitle: string;
    /** Aviso de cumplimiento sanitario */
    complianceTitle: string;
    compliance: string;
    /** Línea de copyright. Usa {year} para el año automático. */
    copyright: string;
  };
}
