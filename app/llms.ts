import {
  AFTERMOVIE,
  APPLY_CLOSED_MESSAGE,
  APPLY_DEADLINE_FULL,
  APPLY_OPEN,
  CANONICAL_URL,
  EVENT_DATES_LONG,
  EVENT_DESCRIPTION,
  MENTORS_DESCRIPTION,
  SCHEDULE,
  SITE_URL,
  SOCIALS,
  TEAM_EMAILS,
  TEAM_SIZE,
  TEAMS_TOTAL,
  VENUE,
  VENUE_ADDRESS,
  jury,
} from "./event";
import { FAQS } from "./faqs";
import { ROUTES, type Lang, type Localized } from "./i18n";
import { TIERS } from "./sponsors";
import { PRESS, formatPressDate, pressText, type PressItem } from "./press";

// /llms.txt y /en/llms.txt — resumen del sitio en markdown para answer engines
// y crawlers de LLMs (convención emergente, https://llmstxt.org). Se genera en
// build desde event.ts + faqs.tsx + sponsors.ts: nunca puede divergir del
// contenido visible.

const url = (route: keyof typeof ROUTES, lang: Lang) => `${SITE_URL}${ROUTES[route][lang]}`;

const HEADINGS = {
  es: {
    facts: "datos clave",
    organizers: "organizan",
    mentors: "mentores",
    jury: "jurado",
    press: "prensa",
    allPress: "todas las notas",
    faq: "preguntas frecuentes",
  },
  en: {
    facts: "key facts",
    organizers: "organized by",
    mentors: "mentors",
    jury: "judges",
    press: "press",
    allPress: "all stories",
    faq: "frequently asked questions",
  },
};

const FACTS: Localized = {
  es: `- qué: la hackathon de IA más grande de uruguay, presencial: se construye un producto de IA durante el fin de semana y se pitchea en vivo frente a un jurado.
- primera edición: ${EVENT_DATES_LONG.es}, con ${TEAMS_TOTAL} equipos. va a haber una próxima edición; las novedades salen primero en redes.
- equipos y proyectos: ${url("teams", "es")}
- alcance: abierta a equipos de todo uruguay; la sede es en montevideo.
- dónde: ${VENUE}, ${VENUE_ADDRESS}, uruguay.
- precio: gratis, con cupos limitados y selección del equipo organizador.
- equipos: ${TEAM_SIZE} personas${APPLY_OPEN ? "; podés inscribir a tu equipo o inscribirte solo y te ayudamos a formar uno." : "."}
- horario: ${SCHEDULE.es.map((d) => `${d.day} de ${d.hours}`).join(" y ")}; no se duerme en la sede.
${
  APPLY_OPEN
    ? `- cierre de inscripción: ${APPLY_DEADLINE_FULL.es} (hora de uruguay).
- inscripción: ${url("apply", "es")}`
    : `- inscripción: ${APPLY_CLOSED_MESSAGE.es}`
}
- sitio oficial: ${CANONICAL_URL} (en inglés: ${url("home", "en")})
- contacto: ${TEAM_EMAILS.join(" · ")}
- redes: ${SOCIALS.map((s) => `${s.label.toLowerCase()} ${s.url}`).join(" · ")}`,
  en: `- what: Uruguay's largest AI hackathon, in person: teams build an AI product over a weekend and pitch it live to a panel of judges.
- first edition: ${EVENT_DATES_LONG.en}, with ${TEAMS_TOTAL} teams. there will be another edition; news goes out on social media first.
- teams and projects: ${url("teams", "en")}
- who it's for: teams from all over Uruguay; the venue is in Montevideo.
- where: ${VENUE}, ${VENUE_ADDRESS}, Uruguay.
- price: free, with limited spots; the organizing team selects participants.
- teams: ${TEAM_SIZE} people${APPLY_OPEN ? "; you can apply with your team, or on your own and we'll help you form one." : "."}
- hours: ${SCHEDULE.en.map((d) => `${d.day}, ${d.hours}`).join(" and ")}; no sleeping at the venue.
${
  APPLY_OPEN
    ? `- application deadline: ${APPLY_DEADLINE_FULL.en}.
- apply: ${url("apply", "en")}`
    : `- applications: ${APPLY_CLOSED_MESSAGE.en}`
}
- official site: ${url("home", "en")} (in Spanish: ${CANONICAL_URL})
- contact: ${TEAM_EMAILS.join(" · ")}
- social media: ${SOCIALS.map((s) => `${s.label} ${s.url}`).join(" · ")}`,
};

// Los titulares son citas: en inglés va el original con la traducción al lado.
const headline = (p: PressItem, lang: Lang) =>
  lang === "es" ? `"${p.title}"` : `"${p.title}" (in Spanish: "${pressText(p, lang).title}")`;

export function llmsText(lang: Lang) {
  const h = HEADINGS[lang];
  return `# build 101

> ${EVENT_DESCRIPTION[lang]}

## ${h.facts}

${FACTS[lang]}

## ${h.organizers}

- build 101 (${CANONICAL_URL})
- Universidad de Montevideo · Facultad de Ingeniería (FIUM) (https://um.edu.uy)
- MÜTÜÖ (https://canalmutuo.com)

## ${h.mentors}

${MENTORS_DESCRIPTION[lang]}

## ${h.jury}

${jury(lang).map((j) => `- ${j.name}: ${j.role}${j.note ? ` · ${j.note}` : ""}`).join("\n")}

## after movie

- ${CANONICAL_URL}${AFTERMOVIE.src.slice(1)} (2:14)

## ${h.press}

${PRESS.map((p) => `- ${p.outlet} (${formatPressDate(p.date, lang)}): ${headline(p, lang)} ${p.url}`).join("\n")}
- ${h.allPress}: ${url("press", lang)}

## sponsors

${TIERS.map(
  (t) =>
    `### ${t.label[lang]}\n\n${t.items.map((s) => `- ${s.name}${s.url ? ` (${s.url})` : ""}`).join("\n")}`,
).join("\n\n")}

## ${h.faq}

${FAQS[lang].map((f) => `### ${f.q}\n\n${f.aText}`).join("\n\n")}
`;
}

export const llmsResponse = (lang: Lang) =>
  new Response(llmsText(lang), { headers: { "Content-Type": "text/plain; charset=utf-8" } });
