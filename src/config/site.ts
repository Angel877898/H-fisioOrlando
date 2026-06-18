import type { SiteConfig } from "./types";

// ════════════════════════════════════════════════════════════════
//
//   👉 ESTE ES EL ÚNICO ARCHIVO QUE EDITAS POR CADA CLIENTE
//
//   Para crear un sitio nuevo:
//   1. Copia toda la carpeta del proyecto.
//   2. Cambia los valores de abajo (textos, colores, contacto…).
//   3. Reemplaza las imágenes en /public/img (logo, fotos).
//   4. npm install && npm run dev
//
//   Todo lo demás (componentes, layout) se actualiza solo.
//
//   CLIENTE: Fisio Orlando · Fisioterapia online y programas guiados
//
//   ⚠️ PENDIENTES POR LLENAR (marcados con TODO):
//      - Número de WhatsApp real (contact.whatsapp / practice / footer).
//      - Nombre completo del fisio (about.signatureName).
//      - Mapa / ciudad si ofrece atención presencial (location).
//      - Imágenes en /public/img (logo, hero = su cara, about).
//
// ════════════════════════════════════════════════════════════════

export const site: SiteConfig = {
  meta: {
    lang: "es",
    title:
      "El Fisio Orlando | Fisioterapeuta en San Luis Potosí",
    description:
      "El Fisio Orlando, fisioterapeuta en San Luis Potosí. Fisioterapia online y programas guiados paso a paso para esguince, rodilla y espalda. Agenda tu valoración.",
    favicon: "/img/image1.svg",
    // og:image para compartir en redes. Usa una imagen 1200x630 en /public.
    ogImage: "/img/fisioOrlandoImage1.jpeg",
    keywords: [
      "fisioterapia online",
      "rehabilitación de esguince de tobillo",
      "programas guiados de recuperación",
      "fisioterapeuta",
      "recuperación de rodilla",
      "dolor de espalda",
      "ejercicio terapéutico",
      "Fisio Orlando",
    ],
  },

  // ── REDES SOCIALES (SEO + enlaces) ───────────────────────────
  // TODO: pon las URLs reales de los perfiles del Fisio Orlando.
  social: [
    { icon: "TikTok", label: "TikTok", href: "https://www.tiktok.com/@elfisioorlando" },
    { icon: "Youtube", label: "YouTube", href: "https://www.youtube.com/@elfisioorlando" },
    { icon: "Instagram", label: "Instagram", href: "https://www.instagram.com/elfisioorlando" }
  ],

  // ── PALETA DE MARCA ──────────────────────────────────────────
  // Cambia solo estos HEX para re-pintar todo el sitio.
  theme: {
    brand: "#14B8A6",      // teal acento (movimiento / recuperación)
    brandDark: "#0D7A6E",  // teal oscuro secundario
    ink: "#13282E",        // teal-navy / texto oscuro
    muted: "#5B6B70",      // texto secundario
    cream: "#F0F7F5",      // fondo menta suave
    surface: "#FFFFFF",    // tarjetas
  },

  brand: {
    name: "Fisio Orlando",
    tagline: "FISIOTERAPIA · RECUPERACIÓN",
    logo: "/img/image1.svg",
    heroImage: "/img/fisioOrlandoImage1.jpeg",
    aboutImage: "/img/fisioOrlandoImage1.jpeg",
  },

  contact: {
    // TODO: pon aquí el WhatsApp real en formato internacional sin signos.
    whatsapp: "524441701098",
    whatsappMessage:
      "Hola Orlando, quiero información sobre los programas de recuperación.",
    phone: "4441701098",
    email: "",
  },

  nav: [
    { label: "Programas", href: "#programas" },
    { label: "Sobre mí", href: "#sobre-mi" },
    { label: "Proceso", href: "#proceso" },
    { label: "Preguntas", href: "#preguntas" },
  ],
  navCta: { label: "Agenda tu valoración", href: "#agenda" },

  // ── HERO ─────────────────────────────────────────────────────
  hero: {
    eyebrow: "FISIOTERAPIA EN SAN LUIS POTOSÍ · ONLINE",
    titleLine1: "El Fisio Orlando,",
    titleAccent: "fisioterapeuta",
    intro:
      "**Fisioterapeuta en San Luis Potosí** y fisioterapia online para recuperación de lesiones. Programas guiados paso a paso para **esguince, rodilla y espalda**: recupera movilidad, fuerza y estabilidad sin adivinar qué hacer.",
    primaryCta: { label: "Ver programas", href: "#programas" },
    secondaryCta: { label: "Agendar valoración", href: "#agenda" },
    bullets: [
      { icon: "Award", label: "Fisioterapeuta · recuperación de lesiones" },
      { icon: "BadgeCheck", label: "Programas guiados paso a paso" },
      { icon: "ShieldCheck", label: "Céd. Prof. 11725593" },
    ],
    // floatingBadgeTop: { title: "", subtitle: "" },
    floatingBadgeBottom: { title: "+500", subtitle: "pacientes satisfechos." },
  },

  conditions: [
    "Esguince de tobillo (grado 1 y 2)",
    "Recuperación post-bota",
    "Rodilla",
    "Espalda",
    "Movilidad y fuerza",
    "Estabilidad y apoyo seguro",
  ],

  // ── EMPIEZA AQUÍ / ¿QUÉ NECESITAS HOY? ───────────────────────
  chooser: {
    eyebrow: "EMPIEZA AQUÍ",
    title: "¿Qué necesitas",
    titleAccent: "hoy?",
    options: [
      {
        icon: "Smartphone",
        tag: "RECOMENDADO",
        title: "Programa guiado",
        text: "Si ya sabes tu lesión y quieres avanzar desde casa, paso a paso.",
        cta: { label: "Ver programas", href: "#programas" },
        highlight: true,
      },
      {
        icon: "User",
        tag: "CONSULTA",
        title: "Consulta online",
        text: "Si tienes dolor o no sabes qué hacer, agenda una valoración.",
        cta: { label: "Agendar valoración", href: "#agenda" },
      },
    ],
  },

  // ── PROGRAMAS (con videos de TikTok / YouTube) ───────────────
  //  TODO: reemplaza los IDs de video por los reales del Fisio Orlando.
  //  YouTube → el ID de 11 caracteres (lo que va tras "v=" o "youtu.be/").
  //  TikTok  → el ID numérico (el número largo al final de la URL del video).
  programs: {
    eyebrow: "PROGRAMAS",
    title: "Programas de",
    titleAccent: "recuperación",
    subtitle:
      "Rutinas guiadas en video, paso a paso. Toca un ejercicio para verlo. No todos los ejercicios son para todos: primero entendemos tu caso.",
    items: [
      {
        badge: "Programa 1",
        icon: "PlayCircle",
        title: "Esguince de tobillo (grado 1 y 2)",
        description:
          "Recupera movilidad, fuerza y estabilidad paso a paso, reduciendo el dolor.",
        videos: [
          { platform: "youtube", id: "DNX2jNzT46I", title: "Esguince de tobillo (grado 1 y 2)" },
        ],
      },
      {
        badge: "Programa 2",
        icon: "PlayCircle",
        title: "Vuelve a pisar después de la bota",
        description:
          "De la rigidez al apoyo seguro, recuperando fuerza y confianza sin miedo.",
        videos: [
          { platform: "youtube", id: "ba-BlrZa8cw", title: "" },
        ],
      },
    ],
    note:
      "Los videos son una guía general. Adapta las cargas y la progresión a tu etapa y diagnóstico. Ante la duda, agenda una valoración.",
    cta: { label: "Agendar valoración", href: "#agenda" },
  },

  // ── FILTRO (esto te protege) ─────────────────────────────────
  filter: {
    eyebrow: "ESTO TE PROTEGE",
    title: "¿Es para ti este",
    titleAccent: "contenido?",
    subtitle:
      "Para que avances seguro, estos programas están pensados para un perfil concreto.",
    forTitle: "Es para ti si…",
    forItems: ["Tienes diagnóstico", "Puedes moverte", "Quieres una guía clara"],
    notForTitle: "No es para ti si…",
    notForItems: [
      "Dolor severo sin diagnóstico",
      "Sospecha de fractura",
      "Necesitas atención inmediata",
    ],
  },

  // ── PROCESO ──────────────────────────────────────────────────
  process: {
    eyebrow: "CÓMO FUNCIONA",
    title: "Tu recuperación,",
    titleAccent: "paso a paso",
    subtitle:
      "Déjalo simple: entendemos tu lesión, te damos un plan claro y avanzas con progresión segura, sin adivinar qué ejercicios hacer.",
    steps: [
      {
        icon: "User",
        title: "Valoración",
        description:
          "Analizamos tu lesión y en qué etapa de recuperación estás.",
      },
      {
        icon: "ShieldCheck",
        title: "Diagnóstico funcional",
        description:
          "Identificamos qué está limitando tu recuperación.",
      },
      {
        icon: "Calendar",
        title: "Plan guiado",
        description:
          "Ejercicios y progresión clara, adaptados a tu caso, para hacer desde casa.",
      },
      {
        icon: "Smartphone",
        title: "Seguimiento",
        description:
          "Ajustamos tu plan según tu evolución real, con seguimiento claro.",
      },
    ],
    cta: { label: "Agendar valoración", href: "#agenda" },
  },

  // ── SOBRE MÍ ─────────────────────────────────────────────────
  about: {
    eyebrow: "SOBRE MÍ",
    title: "Soy el Fisio Orlando,",
    titleAccent: "fisioterapeuta",
    paragraphs: [
      "Soy Fisioterapeuta especializado en Terapia Manual Ortopédica enfocado en el dolor por la Universidad Europea de Madrid. Sumando dos diplomados Curso de fisioterapia conservadora e invasiva del síndrome del dolor miofascial y Electrólisis Terapéutica en esa misma Universidad. Tomando también el Diplomado de Trastornos Cervicocraneomandibulares por la Universidad Andrés Bello de Chile. ",
      "Al igual que otro Diplomado en Fisioterapia Deportiva e Experto en Tendinopatia por otra escuela formativa en Madrid. Teniendo la oportunidad de practicar en el Hospital de Fuenlabrada (Área de Fisioterapia) y en la Unidad del dolor Quirón salud, Hospital Alcorcón Sur en Madrid, España.",
    ],
    // TODO: cambia por el nombre completo del fisio.
    signatureName: "Orlando · El Fisio Orlando",
    signatureMeta: "Fisioterapeuta · Céd. Prof. 11725593",
  },

  // ── PREGUNTAS FRECUENTES ─────────────────────────────────────
  faq: {
    title: "Preguntas",
    titleAccent: "frecuentes",
    sideCard: {
      title: "¿Quieres empezar tu recuperación?",
      text: "Escríbeme por WhatsApp y te oriento sobre el programa o la valoración.",
      cta: { label: "Agenda tu valoración", href: "#agenda" },
    },
    items: [
      {
        question: "¿Necesito un programa guiado o una consulta online?",
        answer:
          "Si ya sabes tu lesión y quieres avanzar desde casa, elige un programa guiado. Si tienes dolor o no sabes qué hacer, agenda una consulta de valoración.",
      },
      {
        question: "¿Qué incluyen los programas guiados?",
        answer:
          "Ejercicios y progresión clara por fases para tu lesión específica. Sabes exactamente qué hacer y cuándo avanzar, con seguimiento desde casa.",
      },
      {
        question: "Programa 1 — Esguince de tobillo (grado 1 y 2): ¿qué logro?",
        answer:
          "Recuperas movilidad, fuerza y estabilidad paso a paso, reduces el dolor y vuelves a caminar con seguridad.",
      },
      {
        question: "Programa 2 — Después de quitar la bota: ¿para qué sirve?",
        answer:
          "Guía paso a paso para volver a pisar: de la rigidez al apoyo seguro, recuperando fuerza y confianza sin miedo.",
      },
      {
        question: "¿Este contenido es para mí?",
        answer:
          "Es para ti si tienes diagnóstico, puedes moverte y quieres una guía clara. No es para ti si tienes dolor severo sin diagnóstico, sospecha de fractura o necesitas atención inmediata.",
      },
      {
        question: "¿Cómo agendo mi valoración?",
        answer:
          "Escríbeme por WhatsApp con el botón de 'Agenda tu valoración' y coordinamos tu evaluación.",
      },
    ],
  },

  // ── MODALIDAD / UBICACIÓN ────────────────────────────────────
  location: {
    eyebrow: "MODALIDAD",
    title: "Fisioterapia",
    titleAccent: "presencial",
    subtitle:
      "En caso que prefieras la atención presencial, ofrezco consultas en mi consultorio ubicado en San luis potosi.",
    // TODO: si ofrece consultorio físico, reemplaza por el embed real de Google Maps
    // (Google Maps → Compartir → Insertar un mapa → copia el src del iframe) y la dirección.
    mapEmbedUrl: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d12429.57224941316!2d-101.01267053084239!3d22.151357115326142!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x842a990397fb9c4f%3A0xe42920ed8f5fea20!2sOSTON%20Fisioterapia!5e0!3m2!1ses!2smx!4v1781236098510!5m2!1ses!2smx",
    directionsUrl: "https://maps.app.goo.gl/bZL1kLGkfBjkwR4Z9",
    addressShort: "Atención presencial en San Luis Potosí",
    city: "San Luis Potosí",
    region: "San Luis Potosí",
    country: "MX",
  },

  socialLinks: {
    title: "Mis redes sociales",
    instagram: "https://www.instagram.com/elfisioorlando",
    tiktok: "https://www.tiktok.com/@elfisioorlando",
    youtube: "https://www.youtube.com/@elfisioorlando",
  },

  // ── BANNER CTA FINAL ─────────────────────────────────────────
  ctaBanner: {
    title: "¿Listo para recuperar",
    titleAccent: "tu movilidad?",
    text: "Empieza hoy con un plan claro paso a paso. Programas guiados y fisioterapia online para tu lesión, con progresión segura.",
    cta: { label: "Agendar por WhatsApp", href: "#agenda" },
  },

  // ── DATOS PROFESIONALES / INFORMACIÓN ───────────────────────
  practice: {
    eyebrow: "INFORMACIÓN PROFESIONAL",
    title: "Atención profesional y guiada",
    consultTitle: "Cómo trabajamos",
    contactRows: [
      {
        icon: "MessageCircle",
        label: "WHATSAPP",
        value: "Escríbeme para empezar tu recuperación",
      },
      {
        icon: "Smartphone",
        label: "MODALIDAD",
        value: "Online · programas guiados paso a paso",
      },
      {
        icon: "Calendar",
        label: "SEGUIMIENTO",
        value: "Ajustes por fases según tu evolución real",
      },
    ],
    professionalTitle: "Datos profesionales",
    professionalFields: [
      { label: "PROFESIÓN", value: "Fisioterapeuta" },
      { label: "CÉDULA PROFESIONAL", value: "11725593" },
    ],
    medicalNoticeTitle: "Aviso importante",
    medicalNotice:
      "Los programas guiados son para personas con diagnóstico que pueden moverse y buscan una guía clara. No sustituyen una valoración presencial ni la atención de urgencia. Si tienes dolor severo sin diagnóstico, sospecha de fractura o necesitas atención inmediata, acude con un profesional de salud.",
  },

  // ── PIE DE PÁGINA ────────────────────────────────────────────
  footer: {
    blurb:
      "Fisio Orlando — Fisioterapeuta. Programas guiados y fisioterapia online para recuperar movilidad, fuerza y estabilidad tras esguince, lesión de rodilla o espalda.",
    credentialLines: [
      "Fisioterapeuta · Céd. Prof. 11725593",
    ],
    linksTitle: "ENLACES",
    links: [
      { label: "Programas", href: "#programas" },
      { label: "Sobre mí", href: "#sobre-mi" },
      { label: "Proceso", href: "#proceso" },
      { label: "Preguntas frecuentes", href: "#preguntas" },
      { label: "Información", href: "#consultorio" },
    ],
    contactTitle: "CONTACTO",
    complianceTitle: "Aviso",
    compliance:
      "Información con fines orientativos dirigida a personas con diagnóstico. No sustituye la valoración ni el tratamiento presencial. Ante dolor severo, sospecha de fractura o urgencia, acude a un profesional de salud. Los resultados pueden variar según cada persona y lesión.",
    copyright:
      "© {year} Fisio Orlando. Todos los derechos reservados.",
  },
};

export default site;
