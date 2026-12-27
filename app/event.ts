// ============================================================
// <build 101> — datos del evento (fuente única de verdad)
// Editá acá y se actualiza en toda la landing, el schema y /llms.txt.
// Lo que se lee va en los dos idiomas: { es, en }.
// ============================================================

import type { Lang, Localized } from "./i18n";

/** Identidad pública del sitio. */
export const SITE_NAME = "build 101";
export const SITE_URL = "https://build101.dev";
export const CANONICAL_URL = `${SITE_URL}/`;
/** Imagen del preview del link, una por idioma (public/). Salen de
 *  scripts/og/card.html. */
export const OG_IMAGE_URL: Localized = {
  es: `${SITE_URL}/opengraph-image.jpg`,
  en: `${SITE_URL}/opengraph-image-en.jpg`,
};
export const OG_IMAGE_ALT: Localized = {
  es: "build 101: la hackathon de IA más grande de Uruguay. Construimos lo que viene, en un fin de semana. 17 y 18 de octubre de 2026, 33 equipos, Montevideo. build101.dev",
  en: "build 101: Uruguay's largest AI hackathon. We build what's next, in one weekend. October 17–18, 2026, 33 teams, Montevideo. build101.dev",
};
// el logo de marca es el avatar "b_" que renderiza la ruta /icon en build.
export const LOGO_URL = `${SITE_URL}/icon`;

/** Metadata principal para buscadores (~155 caracteres, sin cortes en SERP).
 *  El título trae los dos términos que se buscan — "hackathon uruguay" y
 *  "hackathon montevideo" — más el año. */
export const SEO_TITLE: Localized = {
  es: "build 101: la hackathon de IA más grande de uruguay | montevideo 2026",
  en: "build 101: Uruguay's largest AI hackathon | Montevideo 2026",
};
export const SEO_DESCRIPTION: Localized = {
  es: "build 101 es la hackathon de IA más grande de uruguay. la primera edición fue el 17 y 18 de octubre de 2026 en montevideo: 33 equipos construyeron un producto de IA y lo pitchearon en vivo.",
  en: "build 101 is Uruguay's largest AI hackathon. The first edition took place on October 17–18, 2026 in Montevideo: 33 teams built an AI product and pitched it live.",
};

/** Descripción larga para datos estructurados (Event) y answer engines. */
export const EVENT_DESCRIPTION: Localized = {
  es: "build 101 es una hackathon gratuita y presencial en uruguay. en su primera edición, el 17 y 18 de octubre de 2026 en la universidad de montevideo · fium, latu, montevideo, 33 equipos de 3 personas construyeron un producto de inteligencia artificial y lo pitchearon en vivo frente a un jurado.",
  en: "build 101 is a free, in-person hackathon in Uruguay. At its first edition, on October 17–18, 2026 at Universidad de Montevideo · FIUM, LATU, Montevideo, 33 teams of 3 built an artificial intelligence product and pitched it live to a panel of judges.",
};

/** Acompañamiento a los equipos, compartido por la landing y /llms.txt. */
export const MENTORS_DESCRIPTION: Localized = {
  es: "Durante el fin de semana, los equipos contaron con mentores para intercambiar ideas, resolver dudas y avanzar con sus proyectos.",
  en: "Throughout the weekend, teams had mentors on hand to bounce ideas off, get unstuck and move their projects forward.",
};

/** Última actualización de contenido del sitio (bumpeala con cada anuncio real:
 *  consigna, mentores, jurado, sponsors, cronograma, prensa). Alimenta sitemap y schema. */
export const CONTENT_UPDATED_ISO = "2026-12-26T12:00:00-03:00";

/** After movie (public/aftermovie): H.264 + faststart, 2:14. Alimenta el
 *  player del recap, el schema (VideoObject) y /llms.txt. */
export const AFTERMOVIE = {
  src: "/aftermovie/build101-aftermovie.mp4",
  poster: "/aftermovie/poster.webp",
  duration: "PT2M14S",
  uploadDate: "2026-11-06",
} as const;

