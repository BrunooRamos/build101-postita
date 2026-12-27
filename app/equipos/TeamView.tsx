import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { LangSwitch } from "../components/LangSwitch";
import { ROUTES, teamPath, type Lang } from "../i18n";
import { pageMetadata } from "../metadata";
import { TeamBlock } from "./TeamBlock";
import { findTeam, slug, teams, title } from "./data";

const COPY = {
  es: {
    crumb: "equipos",
    description: (n: string) => `Equipo ${n} de build 101.`,
    others: "otros equipos",
    all: (n: number) => `ver los ${n} equipos`,
  },
  en: {
    crumb: "teams",
    description: (n: string) => `Team ${n} at build 101.`,
    others: "other teams",
    all: (n: number) => `see all ${n} teams`,
  },
};

// /equipos/07: un equipo solo, para compartir. El título y la captura arman la
// vista previa en WhatsApp.
export function teamMetadata(lang: Lang, n: string): Metadata {
  const team = findTeam(n, lang);
  if (!team) return {};
  return pageMetadata(
    lang,
    { es: teamPath("es", n), en: teamPath("en", n) },
    {
      title: `${title(team, lang)} · build 101`,
      description: team.oneliner ?? COPY[lang].description(n),
      image: team.captura,
      index: false,
    },
  );
}

export function TeamView({ lang, n }: { lang: Lang; n: string }) {
  const c = COPY[lang];
  const all = teams(lang);
  const team = findTeam(n, lang);
  if (!team) notFound();
  const i = all.indexOf(team);
  const prev = all[i - 1];
  const next = all[i + 1];
  const list = `${ROUTES.teams[lang]}#${n}`;
  return (
    <div className="wrap eq-single">
      <div className="crumb-row">
        <p className="eyebrow">
          <Link href={ROUTES.home[lang]} className="eq-crumb">
            ~/build-101
          </Link>{" "}
          ·{" "}
          <Link href={list} className="eq-crumb">
            {c.crumb}
          </Link>{" "}
          · {n}
        </p>
        <LangSwitch />
      </div>
      <TeamBlock lang={lang} team={team} heading="h1" />
      <nav className="eq-pager" aria-label={c.others}>
        {prev ? <Link href={teamPath(lang, slug(prev))}>← {slug(prev)} · {title(prev, lang)}</Link> : <span />}
        <Link href={list}>{c.all(all.length)}</Link>
        {next ? <Link href={teamPath(lang, slug(next))}>{slug(next)} · {title(next, lang)} →</Link> : <span />}
      </nav>
    </div>
  );
}
