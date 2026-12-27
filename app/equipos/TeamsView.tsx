import Link from "next/link";
import { LangSwitch } from "../components/LangSwitch";
import { SiteFooter, SiteNav } from "../components/SiteChrome";
import { ROUTES, type Lang } from "../i18n";
import { pageMetadata } from "../metadata";
import { TeamBlock } from "./TeamBlock";
import { BUILDERS, TEAMS, orderedTeams } from "./data";
import "./equipos.css";

const COPY = {
  es: {
    title: "los equipos · build 101",
    description:
      "33 equipos y 99 builders construyeron productos de IA en un fin de semana. Conocé qué hicieron y quiénes son.",
    crumb: "equipos",
    heading: [`${TEAMS.length} equipos. ${BUILDERS} builders.`, "un fin de semana."],
    lede: "Esto es lo que construyeron en build 101 y quiénes lo construyeron. Cada equipo tiene su link: copialo y compartilo.",
    all: `los ${TEAMS.length} equipos`,
  },
  en: {
    title: "the teams · build 101",
    description: "33 teams and 99 builders built AI products in one weekend. See what they made and who they are.",
    crumb: "teams",
    heading: [`${TEAMS.length} teams. ${BUILDERS} builders.`, "one weekend."],
    lede: "This is what they built at build 101, and who built it. Every team has its own link: copy it and share it.",
    all: `all ${TEAMS.length} teams`,
  },
};

// Fuera del menú y del sitemap: se comparte por link. Tiene nombres y LinkedIn
// de los participantes, así que tampoco se indexa.
export const teamsMetadata = (lang: Lang) =>
  pageMetadata(lang, ROUTES.teams, { title: COPY[lang].title, description: COPY[lang].description, index: false });

export function TeamsShell({ lang, children }: { lang: Lang; children: React.ReactNode }) {
  return (
    <>
      <SiteNav lang={lang} page="equipos" />
      <main className="eq-page">{children}</main>
      <SiteFooter lang={lang} />
    </>
  );
}

export function TeamsView({ lang }: { lang: Lang }) {
  const c = COPY[lang];
  return (
    <div className="wrap">
      <header className="eq-hero">
        <div className="crumb-row">
          <p className="eyebrow">
            <Link href={ROUTES.home[lang]} className="eq-crumb">
              ~/build-101
            </Link>{" "}
            · {c.crumb}
          </p>
          <LangSwitch />
        </div>
        <h1 className="h2">
          {c.heading[0]}
          <br />
          {c.heading[1]}
        </h1>
        <p className="lede">{c.lede}</p>
      </header>

      <p className="eyebrow eq-all-label">// {c.all}</p>
      <div className="eq-list">
        {orderedTeams(lang).map((t) => (
          <TeamBlock key={t.numero} lang={lang} team={t} />
        ))}
      </div>

      <p className="eq-sign mono-line">build. ship. repeat.</p>
    </div>
  );
}
