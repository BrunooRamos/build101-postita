import Link from "next/link";
import { Logo } from "./Logo";
import { LangSwitch } from "./LangSwitch";
import { ShareLinks } from "./ShareLinks";
import { FooterSocials, NavSocials } from "./Socials";
import { TEAM } from "../event";
import { ROUTES, type Lang } from "../i18n";

const COPY = {
  es: {
    nav: "principal",
    home: "build 101, inicio",
    event: "el evento",
    press: "prensa",
    contact: "contacto",
    back: "volver",
    toSite: "al sitio",
    teams: "ver los equipos →",
  },
  en: {
    nav: "main",
    home: "build 101, home",
    event: "the event",
    press: "press",
    contact: "contact",
    back: "back",
    toSite: "to site",
    teams: "see the teams →",
  },
};

const AREA_LABEL = { participants: "participants", mentors: "mentors", sponsors: "sponsors" } as const;

/** La nav del sitio. En /equipos va con `page="equipos"`: el botón pasa a
 *  ser "volver al sitio". */
export function SiteNav({ lang, page }: { lang: Lang; page?: "equipos" }) {
  const c = COPY[lang];
  const home = ROUTES.home[lang];
  return (
    <nav className="topnav" aria-label={c.nav}>
      <div className="wrap topnav-inner">
        <Link href={ROUTES.home[lang]} aria-label={c.home}>
          <Logo />
        </Link>
        <div className="nav-links">
          <Link href={`${home}#evento`}>{c.event}</Link>
          <Link href={`${home}#recap`}>after movie</Link>
          <Link href={`${home}#sponsors`}>sponsors</Link>
          <Link href={ROUTES.press[lang]}>{c.press}</Link>
          <Link href={`${home}#contacto`}>{c.contact}</Link>
        </div>
        <div className="topnav-end">
          <NavSocials lang={lang} />
          {page === "equipos" ? (
            <Link href={home} className="btn btn-primary btn-sm">
              ← {c.back} {c.toSite}
            </Link>
          ) : (
            <Link href={ROUTES.teams[lang]} className="btn btn-primary btn-sm">
              {c.teams}
            </Link>
          )}
        </div>
      </div>
    </nav>
  );
}

/** Nav mínima de las pantallas de inscripción y del 404: logo, idioma y volver. */
export function FlowNav({ lang }: { lang: Lang }) {
  const c = COPY[lang];
  return (
    <nav className="topnav" aria-label={c.nav}>
      <div className="wrap topnav-inner">
        <Link href={ROUTES.home[lang]} aria-label={c.home}>
          <Logo />
        </Link>
        <div className="topnav-end flow-nav-end">
          <LangSwitch />
          <Link href={ROUTES.home[lang]} className="link-quiet">
            ← {c.back} <span className="flow-nav-site">{c.toSite}</span>
          </Link>
        </div>
      </div>
    </nav>
  );
}

export function SiteFooter({ lang }: { lang: Lang }) {
  return (
    <footer className="footer" id="contacto">
      <div className="wrap">
        <div className="footer-top">
          <div>
            <Logo className="footer-logo" />
            <p className="footer-tagline">build. ship. repeat.</p>
            <FooterSocials lang={lang} />
          </div>
          <ul className="footer-contacts">
            {TEAM.map((p) => (
              <li key={p.key}>
                <p className="label">{AREA_LABEL[p.area]}</p>
                <p className="footer-name">{p.name}</p>
                <a href={`mailto:${p.email}`}>{p.email} ↗</a>
              </li>
            ))}
          </ul>
        </div>
        <div className="footer-bottom">
          <span>© 2026 build 101 · Montevideo, Uruguay</span>
          <div className="footer-end">
            <ShareLinks />
            <LangSwitch hash="#contacto" />
          </div>
        </div>
      </div>
    </footer>
  );
}
