"use client";

import { useEffect, useState, type CSSProperties, type ReactNode } from "react";
import { GlyphField } from "../components/GlyphField";
import { useLang } from "../components/LangProvider";
import { reducedMotion } from "../components/useInView";
import { NUMBER_LOCALE, type Lang } from "../i18n";
import type { WrappedMetrics } from "@/lib/wrapped-types";

// Las tarjetas de build 101 wrapped. Una idea por pantalla: el dato enorme, una
// línea que lo explica y, como mucho, un renglón de detalle.

type M = WrappedMetrics;
const FMT = { es: new Intl.NumberFormat(NUMBER_LOCALE.es), en: new Intl.NumberFormat(NUMBER_LOCALE.en) };

// Los nombres de equipos, los mensajes de commit y las palabras van como los
// escribieron, en los dos idiomas.
const COPY = {
  es: {
    perHour: "commits/hora",
    outside: "fuera del evento",
    glyph: "wrapped, escrito con ceros y unos",
    intro: (teams: string) => `${teams} equipos. un fin de semana. esto es lo que construyeron.`,
    introSub: "sáb 17 — dom 18 oct · fium · latu · horas de uruguay",
    added: "líneas escritas",
    removed: "líneas borradas",
    files: "archivos",
    receipt: "el recibo",
    receiptTitle: ["todo lo que", "se construyó", "este finde."],
    receiptSub: "sin contar dependencias, lockfiles ni builds.",
    dates: "17—18 oct",
    net: "líneas netas",
    receiptFoot: "* el café no se contó. build. ship. repeat.",
    heat: "cuándo se programó",
    heatTitle: "el pulso de la hackathon, hora por hora.",
    peak: "hora pico",
    peakCaption: "la hora con más commits de todo el finde.",
    between: (a: string, b: string) => `entre las ${a} y las ${b}`,
    fast: "salida rápida",
    fastCaption: "del kickoff al primer commit.",
    fastSub: "fue el equipo que arrancó más rápido.",
    owl: "el búho",
    owlCaption: "el último commit de la noche.",
    venueClosed: (t: string) => `la sede cerró a las ${t}`,
    fromHome: "commits se hicieron desde casa, entre las 21:00 y las 09:00.",
    early: "madrugador",
    earlyCaption: "el primer commit del domingo.",
    slept: "durmieron?",
    rest: (team: string) => `fue el descanso más largo de ${team} en toda la noche.`,
    respect: "entre las 21:00 y las 09:00. respeto.",
    last: "a último minuto",
    lastCaption: (min: number) => `commits en los últimos ${min} minutos antes del cierre.`,
    lastTeams: (teams: string) => `${teams} equipos`,
    lastSub: "empujando hasta el final.",
    monster: "el commit monstruo",
    monsterCaption: "líneas cambiadas en un solo commit.",
    inFiles: (files: string) => `en ${files} archivos`,
    words: "lo que más se escribió",
    wordsTitle: "las palabras de los commits.",
    counter: "el contador",
    counterTitle: "cuántas veces lo escribieron.",
    longest: "el más largo",
    chars: "caracteres",
    char: "caracter",
    shortest: "el más corto",
    enough: "no hacía falta más.",
    ai: "la IA en el equipo",
    aiCaption: "de los commits se escribieron junto a un agente de IA.",
    aiSub: (total: string) => `de ${total} commits con un trailer de claude, cursor, copilot, kiro y compañía.`,
    stack: "el stack",
    stackTitle: "con qué construyeron.",
    stackUnit: "equipos que lo usan",
    languages: "lenguajes",
    languagesTitle: "en qué se escribió.",
    languagesSub: "porcentaje del código de todos los repos",
    ranking: "ranking de commits",
    rankingTitle: "los equipos que más commitearon.",
    finalist: "finalista",
    balanced: "el equipo más parejo",
    balancedCaption: "el reparto de commits más parejo de la hackathon.",
    balancedSub: (shares: string, commits: string) => `${shares} de ${commits} commits. trabajo en equipo de verdad.`,
    teams: "equipos",
    withAi: "con IA",
    hourly: "commits por hora",
    monsterShort: "commit monstruo",
    topTeams: "top equipos",
    thanks: "gracias, builders. nos vemos en build 101 | batch 2.",
    lines: "líneas",
  },
  en: {
    perHour: "commits/hour",
    outside: "outside the event",
    glyph: "wrapped, written in zeros and ones",
    intro: (teams: string) => `${teams} teams. one weekend. this is what they built.`,
    introSub: "sat 17 — sun 18 oct · fium · latu · uruguay time",
    added: "lines written",
    removed: "lines deleted",
    files: "files",
    receipt: "the receipt",
    receiptTitle: ["everything", "that got built", "this weekend."],
    receiptSub: "not counting dependencies, lockfiles or builds.",
    dates: "Oct 17–18",
    net: "net lines",
    receiptFoot: "* coffee not included. build. ship. repeat.",
    heat: "when they coded",
    heatTitle: "the hackathon's pulse, hour by hour.",
    peak: "peak hour",
    peakCaption: "the hour with the most commits all weekend.",
    between: (a: string, b: string) => `between ${a} and ${b}`,
    fast: "fast start",
    fastCaption: "from kickoff to first commit.",
    fastSub: "was the quickest team off the mark.",
    owl: "the night owl",
    owlCaption: "the last commit of the night.",
    venueClosed: (t: string) => `the venue closed at ${t}`,
    fromHome: "commits were made from home, between 21:00 and 09:00.",
    early: "early bird",
    earlyCaption: "the first commit on Sunday.",
    slept: "did they sleep?",
    rest: (team: string) => `was ${team}'s longest break all night.`,
    respect: "between 21:00 and 09:00. respect.",
    last: "down to the wire",
    lastCaption: (min: number) => `commits in the last ${min} minutes before the deadline.`,
    lastTeams: (teams: string) => `${teams} teams`,
    lastSub: "pushing to the very end.",
    monster: "the monster commit",
    monsterCaption: "lines changed in a single commit.",
    inFiles: (files: string) => `in ${files} files`,
    words: "what they typed most",
    wordsTitle: "the words in the commits.",
    counter: "the counter",
    counterTitle: "how many times they typed it.",
    longest: "the longest",
    chars: "characters",
    char: "character",
    shortest: "the shortest",
    enough: "nothing more needed.",
    ai: "AI on the team",
    aiCaption: "of commits were written alongside an AI agent.",
    aiSub: (total: string) => `of ${total} commits carry a trailer from claude, cursor, copilot, kiro and friends.`,
    stack: "the stack",
    stackTitle: "what they built with.",
    stackUnit: "teams using it",
    languages: "languages",
    languagesTitle: "what it was written in.",
    languagesSub: "share of the code across all repos",
    ranking: "commit ranking",
    rankingTitle: "the teams with the most commits.",
    finalist: "finalist",
    balanced: "the most balanced team",
    balancedCaption: "the most even commit split of the hackathon.",
    balancedSub: (shares: string, commits: string) => `${shares} of ${commits} commits. real teamwork.`,
    teams: "teams",
    withAi: "with AI",
    hourly: "commits per hour",
    monsterShort: "monster commit",
    topTeams: "top teams",
    thanks: "thank you, builders. see you at build 101 | batch 2.",
    lines: "lines",
  },
};

