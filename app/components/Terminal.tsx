"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import { WindowChrome } from "./WindowChrome";
import { SPIN, reducedMotion, useInView } from "./useInView";
import { APPLY_CLOSED_MESSAGE, APPLY_OPEN, SPONSORS_EMAIL, TEAMS_TOTAL } from "../event";
import type { Lang } from "../i18n";
import { useLang } from "./LangProvider";

type Line =
  | { k: "cmd"; text: string }
  | { k: "task"; text: string }
  | { k: "comment"; text: string }
  | { k: "step"; n: string; text: string }
  | { k: "q"; q: string; a: string }
  | { k: "blank" }
  | { k: "quote" };

const COPY = {
  es: {
    window: APPLY_OPEN ? "~/build-101 · admisiones" : "~/build-101 · edición 01",
    steps: APPLY_OPEN
      ? ["completá tu inscripción", "revisamos tu postulación", "te confirmamos por email"]
      : ["primera edición ✔", `${TEAMS_TOTAL} equipos, productos de IA funcionando`, "próxima edición: pronto"],
    quote: "se evalúa funcionando, no en slides",
    thinking: "pensando…",
    offline: "ask: sin conexión. probá help",
    commands: "comandos",
    askArg: "ask <pregunta>",
    catArg: "cat <archivo>",
    brief: "consigna",
    apply: "inscribite",
    coffee: "cafe",
    usage: "uso",
    askExample: "ask va a haber otra edición?",
    files: "builders/ mentores/ sponsors/",
    otherFiles: "consigna.md reglas.txt",
    readme: [
      "la hackathon de IA más grande de uruguay. un producto de IA real,",
      "construido en un fin de semana y pitcheado en vivo.",
    ],
    briefLocked: ["se revela en el kickoff. lo único seguro:", "se evalúa funcionando y pitcheado en vivo."],
    rules: [
      "1. se construye durante el evento.",
      "2. pitch en vivo, con el producto funcionando.",
      "3. equipos de 3 personas.",
    ],
    tryIt: "probá",
    sponsors: "gold · silver · partners · instituciones · nos dan energía — sumate →",
    whoami: APPLY_OPEN
      ? "un builder a punto de inscribirse — tipeá"
      : "un builder esperando el próximo build — inscripciones cerradas",
    pouring: "{c.pouring}",
    matrix: "entrando a la matrix…",
    crash: "lanzando excepción no controlada…",
    denied: "permiso denegado.",
    rm: "buen intento — el repo se queda.",
    opening: "abriendo inscripción…",
    askHint: "preguntale algo:",
    helpHint: ["es interactiva: escribí", "y dale enter ↵"],
    label: "terminal interactiva",
    placeholder: "escribí un comando…",
  },
  en: {
    window: APPLY_OPEN ? "~/build-101 · admissions" : "~/build-101 · edition 01",
    steps: APPLY_OPEN
      ? ["fill in your application", "we review it", "we confirm by email"]
      : ["first edition ✔", `${TEAMS_TOTAL} teams, working AI products`, "next edition: soon"],
    quote: "judged on what runs, not on slides",
    thinking: "thinking…",
    offline: "ask: offline. try help",
    commands: "commands",
    askArg: "ask <question>",
    catArg: "cat <file>",
    brief: "brief",
    apply: "apply",
    coffee: "coffee",
    usage: "usage",
    askExample: "ask will there be another edition?",
    files: "builders/ mentors/ sponsors/",
    otherFiles: "brief.md rules.txt",
    readme: [
      "Uruguay's largest AI hackathon. a real AI product,",
      "built in one weekend and pitched live.",
    ],
    briefLocked: ["revealed at kickoff. the only sure thing:", "it's judged running and pitched live."],
    rules: [
      "1. you build it during the event.",
      "2. live pitch, with the product running.",
      "3. teams of 3 people.",
    ],
    tryIt: "try",
    sponsors: "gold · silver · partners · institutions · keeping us fueled — join in →",
    whoami: APPLY_OPEN
      ? "a builder about to apply — type"
      : "a builder waiting for the next build — applications closed",
    pouring: "pouring coffee… (unlimited during the event)",
    matrix: "entering the matrix…",
    crash: "throwing unhandled exception…",
    denied: "permission denied.",
    rm: "nice try — the repo stays.",
    opening: "opening applications…",
    askHint: "ask it something:",
    helpHint: ["it's interactive: type", "and hit enter ↵"],
    label: "interactive terminal",
    placeholder: "type a command…",
  },
};

