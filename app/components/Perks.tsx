import { Reveal } from "./Reveal";
import type { Lang } from "../i18n";

// "qué te llevás": un ticket donde todo viene incluido y el total da $0.
const COPY = {
  es: {
    lines: [
      { item: "entrada", price: "$0" },
      { item: "tools y créditos", price: "incluido" },
      { item: "comida", price: "incluido" },
      { item: "merch", price: "incluido" },
      { item: "premios", price: "para los mejores" },
    ],
    eyebrow: "qué te llevás",
    title: ["vos ponés las ganas.", "nosotros, el resto."],
    lede: "Participar es gratis. Tools, créditos, comida, merch y premios corren por nuestra cuenta.",
    dates: "17—18 oct",
    foot: "cupos limitados",
  },
  en: {
    lines: [
      { item: "entry", price: "$0" },
      { item: "tools & credits", price: "included" },
      { item: "food", price: "included" },
      { item: "merch", price: "included" },
      { item: "prizes", price: "for the best" },
    ],
    eyebrow: "what you get",
    title: ["you bring the drive.", "we bring the rest."],
    lede: "It's free to take part. Tools, credits, food, merch and prizes are on us.",
    dates: "Oct 17–18",
    foot: "limited spots",
  },
};

export function Perks({ lang }: { lang: Lang }) {
  const c = COPY[lang];
  return (
    <section id="beneficios" className="section">
      <div className="wrap receipt-wrap">
        <Reveal className="receipt-copy">
          <p className="eyebrow">// {c.eyebrow}</p>
          <h2 className="h2">
            {c.title[0]}
            <br />
            {c.title[1]}
          </h2>
          <p className="lede">{c.lede}</p>
        </Reveal>
        <Reveal className="receipt">
          <div className="receipt-head">
            <span>build 101</span>
            <span>{c.dates}</span>
          </div>
          <ul className="receipt-lines">
            {c.lines.map((l) => (
              <li key={l.item}>
                <span>{l.item}</span>
                <span className="receipt-dots" aria-hidden />
                <span className="receipt-price">{l.price}</span>
              </li>
            ))}
          </ul>
          <div className="receipt-total">
            <span>total</span>
            <span className="receipt-sum">$0</span>
          </div>
          <p className="receipt-foot">* {c.foot}</p>
        </Reveal>
      </div>
    </section>
  );
}
