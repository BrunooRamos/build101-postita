"use client";

import Link from "next/link";
import { ViewTransition, useEffect, useLayoutEffect, useRef, useState, type ReactNode } from "react";
import {
  LIMITS,
  ROLES,
  emptyApplication,
  formatPhone,
  normalizeLink,
  validate,
  type Application,
  type FieldErrors,
  type Member,
  type Mode,
} from "@/lib/inscripcion";
import { APPLY_CLOSED_LABEL, APPLY_DEADLINE, APPLY_DEADLINE_TIME, EVENT_DATES_LONG, PARTICIPANTS_EMAIL, isApplyOpen } from "../event";
import { ROUTES, type Localized } from "../i18n";
import { useLang } from "./LangProvider";

type Step = "form" | "review" | "sent" | "error" | "closed";

type FlowCopy = {
  title: string;
  intro: string;
  motivation: { label: string; placeholder: string };
  consent: string;
  other: { q: string; label: string };
};

const CMD: Record<Mode, string> = { solo: "$ build101 --join --solo", team: "$ build101 --join --team" };
/** El otro camino, para el link "ya tenés equipo?" / "todavía te falta alguien?". */
const OTHER_ROUTE: Record<Mode, Localized> = { solo: ROUTES.applyTeam, team: ROUTES.applySolo };

const FLOW: Localized<Record<Mode, FlowCopy>> = {
  es: {
    solo: {
      title: "busco equipo.",
      intro: "Contanos quién sos y qué hacés. Si quedás seleccionado, te ayudamos a armar un equipo de 3.",
      motivation: {
        label: "por qué querés estar en build 101?",
        placeholder: "Un párrafo corto: qué te trae y qué te gustaría construir.",
      },
      consent: `Puedo estar el ${EVENT_DATES_LONG.es}, presencial, y estoy de acuerdo en compartir estos datos con build 101.`,
      other: { q: "Ya tenés equipo?", label: "inscribir a mi equipo →" },
    },
    team: {
      title: "ya tenemos equipo.",
      intro: "Vos quedás como contacto del equipo. Completá los datos de los 3 integrantes: los evaluamos como equipo.",
      motivation: {
        label: "por qué quieren estar los 3 en build 101?",
        placeholder: "Un párrafo corto: qué los trae y qué aporta cada uno.",
      },
      consent: `Los 3 podemos estar el ${EVENT_DATES_LONG.es}, presencial, y estamos de acuerdo en compartir estos datos con build 101.`,
      other: { q: "Todavía te falta alguien?", label: "inscribirme solo →" },
    },
  },
  en: {
    solo: {
      title: "I'm looking for a team.",
      intro: "Tell us who you are and what you do. If you're selected, we'll help you form a team of 3.",
      motivation: {
        label: "why do you want to be at build 101?",
        placeholder: "A short paragraph: what brings you here and what you'd like to build.",
      },
      consent: `I can be there in person on ${EVENT_DATES_LONG.en}, and I agree to share this information with build 101.`,
      other: { q: "Already have a team?", label: "sign up my team →" },
    },
    team: {
      title: "we have a team.",
      intro: "You'll be your team's point of contact. Fill in the details for all 3 members: we review you as a team.",
      motivation: {
        label: "why do the 3 of you want to be at build 101?",
        placeholder: "A short paragraph: what brings you here and what each of you contributes.",
      },
      consent: `All 3 of us can be there in person on ${EVENT_DATES_LONG.en}, and we agree to share this information with build 101.`,
      other: { q: "Still missing someone?", label: "apply on my own →" },
    },
  },
};