const script = (lang: Lang): Line[] => [
  { k: "cmd", text: APPLY_OPEN ? "build101 --join" : "build101 --status" },
  { k: "blank" },
  ...COPY[lang].steps.map((text, i) => ({ k: "step" as const, n: `0${i + 1}`, text })),
];
const SCRIPTS = { es: script("es"), en: script("en") };

function StaticLine({ line }: { line: Line }) {
  const c = COPY[useLang()];
  switch (line.k) {
    case "cmd":
      return (
        <div className="prompt-line">
          <span className="sigil">➜</span>
          <span className="cmd">{line.text}</span>
        </div>
      );
    case "task":
      return (
        <div className="out">
          <span className="ok">✔</span> {line.text}…
        </div>
      );
    case "comment":
      return <div className="comment">{line.text}</div>;
    case "step":
      return (
        <div className="out term-step">
          <span className="term-n">{line.n}</span>
          {line.text}
        </div>
      );
    case "q":
      return (
        <div className="prompt-line">
          <span className="sigil blue">?</span>
          <span className="cmd">{line.q}</span>
          <span className="out">› {line.a}</span>
        </div>
      );
    case "blank":
      return <div className="out">&nbsp;</div>;
    case "quote":
      return (
        <div>
          <span className="accent">&quot;</span>zero to product
          <span className="spark">.</span>{" "}
          <span className="accent">{c.quote}</span>
          <span className="accent">&quot;</span>
        </div>
      );
  }
}

type Active = { i: number; typed: string; spinning: boolean; showA: boolean };
type ReplEntry = { id: number; node: ReactNode };

/** Respuesta de `ask <pregunta>`: spinner mientras piensa, después el texto
 *  de /api/ask a medida que llega (streaming). */
function AskAnswer({ question }: { question: string }) {
  const lang = useLang();
  const c = COPY[lang];
  const ref = useRef<HTMLDivElement>(null);
  const [answer, setAnswer] = useState("");
  const [state, setState] = useState<"thinking" | "streaming" | "done" | "error">("thinking");
  const [frame, setFrame] = useState(0);

  useEffect(() => {
    if (state !== "thinking") return;
    const id = setInterval(() => setFrame((f) => f + 1), 80);
    return () => clearInterval(id);
  }, [state]);

  useEffect(() => {
    const abort = new AbortController();
    (async () => {
      try {
        const res = await fetch(`/api/ask?lang=${lang}`, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ q: question }),
          signal: abort.signal,
        });
        if (!res.body) throw new Error("sin body");
        if (!res.ok) {
          setAnswer(await res.text());
          setState("error");
          return;
        }
        const reader = res.body.getReader();
        const decoder = new TextDecoder();
        setState("streaming");
        for (;;) {
          const { done, value } = await reader.read();
          if (done) break;
          setAnswer((a) => a + decoder.decode(value, { stream: true }));
        }
        setState("done");
      } catch {
        if (abort.signal.aborted) return;
        setAnswer(COPY[lang].offline);
        setState("error");
      }
    })();
    return () => abort.abort();
  }, [question, lang]);

  // la terminal tiene alto fijo: mantenela scrolleada al final mientras llega texto
  useEffect(() => {
    const body = ref.current?.closest(".term-body");
    if (body) body.scrollTop = body.scrollHeight;
  }, [answer, state]);

  if (state === "thinking")
    return (
      <div className="out" ref={ref}>
        <span className="spin-glyph">{SPIN[frame % SPIN.length]}</span> {c.thinking}
      </div>
    );
  return (
    <div className={state === "error" ? "del-text" : "cmd"} ref={ref}>
      {answer}
      {state === "streaming" && <span className="cursor sm" />}
    </div>
  );
}

