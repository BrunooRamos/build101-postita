import type { CSSProperties } from "react";
import { Reveal } from "./Reveal";
import { SPONSORS_EMAIL } from "../event";
import type { Lang } from "../i18n";
import { TIERS, type Sponsor } from "../sponsors";

const COPY = {
  es: {
    eyebrow: "nos acompañan",
    title: "build 101 se construye en equipo.",
    lede: "Organizaciones que hicieron posible la primera edición.",
    ask: "querés ser parte de la próxima edición?",
    talk: "hablá con Mateo ↗",
  },
  en: {
    eyebrow: "our partners",
    title: "building build 101 is a team effort.",
    lede: "The organizations that made the first edition possible.",
    ask: "want to be part of the next edition?",
    talk: "talk to Mateo ↗",
  },
};

function Logo({ s }: { s: Sponsor }) {
  const style = { "--w": `${s.w}px`, "--h": `${s.h}px` } as CSSProperties;
  // eslint-disable-next-line @next/next/no-img-element
  const img = <img src={s.logo} alt={s.name} loading="lazy" className={s.invert ? "invert" : undefined} />;
  return (
    <li className={["sponsor", s.featured && "featured", s.tight && "tight"].filter(Boolean).join(" ")} style={style}>
      {s.url ? (
        <a href={s.url} target="_blank" rel="noopener noreferrer sponsored">
          {img}
        </a>
      ) : (
        img
      )}
    </li>
  );
}

export function Sponsors({ lang }: { lang: Lang }) {
  const c = COPY[lang];
  return (
    <section id="sponsors" className="section">
      <div className="wrap">
        <Reveal>
          <p className="eyebrow">// {c.eyebrow}</p>
          <h2 className="h2">{c.title}</h2>
          <p className="lede">{c.lede}</p>
        </Reveal>

        {TIERS.map((t) => {
          const grid = `sponsor-grid size-${t.size}${t.cols ? ` cols-${t.cols}` : ""}`;
          const featured = t.items.filter((s) => s.featured);
          const fullRow = t.items.filter((s) => s.fullWidth);
          const rest = t.items.filter((s) => !s.featured && !s.fullWidth);
          return (
            <Reveal key={t.key} className="tier">
              <h3 className="tier-tab">{t.label[lang]}</h3>
              {featured.length || fullRow.length ? (
                <div className="sponsor-stack">
                  {featured.length > 0 && (
                    <ul className="sponsor-grid sponsor-featured">
                      {featured.map((s) => (
                        <Logo key={s.name} s={s} />
                      ))}
                    </ul>
                  )}
                  <ul className={grid}>
                    {rest.map((s) => (
                      <Logo key={s.name} s={s} />
                    ))}
                  </ul>
                  {fullRow.length > 0 && (
                    <ul className={`${grid} sponsor-full-row`}>
                      {fullRow.map((s) => (
                        <Logo key={s.name} s={s} />
                      ))}
                    </ul>
                  )}
                </div>
              ) : (
                <ul className={grid}>
                  {t.items.map((s) => (
                    <Logo key={s.name} s={s} />
                  ))}
                </ul>
              )}
            </Reveal>
          );
        })}

        <Reveal className="sponsors-cta">
          <p>{c.ask}</p>
          <a href={`mailto:${SPONSORS_EMAIL}`} className="btn btn-ghost">
            {c.talk}
          </a>
        </Reveal>
      </div>
    </section>
  );
}
