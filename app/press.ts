// ============================================================
// <build 101> — prensa (fuente única de verdad)
// Alimenta /prensa, la franja de la landing, el schema (subjectOf) y
// /llms.txt. Para sumar una nota: agregá un objeto acá y su imagen 16:9
// (1200×675, webp) en public/prensa/. Los titulares van textuales: son citas.
// `en` es la traducción para /en/press, que muestra el titular original abajo.
// ============================================================

import { TEAM } from "./event";
import type { Lang } from "./i18n";

export type PressItem = {
  key: string;
  outlet: string;
  /** sección del medio o formato ("crónica"), en minúsculas */
  kind: string;
  title: string;
  dek?: string;
  en: { kind: string; title: string; dek?: string };
  author?: string;
  url: string;
  /** fecha de publicación (YYYY-MM-DD) */
  date: string;
  image: string;
  /** las fichas institucionales se describen como WebPage en el schema */
  schemaType?: "NewsArticle" | "WebPage";
  /** el link es un video: la tarjeta dice "ver en" en vez de "leer en" */
  video?: boolean;
  /** el medio también coorganizó build 101 (se marca para ser transparentes) */
  coorg?: boolean;
  /** la nota es sobre un proyecto puntual de build 101, no sobre el evento */
  project?: string;
  /** se muestra antes de las demás notas, también en la portada */
  pinned?: boolean;
};