/** ¿Están abiertas las inscripciones?
 *  En `false` la landing no linkea al formulario: los CTAs, la terminal, el FAQ,
 *  el schema y /llms.txt anuncian el cierre, y /api/inscripcion rechaza
 *  envíos. */
export const APPLY_OPEN: boolean = false;

// Copy del cierre — un solo lugar para editar el anuncio.
export const APPLY_CLOSED_LABEL: Localized = { es: "inscripciones cerradas", en: "applications closed" };
export const APPLY_CLOSED_MESSAGE: Localized = {
  es: "Las inscripciones están cerradas. Gracias por el interés en build 101.",
  en: "Applications are closed. Thanks for your interest in build 101.",
};

/** Redes oficiales: se muestran en el footer y alimentan schema.org sameAs
 *  (consolidan la entidad build 101). */
export const SOCIALS = [
  { key: "instagram", label: "Instagram", handle: "@build101_", url: "https://www.instagram.com/build101_/" },
  { key: "linkedin", label: "LinkedIn", handle: "build 101", url: "https://www.linkedin.com/company/build101/" },
] as const;
export const SOCIAL_PROFILES: string[] = SOCIALS.map((s) => s.url);

/** Sede. La edición la hace la Facultad de Ingeniería (FIUM) en su edificio del
 *  LATU. NOTA: estos valores alimentan schema.org Place/PostalAddress. */
export const VENUE = "Universidad de Montevideo · FIUM, LATU";
export const VENUE_SHORT = "FIUM · LATU";
export const VENUE_ADDRESS =
  "Av. Dra. María Luisa Saldún de Rodríguez 2097, Montevideo";
export const VENUE_REGION = "Montevideo";
export const VENUE_POSTAL_CODE = "11500";
/** Sede FIUM en el Parque Tecnológico del LATU.
 *  TODO(build101): verificar el pin exacto del edificio. */
export const VENUE_GEO = { lat: -34.889, lng: -56.126 };
export const VENUE_MAPS =
  "https://www.google.com/maps/search/?api=1&query=Facultad+de+Ingeniería+Universidad+de+Montevideo+FIUM";

/** Fechas (17 y 18 de octubre de 2026, sábado y domingo). */
export const EVENT_DATES: Localized = { es: "17 y 18 oct 2026", en: "Oct 17–18, 2026" };
export const EVENT_DATES_LONG: Localized = {
  es: "sábado 17 y domingo 18 de octubre de 2026",
  en: "Saturday, October 17 and Sunday, October 18, 2026",
};
export const EVENT_START_DATE = "2026-10-17";

/** Apertura del sábado y cierre del domingo (16:00, con margen). */
export const EVENT_KICKOFF_ISO = "2026-10-17T09:00:00-03:00";
export const EVENT_END_ISO = "2026-10-18T16:00:00-03:00";
/** Cierre de código del domingo: fin de la ventana de /wrapped (totales,
 *  "a último minuto"); lo que se commiteó después no cuenta. El script de
 *  ingesta lo lee de acá y se puede pisar en cada corrida con
 *  `CIERRE=HH:MM npm run metrics`. */
export const CODE_FREEZE_ISO = "2026-10-18T11:00:00-03:00";

/** Horario de la sede (no se pernocta: la sede cierra de noche). */
export const SCHEDULE: Localized<{ day: string; hours: string; note: string }[]> = {
  es: [
    { day: "sábado 17", hours: "09:00 a 21:00", note: "Nos encontramos, arrancamos y construimos." },
    { day: "domingo 18", hours: "09:00 a 16:00", note: "Retomamos, pitcheamos los productos y cerramos." },
  ],
  en: [
    { day: "Saturday 17", hours: "9 AM to 9 PM", note: "We meet, kick off and build." },
    { day: "Sunday 18", hours: "9 AM to 4 PM", note: "We pick it back up, pitch the products and wrap." },
  ],
};

