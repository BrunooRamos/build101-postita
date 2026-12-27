// ============================================================
// <build 101> — idiomas
// El sitio vive en dos idiomas con las mismas páginas: español en la raíz y
// inglés en /en. app/(es) y app/(en) tienen solo las rutas; los componentes son
// los mismos y reciben `lang` (los de cliente lo leen con useLang()).
//
// Los textos van al lado de donde se usan, en un objeto { es, en }. Si a uno le
// falta una clave, TypeScript corta el build.
// ============================================================

export const LANGS = ["es", "en"] as const;
export type Lang = (typeof LANGS)[number];
/** Un valor por idioma. */
export type Localized<T = string> = Readonly<Record<Lang, T>>;

/** `lang` del documento, `hreflang` e `inLanguage` del schema. */
export const HTML_LANG: Localized = { es: "es-UY", en: "en" };
/** Formato de números y horas. */
export const NUMBER_LOCALE: Localized = { es: "es-UY", en: "en-US" };

/** Cada página con su URL en los dos idiomas. */
export const ROUTES = {
  home: { es: "/", en: "/en" },
  press: { es: "/prensa", en: "/en/press" },
  teams: { es: "/equipos", en: "/en/teams" },
  wrapped: { es: "/wrapped", en: "/en/wrapped" },
  apply: { es: "/inscripcion", en: "/en/apply" },
  applyTeam: { es: "/inscripcion/equipo", en: "/en/apply/team" },
  applySolo: { es: "/inscripcion/solo", en: "/en/apply/solo" },
  invest: { es: "/invertir", en: "/en/invest" },
  investResults: { es: "/invertir/resultados", en: "/en/invest/results" },
} as const satisfies Record<string, Localized>;

/** /equipos/07 · /en/teams/07 */
export const teamPath = (lang: Lang, n: string) => `${ROUTES.teams[lang]}/${n}`;

/** La misma página en otro idioma; si no la conoce (un 404), el inicio. */
export function translatePath(pathname: string, to: Lang): string {
  const path = pathname.replace(/\/+$/, "") || "/";
  for (const route of Object.values(ROUTES)) {
    if (LANGS.some((l) => route[l] === path)) return route[to];
  }
  for (const l of LANGS) {
    const base = `${ROUTES.teams[l]}/`;
    const n = path.startsWith(base) ? path.slice(base.length) : "";
    if (/^\d{2}$/.test(n)) return teamPath(to, n);
  }
  return ROUTES.home[to];
}

/** Idioma de un pedido a la API (?lang=en). Sin el parámetro, español. */
export const requestLang = (request: Request): Lang =>
  new URL(request.url).searchParams.get("lang") === "en" ? "en" : "es";

/** Lo que se eligió en el selector; lo lee proxy.ts. */
export const LANG_COOKIE = "lang";

export const isLang = (value: unknown): value is Lang => LANGS.some((l) => l === value);

/** Idioma según Accept-Language: el que prefiera entre español e inglés. Si no
 *  pide ninguno de los dos (portugués, alemán…), inglés; sin dato, español. */
export function preferredLang(header: string | null): Lang {
  const langs = (header ?? "")
    .split(",")
    .map((part) => {
      const [tag, ...params] = part.toLowerCase().split(";").map((s) => s.trim());
      const q = params.find((p) => p.startsWith("q="));
      return { lang: tag.split("-")[0], q: q ? Number(q.slice(2)) : 1 };
    })
    .filter(({ lang, q }) => lang && lang !== "*" && q > 0)
    .sort((a, b) => b.q - a.q)
    .map(({ lang }) => lang);
  return langs.length ? (langs.find(isLang) ?? "en") : "es";
}
