"use client";

import { useState } from "react";
import { useLang } from "../components/LangProvider";

const COPY = {
  es: { label: "copiar el link de", prompt: "copiá el link", copy: "copiar link", copied: "link copiado" },
  en: { label: "copy the link to", prompt: "copy the link", copy: "copy link", copied: "link copied" },
};

// Copia el link directo al equipo (/equipos/07) para pasarlo por WhatsApp,
// a los jueces o a la familia.
export function CopyLink({ path, label }: { path: string; label: string }) {
  const c = COPY[useLang()];
  const [copied, setCopied] = useState(false);
  return (
    <button
      type="button"
      className="eq-copy"
      aria-label={`${c.label} ${label}`}
      onClick={async () => {
        const url = `${window.location.origin}${path}`;
        try {
          await navigator.clipboard.writeText(url);
        } catch {
          window.prompt(c.prompt, url);
          return;
        }
        setCopied(true);
        setTimeout(() => setCopied(false), 1800);
      }}
    >
      {copied ? `✓ ${c.copied}` : c.copy}
    </button>
  );
}
