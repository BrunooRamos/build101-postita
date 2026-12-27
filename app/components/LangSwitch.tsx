"use client";

import { usePathname } from "next/navigation";
import type { MouseEvent } from "react";
import { HTML_LANG, LANG_COOKIE, LANGS, translatePath, type Lang } from "../i18n";
import { useLang } from "./LangProvider";

const NAME = { es: "Español", en: "English" };
const LABEL = { es: "idioma", en: "language" };

/** Guarda la elección un año: en "/" vale más que el idioma del navegador. */
function remember(lang: Lang) {
  document.cookie = `${LANG_COOKIE}=${lang}; path=/; max-age=31536000; samesite=lax`;
}

/** Selector ES | EN: dos celdas con borde fino, la activa encendida. Son links
 *  a la misma página en el otro idioma, así que andan sin JavaScript. `hash`
 *  fija el ancla de destino (el del footer vuelve al footer). */
export function LangSwitch({ hash = "", className = "" }: { hash?: string; className?: string }) {
  const lang = useLang();
  const pathname = usePathname();

  // Se conservan la tarjeta de /wrapped (?card=5) y el equipo de /equipos#07,
  // que solo existen en el navegador.
  const choose = (e: MouseEvent<HTMLAnchorElement>, to: Lang) => {
    remember(to);
    const url = new URL(e.currentTarget.href);
    url.search = window.location.search;
    if (/^#\d{2}$/.test(window.location.hash)) url.hash = window.location.hash;
    e.currentTarget.href = url.href;
  };

  return (
    <nav className={`lang ${className}`.trim()} aria-label={LABEL[lang]}>
      {LANGS.map((l) => (
        <a
          key={l}
          href={`${translatePath(pathname, l)}${hash}`}
          hrefLang={HTML_LANG[l]}
          lang={HTML_LANG[l]}
          aria-label={NAME[l]}
          aria-current={l === lang ? "true" : undefined}
          onClick={(e) => choose(e, l)}
        >
          {l}
        </a>
      ))}
    </nav>
  );
}
