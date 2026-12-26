"use client";

import { createContext, useContext, type ReactNode } from "react";
import type { Lang } from "../i18n";

const LangContext = createContext<Lang>("es");

/** Lo pone cada layout raíz: el idioma no cambia sin cargar otra página. */
export function LangProvider({ lang, children }: { lang: Lang; children: ReactNode }) {
  return <LangContext.Provider value={lang}>{children}</LangContext.Provider>;
}

/** Idioma de la página, para componentes de cliente. */
export const useLang = () => useContext(LangContext);
