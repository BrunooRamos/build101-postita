import { Reveal } from "./Reveal";
import { SedeCarousel } from "./SedeCarousel";
import { SCHEDULE, VENUE, VENUE_ADDRESS, VENUE_MAPS, EVENT_START_DATE } from "../event";
import type { Lang } from "../i18n";

const COPY = {
  es: { eyebrow: "fechas & lugar", title: "guardate el finde.", date: "17 y 18 de octubre de 2026", directions: "ver cómo llegar" },
  en: { eyebrow: "dates & venue", title: "save the weekend.", date: "October 17–18, 2026", directions: "get directions" },
};

export function Schedule({ lang }: { lang: Lang }) {
  const c = COPY[lang];
  return (
    <section id="cronograma" className="section">
      <div className="wrap">
        <Reveal>
          <p className="eyebrow">// {c.eyebrow}</p>
          <div className="schedule-head">
            <h2 className="h2">{c.title}</h2>
            <time className="schedule-date" dateTime={EVENT_START_DATE}>
              {c.date}
            </time>
          </div>
        </Reveal>

        <div className="days cells">
          {SCHEDULE[lang].map((d) => (
            <Reveal key={d.day} className="day">
              <p className="day-name">{d.day}</p>
              <p className="day-hours">{d.hours}</p>
              <p className="day-note">{d.note}</p>
            </Reveal>
          ))}
        </div>

        <Reveal>
          <SedeCarousel lang={lang} />
        </Reveal>

        <Reveal className="venue">
          <div>
            <p className="venue-name">{VENUE}</p>
            <p className="venue-address">{VENUE_ADDRESS}</p>
          </div>
          <a href={VENUE_MAPS} target="_blank" rel="noopener noreferrer" className="btn btn-ghost">
            {c.directions}{" "}
            <span className="arr" aria-hidden>
              ↗
            </span>
          </a>
        </Reveal>
      </div>
    </section>
  );
}