/** Inscripciones: cierre. */
export const APPLY_DEADLINE_ISO = "2026-10-09T23:59:00-03:00";
export const APPLY_DEADLINE: Localized = { es: "9 de octubre", en: "October 9" };
/** Hora de cierre (hora de Uruguay). Mostrarla siempre junto a la fecha. */
export const APPLY_DEADLINE_TIME: Localized = { es: "23:59 hs", en: "11:59 PM (Uruguay time)" };
/** Fecha y hora de cierre, para cualquier texto que hable del límite. */
export const APPLY_DEADLINE_FULL: Localized = {
  es: `${APPLY_DEADLINE.es}, ${APPLY_DEADLINE_TIME.es}`,
  en: `${APPLY_DEADLINE.en}, ${APPLY_DEADLINE_TIME.en}`,
};

/** ¿Se puede enviar una inscripción ahora? `APPLY_OPEN` y además antes del
 *  cierre (se acepta hasta el final del minuto 23:59). La API lo chequea en
 *  cada envío y el formulario al abrirse, así el cierre es automático aunque
 *  nadie cambie `APPLY_OPEN`. Las páginas estáticas (textos de la landing)
 *  siguen dependiendo de `APPLY_OPEN`: pasalo a `false` después del cierre. */
export function isApplyOpen(now = Date.now()) {
  return APPLY_OPEN && now < Date.parse(APPLY_DEADLINE_ISO) + 60_000;
}

/** Formato. */
export const TEAM_SIZE = "3";
/** Equipos que compiten (algunos no compartieron repo). */
export const TEAMS_TOTAL = 33;

/** Organizadores. El orden es el de la landing (participantes · mentores ·
 *  sponsors). Los mails se muestran solo en el footer. */
export const TEAM = [
  {
    key: "ramiro",
    name: "Ramiro",
    role: "Participants Lead",
    area: "participants",
    email: "ramiro@build101.dev",
    linkedin: "https://www.linkedin.com/in/ramiro-colo-martinez/",
    photo: "/team/ramiro.webp",
    school: { name: "Universidad de Montevideo", detail: "Software Engineering", logo: "/team/um.png" },
    work: { name: "OrderEAT", detail: "Product Engineer", logo: "/team/ordereat.jpg" },
  },
  {
    key: "bruno",
    name: "Bruno",
    role: "Mentors Lead",
    area: "mentors",
    email: "bruno@build101.dev",
    linkedin: "https://www.linkedin.com/in/bruno-ramos-um/",
    photo: "/team/bruno.webp",
    school: { name: "Universidad de Montevideo", detail: "Software Engineering", logo: "/team/um.png" },
    work: { name: "Horizon", detail: "AI Product Engineer", logo: "/team/horizon.jpg" },
  },
  {
    key: "mateo",
    name: "Mateo",
    role: "Sponsors Lead",
    area: "sponsors",
    email: "mateo@build101.dev",
    linkedin: "https://www.linkedin.com/in/mateovidalsilva/",
    photo: "/team/mateo.webp",
    school: { name: "Universidad de la República", detail: "Electrical Engineering", logo: "/team/udelar-fing.jpg" },
    work: { name: "nBlock", detail: "Founding Engineer", logo: "/team/nblock.jpg" },
  },
] as const;

export const TEAM_EMAILS = TEAM.map((p) => p.email);

/** Jurado. El orden es a propósito: la grilla va de a 4 (3 en tablet, 2 en
 *  el celular), así que la primera fila es lo que más se ve. Arriba, los
 *  nombres que más pesan para un builder: los founders de PedidosYa y
 *  Nowports, el Centro Nacional de IA y el decano de la casa (FIUM coorganiza).
 *  Después se alternan producto/tech, inversión e IA aplicada, sin dos de la
 *  misma empresa juntos. `role` es el cargo principal y `note` lo que se suma
 *  (ex cargos, angel investor). Fotos: recortes sin fondo de 360×360 en
 *  public/jury/, encuadrados como los de public/team/. */