// ---- REPL command interpreter ----
// Los comandos andan en los dos idiomas; la ayuda muestra los de la página.
function runCommand(
  raw: string,
  lang: Lang,
  askEnabled: boolean,
): {
  out: ReactNode[];
  action?: "clear" | "inscribite" | "matrix" | "crash";
} {
  const c = COPY[lang];
  const cmd = raw.trim();
  const lower = cmd.toLowerCase();
  const O = (n: ReactNode) => [n];

  if (lower === "") return { out: [] };
  if (lower === "help" || lower === "?")
    return {
      out: O(
        <div className="out">
          {c.commands}:{" "}
          {askEnabled && (
            <>
              <span className="accent">{c.askArg}</span> ·{" "}
            </>
          )}
          <span className="accent">ls</span> ·{" "}
          <span className="accent">{c.catArg}</span> ·{" "}
          <span className="accent">{c.brief}</span> ·{" "}
          <span className="accent">sponsors</span> ·{" "}
          <span className="accent">{c.apply}</span> ·{" "}
          <span className="accent">whoami</span> ·{" "}
          <span className="accent">{c.coffee}</span> ·{" "}
          <span className="accent">clear</span>
        </div>,
      ),
    };
  if (askEnabled && (lower === "ask" || lower.startsWith("ask ")))
    return {
      out: O(
        cmd.slice(3).trim() ? (
          <AskAnswer question={cmd.slice(3).trim()} />
        ) : (
          <div className="out">
            {c.usage}: <span className="accent">{c.askExample}</span>
          </div>
        ),
      ),
    };
  if (lower === "ls" || lower === "ls -la")
    return {
      out: O(
        <div className="out">
          {c.files}{"  "}
          <span className="accent">readme.md</span> {c.otherFiles}
        </div>,
      ),
    };
  if (lower === "cat readme" || lower === "cat readme.md")
    return {
      out: [
        <div className="md-h" key="h"># build 101</div>,
        <div className="out" key="1">{c.readme[0]}</div>,
        <div className="out" key="2">{c.readme[1]}</div>,
      ],
    };
  if (/^(cat )?(consigna|brief)(\.md)?$/.test(lower))
    return {
      out: O(
        <div className="out">
          {c.brief}.md: <span className="accent">locked</span> — {c.briefLocked[0]}{" "}
          <span className="accent">{c.briefLocked[1]}</span>
        </div>,
      ),
    };
  if (/^cat (reglas|rules)(\.txt)?$/.test(lower))
    return {
      out: c.rules.map((rule) => (
        <div className="out" key={rule}>
          {rule}
        </div>
      )),
    };
  if (lower.startsWith("cat"))
    return { out: O(<div className="out">cat: {cmd.slice(3).trim() || "?"}: no such file. {c.tryIt} <span className="accent">ls</span></div>) };
  if (lower === "sponsors")
    return {
      out: O(
        <div className="out">
          {c.sponsors} <span className="accent">{SPONSORS_EMAIL}</span>
        </div>,
      ),
    };
  if (lower === "whoami")
    return { out: O(<div className="out">{c.whoami}{APPLY_OPEN && <> <span className="accent">{c.apply}</span></>}</div>) };
  if (lower === "cafe" || lower === "coffee" || lower === "café")
    return { out: O(<div className="out">{c.pouring}</div>) };
  if (lower === "date")
    return { out: O(<div className="out">{new Date().toString().toLowerCase()}</div>) };
  if (lower === "matrix")
    return { out: O(<div className="ok">{c.matrix}</div>), action: "matrix" };
  if (lower === "crash" || lower === "throw" || lower.startsWith("throw "))
    return { out: O(<div className="del-text">{c.crash}</div>), action: "crash" };
  if (lower === "clear" || lower === "cls") return { out: [], action: "clear" };
  if (lower.startsWith("echo "))
    return { out: O(<div className="out">{cmd.slice(5)}</div>) };
  if (lower.startsWith("sudo"))
    return { out: O(<div className="del-text">{c.denied}</div>) };
  if (lower.startsWith("rm"))
    return { out: O(<div className="del-text">{c.rm}</div>) };
  if (
    lower === "inscribite" ||
    lower === "apply" ||
    lower === "git push" ||
    lower === "git push --inscribite" ||
    lower === "deploy"
  )
    return APPLY_OPEN
      ? { out: O(<div className="ok">{c.opening}</div>), action: "inscribite" }
      : { out: O(<div className="out">{APPLY_CLOSED_MESSAGE[lang]}</div>) };
  return {
    out: O(
      <div className="out">
        command not found: {cmd}. {c.tryIt} <span className="accent">help</span>
      </div>,
    ),
  };
}

