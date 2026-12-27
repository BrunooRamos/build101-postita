import { ROUTES, type Lang } from "../i18n";
import { pageMetadata } from "../metadata";

const DESCRIPTION = {
  es: "build 101 wrapped: los números de la hackathon.",
  en: "build 101 wrapped: the hackathon in numbers.",
};

// /wrapped: las tarjetas de la hackathon. Fuera del menú, del sitemap y de
// los buscadores.
export const wrappedMetadata = (lang: Lang) =>
  pageMetadata(lang, ROUTES.wrapped, { title: "wrapped · build 101", description: DESCRIPTION[lang], index: false });