type Juror = {
  key: string;
  name: string;
  role: string;
  note?: string;
  /** Lo que cambia en inglés. Co-founder, CTO o Angel Investor ya lo están. */
  en?: { role?: string; note?: string };
  linkedin?: string;
};

const JURY: readonly (Juror & { photo: string })[] = (
  [
    {
      key: "ruben",
      name: "Ruben Sosenke",
      role: "Co-founder PedidosYa (ex CTO)",
      note: "Angel Investor",
      linkedin: "https://www.linkedin.com/in/rsosenke/",
    },
    {
      key: "maximiliano",
      name: "Maximiliano Casal",
      role: "Co-founder & CEO Nowports",
      note: "Presidente Endeavor Uruguay · Angel Investor",
      en: { note: "President, Endeavor Uruguay · Angel Investor" },
      linkedin: "https://www.linkedin.com/in/maxicasal/",
    },
    {
      key: "matias",
      name: "Matías Di Martino",
      role: "CSO Instituto Vidart",
      note: "Centro Nacional de IA",
      en: { note: "National AI Center" },
      linkedin: "https://www.linkedin.com/in/j-matias-di-martino-7a6582170/",
    },
    {
      key: "rafael",
      name: "Rafael Sotelo",
      role: "Decano FIUM",
      en: { role: "Dean, FIUM" },
      note: "Universidad de Montevideo",
      linkedin: "https://www.linkedin.com/in/rafael-sotelo/",
    },
    {
      key: "juanjo",
      name: "Juan José Behrend",
      role: "Co-founder & CPTO Akua",
      note: "Angel Investor",
      linkedin: "https://www.linkedin.com/in/juanjosebehrend/",
    },
    {
      key: "federico",
      name: "Federico Gir",
      role: "Co-founder Picante",
      note: "Angel Investor",
      linkedin: "https://www.linkedin.com/in/federicogir/",
    },
    {
      key: "maria",
      name: "María Michelena",
      role: "Co-founder InGenia",
      note: "Angel Investor",
      linkedin: "https://www.linkedin.com/in/mariamichelena/",
    },
    {
      key: "santiago",
      name: "Santiago García da Rosa",
      role: "CTO Lynk Markets",
      note: "ex CTO Nowports",
      linkedin: "https://www.linkedin.com/in/santiago-garc%C3%ADa-da-rosa-3441623a/",
    },
    {
      key: "fernando",
      name: "Fernando Suzacq",
      role: "Co-founder & CEO Pento",
      linkedin: "https://www.linkedin.com/in/fsuzacq/",
    },
    {
      key: "florencia",
      name: "Florencia Polcaro",
      role: "Co-founder & COO BigCheese",
      linkedin: "https://www.linkedin.com/in/florenciapolcaro/",
    },
    {
      key: "ignacio",
      name: "Ignacio Acuña",
      role: "Co-founder & CTO Promtior",
      note: "ex CTO Urudata",
      linkedin: "https://www.linkedin.com/in/ignacioacuna7b88384b/",
    },
    {
      key: "esteban",
      name: "Esteban Salsano",
      role: "CEO odev.tech",
      note: "Angel Investor",
      linkedin: "https://www.linkedin.com/in/esteban-salsano/",
    },
  ] satisfies Juror[]
).map((j) => ({ ...j, photo: `/jury/${j.key}.webp` }));

/** El jurado con cargo y nota en el idioma de la página. */
export const jury = (lang: Lang) => JURY.map((j) => (lang === "en" ? { ...j, ...j.en } : j));

/** Contactos por intención. */
export const PARTICIPANTS_EMAIL = TEAM[0].email;
export const MENTORS_EMAIL = TEAM[1].email;
export const SPONSORS_EMAIL = TEAM[2].email;

/** Contacto principal: donde la UI o el schema muestran un solo mail. */
export const CONTACT_EMAIL = PARTICIPANTS_EMAIL;