export function Terminal({ footer }: { footer?: ReactNode }) {
  const lang = useLang();
  const c = COPY[lang];
  const SCRIPT = SCRIPTS[lang];
  const [ref, inView] = useInView<HTMLDivElement>({ threshold: 0.25 });
  const [done, setDone] = useState(0);
  const [active, setActive] = useState<Active | null>(null);
  const [frame, setFrame] = useState(0);
  const [repl, setRepl] = useState<ReplEntry[]>([]);
  const [input, setInput] = useState("");
  const [askEnabled, setAskEnabled] = useState(false);
  const started = useRef(false);
  const idRef = useRef(0);
  const inputRef = useRef<HTMLInputElement>(null);
  const bodyRef = useRef<HTMLDivElement>(null);

  // spinner ticker
  useEffect(() => {
    const id = setInterval(() => setFrame((f) => f + 1), 80);
    return () => clearInterval(id);
  }, []);

  useEffect(() => {
    if (!inView || started.current) return;
    started.current = true;

    if (reducedMotion()) {
      setDone(SCRIPT.length);
      return;
    }

    let cancelled = false;
    const timers: ReturnType<typeof setTimeout>[] = [];
    const sleep = (ms: number) =>
      new Promise<void>((r) => timers.push(setTimeout(r, ms)));

    const type = async (i: number, text: string, speed: number) => {
      for (let c = 1; c <= text.length; c++) {
        if (cancelled) return;
        setActive({ i, typed: text.slice(0, c), spinning: false, showA: false });
        await sleep(speed);
      }
    };

    (async () => {
      for (let i = 0; i < SCRIPT.length; i++) {
        if (cancelled) return;
        const line = SCRIPT[i];
        if (line.k === "blank" || line.k === "quote") {
          setActive({ i, typed: "", spinning: false, showA: false });
          await sleep(line.k === "quote" ? 280 : 90);
        } else if (line.k === "cmd") {
          await type(i, line.text, 26);
          await sleep(160);
        } else if (line.k === "task") {
          await type(i, line.text, 11);
          setActive({ i, typed: line.text, spinning: true, showA: false });
          await sleep(520);
        } else if (line.k === "comment") {
          await type(i, line.text, 14);
        } else if (line.k === "step") {
          await type(i, line.text, 14);
        } else if (line.k === "q") {
          await type(i, line.q, 20);
          await sleep(140);
          setActive({ i, typed: line.q, spinning: false, showA: true });
          await sleep(280);
        }
        if (cancelled) return;
        setDone(i + 1);
        setActive(null);
        await sleep(line.k === "task" ? 70 : 120);
      }
    })();

    return () => {
      cancelled = true;
      timers.forEach(clearTimeout);
    };
  }, [inView, SCRIPT]);

  const complete = done >= SCRIPT.length;

  // `ask` solo aparece si /api/ask tiene credenciales configuradas
  useEffect(() => {
    if (!complete) return;
    let alive = true;
    fetch("/api/ask")
      .then((r) => (r.ok ? r.json() : { enabled: false }))
      .then((d: { enabled?: boolean }) => alive && setAskEnabled(Boolean(d.enabled)))
      .catch(() => {});
    return () => {
      alive = false;
    };
  }, [complete]);

  // keep the REPL scrolled to the bottom
  useEffect(() => {
    if (bodyRef.current) bodyRef.current.scrollTop = bodyRef.current.scrollHeight;
  }, [repl, complete]);

  const push = (nodes: ReactNode[]) =>
    setRepl((r) => [...r, ...nodes.map((node) => ({ id: idRef.current++, node }))]);

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    const raw = input;
    setInput("");
    push([
      <div className="prompt-line" key="echo">
        <span className="sigil">➜</span>
        <span className="cmd">{raw || " "}</span>
      </div>,
    ]);
    const { out, action } = runCommand(raw, lang, askEnabled);
    if (action === "clear") {
      setRepl([]);
      return;
    }
    push(out);
    if (action === "inscribite") {
      window.dispatchEvent(new CustomEvent("uru:deploy"));
    } else if (action === "matrix") {
      window.dispatchEvent(new CustomEvent("uru:matrix"));
    } else if (action === "crash") {
      window.dispatchEvent(new CustomEvent("uru:crash"));
    }
  };

  const spin = SPIN[frame % SPIN.length];

  return (
    <div ref={ref}>
      <WindowChrome title={c.window}>
        <div
          className="win-body term-body"
          ref={bodyRef}
          onClick={() => complete && inputRef.current?.focus()}
        >
          {SCRIPT.slice(0, done).map((line, i) => (
            <StaticLine key={i} line={line} />
          ))}

          {active &&
            (() => {
              const line = SCRIPT[active.i];
              if (line.k === "cmd")
                return (
                  <div className="prompt-line">
                    <span className="sigil">➜</span>
                    <span className="cmd">{active.typed}</span>
                    <span className="cursor" />
                  </div>
                );
              if (line.k === "task")
                return (
                  <div className="out">
                    <span className="spin-glyph">
                      {active.spinning ? spin : "⠿"}
                    </span>{" "}
                    {active.typed}
                    {!active.spinning && <span className="cursor sm" />}
                  </div>
                );
              if (line.k === "step")
                return (
                  <div className="out term-step">
                    <span className="term-n">{line.n}</span>
                    {active.typed}
                    <span className="cursor sm" />
                  </div>
                );
              if (line.k === "comment")
                return (
                  <div className="comment">
                    {active.typed}
                    <span className="cursor sm" />
                  </div>
                );
              if (line.k === "q")
                return (
                  <div className="prompt-line">
                    <span className="sigil blue">?</span>
                    <span className="cmd">{active.typed}</span>
                    {active.showA ? (
                      <span className="out">› {line.a}</span>
                    ) : (
                      <span className="cursor sm" />
                    )}
                  </div>
                );
              return <div className="out">&nbsp;</div>;
            })()}

          {complete && (
            <>
              {repl.length === 0 && (
                <div className="comment" style={{ marginTop: 6 }}>
                  {askEnabled ? (
                    <>
                      // {c.askHint} <span className="accent">{c.askExample}</span> ↵
                    </>
                  ) : (
                    <>
                      // {c.helpHint[0]} <span className="accent">help</span> {c.helpHint[1]}
                    </>
                  )}
                </div>
              )}
              {repl.map((e) => (
                <div key={e.id}>{e.node}</div>
              ))}
              <form className="repl-line" onSubmit={submit}>
                <span className="sigil">➜</span>
                <input
                  ref={inputRef}
                  className="repl-input"
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  spellCheck={false}
                  autoComplete="off"
                  autoCapitalize="off"
                  aria-label={c.label}
                  placeholder={c.placeholder}
                />
              </form>
            </>
          )}
        </div>
        {footer}
      </WindowChrome>
    </div>
  );
}
