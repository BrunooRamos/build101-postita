import Link from "next/link";
import { ViewTransition } from "react";
import { APPLY_CLOSED_LABEL, APPLY_OPEN } from "../event";
import { ROUTES, type Lang } from "../i18n";

const PATHS = [
  { route: ROUTES.applyTeam, mode: "team", n: "01", primary: true },
  { route: ROUTES.applySolo, mode: "solo", n: "02", primary: false },
] as const;

const COPY = {
  es: {
    team: { t: "ya tenemos equipo.", d: "Inscribí a tu equipo de 3. Vos quedás como contacto." },
    solo: { t: "busco equipo.", d: "Inscribite solo. Te ayudamos a encontrar con quién construir." },
    fine: "Un formulario corto: los datos de cada uno y por qué quieren venir.",
  },
  en: {
    team: { t: "we have a team.", d: "Sign up your team of 3. You'll be the point of contact." },
    solo: { t: "I'm looking for a team.", d: "Apply on your own. We'll help you find people to build with." },
    fine: "A short form: each person's details and why you want to come.",
  },
};

/** Los dos caminos de inscripción: con equipo o buscando uno. */
export function SignupPaths({ lang }: { lang: Lang }) {
  const c = COPY[lang];
  if (!APPLY_OPEN) {
    return (
      <div className="paths">
        <p className="mono-line">$ build101 --join</p>
        <p className="paths-soon">// {APPLY_CLOSED_LABEL[lang]}.</p>
      </div>
    );
  }

  return (
    <div className="paths">
      <p className="mono-line" aria-hidden>
        $ build101 --join
      </p>
      <ul className="paths-list">
        {PATHS.map((p) => (
          <li key={p.mode}>
            <Link href={p.route[lang]} className="path">
              <span className="path-n">{p.n}</span>
              <span className="path-body">
                {/* mismo name que el título del flujo (SignupFlow): al entrar,
                    esta tarjeta se transforma en el título de la página */}
                <ViewTransition name={`path-${p.mode}`} share="path-morph">
                  <span className="path-title">{c[p.mode].t}</span>
                </ViewTransition>
                <span className="path-desc">{c[p.mode].d}</span>
              </span>
              <span className={`path-go ${p.primary ? "primary" : ""}`} aria-hidden>
                →
              </span>
            </Link>
          </li>
        ))}
      </ul>
      <p className="fine">{c.fine}</p>
    </div>
  );
}
