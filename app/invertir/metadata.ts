import { ROUTES, type Lang } from "../i18n";
import { pageMetadata } from "../metadata";

const COPY = {
  es: {
    title: "la ronda · build 101",
    results: "resultados de la ronda · build 101",
    description: "Un millón de dólares de juego. Invertí en los equipos que creas que tienen más futuro en build 101.",
  },
  en: {
    title: "the round · build 101",
    results: "round results · build 101",
    description: "A million dollars of play money. Invest in the build 101 teams you think have the brightest future.",
  },
};

export const investMetadata = (lang: Lang) =>
  pageMetadata(lang, ROUTES.invest, { title: COPY[lang].title, description: COPY[lang].description, index: false });

export const investResultsMetadata = (lang: Lang) =>
  pageMetadata(lang, ROUTES.investResults, { title: COPY[lang].results, description: COPY[lang].description, index: false });
