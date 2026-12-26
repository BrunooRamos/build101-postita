import { GlyphField } from "./GlyphField";
import { Reveal } from "./Reveal";
import { APPLY_OPEN, TEAMS_TOTAL } from "../event";
import type { Lang } from "../i18n";

type Step = { t: string; d: string };

const COPY = {
  es: {
    eyebrow: "el evento",
    title: ["no alcanza con usar IA.", "construí un producto de IA."],
    lede: "Un fin de semana presencial construyendo en la vanguardia de la tecnología: de una idea a un producto de IA funcionando.",
    glyph: "IA",
    glyphLabel: "IA, escrito con ceros y unos",
    steps: (APPLY_OPEN
      ? [
          { t: "armá tu equipo", d: "Equipos de 3. Si todavía te faltan compañeros, podés inscribirte igual." },
          { t: "construí un producto de IA", d: "Elegí un problema y llevá una idea a un producto que haga trabajo real." },
          { t: "pitchealo en vivo", d: "Cerrá el fin de semana pitcheando tu producto funcionando frente al jurado." },
        ]
      : [
          { t: "armaron su equipo", d: `${TEAMS_TOTAL} equipos de 3.` },
          { t: "construyeron un producto de IA", d: "De una idea a un producto que hace trabajo real." },
          { t: "lo pitchearon en vivo", d: "Cerraron el domingo con el producto funcionando frente al jurado." },
        ]) satisfies Step[],
  },
  en: {
    eyebrow: "the event",
    title: ["using AI isn't enough.", "build an AI product."],
    lede: "A weekend together, in person, building at the cutting edge of technology: from an idea to a working AI product.",
    glyph: "AI",
    glyphLabel: "AI, written in zeros and ones",
    steps: (APPLY_OPEN
      ? [
          { t: "form your team", d: "Teams of 3. Still missing teammates? You can apply anyway." },
          { t: "build an AI product", d: "Pick a problem and turn an idea into a product that does real work." },
          { t: "pitch it live", d: "Close out the weekend by pitching your working product to the judges." },
        ]
      : [
          { t: "they formed their teams", d: `${TEAMS_TOTAL} teams of 3.` },
          { t: "they built an AI product", d: "From an idea to a product that does real work." },
          { t: "they pitched it live", d: "They closed out Sunday with a working product in front of the judges." },
        ]) satisfies Step[],
  },
};

export function EventSection({ lang }: { lang: Lang }) {
  const c = COPY[lang];
  return (
    <section id="evento" className="section">
      <div className="wrap">
        <Reveal>
          <p className="eyebrow">// {c.eyebrow}</p>
          <div className="event-head">
            <div>
              <h2 className="h2">
                {c.title[0]}
                <br />
                {c.title[1]}
              </h2>
              <p className="lede">{c.lede}</p>
            </div>
            <div className="event-glyph-cell">
              <GlyphField className="event-glyph" lines={[c.glyph]} label={c.glyphLabel} />
            </div>
          </div>
        </Reveal>
        <ol className="steps cells">
          {c.steps.map((s, i) => (
            <li key={s.t}>
              <Reveal className="step">
                <span className="step-n">{`0${i + 1}`}</span>
                <h3 className="h3">{s.t}</h3>
                <p>{s.d}</p>
              </Reveal>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
