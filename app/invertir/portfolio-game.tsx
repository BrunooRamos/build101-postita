"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { INVESTMENT_GAME, INVESTMENT_TEAMS, INVESTOR_TEAMS, INVESTORS, money, type Allocations, type Portfolio } from "@/lib/investment-game";
import { PixelBlocks, PIXELS_SMALL } from "../components/PixelBlocks";
import { useLang } from "../components/LangProvider";
import { NUMBER_LOCALE, ROUTES } from "../i18n";
import { Icon, TeamMark } from "./ui";
import { StorageNotice, useGame } from "./use-game";

const IDENTITY_KEY = `${INVESTMENT_GAME.roundId}:identity`;

const COPY = {
  es: {
    eyebrow: "JUEGO DE INVERSIÓN",
    title: "simulá ser inversor",
    lede: "Invertí tu millón en los equipos que creas que tienen más futuro.",
    capital: "TU CAPITAL INICIAL",
    million: "1.000.000",
    fictional: "100% FICTICIO · 100% TU DECISIÓN",
    step1: "01 / IDENTIFICATE",
    first: "primero,",
    who: "quién invierte?",
    choose: "Elegí tu equipo y tu nombre para abrir tu cartera personal.",
    ownExcluded: "Tu equipo queda fuera de tu inversión.",
    yourTeam: "tu equipo",
    selectTeam: "Seleccioná tu equipo",
    yourName: "tu nombre",
    selectName: "Seleccioná tu nombre",
    teamFirst: "Primero elegí tu equipo",
    openPortfolio: "abrir mi cartera",
    onePer: "Una cartera por persona. Podés editarla y volver a confirmar.",
    building: "LOS QUE ESTÁN CONSTRUYENDO",
    meet: "conocé a los equipos",
    projects: "PROYECTOS",
    investors: "INVERSORES",
    demoProject: "PROYECTO DEMO",
    how1: "Elegí quién sos",
    how2: "Repartí tu millón",
    how3: "Dale impulso a tus favoritos",
    investingAs: "INVIRTIENDO COMO",
    confirmChange: "Cambiar de participante? Los cambios sin confirmar se van a descartar.",
    change: "cambiar",
    retry: "reintentar ↗",
    opening: "abriendo tu cartera",
    saveFailed: "No pudimos guardar la cartera.",
    playing: "tu capital ya está jugando.",
    saved: "Guardamos tu inversión. Podés ajustarla mientras la ronda siga abierta.",
    seeResults: "ver resultados",
    closed: "La ronda está cerrada o todavía no está habilitada para guardar inversiones.",
    step2: "02 / ARMÁ TU CARTERA",
    future: "a quién le ves futuro",
    split: "Repartí el millón completo, en pasos de US$ 25.000. Vos elegís en cuántos equipos.",
    searchTeams: "Buscar equipos",
    searchTeam: "Buscar equipo…",
    teamsLabel: "equipos para invertir",
    ownTag: "TU EQUIPO",
    others: "El próximo impulso viene de otros.",
    remove: "Quitar US$ 25.000 a",
    add: "Sumar US$ 25.000 a",
    investmentIn: "Inversión en",
    allocate: "Distribuir capital a",
    ofCapital: "DE TU CAPITAL",
    rest: "el resto ↗",
    noMatch: "Ningún equipo coincide con",
    allTeams: "ver todos los equipos ↗",
    summary: "resumen de tu cartera",
    yourPortfolio: "TU CARTERA",
    left: "TE QUEDA POR INVERTIR",
    allocated: "ASIGNADO",
    of1m: "DE US$ 1M",
    big1: "Las grandes apuestas",
    big2: "empiezan con una decisión.",
    firstTeam: "Elegí tu primer equipo ↙",
    totalInvested: "TOTAL INVERTIDO",
    confirmedP: "cartera confirmada",
    reviewP: "revisar inversión",
    included: "Tu inversión ya está incluida en los resultados.",
    allSet: "Todo asignado. Tu próximo paso: confirmar.",
    clear: "limpiar distribución",
    unsaved: "Tenés cambios sin confirmar. El ranking conserva tu última cartera.",
    notOwn: "Tu equipo no puede recibir tu inversión.",
    availableL: "DISPONIBLE",
    review: "revisar",
    step3: "03 / EL PRÓXIMO IMPULSO",
    closeReview: "Cerrar revisión",
    bet: "hacé tu apuesta",
    soFar: "Así queda tu millón.",
    replaces: "Esta cartera reemplaza tu inversión anterior.",
    joins: "Al confirmar, tus inversiones se suman al ranking.",
    savingI: "guardando inversión…",
    confirmI: "confirmar mi inversión",
    keep: "← seguir ajustando",
    remaining: (amount: string) => `Repartí los ${amount} restantes para confirmar.`,
  },
  en: {
    eyebrow: "INVESTMENT GAME",
    title: "play investor",
    lede: "Invest your million in the teams you think have the brightest future.",
    capital: "YOUR STARTING CAPITAL",
    million: "1,000,000",
    fictional: "100% FAKE · 100% YOUR CALL",
    step1: "01 / WHO ARE YOU",
    first: "first up,",
    who: "who's investing?",
    choose: "Choose your team and your name to open your personal portfolio.",
    ownExcluded: "You can't invest in your own team.",
    yourTeam: "your team",
    selectTeam: "Select your team",
    yourName: "your name",
    selectName: "Select your name",
    teamFirst: "Choose your team first",
    openPortfolio: "open my portfolio",
    onePer: "One portfolio per person. You can edit it and confirm again.",
    building: "THE ONES BUILDING",
    meet: "meet the teams",
    projects: "PROJECTS",
    investors: "INVESTORS",
    demoProject: "DEMO PROJECT",
    how1: "Choose who you are",
    how2: "Split your million",
    how3: "Back your favorites",
    investingAs: "INVESTING AS",
    confirmChange: "Switch participant? Unconfirmed changes will be discarded.",
    change: "switch",
    retry: "try again ↗",
    opening: "opening your portfolio",
    saveFailed: "We couldn't save the portfolio.",
    playing: "your capital is in play.",
    saved: "We saved your investment. You can adjust it while the round is open.",
    seeResults: "see results",
    closed: "The round is closed or isn't open for investments yet.",
    step2: "02 / BUILD YOUR PORTFOLIO",
    future: "who do you see a future for",
    split: "Split the whole million, in steps of US$ 25,000. You choose how many teams to back.",
    searchTeams: "Search teams",
    searchTeam: "Search teams…",
    teamsLabel: "teams to invest in",
    ownTag: "YOUR TEAM",
    others: "The next boost comes from others.",
    remove: "Take US$ 25,000 from",
    add: "Add US$ 25,000 to",
    investmentIn: "Investment in",
    allocate: "Allocate capital to",
    ofCapital: "OF YOUR CAPITAL",
    rest: "the rest ↗",
    noMatch: "No team matches",
    allTeams: "see all teams ↗",
    summary: "portfolio summary",
    yourPortfolio: "YOUR PORTFOLIO",
    left: "LEFT TO INVEST",
    allocated: "ALLOCATED",
    of1m: "OF US$ 1M",
    big1: "Big bets",
    big2: "start with a decision.",
    firstTeam: "Choose your first team ↙",
    totalInvested: "TOTAL INVESTED",
    confirmedP: "portfolio confirmed",
    reviewP: "review investment",
    included: "Your investment is already included in the results.",
    allSet: "All allocated. Next step: confirm.",
    clear: "clear allocation",
    unsaved: "You have unconfirmed changes. The ranking keeps your last portfolio.",
    notOwn: "Your team can't receive your investment.",
    availableL: "AVAILABLE",
    review: "review",
    step3: "03 / THE NEXT BOOST",
    closeReview: "Close review",
    bet: "place your bet",
    soFar: "Here's your million.",
    replaces: "This portfolio replaces your previous investment.",
    joins: "Once you confirm, your investments count toward the ranking.",
    savingI: "saving investment…",
    confirmI: "confirm my investment",
    keep: "← keep adjusting",
    remaining: (amount: string) => `Allocate the remaining ${amount} to confirm.`,
  },
};

