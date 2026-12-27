import Link from "next/link";
import { Terminal } from "./Terminal";
import { Countdown } from "./Countdown";
import { LangSwitch } from "./LangSwitch";
import { PixelBlocks, PIXELS_HERO } from "./PixelBlocks";
import {
  APPLY_DEADLINE_FULL,
  APPLY_OPEN,
  EVENT_DATES,
  EVENT_START_DATE,
  TEAMS_TOTAL,
  VENUE_SHORT,
} from "../event";
import { ROUTES, type Lang } from "../i18n";

const COPY = {
  es: {
    open: "abiertas",
    edition: "primera edición",
    until: `inscripciones hasta el ${APPLY_DEADLINE_FULL.es.replace(/ /g, "\u00a0")}`,
    summary: `17 y 18 oct 2026 · ${TEAMS_TOTAL} equipos`,
    coorg: "coorganizan",
    title: ["construimos", "lo que viene.", "en un fin", "de semana."],
    lede: [
      "La hackathon de IA más grande de Uruguay.",
      `${TEAMS_TOTAL} equipos construyeron un producto de IA y lo pitchearon en vivo.`,
    ],
    teams: "ver los equipos →",
    follow: "seguinos para lo que viene ↗",
    fine: ["Inscribirte no garantiza un lugar.", "La participación queda sujeta a selección y confirmación del equipo."],
    venue: "sede",
    inPerson: "presencial",
  },
  en: {
    open: "open",
    edition: "first edition",
    until: `applications open until ${APPLY_DEADLINE_FULL.en}`,
    summary: `Oct 17–18, 2026 · ${TEAMS_TOTAL} teams`,
    coorg: "co-organized by",
    title: ["we build", "what's next.", "in one", "weekend."],
    lede: ["Uruguay's largest AI hackathon.", `${TEAMS_TOTAL} teams built an AI product and pitched it live.`],
    teams: "see the teams →",
    follow: "follow us for what's next ↗",
    fine: ["Applying doesn't guarantee a spot.", "Participation is subject to selection and confirmation by our team."],
    venue: "venue",
    inPerson: "in person",
  },
};

export function Hero({ lang }: { lang: Lang }) {
  const c = COPY[lang];
  return (
    <header className="hero" id="top">
      <div className="wrap">
        <div className="hero-top rise">
          <p className="hero-badge">
            <span className="badge">{APPLY_OPEN ? c.open : c.edition}</span>
            <span>{APPLY_OPEN ? c.until : c.summary}</span>
          </p>
          <LangSwitch />
        </div>

        {/* coorganizan arriba de todo, logos centrados: se ve apenas carga, en cualquier pantalla */}
        <div className="coorg rise">
          <p className="sr-only">{c.coorg}</p>
          <ul className="coorg-logos">
            <li>
              <a
                href="https://um.edu.uy"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Universidad de Montevideo · Facultad de Ingeniería"
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img className="coorg-um" src="/sponsors/um-fium-white.png" alt="Universidad de Montevideo · Facultad de Ingeniería (FIUM)" width={416} height={96} />
              </a>
            </li>
            <li aria-hidden className="coorg-sep" />
            <li>
              <span className="coorg-b101" aria-label="build 101">
                build 101
              </span>
            </li>
            <li aria-hidden className="coorg-sep" />
            <li>
              <a href="https://canalmutuo.com" target="_blank" rel="noopener noreferrer" aria-label="MÜTÜÖ">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img className="coorg-mutuo" src="/sponsors/mutuo.png" alt="MÜTÜÖ" width={152} height={42} />
              </a>
            </li>
          </ul>
        </div>

        <div className="hero-frame rise d1">
          <div className="hero-copy">
            <h1 className="hero-title">
              {c.title[0]} <br />
              {c.title[1]}
              <br />
              {c.title[2]} <br className="br-m" />
              {c.title[3]}
            </h1>
            <p className="hero-lede">
              {c.lede[0]}
              <br />
              {c.lede[1]}
            </p>
            <div className="hero-cta">
              <Link href={ROUTES.teams[lang]} className="btn btn-primary">
                {c.teams}
              </Link>
              <a href="#redes" className="link-quiet">
                {c.follow}
              </a>
            </div>
            {APPLY_OPEN ? (
              <p className="fine">
                {c.fine[0]}
                <br />
                {c.fine[1]}
              </p>
            ) : null}
          </div>

          <div className="hero-side">
            <PixelBlocks id="px-hero" cells={PIXELS_HERO} className="hero-pixels" />
            <div className="hero-card">
              <Terminal />
            </div>
          </div>
        </div>

        <dl className="hero-meta rise d2">
          <div>
            <dt>{c.edition}</dt>
            <dd>
              <time dateTime={EVENT_START_DATE}>{EVENT_DATES[lang]}</time>
            </dd>
          </div>
          <div>
            <dt>{c.venue}</dt>
            <dd>
              Universidad de Montevideo
              <br />
              {VENUE_SHORT} · {c.inPerson}
            </dd>
          </div>
          <div>
            <Countdown />
          </div>
        </dl>
      </div>
    </header>
  );
}
