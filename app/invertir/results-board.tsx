"use client";

import Link from "next/link";
import { INVESTMENT_GAME, INVESTMENT_TEAMS, INVESTORS, money } from "@/lib/investment-game";
import { useLang } from "../components/LangProvider";
import { NUMBER_LOCALE, ROUTES } from "../i18n";
import { Icon, TeamMark } from "./ui";
import { StorageNotice, useGame } from "./use-game";

const COPY = {
  es: {
    eyebrow: "RESULTADOS",
    title: "así vienen las inversiones",
    lede: "Mirá cuánto capital viene levantando cada equipo.",
    offline: "SIN CONEXIÓN",
    live: "RESULTADOS EN VIVO",
    refresh: "SE ACTUALIZA CADA 5 SEGUNDOS",
    invested: "CAPITAL INVERTIDO",
    confirmed: "CARTERAS CONFIRMADAS",
    already: "de los builders ya invirtió",
    teams: "EQUIPOS EN LA RONDA",
    ideas: "ideas en juego",
    weekend: "un fin de semana. todo por construir.",
    byTeam: "capital por equipo",
    updated: "ACTUALIZADO",
    export: "exportar CSV ↗",
    stale: "Mostrando la última actualización disponible.",
    retry: "reintentar ↗",
    loading: "siguiendo el capital",
    table: "Ranking de capital por equipo",
    team: "EQUIPO / PRODUCTO",
    raised: "CAPITAL LEVANTADO",
    investors: "INVERSORES",
    share: "% DEL CAPITAL",
    leading: "liderando",
    leadingTag: "LIDERANDO ↗",
    investorsShort: "inversores",
    row: "Fila",
    total: "EL IMPULSO TOTAL",
    portfolios: "CARTERAS",
    empty: "la primera apuesta puede ser tuya.",
    emptyText: "El ranking se mueve cuando se confirma la primera cartera.",
    onlyLast: "Solo se cuenta la última cartera confirmada de cada persona.",
    build: "armar mi cartera",
    csv: ["posición", "equipo", "capital_usd", "inversores", "porcentaje"],
    csvName: "resultados",
    available: (amount: string) => `de ${amount} disponibles`,
  },
  en: {
    eyebrow: "RESULTS",
    title: "here's how the round is going",
    lede: "See how much capital each team is raising.",
    offline: "OFFLINE",
    live: "LIVE RESULTS",
    refresh: "UPDATES EVERY 5 SECONDS",
    invested: "CAPITAL INVESTED",
    confirmed: "CONFIRMED PORTFOLIOS",
    already: "of builders have invested",
    teams: "TEAMS IN THE ROUND",
    ideas: "ideas in play",
    weekend: "one weekend. everything to build.",
    byTeam: "capital by team",
    updated: "UPDATED",
    export: "export CSV ↗",
    stale: "Showing the latest available update.",
    retry: "try again ↗",
    loading: "following the money",
    table: "Capital ranking by team",
    team: "TEAM / PRODUCT",
    raised: "CAPITAL RAISED",
    investors: "INVESTORS",
    share: "% OF CAPITAL",
    leading: "leading",
    leadingTag: "LEADING ↗",
    investorsShort: "investors",
    row: "Row",
    total: "TOTAL BACKING",
    portfolios: "PORTFOLIOS",
    empty: "the first bet could be yours.",
    emptyText: "The ranking starts moving once the first portfolio is confirmed.",
    onlyLast: "Only each person's latest confirmed portfolio counts.",
    build: "build my portfolio",
    csv: ["position", "team", "capital_usd", "investors", "percentage"],
    csvName: "results",
    available: (amount: string) => `of ${amount} available`,
  },
};

