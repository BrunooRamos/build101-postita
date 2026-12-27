import Link from "next/link";
import { Reveal } from "./Reveal";
import { PixelBlocks, PIXELS_SMALL } from "./PixelBlocks";
import { ROUTES, type Lang } from "../i18n";
import { PRESS, formatPressDate, pressText, type PressItem } from "../press";

const COPY = {
  es: {
    project: "proyecto de build 101",
    coorg: "coorganizador de build 101",
    watch: "ver en",
    read: "leer en",
    source: "",
    eyebrow: "en los medios",
    title: "prensa.",
    all: "ver toda la prensa",
  },
  en: {
    project: "build 101 project",
    coorg: "build 101 co-organizer",
    watch: "watch on",
    read: "read on",
    source: " · in Spanish",
    eyebrow: "in the media",
    title: "press.",
    all: "see all press",
  },
};

// Notas de prensa en celdas que comparten borde: el preview de la nota en
// halftone (pasa a color y se prenden los pixeles al seleccionarla), medio,
// fecha y titular. `full` (en /prensa) suma la bajada. Toda la celda es el
// link a la nota. En inglés el titular va traducido y `full` muestra abajo el
// original, que es la cita.
export function PressCards({ lang, full = false, limit }: { lang: Lang; full?: boolean; limit?: number }) {
  return (
    <ul className={`press cells ${full ? "press-full" : ""}`}>
      {PRESS.slice(0, limit).map((p) => (
        <li key={p.key}>
          <PressCard lang={lang} item={p} full={full} />
        </li>
      ))}
    </ul>
  );
}

function PressCard({ lang, item: p, full }: { lang: Lang; item: PressItem; full: boolean }) {
  const c = COPY[lang];
  const { kind, title, dek } = pressText(p, lang);
  return (
    <a className="press-card" href={p.url} target="_blank" rel="noopener noreferrer">
      <div className="press-photo halftone">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={p.image} alt="" width={1200} height={675} loading="lazy" />
        <PixelBlocks id={`px-press-${p.key}`} cells={PIXELS_SMALL} cols={4} rows={4} className="press-pixels" />
      </div>
      <div className="press-body">
        <p className="label press-meta">
          <span className="label-strong">{p.outlet}</span> · {kind} ·{" "}
          <time dateTime={p.date}>{formatPressDate(p.date, lang)}</time>
        </p>
        <h3 className="press-title">{title}</h3>
        {full && title !== p.title ? (
          <p className="press-original" lang="es">
            “{p.title.replace(/"/g, "'")}”
          </p>
        ) : null}
        {full && dek ? <p className="press-dek">{dek}</p> : null}
        {p.coorg || p.project ? (
          <span className="press-badges">
            {p.project ? <span className="badge">{c.project} · {p.project}</span> : null}
            {p.coorg ? <span className="badge">{c.coorg}</span> : null}
          </span>
        ) : null}
        <span className="press-cta label">
          {p.video ? c.watch : c.read} {p.outlet}
          {c.source} <span className="arr">↗</span>
        </span>
      </div>
    </a>
  );
}

/** Franja de la landing: notas fijadas y más nuevas (una fila) y el link a /prensa. */
export function PressSection({ lang }: { lang: Lang }) {
  const c = COPY[lang];
  return (
    <section id="prensa" className="section">
      <div className="wrap">
        <Reveal className="press-head">
          <div>
            <p className="eyebrow">// {c.eyebrow}</p>
            <h2 className="h2">{c.title}</h2>
          </div>
          <Link href={ROUTES.press[lang]} className="btn btn-ghost">
            {c.all} <span className="arr">→</span>
          </Link>
        </Reveal>
        <Reveal>
          <PressCards lang={lang} limit={3} />
        </Reveal>
      </div>
    </section>
  );
}