export function PortfolioGame() {
  const lang = useLang();
  const c = COPY[lang];
  const [investorId, setInvestorId] = useState("");
  const [teamId, setTeamId] = useState("");
  const [personId, setPersonId] = useState("");
  const investor = INVESTORS.find((person) => person.id === investorId);
  const ownTeam = INVESTOR_TEAMS.find((team) => team.id === investor?.teamId);
  const { snapshot, error, loading, refresh, save } = useGame(investorId || undefined);

  useEffect(() => {
    // Restore only the selected identity; portfolios always come from the store.
    const restore = async () => {
      try {
        const saved = sessionStorage.getItem(IDENTITY_KEY);
        if (INVESTORS.some((person) => person.id === saved)) setInvestorId(saved!);
      } catch { /* Selection still works without session storage. */ }
    };
    void restore();
  }, []);

  function chooseInvestor(id: string) {
    setInvestorId(id);
    try { sessionStorage.setItem(IDENTITY_KEY, id); } catch { /* Optional convenience. */ }
  }

  return <>
    <StorageNotice snapshot={snapshot} />
    <section className="iv-hero">
      <div><p className="eyebrow">// {c.eyebrow}</p><h1 className="iv-title">{c.title}<span className="iv-blue">.</span></h1><p className="iv-lede">{c.lede}</p></div>
      <div className="iv-capital"><PixelBlocks id="invest-hero" cells={PIXELS_SMALL} cols={4} rows={4} className="iv-capital-pixels" /><span className="iv-label">{c.capital}</span><strong><small>US$</small>{c.million}</strong><span className="iv-capital-foot"><span className="iv-live-dot" /> {c.fictional}</span></div>
    </section>

    {!investor ? <>
      <section className="iv-identity">
        <div className="iv-identity-copy"><span className="iv-step">{c.step1}</span><h2>{c.first} <br />{c.who}</h2><p>{c.choose}</p><span className="iv-rule-note"><Icon name="lock" size={15} /> {c.ownExcluded}</span></div>
        <form className="iv-identity-form" onSubmit={(event) => { event.preventDefault(); if (personId) chooseInvestor(personId); }}>
          <div className="iv-selects"><div className="iv-field"><label htmlFor="invest-team">{c.yourTeam}</label><select id="invest-team" required value={teamId} onChange={(event) => { setTeamId(event.target.value); setPersonId(""); }}><option value="" disabled>{c.selectTeam}</option>{INVESTOR_TEAMS.map((team) => <option key={team.id} value={team.id}>{String(team.number).padStart(2, "0")} · {team.name}</option>)}</select></div>
          <div className="iv-field"><label htmlFor="invest-person">{c.yourName}</label><select id="invest-person" required disabled={!teamId} value={personId} onChange={(event) => setPersonId(event.target.value)}><option value="" disabled>{teamId ? c.selectName : c.teamFirst}</option>{INVESTOR_TEAMS.find((team) => team.id === teamId)?.members.map((person) => <option key={person.id} value={person.id}>{person.name}</option>)}</select></div></div>
          <button className="btn btn-primary iv-open" type="submit" disabled={!personId}>{c.openPortfolio} <Icon name="arrow" size={19} /></button><p className="iv-small">{c.onePer}</p>
        </form>
      </section>
      <div className="iv-section-head"><div><p className="iv-label">// {c.building}</p><h2>{c.meet}<span className="iv-blue">.</span></h2></div><span className="iv-count">{INVESTMENT_TEAMS.length} {c.projects} <span>/</span> {INVESTORS.length} {c.investors}</span></div>
      <div className="iv-preview-grid">{INVESTMENT_TEAMS.map((team, index) => <article className="iv-preview-card" key={team.id}><div className="iv-card-top"><TeamMark index={index} /><span className="iv-card-number">{String(index + 1).padStart(2, "0")}</span></div><span className="iv-category">{team.category[lang]}</span><h3>{team.name}<span>↗</span></h3><p>{team.description[lang]}</p><div className="iv-preview-foot">{team.teamId ? `${INVESTOR_TEAMS.find((entry) => entry.id === team.teamId)?.members.length ?? 0} BUILDERS` : c.demoProject} <span>AI PRODUCT</span></div></article>)}</div>
      <div className="iv-how"><div><span>01</span> {c.how1}</div><div><span>02</span> {c.how2}</div><div><span>03</span> {c.how3}</div></div>
    </> : <>
      <div className="iv-investor-bar"><div className="iv-avatar">{investor.name.split(" ").map((part) => part[0]).slice(0, 2).join("")}</div><div><span className="iv-label">{c.investingAs}</span><strong>{investor.name}<span className="iv-investor-team">/ {ownTeam?.name}</span></strong></div><button type="button" className="iv-text-button" onClick={() => { if (window.confirm(c.confirmChange)) { chooseInvestor(""); setPersonId(""); } }}>{c.change} <span>↗</span></button></div>
      {error && <div className="iv-error" role="alert">{error} <button type="button" onClick={() => void refresh()}>{c.retry}</button></div>}
      {loading ? <div className="iv-loading" role="status">{c.opening}<span className="iv-blue">_</span></div> : snapshot && <PortfolioEditor key={investor.id} investorId={investor.id} ownTeamId={investor.teamId} initial={snapshot.portfolio?.investorId === investor.id ? snapshot.portfolio : null} save={save} readOnly={!INVESTMENT_GAME.open || (snapshot.storage === "preview" && !INVESTMENT_GAME.demo)} />}
    </>}
  </>;
}