const PRESS_ITEMS: readonly PressItem[] = [
  {
    key: "vtv",
    outlet: "VTV Noticias",
    kind: "columna de ciencias",
    title: "Estudiantes uruguayos crean app que detecta estafas telefónicas en tiempo real",
    dek: "La columna de ciencias del noticiero presenta Kauto, ganadora de la hackathon entre más de 30 propuestas: analiza la llamada mientras está en curso y alerta a los familiares de la posible víctima.",
    en: {
      kind: "science segment",
      title: "Uruguayan students create an app that detects phone scams in real time",
      dek: "The newscast's science segment features Kauto, which won the hackathon out of more than 30 entries: it analyzes the call as it happens and alerts the potential victim's family.",
    },
    url: "https://www.youtube.com/watch?v=P7UzwMhTVNE",
    date: "2026-11-24",
    image: "/prensa/vtv.webp",
    video: true,
    project: "Kauto",
  },
  {
    // El link abre en la entrevista: el resto del programa es otro tema.
    key: "malditosoptimistas",
    outlet: "Malditos Optimistas",
    kind: "entrevista",
    title:
      "KAUTO, LA APP QUE DETECTA ESTAFAS TELEFÓNICAS Y ENTREVISTA A SILVIA TORRES CARBONELL",
    dek: "Bruno Colo cuenta en el programa argentino cómo Kauto surgió de una hackathon, cómo detecta una estafa durante la llamada y sus planes para Uruguay y Argentina.",
    en: {
      kind: "interview",
      title: "Kauto, the app that detects phone scams, and an interview with Silvia Torres Carbonell",
      dek: "On the Argentine show, Bruno Colo explains how Kauto came out of a hackathon, how it spots a scam mid-call, and the team's plans for Uruguay and Argentina.",
    },
    url: "https://www.youtube.com/watch?v=lvjT1SJGJyA&t=222s",
    date: "2026-11-13",
    image: "/prensa/malditosoptimistas.webp",
    video: true,
    project: "Kauto",
  },
  {
    // El video es el programa completo y su título habla de otro tema: va el
    // titular con el que Kauto lista la entrevista, y el link abre en el bloque.
    key: "radaria",
    outlet: "El Observador",
    kind: "radar ia",
    title: "Una app que te avisa cuando una llamada es una estafa? Probamos Kauto en vivo",
    dek: "Bruno Colo y Pedro Morga cuentan en Radar IA su primer puesto en build 101 y el origen de Kauto, y muestran en vivo cómo detecta una llamada sospechosa.",
    en: {
      kind: "radar ia",
      title: "An app that warns you when a call is a scam? We tried Kauto live",
      dek: "On Radar IA, Bruno Colo and Pedro Morga talk about winning build 101 and how Kauto began, and show live how it detects a suspicious call.",
    },
    url: "https://www.youtube.com/watch?v=b11dCW8sURg&t=3740s",
    date: "2026-11-10",
    image: "/prensa/radaria.webp",
    video: true,
    project: "Kauto",
  },
  {
    key: "teledoce",
    outlet: "Teledoce",
    kind: "desayunos informales",
    title: '"Kauto": aplicación para reconocer estafas telefónicas',
    dek: "Bruno Colo y Pedro Morga presentan Kauto en Desayunos Informales y conversan sobre la aplicación que desarrollaron junto a Matías Moser para detectar estafas telefónicas.",
    en: {
      kind: "desayunos informales",
      title: "“Kauto”: an app for recognizing phone scams",
      dek: "Bruno Colo and Pedro Morga present Kauto on Desayunos Informales and discuss the app they developed with Matías Moser to detect phone scams.",
    },
    url: "https://www.teledoce.com/programas/desayunos-informales/primera-manana/kauto-aplicacion-para-reconocer-estafas-telefonicas/",
    date: "2026-11-09",
    image: "/prensa/teledoce.webp",
    project: "Kauto",
  },
  {
    key: "eledeve",
    outlet: "Eledeve",
    kind: "nota generada por IA",
    title:
      "Kauto, la app uruguaya que detecta el cuento del tío mientras pasa y avisa a la familia",
    dek: "Una publicación argentina repasa el origen de Kauto en build 101, su funcionamiento y los próximos pasos del proyecto, a partir de entrevistas y notas publicadas en Uruguay.",
    en: {
      kind: "AI-generated article",
      title: "Kauto, the Uruguayan app that catches phone scams as they happen and alerts the family",
      dek: "An Argentine outlet looks back at Kauto's origins at build 101, how it works and what's next for the project, drawing on interviews and stories published in Uruguay.",
    },
    url: "https://eledeve.com.ar/kauto-la-app-uruguaya-que-detecta-el-cuento-del-tio-mientras-pasa-y-avisa-a-la/",
    date: "2026-11-07",
    image: "/prensa/eledeve.webp",
    project: "Kauto",
  },
  {
    key: "cie-ort",
    outlet: "CIE · Universidad ORT",
    kind: "emprendimientos",
    title: "Kauto",
    dek: "La ficha del Centro de Innovación y Emprendimientos presenta al equipo y su detector de estafas telefónicas, nacido como proyecto ganador de build 101.",
    en: {
      kind: "startups",
      title: "Kauto",
      dek: "The Center for Innovation and Entrepreneurship's profile introduces the team and its phone scam detector, which began as the winning project at build 101.",
    },
    url: "https://cie.ort.edu.uy/emprendimientos/kauto",
    // Fecha de publicación del JSON-LD de la ficha institucional.
    date: "2026-11-06",
    image: "/prensa/cie-ort.webp",
    schemaType: "WebPage",
    project: "Kauto",
  },
  {
    key: "canal5",
    outlet: "Canal 5",
    kind: "entrevista",
    title:
      "Una nueva app busca prevenir estafas: la iniciativa de tres estudiantes uruguayos",
    dek: "El canal público presenta Kauto, una app que ayuda a proteger a las personas mayores de las estafas telefónicas y avisa a su familia en el momento.",
    en: {
      kind: "interview",
      title: "A new app aims to prevent scams: the initiative of three Uruguayan students",
      dek: "Uruguay's public broadcaster features Kauto, an app that helps protect older people from phone scams and alerts their family on the spot.",
    },
    url: "https://www.youtube.com/watch?v=h8NB3U4lgiA",
    date: "2026-11-04",
    image: "/prensa/canal5.webp",
    video: true,
    project: "Kauto",
  },
  {
    key: "enperspectiva",
    outlet: "Radiomundo En Perspectiva",
    kind: "entrevista",
    title:
      "Kauto, la aplicación creada por estudiantes de Ingeniería de la Universidad ORT que identifica en tiempo real si una llamada está asociada a una estafa o no. Con Bruno Colo y Pedro Morga",
    dek: "La herramienta busca alertar, especialmente a los adultos mayores, ante posibles fraudes telefónicos. Sus creadores cuentan cómo surgió la idea y cómo funciona.",
    en: {
      kind: "interview",
      title: "Kauto, the app created by engineering students at Universidad ORT that identifies in real time whether or not a call is linked to a scam. With Bruno Colo and Pedro Morga",
      dek: "The tool aims to warn people, especially older adults, about possible phone fraud. Its creators explain how the idea came about and how it works.",
    },
    url: "https://enperspectiva.uy/en-perspectiva-programa/kauto-la-aplicacion-creada-por-estudiantes-de-ingenieria-de-la-universidad-ort-que-identifica-en-tiempo-real-si-una-llamada-esta-asociada-a-una-estafa-o-no-con-bruno-colo-y-pedro-morga/",
    date: "2026-11-04",
    image: "/prensa/enperspectiva.webp",
    project: "Kauto",
  },
  {
    key: "puntosur",
    outlet: "Punto Sur",
    kind: "tecnología",
    title:
      "Estudiantes de ingeniería desarrollaron una aplicación que detecta estafas telefónicas en tiempo real",
    dek: "A partir de la entrevista en En Perspectiva, Punto Sur presenta Kauto y su propuesta de advertir sobre posibles fraudes durante una llamada, con especial atención a los adultos mayores.",
    en: {
      kind: "technology",
      title: "Engineering students developed an app that detects phone scams in real time",
      dek: "Drawing on the En Perspectiva interview, Punto Sur introduces Kauto and its approach to warning about possible fraud during a call, with a particular focus on older adults.",
    },
    url: "https://puntosur.lat/noticia/estudiantes-de-ingenieria-desarrollaron-una-aplicacion-que-detecta-estafas-telefonicas-en-tiempo-real-8982-n5b6",
    date: "2026-11-04",
    image: "/prensa/puntosur.webp",
    project: "Kauto",
  },
  {
    key: "radaria-build101",
    outlet: "El Observador",
    kind: "radar ia",
    title: "HACKATÓN de IA en URUGUAY: qué proyectos GANARON en BUILD 101",
    dek: "Ramiro Martínez y Bruno Ramos, coorganizadores de build 101, cuentan en Radar IA cómo fue reunir a más de 300 inscriptos y 33 equipos para desarrollar soluciones reales con IA en un fin de semana.",
    en: {
      kind: "radar ia",
      title: "AI HACKATHON in URUGUAY: which projects WON at BUILD 101",
      dek: "On Radar IA, build 101 co-organizers Ramiro Martínez and Bruno Ramos talk about bringing together more than 300 applicants and 33 teams to develop real AI solutions in one weekend.",
    },
    url: "https://www.youtube.com/watch?v=pDa5Il4JTJA",
    date: "2026-11-03",
    image: "/prensa/radaria-build101.webp",
    video: true,
    pinned: true,
  },
  {
    // Publicada con el nombre que la app tuvo en la hackathon: Guardián.
    key: "buenasnoticias",
    outlet: "Buenas Noticias",
    kind: "tecnología",
    title:
      "Estudiantes uruguayos crean una app con IA para detectar estafas y alertar a familiares",
    dek: "Tres estudiantes de la Universidad ORT Uruguay desarrollaron Guardián, una aplicación que analiza llamadas telefónicas en tiempo real, identifica posibles engaños y avisa a familiares. El proyecto ganó la hackatón Build 101 y busca avanzar hacia su validación comercial.",
    author: "Irene",
    en: {
      kind: "technology",
      title: "Uruguayan students create an AI app to detect scams and alert family members",
      dek: "Three students from Universidad ORT Uruguay developed Guardián, an app that analyzes phone calls in real time, identifies possible scams and notifies family members. The project won the Build 101 hackathon and is now working toward commercial validation.",
    },
    url: "https://buenasnoticias.uy/noticia/estudiantes-uruguayos-crean-una-app-con-ia-para-detectar-estafas-y-alertar-a-familiares",
    date: "2026-11-03",
    image: "/prensa/buenasnoticias.webp",
    project: "Kauto",
  },
  {
    key: "subrayado",
    outlet: "Subrayado",
    kind: "sociedad",
    title:
      "Estudiantes desarrollaron una aplicación para prevenir estafas y buscan financiación para que llegue a más personas",
    dek: "Un grupo de estudiantes universitarios desarrolló una aplicación para evitar las estafas telefónicas mientras la llamada está en curso y alerta a la familia de la víctima.",
    en: {
      kind: "society",
      title: "Students developed an app to prevent scams and are seeking funding to reach more people",
      dek: "A group of university students developed an app that stops phone scams while the call is in progress and alerts the victim's family.",
    },
    url: "https://www.subrayado.com.uy/estudiantes-desarrollaron-una-aplicacion-prevenir-estafas-y-buscan-financiacion-que-llegue-mas-personas-n1022492",
    date: "2026-11-02",
    image: "/prensa/subrayado.webp",
    project: "Kauto",
  },
  {
    // "Guardián" no es un error del medio: así se llamó la app en la hackathon;
    // después pasó a ser Kauto.
    key: "elobservador-kauto",
    outlet: "El Observador",
    kind: "ciencia y tecnología",
    title:
      "Estudiantes uruguayos crean una app que avisa a un familiar en tiempo real si la víctima está siendo estafada",
    dek: "Guardián fue la propuesta ganadora entre más de 30 en Build101; fue entrenada con modalidades de estafa conocidas en Uruguay y su equipo ya se presentó a un fondo de la ANII.",
    author: "Juan Pablo De Marco",
    en: {
      kind: "science and technology",
      title: "Uruguayan students create an app that alerts a family member in real time if someone is being scammed",
      dek: "Guardián was the winning entry out of more than 30 at Build101; it was trained on scam tactics known in Uruguay, and its team has already applied for funding from ANII, the national research and innovation agency.",
    },
    url: "https://www.elobservador.com.uy/ciencia-y-tecnologia/estudiantes-uruguayos-crean-una-app-que-avisa-un-familiar-tiempo-real-si-la-victima-esta-siendo-estafada-n6061967",
    date: "2026-10-29",
    image: "/prensa/elobservador-kauto.webp",
    project: "Kauto",
  },
  {
    key: "ort",
    outlet: "Universidad ORT",
    kind: "novedades",
    title: "Crearon una aplicación con IA para prevenir estafas y ganaron una hackatón",
    dek: "Bruno Colo, Pedro Morga y Matías Moser, estudiantes de Ingeniería en Sistemas, obtuvieron el primer premio de Build 101, una hackatón de inteligencia artificial que reunió a 33 equipos para desarrollar soluciones tecnológicas en un fin de semana.",
    en: {
      kind: "news",
      title: "They created an AI app to prevent scams and won a hackathon",
      dek: "Bruno Colo, Pedro Morga and Matías Moser, Systems Engineering students, took first prize at Build 101, an artificial intelligence hackathon that brought together 33 teams to develop technology solutions in one weekend.",
    },
    url: "https://fi.ort.edu.uy/novedades/crearon-una-aplicacion-con-ia-para-prevenir-estafas-y-ganaron-una-hackaton",
    date: "2026-10-26",
    image: "/prensa/ort.webp",
    project: "Kauto",
  },
  {
    key: "uol",
    outlet: "UOL Uruguay",
    kind: "inteligencia artificial",
    title: "Build 101: la hackatón de IA de Uruguay dejó 33 prototipos",
    dek: "UOL retoma la cobertura de El Observador sobre los proyectos de build 101 y analiza las oportunidades de colaboración entre equipos universitarios y empresas.",
    author: "Diego Pereira",
    en: {
      kind: "artificial intelligence",
      title: "Build 101: Uruguay's AI hackathon produced 33 prototypes",
      dek: "UOL picks up El Observador's coverage of the build 101 projects and looks at the opportunities for collaboration between university teams and companies.",
    },
    url: "https://uol.com.uy/build-101-hackaton-ia-uruguay/",
    date: "2026-10-25",
    image: "/prensa/uol.webp",
  },
  {
    key: "um",
    outlet: "Universidad de Montevideo",
    kind: "noticias",
    title:
      "Build 101: 99 participantes, 33 proyectos y un desafío de innovación en la UM",
    dek: "La UM recorre las dos jornadas de construcción, los proyectos ganadores y el apoyo de mentores, jurado y organizaciones que hicieron posible la primera edición.",
    en: {
      kind: "news",
      title: "Build 101: 99 participants, 33 projects and an innovation challenge at UM",
      dek: "UM looks back at the two days of building, the winning projects, and the support from mentors, judges and organizations that made the first edition possible.",
    },
    url: "https://www.um.edu.uy/noticias/build-101-99-participantes-33-proyectos-y-un-desafio-de-innovacion-en-la-um",
    date: "2026-10-23",
    image: "/prensa/um.webp",
    coorg: true,
  },
  {
    key: "theintelligent",
    outlet: "The Intelligent",
    kind: "tecnología",
    title:
      "La hackatón Build 101 impulsa soluciones concretas de inteligencia artificial desde la iniciativa privada en Uruguay",
    dek: "Una mirada a los 33 productos desarrollados durante la hackathon y a las soluciones que los equipos propusieron para problemas cotidianos.",
    author: "Rocío Gutiérrez",
    en: {
      kind: "technology",
      title: "The Build 101 hackathon drives practical AI solutions from Uruguay's private sector",
      dek: "A look at the 33 products developed during the hackathon and the solutions the teams proposed for everyday problems.",
    },
    url: "https://theintelligent.uy/tecnologia/2026/la-hackaton-build-101-impulsa-soluciones-concretas-de-inteligencia-artificial-desde",
    date: "2026-10-23",
    // Foto del evento: el medio bloquea la descarga de su imagen.
    image: "/prensa/theintelligent.webp",
  },
  {
    key: "elobservador",
    outlet: "El Observador",
    kind: "ciencia y tecnología",
    title:
      "De un detector de estafas a un examen que se marca con los ojos: la hackatón que dejó más de 30 emprendimientos uruguayos en un fin de semana",
    dek: "Más de 300 personas se postularon y 99 quedaron seleccionadas para construir, en 48 horas, un producto con inteligencia artificial en el centro.",
    en: {
      kind: "science and technology",
      title: "From a scam detector to an exam you answer with your eyes: the hackathon that produced more than 30 Uruguayan ventures in one weekend",
      dek: "More than 300 people applied and 99 were selected to build, in 48 hours, a product with artificial intelligence at its core.",
    },
    url: "https://www.elobservador.com.uy/ciencia-y-tecnologia/de-un-detector-estafas-un-examen-que-se-marca-los-ojos-la-hackaton-que-dejo-mas-30-emprendimientos-uruguayos-un-fin-semana-n6060966",
    date: "2026-10-20",
    image: "/prensa/elobservador.webp",
  },
  {
    key: "mutuo",
    outlet: "Mutuo",
    kind: "crónica",
    title: "Así fue la Build101. Primera hackatón de IA de Uruguay",
    dek: "Qué pasó en la hackathon de IA más grande de Uruguay: el podio, los números del código, los 33 productos y por qué la coorganizaron desde Mutuo.",
    author: "Guido Iafigliola",
    en: {
      kind: "feature story",
      title: "This was Build101. Uruguay's first AI hackathon",
      dek: "What happened at Uruguay's largest AI hackathon: the podium, the code by the numbers, the 33 products, and why Mutuo co-organized it.",
    },
    url: "https://canalmutuo.com/blog/especiales/build101/",
    date: "2026-10-20",
    image: "/prensa/mutuo.webp",
    coorg: true,
    pinned: true,
  },
  {
    key: "startupjournal",
    outlet: "The Startup Journal",
    kind: "convocatoria",
    title:
      "build 101: la hackathon de IA más grande de Uruguay reunirá a más de 100 jóvenes en Montevideo",
    dek: "La previa del evento: un fin de semana para construir un producto de IA, con equipos de tres, mentorías y un jurado de referentes del ecosistema.",
    en: {
      kind: "announcement",
      title: "build 101: Uruguay's largest AI hackathon will bring together more than 100 young people in Montevideo",
      dek: "The preview: a weekend to build an AI product, with teams of three, mentoring and a panel of leading figures from the ecosystem.",
    },
    url: "https://www.startupjournal.io/article/build-101-hackathon-ia-montevideo-fium-100-jovenes",
    date: "2026-10-11",
    image: "/prensa/startupjournal.webp",
  },
];

/** Las notas fijadas van primero; las demás conservan su orden. */
export const PRESS: readonly PressItem[] = [...PRESS_ITEMS].sort(
  (a, b) => Number(Boolean(b.pinned)) - Number(Boolean(a.pinned)),
);

/** Contacto para medios. */
export const PRESS_EMAIL = TEAM[2].email;

/** Lo que se traduce de cada nota, en el idioma de la página. */
export const pressText = (p: PressItem, lang: Lang) => (lang === "en" ? p.en : p);

const MONTHS = {
  es: ["ene", "feb", "mar", "abr", "may", "jun", "jul", "ago", "sep", "oct", "nov", "dic"],
  en: ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"],
};

/** "2026-10-20" → "20 oct 2026" · "Oct 20, 2026" (sin Date: no depende del huso horario). */
export function formatPressDate(iso: string, lang: Lang) {
  const [y, m, d] = iso.split("-").map(Number);
  const month = MONTHS[lang][m - 1];
  return lang === "en" ? `${month} ${d}, ${y}` : `${d} ${month} ${y}`;
}
