import { Reveal } from "./Reveal";
import { PixelBlocks, PIXELS_SMALL } from "./PixelBlocks";
import { MENTORS_DESCRIPTION, MENTORS_EMAIL } from "../event";
import type { Lang } from "../i18n";

const COPY = {
  es: {
    eyebrow: "mentores",
    title: ["construir también", "es aprender de otros."],
    ask: "querés ser mentor en la próxima?",
    who: "Bruno coordina las mentorías.",
    write: "escribile a Bruno",
  },
  en: {
    eyebrow: "mentors",
    title: ["building also means", "learning from others."],
    ask: "want to mentor at the next one?",
    who: "Bruno runs the mentoring program.",
    write: "write to Bruno",
  },
};

export function Mentors({ lang }: { lang: Lang }) {
  const c = COPY[lang];
  return (
    <section id="mentores" className="section">
      <div className="wrap people">
        <Reveal className="people-main">
          <p className="eyebrow">// {c.eyebrow}</p>
          <h2 className="h2">
            {c.title[0]}
            <br />
            {c.title[1]}
          </h2>
          <p className="lede">{MENTORS_DESCRIPTION[lang]}</p>
        </Reveal>
        <Reveal className="people-aside">
          <PixelBlocks id="px-mentors" cells={PIXELS_SMALL} cols={4} rows={4} className="aside-pixels" />
          <h3 className="h3">{c.ask}</h3>
          <p>{c.who}</p>
          <a href={`mailto:${MENTORS_EMAIL}`} className="btn btn-ghost btn-block">
            {c.write}{" "}
            <span className="arr" aria-hidden>
              ↗
            </span>
          </a>
        </Reveal>
      </div>
    </section>
  );
}