const COPY = {
  es: {
    optional: "opcional",
    fullName: "nombre y apellido",
    yourFullName: "Tu nombre y apellido",
    theirFullName: "Nombre y apellido",
    phone: "celular",
    phoneExample: "099 123 456",
    email: "mail",
    yourEmail: "vos@ejemplo.com",
    theirEmail: "mail@ejemplo.com",
    university: "universidad",
    universityExample: "Ej: UM, UdelaR, ORT",
    company: "empresa",
    yourCompany: "Dónde trabajás",
    theirCompany: "Dónde trabaja",
    link: "LinkedIn o web",
    role: "qué hacés?",
    steps: "pasos",
    stepTeam: "01 equipo",
    stepSolo: "01 tus datos",
    stepSent: "02 enviado",
    stepReview: "02 revisar",
    talk: "hablá con Ramiro ↗",
    question: "Tenés alguna duda?",
    ask: "Querés consultar algo?",
    wrong: "Algo está mal?",
    edit: "← editar datos",
    back: "volver al sitio",
    sendFailed: "No pudimos enviar tu inscripción.",
    offline: "No pudimos conectarnos. Revisá tu conexión.",
    closedTitle: "las inscripciones cerraron.",
    closedIntro: `Cerraron el ${APPLY_DEADLINE.es} a las ${APPLY_DEADLINE_TIME.es}. Gracias por el interés en build 101.`,
    sentTitle: "inscripción enviada.",
    sentIntro:
      "Tu postulación quedó registrada. No tenés que hacer nada más: te escribimos por mail cuando termine la selección.",
    received: "postulación recibida",
    done: (name: string, mode: Mode) =>
      `listo, ${name}. ${mode === "team" ? "la postulación de tu equipo" : "tu postulación"} quedó registrada.`,
    noEmailYet: "No vas a recibir un mail de confirmación ahora. Te escribimos a",
    afterSelection: { team: "cuando termine la selección. Su lugar todavía no está confirmado.", solo: "cuando termine la selección. Tu lugar todavía no está confirmado." },
    errorTitle: "no pudimos enviar tu inscripción.",
    errorIntro: "Tus datos siguen acá: podés reintentar o escribirle a Ramiro.",
    errorLabel: "error de envío · datos conservados",
    sending: "enviando…",
    retry: "reintentar",
    reviewTitle: "todo listo para enviar.",
    reviewIntro: "Revisá tus datos antes de enviar. Enviar tu inscripción todavía no confirma un lugar.",
    team: "equipo",
    solo: "busco equipo",
    contact: "contacto",
    member: "integrante",
    roleSummary: "qué hacés",
    why: { team: "por qué quieren estar", solo: "por qué querés estar" },
    submit: "enviar inscripción →",
    privacy: "Usamos estos datos solo para gestionar tu postulación a esta edición de build 101.",
    restored: "Recuperamos lo que habías cargado.",
    startOver: "empezar de cero",
    check: (n: number) => `Revisá ${n === 1 ? "el campo marcado" : `los ${n} campos marcados`}.`,
    you: "vos · contacto del equipo",
    yourTeam: "tu equipo",
    teamName: "nombre del equipo",
    teamNameExample: "Cómo se llaman",
    review: "revisar →",
  },
  en: {
    optional: "optional",
    fullName: "full name",
    yourFullName: "Your first and last name",
    theirFullName: "First and last name",
    phone: "phone",
    phoneExample: "+598 99 123 456",
    email: "email",
    yourEmail: "you@example.com",
    theirEmail: "email@example.com",
    university: "university",
    universityExample: "E.g. UM, UdelaR, ORT",
    company: "company",
    yourCompany: "Where you work",
    theirCompany: "Where they work",
    link: "LinkedIn or website",
    role: "what do you do?",
    steps: "steps",
    stepTeam: "01 team",
    stepSolo: "01 your details",
    stepSent: "02 sent",
    stepReview: "02 review",
    talk: "talk to Ramiro ↗",
    question: "Any questions?",
    ask: "Want to ask something?",
    wrong: "Something wrong?",
    edit: "← edit details",
    back: "back to site",
    sendFailed: "We couldn't send your application.",
    offline: "We couldn't connect. Check your connection.",
    closedTitle: "applications are closed.",
    closedIntro: `They closed on ${APPLY_DEADLINE.en} at ${APPLY_DEADLINE_TIME.en}. Thanks for your interest in build 101.`,
    sentTitle: "application sent.",
    sentIntro:
      "Your application is in. There's nothing else you need to do: we'll email you once selection is over.",
    received: "application received",
    done: (name: string, mode: Mode) =>
      `all set, ${name}. ${mode === "team" ? "your team's application" : "your application"} is in.`,
    noEmailYet: "You won't get a confirmation email right now. We'll write to",
    afterSelection: { team: "once selection is over. Your team's spot isn't confirmed yet.", solo: "once selection is over. Your spot isn't confirmed yet." },
    errorTitle: "we couldn't send your application.",
    errorIntro: "Your details are still here: you can try again or write to Ramiro.",
    errorLabel: "sending failed · details saved",
    sending: "sending…",
    retry: "try again",
    reviewTitle: "ready to send.",
    reviewIntro: "Check your details before sending. Sending your application doesn't confirm a spot yet.",
    team: "team",
    solo: "looking for a team",
    contact: "contact",
    member: "member",
    roleSummary: "what you do",
    why: { team: "why you want to be there", solo: "why you want to be there" },
    submit: "send application →",
    privacy: "We use this information only to manage your application to this edition of build 101.",
    restored: "We restored what you had filled in.",
    startOver: "start over",
    check: (n: number) => `Check the ${n === 1 ? "highlighted field" : `${n} highlighted fields`}.`,
    you: "you · team contact",
    yourTeam: "your team",
    teamName: "team name",
    teamNameExample: "What you call yourselves",
    review: "review →",
  },
};