/** Textos y formato de números en el idioma de la página. */
function useCopy() {
  const lang = useLang();
  return { lang, c: COPY[lang], n: (v: number) => FMT[lang].format(Math.round(v)) };
}

const DAYS_EN: Record<string, string> = { "sáb": "sat", dom: "sun" };
/** "sáb 17" viene así en metrics.json. */
const dayLabel = (label: string, lang: Lang) =>
  lang === "en" ? label.replace(/^\S+/, (d) => DAYS_EN[d] ?? d) : label;

const pad = (i: number) => String(i).padStart(2, "0");
const pct = (part: number, total: number) => (total ? Math.round((part / total) * 100) : 0);
const vars = (v: Record<string, string | number>) => v as CSSProperties;

/** Cuenta de 0 al valor al aparecer (ease-out, ~1.4 s). */
function useCountUp(target: number, ms = 1400) {
  const [v, setV] = useState(() => (reducedMotion() ? target : 0));
  useEffect(() => {
    let raf = 0;
    const still = reducedMotion();
    const t0 = performance.now() + 250;
    const tick = (now: number) => {
      const t = still ? 1 : Math.min(1, Math.max(0, (now - t0) / ms));
      setV(target * (1 - Math.pow(1 - t, 4)));
      if (t < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [target, ms]);
  return v;
}

function Count({ to, suffix }: { to: number; suffix?: string }) {
  const { n } = useCopy();
  const v = useCountUp(to);
  return (
    <>
      {n(v)}
      {suffix ? <small>{suffix}</small> : null}
    </>
  );
}

/** Aparece escalonado: `i` es el orden. */
function In({ i = 0, className = "", children, as: Tag = "div" }: { i?: number; className?: string; children: ReactNode; as?: "div" | "p" | "h2" | "li" }) {
  return (
    <Tag className={`wr-in ${className}`} style={vars({ "--i": i })}>
      {children}
    </Tag>
  );
}

function Head({ idx, label }: { idx: number; label: string }) {
  return (
    <In className="wr-head">
      <span className="wr-idx">{pad(idx)}</span>
      <span className="wr-eyebrow">// {label}</span>
    </In>
  );
}

function Quote({ text }: { text: string | null }) {
  return text ? <span className="wr-quote">“{text}”</span> : null;
}

function Bars({ rows, compact = false, max }: { rows: { name: ReactNode; value: number; label?: string }[]; compact?: boolean; max?: number }) {
  const { n } = useCopy();
  const top = max ?? Math.max(1, ...rows.map((r) => r.value));
  return (
    <ol className={`wr-bars ${compact ? "compact" : ""}`}>
      {rows.map((r, i) => (
        <li key={i} className="wr-bar wr-in" style={vars({ "--i": i + 1 })}>
          <span className="wr-bar-n">{pad(i + 1)}</span>
          <span className="wr-bar-name">{r.name}</span>
          <span className="wr-bar-track">
            <span className="wr-bar-fill" style={vars({ "--w": `${Math.max(2, (r.value / top) * 100)}%`, "--i": i })} />
          </span>
          <span className="wr-bar-v">{r.label ?? n(r.value)}</span>
        </li>
      ))}
    </ol>
  );
}

export function Heatmap({ m, compact = false }: { m: M; compact?: boolean }) {
  const { lang, c, n } = useCopy();
  const { days, max } = m.heatmap;
  const peak = m.peak;
  return (
    <div>
      <div className="wr-heat">
        {days.map((d, di) => (
          <div key={d.label} style={{ display: "contents" }}>
            <span className="wr-heat-day">{dayLabel(d.label, lang)}</span>
            {d.hours.map((v, h) => {
              const isPeak = peak && peak.day === d.label && peak.hour === h;
              return (
                <i
                  key={h}
                  className={`wr-cell ${v === null ? "off" : ""} ${isPeak ? "peak" : ""}`}
                  style={vars({ "--p": v ? `${Math.round(12 + (v / Math.max(1, max)) * 88)}%` : "0%", "--c": h + di * 4 })}
                />
              );
            })}
          </div>
        ))}
        <span />
        {Array.from({ length: 24 }, (_, h) => (
          <span key={h} className="wr-heat-hour">
            {h % 3 === 0 ? pad(h) : ""}
          </span>
        ))}
      </div>
      {!compact ? (
        <div className="wr-heat-legend wr-in" style={vars({ "--i": 3 })}>
          <span>
            <i style={{ background: "var(--surface)" }} />0
          </span>
          <span>
            <i style={{ background: "var(--accent)" }} />
            {n(max)} {c.perHour}
          </span>
          <span>
            <i style={{ border: "1px dashed var(--line)" }} />
            {c.outside}
          </span>
        </div>
      ) : null}
    </div>
  );
}

// ---------- tarjetas ----------

type CardProps = { m: M; idx: number };

export function Intro({ m }: CardProps) {
  const { c, n } = useCopy();
  return (
    <>
      <In className="wr-cmd">
        <span className="sig">$</span>build101 --wrapped<span className="wr-caret" />
      </In>
      <In i={1}>
        <GlyphField className="wr-glyph" lines={["wrapped"]} label={c.glyph} />
      </In>
      <In i={2} as="p" className="wr-caption" >
        {c.intro(n(m.totals.teams))}
      </In>
      <In i={3} as="p" className="wr-sub">
        {c.introSub}
      </In>
    </>
  );
}

export function Receipt({ m, idx }: CardProps) {
  const { c } = useCopy();
  const t = m.totals;
  const lines: [string, number][] = [
    ["commits", t.commits],
    [c.added, t.linesAdded],
    [c.removed, t.linesDeleted],
    [c.files, t.files],
    ["builders", t.builders],
    ["repos", t.repos],
    ...(t.prs ? ([["pull requests", t.prs]] as [string, number][]) : []),
  ];
  return (
    <div className="wr-split">
      <div>
        <Head idx={idx} label={c.receipt} />
        <In i={1} as="h2" className="wr-title">
          {c.receiptTitle[0]}
          <br />
          {c.receiptTitle[1]}
          <br />
          {c.receiptTitle[2]}
        </In>
        <In i={2} as="p" className="wr-sub">
          {c.receiptSub}
        </In>
      </div>
      <In i={2} className="wr-receipt">
        <div className="wr-receipt-head">
          <span>build 101</span>
          <span>{c.dates}</span>
        </div>
        <ul className="wr-receipt-lines">
          {lines.map(([item, v]) => (
            <li key={item}>
              <span>{item}</span>
              <span className="wr-dots" aria-hidden />
              <span className="wr-price">
                <Count to={v} />
              </span>
            </li>
          ))}
        </ul>
        <div className="wr-receipt-total">
          <span>{c.net}</span>
          <span className="wr-receipt-sum">
            +<Count to={Math.max(0, t.linesAdded - t.linesDeleted)} />
          </span>
        </div>
        <p className="wr-receipt-foot">{c.receiptFoot}</p>
      </In>
    </div>
  );
}

export function HeatCard({ m, idx }: CardProps) {
  const { c } = useCopy();
  return (
    <>
      <Head idx={idx} label={c.heat} />
      <In i={1} as="h2" className="wr-title" >
        {c.heatTitle}
      </In>
      <In i={2} className="" >
        <div style={{ marginTop: "calc(var(--u) * 4)" }}>
          <Heatmap m={m} />
        </div>
      </In>
    </>
  );
}

export function Peak({ m, idx }: CardProps) {
  const { lang, c, n } = useCopy();
  const p = m.peak!;
  return (
    <>
      <Head idx={idx} label={c.peak} />
      <In i={1} className="wr-hero glow">
        {pad(p.hour)}:00
      </In>
      <In i={2} as="p" className="wr-caption">
        {c.peakCaption}
      </In>
      <In i={3} as="p" className="wr-sub">
        <strong>{dayLabel(p.day, lang)}</strong> · <span className="wr-blue">{n(p.count)} commits</span> {c.between(`${pad(p.hour)}:00`, `${pad((p.hour + 1) % 24)}:00`)}
      </In>
    </>
  );
}

const duration = (min: number) => (min < 60 ? `${min} min` : `${Math.floor(min / 60)}h ${pad(min % 60)}m`);

export function FastStart({ m, idx }: CardProps) {
  const { c } = useCopy();
  const f = m.fastStart!;
  return (
    <>
      <Head idx={idx} label={c.fast} />
      <In i={1} className="wr-hero glow">
        {f.minutes < 60 ? (
          <>
            <Count to={f.minutes} />
            <small>min</small>
          </>
        ) : (
          duration(f.minutes)
        )}
      </In>
      <In i={2} as="p" className="wr-caption">
        {c.fastCaption}
      </In>
      <In i={3} as="p" className="wr-sub">
        <strong>{f.team}</strong> {c.fastSub}
      </In>
    </>
  );
}

export function Owl({ m, idx }: CardProps) {
  const { c } = useCopy();
  const o = m.owl!;
  return (
    <div className="wr-split">
      <div>
        <Head idx={idx} label={c.owl} />
        <In i={1} className="wr-hero glow">
          {o.time}
        </In>
        <In i={2} as="p" className="wr-caption">
          {c.owlCaption}
        </In>
        <In i={3} as="p" className="wr-sub">
          <strong>{o.team}</strong> {o.message ? <>· <Quote text={o.message} /></> : null}
        </In>
      </div>
      <In i={3} className="wr-side">
        <p className="wr-k">{c.venueClosed(m.window.venueClose)}</p>
        <p className="wr-hero wr-hero-md" style={{ marginTop: "calc(var(--u) * 1.4)" }}>
          <Count to={o.afterHours} />
        </p>
        <p className="wr-sub">{c.fromHome}</p>
      </In>
    </div>
  );
}

export function EarlyBird({ m, idx }: CardProps) {
  const { c } = useCopy();
  const e = m.earlyBird!;
  return (
    <>
      <Head idx={idx} label={c.early} />
      <In i={1} className="wr-hero glow">
        {e.time}
      </In>
      <In i={2} as="p" className="wr-caption">
        {c.earlyCaption}
      </In>
      <In i={3} as="p" className="wr-sub">
        <strong>{e.team}</strong> {e.message ? <>· <Quote text={e.message} /></> : null}
      </In>
    </>
  );
}

export function Sleepless({ m, idx }: CardProps) {
  const { c, n } = useCopy();
  const s = m.sleepless!;
  return (
    <>
      <Head idx={idx} label={c.slept} />
      <In i={1} className="wr-hero glow">
        {duration(s.longestRestMin)}
      </In>
      <In i={2} as="p" className="wr-caption">
        {c.rest(s.team)}
      </In>
      <In i={3} as="p" className="wr-sub">
        <span className="wr-blue">{n(s.nightCommits)} commits</span> {c.respect}
      </In>
    </>
  );
}

export function LastMinute({ m, idx }: CardProps) {
  const { c, n } = useCopy();
  const l = m.lastMinute;
  return (
    <>
      <Head idx={idx} label={c.last} />
      <In i={1} className="wr-hero glow">
        <Count to={l.count} />
      </In>
      <In i={2} as="p" className="wr-caption">
        {c.lastCaption(l.minutes)}
      </In>
      <In i={3} as="p" className="wr-sub">
        <strong>{c.lastTeams(n(l.teams))}</strong> {c.lastSub}
      </In>
    </>
  );
}

export function Monster({ m, idx }: CardProps) {
  const { c, n } = useCopy();
  const k = m.monster!;
  return (
    <>
      <Head idx={idx} label={c.monster} />
      <In i={1} className="wr-hero glow">
        <Count to={k.lines} />
      </In>
      <In i={2} as="p" className="wr-caption">
        {c.monsterCaption}
      </In>
      <In i={3} as="p" className="wr-sub">
        <strong>{k.team}</strong> · <span className="wr-blue wr-mono">+{n(k.added)} −{n(k.deleted)}</span> {c.inFiles(n(k.files))}
        {k.message ? (
          <>
            <br />
            <Quote text={k.message} />
          </>
        ) : null}
      </In>
    </>
  );
}

export function Words({ m, idx }: CardProps) {
  const { c, n } = useCopy();
  const words = m.words.slice(0, 16);
  const max = words[0]?.count ?? 1;
  return (
    <>
      <Head idx={idx} label={c.words} />
      <In i={1} as="h2" className="wr-title" >
        {c.wordsTitle}
      </In>
      <div className="wr-cloud" style={{ marginTop: "calc(var(--u) * 3.6)" }}>
        {words.map((w, i) => (
          <span key={w.word} className="wr-in" style={vars({ "--s": (1.8 + Math.sqrt(w.count / max) * 4.6).toFixed(2), "--i": Math.min(i, 10) * 0.6 + 1 })}>
            {w.word}
            <sup>{n(w.count)}</sup>
          </span>
        ))}
      </div>
    </>
  );
}

export function Counters({ m, idx }: CardProps) {
  const { c } = useCopy();
  const counters = m.counters.filter((k) => k.count > 0);
  const max = Math.max(...counters.map((k) => k.count));
  return (
    <>
      <Head idx={idx} label={c.counter} />
      <In i={1} as="h2" className="wr-title">
        {c.counterTitle}
      </In>
      <div className="wr-tiles" style={{ marginTop: "calc(var(--u) * 3.6)" }}>
        {counters.map((k, i) => (
          <In key={k.label} i={i * 0.5 + 2} className={`wr-tile ${k.count === max ? "hot" : ""}`}>
            <div className="wr-tile-v">
              <Count to={k.count} />
            </div>
            <div className="wr-tile-l">{k.label === "emojis" ? "emojis" : `“${k.label}”`}</div>
          </In>
        ))}
      </div>
    </>
  );
}

export function Extremes({ m, idx }: CardProps) {
  const { c } = useCopy();
  const long = m.longest!;
  const short = m.shortest!;
  return (
    <div className="wr-split">
      <div>
        <Head idx={idx} label={c.longest} />
        <In i={1} className="wr-hero wr-hero-md">
          <Count to={long.chars} />
          <small>{c.chars}</small>
        </In>
        <In i={2} as="p" className="wr-long">
          “{long.message}”
        </In>
        <In i={3} as="p" className="wr-sub">
          <strong>{long.team}</strong>
        </In>
      </div>
      <In i={2} className="wr-side">
        <p className="wr-eyebrow">// {c.shortest}</p>
        <p className="wr-k" style={{ marginTop: "calc(var(--u) * 2.4)" }}>
          $ git commit -m
        </p>
        <p className="wr-short">&quot;{short.message}&quot;</p>
        <p className="wr-sub">
          <strong>{short.team}</strong> · {short.chars} {short.chars === 1 ? c.char : c.chars}. {c.enough}
        </p>
      </In>
    </div>
  );
}

export function Funny({ m, idx }: CardProps) {
  return (
    <>
      <Head idx={idx} label="top 5 commits" />
      <ol className="wr-msgs">
        {m.funny.slice(0, 5).map((f, i) => (
          <In key={i} i={i + 1} as="li" className="wr-msg">
            <span className="wr-msg-n">{pad(i + 1)}</span>
            <span className="wr-msg-t">
              “{f.message}”<span className="wr-msg-team">{f.team}</span>
            </span>
          </In>
        ))}
      </ol>
    </>
  );
}

export function AiShare({ m, idx }: CardProps) {
  const { c, n } = useCopy();
  const p = pct(m.ai.coauthored, m.ai.total);
  return (
    <div className="wr-split">
      <div>
        <Head idx={idx} label={c.ai} />
        <In i={1} className="wr-hero glow">
          <Count to={p} suffix="%" />
        </In>
        <In i={2} as="p" className="wr-caption">
          {c.aiCaption}
        </In>
        <In i={3} as="p" className="wr-sub">
          <span className="wr-blue">{n(m.ai.coauthored)}</span> {c.aiSub(n(m.ai.total))}
        </In>
      </div>
      <In i={2} className="wr-side">
        <div className="wr-waffle" aria-hidden>
          {Array.from({ length: 100 }, (_, i) => (
            <i key={i} className={i < p ? "on" : ""} style={vars({ "--c": i })} />
          ))}
        </div>
      </In>
    </div>
  );
}

function RankCard({ idx, label, title, rows, unit }: { idx: number; label: string; title: string; rows: { name: string; teams: number }[]; unit: string }) {
  return (
    <>
      <Head idx={idx} label={label} />
      <In i={1} as="h2" className="wr-title">
        {title}
      </In>
      <In i={1} as="p" className="wr-sub">
        {unit}
      </In>
      <div style={{ marginTop: "calc(var(--u) * 3)" }}>
        <Bars rows={rows.slice(0, 7).map((r) => ({ name: r.name, value: r.teams }))} />
      </div>
    </>
  );
}

export function Frameworks({ m, idx }: CardProps) {
  const { c } = useCopy();
  return <RankCard idx={idx} label={c.stack} title={c.stackTitle} rows={m.frameworks} unit={c.stackUnit} />;
}

export function Languages({ m, idx }: CardProps) {
  const { lang, c } = useCopy();
  const langs = m.languages;
  return (
    <>
      <Head idx={idx} label={c.languages} />
      <In i={1} as="h2" className="wr-title">
        {c.languagesTitle}
      </In>
      <In i={1} as="p" className="wr-sub">
        {c.languagesSub}
      </In>
      <div style={{ marginTop: "calc(var(--u) * 3)" }}>
        <Bars compact max={100} rows={langs.map((l) => ({ name: lang === "en" && l.name === "otros" ? "other" : l.name, value: l.pct, label: `${l.pct.toLocaleString(NUMBER_LOCALE[lang])}%` }))} />
      </div>
    </>
  );
}

export function Teams({ m, idx }: CardProps) {
  const { c } = useCopy();
  const anyFinal = m.teams.some((t) => t.finalista);
  return (
    <>
      <Head idx={idx} label={c.ranking} />
      <In i={1} as="h2" className="wr-title">
        {c.rankingTitle}
      </In>
      <div style={{ marginTop: "calc(var(--u) * 3)" }}>
        <Bars
          compact
          rows={m.teams.slice(0, 8).map((t) => ({
            name: (
              <>
                {t.team}
                {anyFinal && t.finalista ? <span className="wr-tag">{c.finalist}</span> : null}
              </>
            ),
            value: t.commits,
          }))}
        />
      </div>
    </>
  );
}

export function Balanced({ m, idx }: CardProps) {
  const { c, n } = useCopy();
  const b = m.balanced!;
  const max = Math.max(...b.shares);
  return (
    <div className="wr-split">
      <div>
        <Head idx={idx} label={c.balanced} />
        <In i={1} as="h2" className="wr-title" >
          {b.team}
        </In>
        <In i={2} as="p" className="wr-caption">
          {c.balancedCaption}
        </In>
        <In i={3} as="p" className="wr-sub">
          {c.balancedSub(b.shares.map((s) => `${s}%`).join(" · "), n(b.commits))}
        </In>
      </div>
      <In i={2} className="wr-side">
        <div className="wr-shares">
          {b.shares.map((s, i) => (
            <div key={i} className="wr-share">
              <span>{s}%</span>
              <i style={vars({ "--h": `${(s / max) * 82}%`, "--i": i })} />
            </div>
          ))}
        </div>
      </In>
    </div>
  );
}

export function Dashboard({ m }: CardProps) {
  const { c, n } = useCopy();
  const t = m.totals;
  const tiles: [string, number, string?][] = [
    ["commits", t.commits],
    [c.added, t.linesAdded],
    ["builders", t.builders],
    [c.teams, t.teams],
    [c.withAi, pct(m.ai.coauthored, m.ai.total), "%"],
  ];
  return (
    <div className="wr-dash">
      <div className="wr-tiles">
        {tiles.map(([label, v, suffix], i) => (
          <In key={label} i={i * 0.5} className={`wr-tile ${i === 4 ? "hot" : ""}`}>
            <div className="wr-tile-v">
              <Count to={v} />
              {suffix}
            </div>
            <div className="wr-tile-l">{label}</div>
          </In>
        ))}
      </div>
      <In i={2} className="wr-panel">
        <p className="wr-k">$ build101 --status · {c.hourly}</p>
        <Heatmap m={m} compact />
        <div className="wr-mini">
          {m.peak ? (
            <p>
              <span>{c.peak}</span>
              {pad(m.peak.hour)}:00
            </p>
          ) : null}
          {m.owl ? (
            <p>
              <span>{c.owl}</span>
              {m.owl.time}
            </p>
          ) : null}
          {m.monster ? (
            <p>
              <span>{c.monsterShort}</span>
              {n(m.monster.lines)}
            </p>
          ) : null}
        </div>
      </In>
      <In i={3} className="wr-panel">
        <p className="wr-k">{c.topTeams}</p>
        <Bars rows={m.teams.slice(0, 5).map((tm) => ({ name: tm.team, value: tm.commits }))} />
      </In>
    </div>
  );
}

export function Outro({ m }: CardProps) {
  const { c, n } = useCopy();
  return (
    <>
      <In className="wr-cmd">
        <span className="sig">$</span>git push origin main<span className="wr-caret" />
      </In>
      <In i={1} as="h2" className="wr-big-word" >
        build. ship. repeat.
      </In>
      <In i={2} as="p" className="wr-caption">
        {c.thanks}
      </In>
      <In i={3} as="p" className="wr-sub">
        {n(m.totals.commits)} commits · {n(m.totals.linesAdded)} {c.lines} · {n(m.totals.teams)} {c.teams} · build101.dev
      </In>
    </>
  );
}
