import { Reveal } from "./Reveal";
import { LinkedInIcon } from "./Founders";
import { PixelBlocks, PIXELS_SMALL } from "./PixelBlocks";
import { jury } from "../event";
import type { Lang } from "../i18n";

const COPY = {
  es: {
    eyebrow: "jurado",
    title: ["evaluado por referentes", "de la industria."],
    aside: ["Fundadores, inversores y líderes de producto", "vieron cada pitch y cada producto funcionando."],
    photo: "foto de",
    on: "en",
  },
  en: {
    eyebrow: "judges",
    title: ["judged by", "industry leaders."],
    aside: ["Founders, investors and product leaders", "saw every pitch and every product running."],
    photo: "photo of",
    on: "on",
  },
};

// Mismas celdas que el equipo (Founders.tsx): foto en halftone, datos en mono
// y, al pasar el mouse o con foco, la celda sube y se enciende mientras las
// demás se atenúan. Son 12: llenan la grilla justa de a 4, 3 o 2 por fila.
export function Jury({ lang }: { lang: Lang }) {
  const c = COPY[lang];
  return (
    <section id="jurado" className="section section-rule">
      <div className="wrap">
        <Reveal className="founders-head">
          <div>
            <p className="eyebrow">// {c.eyebrow}</p>
            <h2 className="h2">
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
          <ul className="team jury">
            {jury(lang).map((p, i) => (
              <li key={p.key} className="member">
                <div className="member-photo halftone">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={p.photo} alt={`${c.photo} ${p.name}`} width={360} height={360} loading="lazy" />
                  <PixelBlocks id={`px-jury-${i}`} cells={PIXELS_SMALL} cols={4} rows={4} className="member-pixels" />
                </div>
                <div className="member-id">
                  <div className="member-top">
                    <div>
                      <p className="member-name">{p.name}</p>
                      <p className="member-role">{p.role}</p>
                    </div>
                    {p.linkedin ? (
                      <a
                        className="member-link"
                        href={p.linkedin}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`${p.name} ${c.on} LinkedIn`}
                      >
                        <LinkedInIcon />
                      </a>
                    ) : null}
                  </div>
                  {p.note ? <p className="member-orgs">{p.note}</p> : null}
                </div>
              </li>
            ))}
          </ul>
        </Reveal>
      </div>
    </section>
  );
}
