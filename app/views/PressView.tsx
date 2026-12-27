import Link from "next/link";
import { LangSwitch } from "../components/LangSwitch";
import { SiteFooter, SiteNav } from "../components/SiteChrome";
import { PressCards } from "../components/Press";
import { PRESS, PRESS_EMAIL } from "../press";
import { TEAM } from "../event";
import { ROUTES, type Lang } from "../i18n";
import { pageMetadata } from "../metadata";

const PRESS_CONTACT = TEAM.find((p) => p.email === PRESS_EMAIL)!;

const COPY = {
  es: {
    name: "prensa",
    description: "Lo que publicaron los medios sobre build 101: notas, crónicas y contacto para prensa.",
    count: `${PRESS.length} notas`,
    contact: "contacto de prensa",
    write: `Escribile a ${PRESS_CONTACT.name} para entrevistas, fotos o datos.`,
  },
  en: {
    name: "press",
    description: "What the media has published about build 101: stories, interviews and a press contact.",
    count: `${PRESS.length} stories`,
    contact: "press contact",
    write: `Write to ${PRESS_CONTACT.name} for interviews, photos or facts and figures.`,
  },
};

// A diferencia de /equipos, esta sí se indexa y va al sitemap: no tiene datos
// personales y suma cobertura para buscadores.
export const pressMetadata = (lang: Lang) =>
  pageMetadata(lang, ROUTES.press, { title: `${COPY[lang].name} · build 101`, description: COPY[lang].description });

export function PressView({ lang }: { lang: Lang }) {
  const c = COPY[lang];
  return (
    <>
      <SiteNav lang={lang} />
      <main className="press-page">
        <div className="wrap">
          <header className="press-hero">
            <div className="crumb-row">
              <p className="eyebrow">
                <Link href={ROUTES.home[lang]} className="press-crumb">
                  ~/build-101
                </Link>{" "}
                · {c.name}
              </p>
              <LangSwitch />
            </div>
            <h1 className="h2">{c.name}.</h1>
          </header>

          <p className="eyebrow">// {c.count}</p>
          <PressCards lang={lang} full />

          <div className="press-contact cells">
            <div>
              <p className="label">{c.contact}</p>
              <p className="h4">{c.write}</p>
            </div>
            <div className="press-contact-cta">
              <a href={`mailto:${PRESS_EMAIL}`} className="btn btn-primary">
                {PRESS_EMAIL} <span className="arr">↗</span>
              </a>
            </div>
          </div>

          <p className="press-sign mono-line">build. ship. repeat.</p>
        </div>
      </main>
      <SiteFooter lang={lang} />
    </>
  );
}