// Borrador en el navegador: si recargás o salís a pedirle un dato a alguien,
// lo cargado sigue ahí. Se borra al enviar.
const draftKey = (mode: Mode) => `build101:inscripcion:v2:${mode}`;
type Draft = { app: Application; startedAt: number };

function readDraft(mode: Mode): Draft | null {
  try {
    const raw = localStorage.getItem(draftKey(mode));
    if (!raw) return null;
    const d = JSON.parse(raw) as Draft;
    const fresh = emptyApplication(mode);
    if (!d?.app || d.app.mode !== mode || d.app.members?.length !== fresh.members.length) return null;
    // se mezcla con uno vacío: tolera borradores con campos de menos
    return {
      startedAt: d.startedAt,
      app: { ...fresh, ...d.app, members: fresh.members.map((m, i) => ({ ...m, ...d.app.members[i] })) },
    };
  } catch {
    return null;
  }
}

function writeDraft(mode: Mode, draft: Draft | null) {
  try {
    if (draft) localStorage.setItem(draftKey(mode), JSON.stringify(draft));
    else localStorage.removeItem(draftKey(mode));
  } catch {
    // sin almacenamiento (modo privado, bloqueado): el formulario anda igual
  }
}

const hasContent = (app: Application) =>
  Boolean(app.teamName || app.motivation || app.role || app.members.some((m) => Object.values(m).some(Boolean)));

// ---------- campos ----------

type FieldProps = {
  id: string;
  label: string;
  value: string;
  error?: string;
  onChange: (v: string) => void;
  onBlur?: () => void;
  placeholder?: string;
  type?: string;
  autoComplete?: string;
  inputMode?: "text" | "tel" | "email" | "url";
  multiline?: boolean;
  rows?: number;
  maxLength: number;
  optional?: boolean;
};

function Field({ id, label, value, error, onChange, onBlur, multiline, rows = 4, optional, ...rest }: FieldProps) {
  const c = COPY[useLang()];
  const errId = `${id}-error`;
  const common = {
    id,
    name: id,
    value,
    placeholder: rest.placeholder,
    maxLength: rest.maxLength,
    autoComplete: rest.autoComplete,
    required: !optional,
    onBlur,
    "aria-invalid": error ? true : undefined,
    "aria-describedby": error ? errId : undefined,
  };
  return (
    <div className={`field ${error ? "has-error" : ""}`}>
      <label htmlFor={id}>
        {label}
        {optional && <span className="optional"> ({c.optional})</span>}
      </label>
      {multiline ? (
        <textarea {...common} rows={rows} onChange={(e) => onChange(e.target.value)} />
      ) : (
        <input
          {...common}
          type={rest.type ?? "text"}
          inputMode={rest.inputMode}
          onChange={(e) => onChange(e.target.value)}
        />
      )}
      {error && (
        <p className="field-error" id={errId}>
          {error}
        </p>
      )}
    </div>
  );
}