function PortfolioEditor({ investorId, ownTeamId, initial, save, readOnly }: { investorId: string; ownTeamId: string; initial: Portfolio | null; save: (portfolio: Pick<Portfolio, "investorId" | "allocations">) => Promise<unknown>; readOnly: boolean }) {
  const lang = useLang();
  const c = COPY[lang];
  const [allocations, setAllocations] = useState<Allocations>(initial?.allocations ?? {});
  const [confirmed, setConfirmed] = useState<Allocations | null>(initial?.allocations ?? null);
  const [search, setSearch] = useState("");
  const [review, setReview] = useState(false);
  const [saving, setSaving] = useState(false);
  const [saveError, setSaveError] = useState("");
  const [success, setSuccess] = useState(false);
  const dialog = useRef<HTMLDialogElement>(null);
  const total = Object.values(allocations).reduce((sum, amount) => sum + amount, 0);
  const remaining = INVESTMENT_GAME.budget - total;
  const selected = INVESTMENT_TEAMS.filter((team) => (allocations[team.id] ?? 0) > 0);
  const dirty = JSON.stringify(INVESTMENT_TEAMS.map((team) => allocations[team.id] ?? 0)) !== JSON.stringify(INVESTMENT_TEAMS.map((team) => confirmed?.[team.id] ?? 0));
  const canSubmit = !readOnly && remaining === 0 && dirty;

  useEffect(() => {
    if (review) dialog.current?.showModal();
    else dialog.current?.close();
  }, [review]);

  useEffect(() => {
    if (!dirty) return;
    const preventUnload = (event: BeforeUnloadEvent) => event.preventDefault();
    window.addEventListener("beforeunload", preventUnload);
    return () => window.removeEventListener("beforeunload", preventUnload);
  }, [dirty]);

  function allocate(teamId: string, amount: number) {
    if (readOnly || INVESTMENT_TEAMS.find((team) => team.id === teamId)?.teamId === ownTeamId) return;
    const current = allocations[teamId] ?? 0;
    const next = Math.min(current + remaining, Math.max(0, Math.round(amount / INVESTMENT_GAME.step) * INVESTMENT_GAME.step));
    setAllocations((previous) => ({ ...previous, [teamId]: next }));
    setSuccess(false);
  }

  async function confirm() {
    setSaving(true);
    setSaveError("");
    try {
      await save({ investorId, allocations });
      setConfirmed({ ...allocations });
      setReview(false);
      setSuccess(true);
    } catch (cause) {
      setSaveError(cause instanceof Error ? cause.message : c.saveFailed);
    } finally { setSaving(false); }
  }

  const visibleTeams = INVESTMENT_TEAMS.filter((team) => `${team.name} ${team.category[lang]} ${team.description[lang]}`.toLocaleLowerCase().includes(search.toLocaleLowerCase()));

  return <>
    {success && <div className="iv-success" role="status"><span className="iv-success-icon"><Icon name="check" /></span><div><strong>{c.playing}</strong><p>{c.saved}</p></div><Link href={ROUTES.investResults[lang]}>{c.seeResults} <Icon name="arrow" size={18} /></Link></div>}
    {readOnly && <div className="iv-error" role="status">{c.closed}</div>}
    <div className="iv-section-head iv-portfolio-heading"><div><p className="iv-label">{c.step2}</p><h2>{c.future}<span className="iv-blue">?</span></h2><p className="iv-section-description">{c.split}</p></div><label className="iv-search"><span className="sr-only">{c.searchTeams}</span><svg viewBox="0 0 20 20" fill="none" stroke="currentColor" aria-hidden="true"><circle cx="8" cy="8" r="5.5" /><path d="m12 12 5 5" /></svg><input type="search" placeholder={c.searchTeam} value={search} onChange={(event) => setSearch(event.target.value)} /></label></div>
    <div className="iv-workspace"><section aria-label={c.teamsLabel}><div className="iv-invest-grid">{visibleTeams.map((team) => {
      const index = INVESTMENT_TEAMS.findIndex((entry) => entry.id === team.id);
      const own = team.teamId === ownTeamId;
      const amount = allocations[team.id] ?? 0;
      return <article key={team.id} className={`iv-invest-card ${own ? "iv-own" : ""} ${amount > 0 ? "iv-selected" : ""}`}>
        <div className="iv-card-top"><TeamMark index={index} /><span className="iv-card-number">{own ? <span className="iv-own-tag"><Icon name="lock" size={12} /> {c.ownTag}</span> : `${String(index + 1).padStart(2, "0")} / ${INVESTMENT_TEAMS.length}`}</span></div>
        <span className="iv-category">{team.category[lang]}</span><h3>{team.name}</h3><p>{team.description[lang]}</p>
        {own ? <div className="iv-own-message"><Icon name="lock" size={15} /> {c.others}</div> : <div className="iv-allocation-controls"><div className="iv-amount-row"><button type="button" aria-label={`${c.remove} ${team.name}`} disabled={readOnly || amount === 0} onClick={() => allocate(team.id, amount - INVESTMENT_GAME.step)}>−</button><label className="iv-amount-input"><span className="sr-only">{c.investmentIn} {team.name}</span><span>US$</span><input type="number" inputMode="numeric" min={0} max={amount + remaining} step={INVESTMENT_GAME.step} value={amount || ""} placeholder="0" disabled={readOnly} onChange={(event) => allocate(team.id, Number(event.target.value))} /></label><button type="button" aria-label={`${c.add} ${team.name}`} disabled={readOnly || remaining === 0} onClick={() => allocate(team.id, amount + INVESTMENT_GAME.step)}>+</button></div>
        <input className="iv-range" type="range" aria-label={`${c.allocate} ${team.name}`} min={0} max={INVESTMENT_GAME.budget} step={INVESTMENT_GAME.step} value={amount} disabled={readOnly} style={{ "--range": `${amount / INVESTMENT_GAME.budget * 100}%` } as React.CSSProperties} onChange={(event) => allocate(team.id, Number(event.target.value))} />
        <div className="iv-quick"><span>{Math.round(amount / INVESTMENT_GAME.budget * 100)}% {c.ofCapital}</span><button type="button" disabled={readOnly || remaining === 0} onClick={() => allocate(team.id, amount + 100_000)}>+100k</button><button type="button" disabled={readOnly || (remaining === 0 && amount === 0)} onClick={() => allocate(team.id, amount + remaining)}>{c.rest}</button></div></div>}
      </article>;
    })}</div>{visibleTeams.length === 0 && <div className="iv-empty"><p>{c.noMatch} “{search}”.</p><button className="iv-text-button" type="button" onClick={() => setSearch("")}>{c.allTeams}</button></div>}</section>
    <aside className="iv-summary" aria-label={c.summary}><div className="iv-summary-head"><Icon name="wallet" size={18} /><span>{c.yourPortfolio}</span><span className="iv-summary-count">{String(selected.length).padStart(2, "0")}</span></div><div className="iv-summary-body"><span className="iv-label">{c.left}</span><strong className={`iv-remaining ${remaining === 0 ? "iv-complete" : ""}`}><small>US$</small>{new Intl.NumberFormat(NUMBER_LOCALE[lang]).format(remaining)}</strong><div className="iv-budget-track"><span style={{ width: `${total / INVESTMENT_GAME.budget * 100}%` }} /></div><div className="iv-budget-meta"><span>{Math.round(total / INVESTMENT_GAME.budget * 100)}% {c.allocated}</span><span>{c.of1m}</span></div>
      <div className="iv-summary-list">{selected.length === 0 ? <div className="iv-summary-empty"><TeamMark index={5} /><p>{c.big1}<br />{c.big2}</p><span>{c.firstTeam}</span></div> : selected.map((team) => <div key={team.id}><span><i />{team.name}</span><strong>{money(allocations[team.id], lang)}</strong></div>)}</div>
      <div className="iv-summary-total"><span>{c.totalInvested}</span><strong>{money(total, lang)}</strong></div>
      <button type="button" className="btn btn-primary iv-confirm" disabled={!canSubmit} onClick={() => { setSaveError(""); setReview(true); }}>{confirmed && !dirty ? <><Icon name="check" size={18} /> {c.confirmedP}</> : <>{c.reviewP} <Icon name="arrow" size={18} /></>}</button>
      <p className="iv-summary-hint" aria-live="polite">{remaining > 0 ? c.remaining(money(remaining, lang)) : confirmed && !dirty ? c.included : c.allSet}</p>
      {selected.length > 0 && !readOnly && <button type="button" className="iv-reset" onClick={() => { setAllocations({}); setSuccess(false); }}>{c.clear}</button>}
      {dirty && confirmed && <p className="iv-unsaved">{c.unsaved}</p>}
    </div><div className="iv-summary-foot"><Icon name="lock" size={13} /> {c.notOwn}</div></aside></div>
    <div className="iv-mobile-balance"><div><span>{c.availableL}</span><strong>{money(remaining, lang)}</strong></div><button className="btn btn-primary btn-sm" type="button" disabled={!canSubmit} onClick={() => { setSaveError(""); setReview(true); }}>{c.review} <Icon name="arrow" size={16} /></button></div>
    <dialog ref={dialog} className="iv-dialog" onCancel={(event) => { if (saving) event.preventDefault(); }} onClose={() => setReview(false)}><div className="iv-dialog-head"><span className="iv-label">{c.step3}</span><button type="button" aria-label={c.closeReview} disabled={saving} onClick={() => setReview(false)}><Icon name="close" /></button></div><h2>{c.bet}<span className="iv-blue">.</span></h2><p>{c.soFar} {confirmed ? c.replaces : c.joins}</p><div className="iv-review-list">{selected.map((team) => <div key={team.id}><span>{team.name}</span><strong>{money(allocations[team.id], lang)}</strong></div>)}<div className="iv-review-total"><span>total</span><strong>{money(total, lang)}</strong></div></div>{saveError && <p className="iv-error" role="alert">{saveError}</p>}<button type="button" className="btn btn-primary iv-confirm" disabled={saving || !canSubmit} onClick={() => void confirm()}>{saving ? c.savingI : c.confirmI}<Icon name="arrow" size={18} /></button><button type="button" className="iv-dialog-back" disabled={saving} onClick={() => setReview(false)}>{c.keep}</button></dialog>
  </>;
}
