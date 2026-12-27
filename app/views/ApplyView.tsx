import { SignupPaths } from "../components/SignupPaths";
import { APPLY_CLOSED_LABEL, APPLY_CLOSED_MESSAGE, APPLY_DEADLINE_FULL, APPLY_OPEN, PARTICIPANTS_EMAIL } from "../event";
import { ROUTES, type Lang } from "../i18n";
import { pageMetadata } from "../metadata";
import type { Mode } from "@/lib/inscripcion";

const COPY = {
  es: {
    title: "inscripción · build 101",
    description:
      "inscribite a build 101, la hackathon de IA más grande de uruguay: con tu equipo de 3 o solo, y te ayudamos a encontrar con quién construir.",
    team: "inscribí a tu equipo · build 101",
    solo: "busco equipo · build 101",
    openLabel: "inscripciones abiertas",
    openTitle: "tu próximo build empieza acá.",
    openIntro: `Fecha límite: ${APPLY_DEADLINE_FULL.es}. Elegí cómo venís: con equipo o buscando uno.`,
    closedTitle: "las inscripciones cerraron.",
    question: "Tenés alguna duda?",
    talk: "hablá con Ramiro ↗",
  },
  en: {
    title: "apply · build 101",
    description:
      "Apply to build 101, Uruguay's largest AI hackathon: with your team of 3 or on your own, and we'll help you find people to build with.",
    team: "apply as a team · build 101",
    solo: "looking for a team · build 101",
    openLabel: "applications open",
    openTitle: "your next build starts here.",
    openIntro: `Deadline: ${APPLY_DEADLINE_FULL.en}. Choose how you're coming: with a team or looking for one.`,
    closedTitle: "applications are closed.",
    question: "Any questions?",
    talk: "talk to Ramiro ↗",
  },
};

const description = (lang: Lang) => (APPLY_OPEN ? COPY[lang].description : APPLY_CLOSED_MESSAGE[lang]);

export const applyMetadata = (lang: Lang) =>
  pageMetadata(lang, ROUTES.apply, { title: COPY[lang].title, description: description(lang) });

/** /inscripcion/equipo y /inscripcion/solo. */
export const applyFlowMetadata = (lang: Lang, mode: Mode) =>
  pageMetadata(lang, mode === "team" ? ROUTES.applyTeam : ROUTES.applySolo, {
    title: COPY[lang][mode],
    description: description(lang),
  });

export function ApplyView({ lang }: { lang: Lang }) {
  const c = COPY[lang];
  return (
    <div className="wrap flow">
      <div className="flow-context">
        <p className="eyebrow">// {APPLY_OPEN ? c.openLabel : APPLY_CLOSED_LABEL[lang]}</p>
        <h1 className="flow-title">{APPLY_OPEN ? c.openTitle : c.closedTitle}</h1>
        <p className="flow-intro">{APPLY_OPEN ? c.openIntro : APPLY_CLOSED_MESSAGE[lang]}</p>
      </div>
      <div className="flow-main">
        <SignupPaths lang={lang} />
      </div>
      <div className="flow-aside">
        <p>{c.question}</p>
        <a href={`mailto:${PARTICIPANTS_EMAIL}`} className="link-strong">
          {c.talk}
        </a>
      </div>
    </div>
  );
}
