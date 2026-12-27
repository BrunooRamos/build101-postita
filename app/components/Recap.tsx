import { Reveal } from "./Reveal";
import { AftermovieVideo } from "./AftermovieVideo";
import { EVENT_START_DATE } from "../event";
import type { Lang } from "../i18n";

const COPY = {
  es: { edition: "primera edición", dates: "17—18 oct 2026" },
  en: { edition: "first edition", dates: "Oct 17–18, 2026" },
};

// Post evento: reemplaza "fechas & lugar" y "qué te llevás". El after movie se
// sirve desde public/aftermovie (~49 MB) y arranca en silencio cuando entra en
// pantalla (ver AftermovieVideo); hasta entonces se ve el póster (la foto
// grupal del cierre).
export function Recap({ lang }: { lang: Lang }) {
  const c = COPY[lang];
  return (
    <section id="recap" className="section">
      <div className="wrap">
        <Reveal>
          <p className="eyebrow">
            // after movie · {c.edition} · <time dateTime={EVENT_START_DATE}>{c.dates}</time>
          </p>
        </Reveal>

        <Reveal className="aftermovie">
          <AftermovieVideo />
        </Reveal>
      </div>
    </section>
  );
}
