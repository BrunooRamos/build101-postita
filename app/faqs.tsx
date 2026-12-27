import type { ReactNode } from "react";
import Link from "next/link";
import { CANONICAL_URL, MENTORS_EMAIL, PARTICIPANTS_EMAIL, SITE_URL, SPONSORS_EMAIL, VENUE } from "./event";
import { ROUTES, type Localized } from "./i18n";

/**
 * FAQs — fuente única de verdad.
 * `aText` (texto plano) alimenta el JSON-LD FAQPage y /llms.txt; `a` (JSX)
 * es la versión con links que se muestra en la página. Si editás una,
 * editá la otra: el schema debe decir lo mismo que se ve en pantalla. Y si
 * editás un idioma, editá el otro.
 */
export type FaqItem = {
  q: string;
  /** Respuesta en texto plano (schema.org / llms.txt). */
  aText: string;
  /** Respuesta con markup para la página. Si falta, se usa aText. */
  a?: ReactNode;
};

const mail = (email: string) => (
  <a href={`mailto:${email}`} className="bracket">
    {email}
  </a>
);

export const FAQS: Localized<FaqItem[]> = {
  es: [
    {
      q: "qué es build 101?",
      aText: `la hackathon de IA más grande de uruguay. la primera edición fue el 17 y 18 de octubre de 2026 en la ${VENUE}.`,
    },
    {
      q: "dónde veo lo que construyeron los equipos?",
      aText: `en ${CANONICAL_URL}equipos.`,
      a: (
        <>
          en{" "}
          <Link href={ROUTES.teams.es} className="bracket">
            {ROUTES.teams.es}
          </Link>
          .
        </>
      ),
    },
    {
      q: "va a haber otra edición?",
      aText: "sí. seguinos en redes para enterarte primero.",
      a: (
        <>
          sí.{" "}
          <a href="#redes" className="bracket">
            seguinos en redes
          </a>{" "}
          para enterarte primero.
        </>
      ),
    },
    {
      q: "a quién le escribo?",
      aText: `participantes: ${PARTICIPANTS_EMAIL}. mentores: ${MENTORS_EMAIL}. sponsors: ${SPONSORS_EMAIL}.`,
      a: (
        <>
          participantes: {mail(PARTICIPANTS_EMAIL)}. mentores: {mail(MENTORS_EMAIL)}. sponsors: {mail(SPONSORS_EMAIL)}.
        </>
      ),
    },
  ],
  en: [
    {
      q: "what is build 101?",
      aText: `Uruguay's largest AI hackathon. The first edition took place on October 17–18, 2026 at ${VENUE}, in Montevideo.`,
    },
    {
      q: "where can I see what the teams built?",
      aText: `at ${SITE_URL}${ROUTES.teams.en}.`,
      a: (
        <>
          at{" "}
          <Link href={ROUTES.teams.en} className="bracket">
            {ROUTES.teams.en}
          </Link>
          .
        </>
      ),
    },
    {
      q: "will there be another edition?",
      aText: "yes. follow us on social media to hear about it first.",
      a: (
        <>
          yes.{" "}
          <a href="#redes" className="bracket">
            follow us on social media
          </a>{" "}
          to hear about it first.
        </>
      ),
    },
    {
      q: "who should I write to?",
      aText: `participants: ${PARTICIPANTS_EMAIL}. mentors: ${MENTORS_EMAIL}. sponsors: ${SPONSORS_EMAIL}.`,
      a: (
        <>
          participants: {mail(PARTICIPANTS_EMAIL)}. mentors: {mail(MENTORS_EMAIL)}. sponsors: {mail(SPONSORS_EMAIL)}.
        </>
      ),
    },
  ],
};
