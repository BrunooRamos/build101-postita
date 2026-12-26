"use client";

import { useState } from "react";
import { CANONICAL_URL, SITE_URL } from "../event";
import { ROUTES } from "../i18n";
import { useLang } from "./LangProvider";

const COPY = {
  es: {
    url: CANONICAL_URL,
    text: "build 101: la hackathon de IA más grande de Uruguay. 17 y 18 de octubre.",
    whatsapp: "compartir por WhatsApp ↗",
    copy: "copiar enlace",
    copied: "enlace copiado",
  },
  en: {
    url: `${SITE_URL}${ROUTES.home.en}`,
    text: "build 101: Uruguay's largest AI hackathon. October 17–18.",
    whatsapp: "share on WhatsApp ↗",
    copy: "copy link",
    copied: "link copied",
  },
};

export function ShareLinks() {
  const c = COPY[useLang()];
  const [copied, setCopied] = useState(false);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(c.url);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // sin permiso de portapapeles: no hacemos nada
    }
  };

  return (
    <span className="share">
      <a
        href={`https://wa.me/?text=${encodeURIComponent(`${c.text} ${c.url}`)}`}
        target="_blank"
        rel="noopener noreferrer"
      >
        {c.whatsapp}
      </a>
      <span aria-hidden> · </span>
      <button type="button" onClick={copy}>
        {copied ? `${c.copied} ✓` : c.copy}
      </button>
      <span className="sr-only" aria-live="polite">
        {copied ? c.copied : ""}
      </span>
    </span>
  );
}