function MemberFields({
  index,
  member,
  errors,
  onChange,
  isContact,
}: {
  index: number;
  member: Member;
  errors: FieldErrors;
  onChange: (m: Member) => void;
  isContact: boolean;
}) {
  const c = COPY[useLang()];
  const id = (f: keyof Member) => `members.${index}.${f}`;
  const set = (f: keyof Member) => (v: string) => onChange({ ...member, [f]: v });
  const auto = (token: string) => (isContact ? token : "off");
  return (
    <>
      <Field
        id={id("fullName")}
        label={c.fullName}
        value={member.fullName}
        error={errors[id("fullName")]}
        onChange={set("fullName")}
        placeholder={isContact ? c.yourFullName : c.theirFullName}
        autoComplete={auto("name")}
        maxLength={LIMITS.fullName}
      />
      <div className="field-row stack-sm">
        <Field
          id={id("phone")}
          label={c.phone}
          value={member.phone}
          error={errors[id("phone")]}
          onChange={set("phone")}
          onBlur={() => member.phone && onChange({ ...member, phone: formatPhone(member.phone) })}
          placeholder={c.phoneExample}
          type="tel"
          inputMode="tel"
          autoComplete={auto("tel")}
          maxLength={LIMITS.phone}
        />
        <Field
          id={id("email")}
          label={c.email}
          value={member.email}
          error={errors[id("email")]}
          onChange={set("email")}
          placeholder={isContact ? c.yourEmail : c.theirEmail}
          type="email"
          inputMode="email"
          autoComplete={auto("email")}
          maxLength={LIMITS.email}
        />
      </div>
      <div className="field-row stack-sm">
        <Field
          id={id("university")}
          label={c.university}
          optional
          value={member.university}
          onChange={set("university")}
          placeholder={c.universityExample}
          autoComplete="off"
          maxLength={LIMITS.org}
        />
        <Field
          id={id("company")}
          label={c.company}
          optional
          value={member.company}
          onChange={set("company")}
          placeholder={isContact ? c.yourCompany : c.theirCompany}
          autoComplete={auto("organization")}
          maxLength={LIMITS.org}
        />
      </div>
      <Field
        id={id("link")}
        label={c.link}
        optional
        value={member.link}
        error={errors[id("link")]}
        onChange={set("link")}
        onBlur={() => member.link && onChange({ ...member, link: normalizeLink(member.link) })}
        placeholder="linkedin.com/in/…"
        type="url"
        inputMode="url"
        autoComplete={auto("url")}
        maxLength={LIMITS.link}
      />
    </>
  );
}

function RoleField({ value, error, onChange }: { value: string; error?: string; onChange: (v: string) => void }) {
  const lang = useLang();
  return (
    <fieldset
      className={`field choices ${error ? "has-error" : ""}`}
      aria-describedby={error ? "role-error" : undefined}
    >
      <legend>{COPY[lang].role}</legend>
      <div className="choices-list">
        {ROLES.map((r, i) => (
          <label className="choice" key={r.value}>
            <input
              type="radio"
              name="role"
              id={i === 0 ? "role" : undefined}
              value={r.value}
              checked={value === r.value}
              onChange={() => onChange(r.value)}
            />
            <span>{r.label[lang]}</span>
          </label>
        ))}
      </div>
      {error && (
        <p className="field-error" id="role-error">
          {error}
        </p>
      )}
    </fieldset>
  );
}

function ConsentField({
  text,
  checked,
  error,
  onChange,
}: {
  text: string;
  checked: boolean;
  error?: string;
  onChange: (v: boolean) => void;
}) {
  return (
    <div className={`field ${error ? "has-error" : ""}`}>
      <label className="check">
        <input
          type="checkbox"
          id="consent"
          name="consent"
          checked={checked}
          onChange={(e) => onChange(e.target.checked)}
          aria-invalid={error ? true : undefined}
          aria-describedby={error ? "consent-error" : undefined}
        />
        <span>{text}</span>
      </label>
      {error && (
        <p className="field-error" id="consent-error">
          {error}
        </p>
      )}
    </div>
  );
}

// ---------- layout ----------

