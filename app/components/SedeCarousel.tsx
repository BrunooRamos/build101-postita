// Fotos reales de la sede FIUM — interiores y exteriores, en una cinta
// horizontal que se desplaza sola (varias fotos visibles a la vez), sin
// captions: la imagen habla sola. Duotono azul en reposo, color al
// hover/focus (ver globals.css .sedem). La lista se duplica para que el
// loop del marquee sea continuo; la copia va aria-hidden.
import type { Lang } from "../i18n";

const SLIDES = [
  {
    src: "/fium-frontal.webp",
    alt: {
      es: "fachada frontal de la facultad de ingeniería de la universidad de montevideo con gente llegando",
      en: "front of the universidad de montevideo engineering school with people arriving",
    },
  },
  {
    src: "/fium-escalera.webp",
    alt: {
      es: "escalera-tribuna de madera del atrio de fium llena de estudiantes",
      en: "wooden bleacher staircase in the fium atrium, full of students",
    },
  },
  {
    src: "/fium-openspace.webp",
    alt: {
      es: "open space de fium con mesas de trabajo y luz natural",
      en: "fium open space with worktables and natural light",
    },
  },
  {
    src: "/fium-atrio.webp",
    alt: {
      es: "atrio de doble altura de fium visto desde el nivel superior",
      en: "fium's double-height atrium seen from the upper level",
    },
  },
  {
    src: "/fium-lounge.webp",
    alt: {
      es: "lounge de fium con sillones junto a los ventanales",
      en: "fium lounge with armchairs by the windows",
    },
  },
  {
    src: "/fium-fachada.webp",
    alt: {
      es: "fachada de fium al atardecer en el parque tecnológico del latu",
      en: "fium building at sunset in the latu technology park",
    },
  },
  {
    src: "/fium-aerea.webp",
    alt: {
      es: "vista aérea del campus de la universidad de montevideo en el latu",
      en: "aerial view of the universidad de montevideo campus at latu",
    },
  },
];

function Strip({ lang, hidden }: { lang: Lang; hidden?: boolean }) {
  return (
    <div className="sedem-strip" aria-hidden={hidden || undefined}>
      {SLIDES.map((s) => (
        <figure className="sedem-shot" key={s.src}>
          <div className="sede-img">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={s.src}
              alt={hidden ? "" : s.alt[lang]}
              width={1600}
              height={1000}
              loading="lazy"
            />
          </div>
        </figure>
      ))}
    </div>
  );
}

export function SedeCarousel({ lang }: { lang: Lang }) {
  return (
    <div className="sedem" aria-label={lang === "es" ? "fotos de la sede" : "photos of the venue"}>
      <div className="sedem-track">
        <Strip lang={lang} />
        <Strip lang={lang} hidden />
      </div>
    </div>
  );
}
