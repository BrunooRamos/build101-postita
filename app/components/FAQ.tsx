import { Reveal } from "./Reveal";
import { FAQS } from "../faqs";
import type { Lang } from "../i18n";

const COPY = {
  es: { eyebrow: "preguntas frecuentes", title: "lo que nos preguntan." },
  en: { eyebrow: "frequently asked questions", title: "what people ask us." },
};

export function FAQ({ lang }: { lang: Lang }) {
  const c = COPY[lang];
  return (
    <section id="faq" className="section">
      <div className="wrap">
        <Reveal>
          <p className="eyebrow">// {c.eyebrow}</p>
          <h2 className="h2">{c.title}</h2>
        </Reveal>

        <Reveal className="faq">
          {FAQS[lang].map((item, i) => (
            // name="faq": acordeón exclusivo nativo, abrir una cierra la anterior
            <details className="faq-item" name="faq" key={item.q} open={i === 0}>
              <summary>
                <span className="faq-n">{String(i + 1).padStart(2, "0")}</span>
                <h3 className="faq-q">{item.q}</h3>
                <span className="faq-mark" aria-hidden />
              </summary>
              <div className="faq-a">{item.a ?? item.aText}</div>
            </details>
          ))}
        </Reveal>
      </div>
    </section>
  );
}