function Shell({
  mode,
  step,
  title,
  intro,
  aside,
  children,
}: {
  mode: Mode;
  step: Step;
  title: string;
  intro: ReactNode;
  aside: ReactNode;
  children: ReactNode;
}) {
  const c = COPY[useLang()];
  const first = mode === "team" ? c.stepTeam : c.stepSolo;
  const second = step === "sent" ? c.stepSent : c.stepReview;
  const onFirst = step === "form";
  return (
    <div className="wrap flow">
      <div className="flow-context">
        <p className="mono-line">
          {step === "sent" ? "$ build101 --join ✓" : CMD[mode]}
        </p>
        {step !== "closed" && (
          <ol className="flow-steps" aria-label={c.steps}>
            <li aria-current={onFirst ? "step" : undefined}>{first}</li>
            <li aria-current={!onFirst ? "step" : undefined}>{second}</li>
          </ol>
        )}
        {/* mismo name que el título de la tarjeta en SignupPaths: al navegar,
            la tarjeta elegida se transforma en este título */}
        <ViewTransition name={`path-${mode}`} share="path-morph">
          <h1 className="flow-title" tabIndex={-1} id="flow-title">
            {title}
          </h1>
        </ViewTransition>
        <p className="flow-intro">{intro}</p>
      </div>
      <div className="flow-main">{children}</div>
      <div className="flow-aside">{aside}</div>
    </div>
  );
}

function Aside({ q, children }: { q: string; children: ReactNode }) {
  return (
    <>
      <p>{q}</p>
      {children}
    </>
  );
}

function TalkToRamiro({ q }: { q: string }) {
  const c = COPY[useLang()];
  return (
    <Aside q={q}>
      <a href={`mailto:${PARTICIPANTS_EMAIL}`} className="link-strong">
        {c.talk}
      </a>
    </Aside>
  );
}

// ---------- flujo ----------

