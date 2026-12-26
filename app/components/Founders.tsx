import { Reveal } from "./Reveal";
import { PixelBlocks, PIXELS_SMALL } from "./PixelBlocks";
import { TEAM } from "../event";
import type { Lang } from "../i18n";

const COPY = {
  es: {
    eyebrow: "el equipo",
    title: ["no solo organizamos.", "también construimos."],
    aside: ["Somos Ramiro, Bruno y Mateo.", "Construimos productos de IA todos los días."],
    photo: "foto de",
    on: "en",
  },
  en: {
    eyebrow: "the team",
    title: ["we don't just organize.", "we build, too."],
    aside: ["We're Ramiro, Bruno and Mateo.", "We build AI products every day."],
    photo: "photo of",
    on: "on",
  },
};

export function LinkedInIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" aria-hidden focusable="false">
      <path
        fill="currentColor"
        d="M20.45 20.45h-3.55v-5.57c0-1.33-.02-3.04-1.85-3.04-1.85 0-2.14 1.45-2.14 2.94v5.67H9.36V9h3.41v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.46v6.28zM5.34 7.43a2.06 2.06 0 1 1 0-4.12 2.06 2.06 0 0 1 0 4.12zM7.12 20.45H3.56V9h3.56v11.45zM22.22 0H1.77C.79 0 0 .77 0 1.73v20.54C0 23.23.79 24 1.77 24h20.45c.98 0 1.78-.77 1.78-1.73V1.73C24 .77 23.2 0 22.22 0z"
      />
    </svg>
  );
}

// Los tres, siempre visibles: una celda por persona (grilla de hairlines),
// foto en halftone y datos en mono. Al pasar el mouse (o con foco) la celda
// sube y se enciende; las otras dos se atenúan. Todo en CSS (:hover,
// :focus-within y :has), sin estado.
export function Founders({ lang }: { lang: Lang }) {
  const c = COPY[lang];
  return (
    <section id="equipo" className="section section-compact">
      <div className="wrap">
        <Reveal className="founders-head">
          <div>
            <p className="eyebrow">// {c.eyebrow}</p>
            <h2 className="h2 h2-sm">
              {c.title[0]}
              <br />
              {c.title[1]}
            </h2>
          </div>
          <p className="founders-aside">
            {c.aside[0]}
            <br />
            {c.aside[1]}
          </p>
        </Reveal>

        <Reveal>
          <ul className="team">
            {TEAM.map((p, i) => (
              <li key={p.key} className="member">
                <div className="member-photo halftone">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={p.photo} alt={`${c.photo} ${p.name}`} width={360} height={360} loading="lazy" />
                  <PixelBlocks id={`px-team-${i}`} cells={PIXELS_SMALL} cols={4} rows={4} className="member-pixels" />
                </div>
                <div className="member-id">
                  <div className="member-top">
                    <div>
                      <p className="member-name">{p.name}</p>
                      <p className="member-role">{p.role}</p>
                    </div>
                    <a
                      className="member-link"
                      href={p.linkedin}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`${p.name} ${c.on} LinkedIn`}
                    >
                      <LinkedInIcon />
                    </a>
                  </div>
                  <p className="member-orgs">
                    {/* como en LinkedIn: primero dónde trabaja, después dónde estudia */}
                    {p.work.detail} · {p.work.name}
                    <br />
                    {p.school.detail} · {p.school.name}
                  </p>
                </div>
              </li>
            ))}
          </ul>
        </Reveal>
      </div>
    </section>
  );
}