export function ResultsBoard() {
  const lang = useLang();
  const c = COPY[lang];
  const { snapshot, error, loading, refresh } = useGame(undefined, true);
  const results = snapshot?.results;
  const maximum = results?.teams[0]?.amount || 1;
  const lastUpdated = snapshot ? new Date(snapshot.updatedAt).toLocaleTimeString(NUMBER_LOCALE[lang], { hour: "2-digit", minute: "2-digit", second: "2-digit", hour12: false }) : "--:--:--";

  function exportResults() {
    if (!results) return;
    const rows = [c.csv, ...results.teams.map((team, i) => [String(i + 1), INVESTMENT_TEAMS.find((entry) => entry.id === team.teamId)!.name, String(team.amount), String(team.investors), String(results.total ? Math.round(team.amount / results.total * 1000) / 10 : 0)])];
    const blob = new Blob(["\uFEFF" + rows.map((row) => row.join(",")).join("\r\n")], { type: "text/csv;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const anchor = document.createElement("a");
    anchor.href = url;
    anchor.download = `build101-${INVESTMENT_GAME.roundId}-${c.csvName}.csv`;
    anchor.click();
    URL.revokeObjectURL(url);
  }

  return <>
    <StorageNotice snapshot={snapshot} />
    <section className="iv-results-hero"><div><p className="eyebrow">// {c.eyebrow}</p><h1 className="iv-title">{c.title}<span className="iv-blue">.</span></h1><p className="iv-lede">{c.lede}</p></div><div className="iv-live-panel"><span className="iv-live-label"><span className="iv-live-dot" /> {error ? c.offline : c.live}</span><span className="iv-label">{c.refresh}</span></div></section>
    <div className="iv-stats"><div><span className="iv-label">{c.invested}</span><strong>{results ? money(results.total, lang) : "—"}<span className="iv-stat-unit">USD</span></strong><p>{c.available(money(INVESTORS.length * INVESTMENT_GAME.budget, lang))}</p></div><div><span className="iv-label">{c.confirmed}</span><strong>{results?.submitted ?? "—"}<span className="iv-stat-denominator">/ {INVESTORS.length}</span></strong><p>{results ? Math.round(results.submitted / results.participants * 100) : 0}% {c.already}</p></div><div><span className="iv-label">{c.teams}</span><strong>{INVESTMENT_TEAMS.length}<span className="iv-stat-denominator">{c.ideas}</span></strong><p>{c.weekend}</p></div></div>
    <div className="iv-section-head iv-ranking-heading"><div><p className="iv-label">// RANKING</p><h2>{c.byTeam}<span className="iv-blue">.</span></h2></div><div className="iv-ranking-actions"><span className="iv-updated">{c.updated} {lastUpdated}</span><button type="button" className="iv-export" disabled={!results} onClick={exportResults}>{c.export}</button></div></div>
    {error && <div className="iv-error" role="alert">{error} {snapshot && c.stale} <button type="button" onClick={() => void refresh()}>{c.retry}</button></div>}
    {loading && !results ? <div className="iv-loading" role="status">{c.loading}<span className="iv-blue">_</span></div> : results && <div className="iv-ranking" role="table" aria-label={c.table}><div className="iv-ranking-header" role="row"><span role="columnheader">POS.</span><span role="columnheader">{c.team}</span><span role="columnheader">{c.raised}</span><span role="columnheader">{c.investors}</span><span role="columnheader">{c.share}</span></div>{results.teams.map((result, position) => {
      const index = INVESTMENT_TEAMS.findIndex((team) => team.id === result.teamId);
      const team = INVESTMENT_TEAMS[index];
      const share = results.total ? result.amount / results.total * 100 : 0;
      // Ties share the same position and the same leading treatment.
      const rank = results.teams.findIndex((entry) => entry.amount === result.amount) + 1;
      const leader = result.amount > 0 && result.amount === results.teams[0].amount;
      return <div className={`iv-ranking-row ${leader ? "iv-leader" : ""}`} role="row" key={team.id}><span className="iv-rank" role="cell">{String(rank).padStart(2, "0")}{leader && <span className="sr-only">, {c.leading}</span>}</span><div className="iv-ranking-team" role="cell"><TeamMark index={index} /><div><strong>{team.name}{leader && <span className="iv-leader-tag">{c.leadingTag}</span>}</strong><span>{team.category[lang]}</span></div></div><div className="iv-ranking-capital" role="cell"><strong>{money(result.amount, lang)}</strong><div className="iv-ranking-bar"><span style={{ width: `${result.amount / maximum * 100}%` }} /></div></div><span className="iv-ranking-investors" role="cell">{String(result.investors).padStart(2, "0")}<small> {c.investorsShort}</small></span><span className="iv-ranking-share" role="cell">{new Intl.NumberFormat(NUMBER_LOCALE[lang], { maximumFractionDigits: 1 }).format(share)}%</span><span className="sr-only">{c.row} {position + 1}</span></div>;
    })}<div className="iv-ranking-total"><span>{c.total}</span><strong>{money(results.total, lang)}</strong><span>{results.submitted} {c.portfolios}</span></div></div>}
    {results?.total === 0 && <div className="iv-empty"><TeamMark index={5} large /><h2>{c.empty}</h2><p>{c.emptyText}</p></div>}
    <div className="iv-results-footer"><p><Icon name="lock" size={14} /> {c.onlyLast}</p><Link href={ROUTES.invest[lang]} className="btn btn-ghost btn-sm">{c.build} <Icon name="arrow" size={17} /></Link></div>
  </>;
}