export function SignupFlow({ mode }: { mode: Mode }) {
  const lang = useLang();
  const c = COPY[lang];
  const [app, setApp] = useState<Application>(() => emptyApplication(mode));
  const [errors, setErrors] = useState<FieldErrors>({});
  const [step, setStep] = useState<Step>("form");
  const [sending, setSending] = useState(false);
  const [serverError, setServerError] = useState("");
  const [honeypot, setHoneypot] = useState("");
  const [restored, setRestored] = useState(false);
  const startedAt = useRef(0);
  const loaded = useRef(false);
  const firstRender = useRef(true);

  // Al abrir: si ya cerró la inscripción se avisa de entrada; si no, se
  // recupera el borrador. Es sincronizar con el reloj y con localStorage
  // después de hidratar (el HTML estático no los conoce).
  useEffect(() => {
    loaded.current = true;
    startedAt.current = Date.now();
    if (!isApplyOpen()) {
      // eslint-disable-next-line react-hooks/set-state-in-effect -- ver arriba
      setStep("closed");
      return;
    }
    const draft = readDraft(mode);
    if (draft && hasContent(draft.app)) {
      // el tiempo de llenado cuenta desde el borrador (anti-spam de 3 s)
      startedAt.current = draft.startedAt || startedAt.current;
      setApp(draft.app);
      setRestored(true);
    }
  }, [mode]);

  // Guardado del borrador mientras se completa.
  useEffect(() => {
    if (!loaded.current || step === "sent" || step === "closed") return;
    writeDraft(mode, hasContent(app) ? { app, startedAt: startedAt.current } : null);
  }, [app, mode, step]);

  // Al llegar desde la landing la página viene scrolleada muy abajo, y Next
  // recién sube después de que React mide la transición: el título quedaría
  // fuera de pantalla y React no lo empareja con la tarjeta. Subir en la fase
  // de layout lo deja visible a tiempo para el morph.
  useLayoutEffect(() => {
    window.scrollTo({ top: 0, behavior: "instant" });
  }, []);

  // Al cambiar de paso: arriba de todo y foco en el título (lectores de pantalla).
  useEffect(() => {
    if (firstRender.current) {
      firstRender.current = false;
      return;
    }
    window.scrollTo({ top: 0 });
    document.getElementById("flow-title")?.focus();
  }, [step]);

  const setMember = (i: number) => (m: Member) =>
    setApp((a) => ({ ...a, members: a.members.map((x, j) => (j === i ? m : x)) }));

  const discardDraft = () => {
    writeDraft(mode, null);
    setApp(emptyApplication(mode));
    setErrors({});
    setRestored(false);
    startedAt.current = Date.now();
  };

  const focusFirstError = (errs: FieldErrors) => {
    const first = Object.keys(errs)[0];
    if (first) requestAnimationFrame(() => document.getElementById(first)?.focus());
  };

  const toReview = (e: React.FormEvent) => {
    e.preventDefault();
    const errs = validate(app, lang);
    setErrors(errs);
    if (Object.keys(errs).length > 0) {
      focusFirstError(errs);
      return;
    }
    setStep("review");
  };

  const submit = async () => {
    if (sending) return;
    setSending(true);
    setServerError("");
    try {
      const res = await fetch(`/api/inscripcion?lang=${lang}`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...app, website: honeypot, startedAt: startedAt.current }),
      });
      const data = (await res.json().catch(() => null)) as
        | { ok: boolean; error?: string; fields?: FieldErrors }
        | null;
      if (res.ok && data?.ok) {
        writeDraft(mode, null);
        setStep("sent");
        return;
      }
      if (res.status === 403) {
        setStep("closed");
        return;
      }
      if (data?.fields && Object.keys(data.fields).length > 0) {
        setErrors(data.fields);
        setStep("form");
        focusFirstError(data.fields);
        return;
      }
      setServerError(data?.error ?? c.sendFailed);
      setStep("error");
    } catch {
      setServerError(c.offline);
      setStep("error");
    } finally {
      setSending(false);
    }
  };

  const copy = FLOW[lang][mode];
  const contact = app.members[0];
  const firstName = contact.fullName.split(" ")[0];

  // ----- inscripciones cerradas -----
  if (step === "closed") {
    return (
      <Shell
        mode={mode}
        step={step}
        title={c.closedTitle}
        intro={c.closedIntro}
        aside={<TalkToRamiro q={c.question} />}
      >
        <div className="state state-error" role="status">
          <p className="label">{APPLY_CLOSED_LABEL[lang]}</p>
          <div className="state-actions">
            <Link href={ROUTES.home[lang]} className="btn btn-ghost">
              {c.back}
            </Link>
          </div>
        </div>
      </Shell>
    );
  }

  // ----- enviado -----
  if (step === "sent") {
    return (
      <Shell
        mode={mode}
        step={step}
        title={c.sentTitle}
        intro={c.sentIntro}
        aside={<TalkToRamiro q={c.ask} />}
      >
        <div className="state state-ok" role="status">
          <p className="label">✓ {c.received}</p>
          <p className="state-title">{c.done(firstName, mode)}</p>
          <p>
            {c.noEmailYet} <b>{contact.email}</b> {c.afterSelection[mode]}
          </p>
          <div className="state-actions">
            <Link href={ROUTES.home[lang]} className="btn btn-ghost">
              {c.back}
            </Link>
          </div>
        </div>
      </Shell>
    );
  }

  // ----- error de envío -----
  if (step === "error") {
    return (
      <Shell
        mode={mode}
        step="review"
        title={c.errorTitle}
        intro={c.errorIntro}
        aside={
          <Aside q={c.wrong}>
            <button type="button" className="link-strong" onClick={() => setStep("form")}>
              {c.edit}
            </button>
          </Aside>
        }
      >
        <div className="state state-error" role="alert">
          <p className="label">{c.errorLabel}</p>
          <p>{serverError}</p>
          <div className="state-actions">
            <button type="button" className="btn btn-primary" onClick={submit} disabled={sending}>
              {sending ? c.sending : c.retry}
            </button>
            <a href={`mailto:${PARTICIPANTS_EMAIL}`} className="link-quiet">
              {c.talk}
            </a>
          </div>
        </div>
      </Shell>
    );
  }

  // ----- revisar -----
  if (step === "review") {
    const roleLabel = ROLES.find((r) => r.value === app.role)?.label[lang];
    return (
      <Shell
        mode={mode}
        step={step}
        title={c.reviewTitle}
        intro={c.reviewIntro}
        aside={
          <Aside q={c.wrong}>
            <button type="button" className="link-strong" onClick={() => setStep("form")}>
              {c.edit}
            </button>
          </Aside>
        }
      >
        <div className="card summary">
          <p className="label">{mode === "team" ? `${c.team}${app.teamName ? ` · ${app.teamName}` : ""}` : c.solo}</p>
          {app.members.map((m, i) => {
            const org = [m.university, m.company].filter(Boolean).join(" · ");
            const link = normalizeLink(m.link);
            return (
              <div className="summary-member" key={i}>
                {mode === "team" && <p className="label">{i === 0 ? c.contact : `${c.member} ${i + 1}`}</p>}
                <p className="summary-name">{m.fullName}</p>
                <p className="summary-contact">
                  {m.email} · {formatPhone(m.phone)}
                </p>
                {org && <p className="summary-text">{org}</p>}
                {link && (
                  <p className="summary-text summary-link">
                    <a href={link} target="_blank" rel="noopener noreferrer">
                      {link.replace(/^https?:\/\/(www\.)?/, "")} ↗
                    </a>
                  </p>
                )}
              </div>
            );
          })}
          {roleLabel && (
            <div className="summary-member">
              <p className="label">{c.roleSummary}</p>
              <p className="summary-text">{roleLabel}</p>
            </div>
          )}
          <div className="summary-member">
            <p className="label">{c.why[mode]}</p>
            <p className="summary-text">{app.motivation}</p>
          </div>
          <div className="form-actions">
            <button type="button" className="btn btn-primary btn-block" onClick={submit} disabled={sending}>
              {sending ? c.sending : c.submit}
            </button>
            <p className="fine">{c.privacy}</p>
          </div>
        </div>
      </Shell>
    );
  }

  // ----- formulario -----
  const errorCount = Object.keys(errors).length;
  return (
    <Shell
      mode={mode}
      step={step}
      title={copy.title}
      intro={copy.intro}
      aside={
        <Aside q={copy.other.q}>
          <Link href={OTHER_ROUTE[mode][lang]} className="link-strong">
            {copy.other.label}
          </Link>
        </Aside>
      }
    >
      <form className="card form" onSubmit={toReview} noValidate>
        {restored && (
          <p className="draft-note" role="status">
            {c.restored}
            <button type="button" onClick={discardDraft}>
              {c.startOver}
            </button>
          </p>
        )}
        {errorCount > 0 && (
          <p className="form-alert" role="alert">
            {c.check(errorCount)}
          </p>
        )}

        {mode === "team" && <p className="label">{c.you}</p>}
        <MemberFields index={0} member={app.members[0]} errors={errors} onChange={setMember(0)} isContact />

        {mode === "team" && (
          <div className="form-section">
            <p className="label">{c.yourTeam}</p>
            <Field
              id="teamName"
              label={c.teamName}
              optional
              value={app.teamName}
              onChange={(v) => setApp((a) => ({ ...a, teamName: v }))}
              placeholder={c.teamNameExample}
              maxLength={LIMITS.teamName}
            />
            {app.members.slice(1).map((m, j) => (
              <fieldset className="form-member" key={j + 1}>
                <legend className="label label-strong">{c.member} {j + 2}</legend>
                <MemberFields
                  index={j + 1}
                  member={m}
                  errors={errors}
                  onChange={setMember(j + 1)}
                  isContact={false}
                />
              </fieldset>
            ))}
          </div>
        )}

        <div className="form-section">
          {mode === "solo" && (
            <RoleField
              value={app.role}
              error={errors.role}
              onChange={(v) => setApp((a) => ({ ...a, role: v as Application["role"] }))}
            />
          )}
          <Field
            id="motivation"
            label={copy.motivation.label}
            value={app.motivation}
            error={errors.motivation}
            onChange={(v) => setApp((a) => ({ ...a, motivation: v }))}
            placeholder={copy.motivation.placeholder}
            multiline
            rows={4}
            maxLength={LIMITS.motivation}
          />
          <ConsentField
            text={copy.consent}
            checked={app.consent}
            error={errors.consent}
            onChange={(v) => setApp((a) => ({ ...a, consent: v }))}
          />
        </div>

        {/* honeypot: invisible para personas, tentador para bots */}
        <div className="hp" aria-hidden="true">
          <label htmlFor="website">website</label>
          <input
            id="website"
            name="website"
            tabIndex={-1}
            autoComplete="off"
            value={honeypot}
            onChange={(e) => setHoneypot(e.target.value)}
          />
        </div>

        <div className="form-actions">
          <button type="submit" className="btn btn-primary btn-block">
            {c.review}
          </button>
          <p className="fine">{c.privacy}</p>
        </div>
      </form>
    </Shell>
  );
}
