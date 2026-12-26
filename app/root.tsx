import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { GeistPixelCircle } from "geist/font/pixel";
import { CANONICAL_URL, SEO_DESCRIPTION, SEO_TITLE, SITE_NAME, SITE_URL } from "./event";
import { HTML_LANG, ROUTES, type Lang } from "./i18n";
import { pageMetadata } from "./metadata";
import { LangProvider } from "./components/LangProvider";
import { PointerSpot } from "./components/PointerSpot";
import "./globals.css";

// El documento, compartido por los dos layouts raíz: app/(es)/layout.tsx y
// app/(en)/en/layout.tsx. Son dos para que cada HTML estático salga con su `lang`.

// Tres roles: Geist Pixel (Circle) para titulares, Geist Sans para leer
// (texto, formularios) y Geist Mono para la voz "terminal" (wordmark, nav,
// labels, terminal, números).
// Variable fonts: sin `weight` se sirve el eje completo.
const sans = Geist({
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap",
});
const mono = Geist_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
  display: "swap",
});

const KEYWORDS = {
  es: [
    "build 101",
    "hackathon uruguay",
    "hackathon montevideo",
    "hackathon 2026",
    "hackathon de ia",
    "hackathon inteligencia artificial uruguay",
    "producto de ia en un fin de semana",
    "builders uruguay",
    "product building montevideo",
  ],
  en: [
    "build 101",
    "uruguay hackathon",
    "montevideo hackathon",
    "hackathon 2026",
    "ai hackathon",
    "ai hackathon latin america",
    "artificial intelligence hackathon uruguay",
    "build an ai product in a weekend",
    "uruguay builders",
  ],
};

export function rootMetadata(lang: Lang): Metadata {
  return {
    metadataBase: new URL(SITE_URL),
    applicationName: SITE_NAME,
    ...pageMetadata(lang, ROUTES.home, { title: SEO_TITLE[lang], description: SEO_DESCRIPTION[lang] }),
    keywords: KEYWORDS[lang],
    authors: [{ name: SITE_NAME, url: CANONICAL_URL }],
    creator: SITE_NAME,
    publisher: SITE_NAME,
    robots: {
      index: true,
      follow: true,
      googleBot: {
        index: true,
        follow: true,
        "max-image-preview": "large",
        "max-snippet": -1,
        "max-video-preview": -1,
      },
    },
    category: "event",
  };
}

// El sitio es oscuro siempre: un solo themeColor, sin variante por sistema.
export const rootViewport: Viewport = {
  themeColor: "#0a0a0c",
  colorScheme: "dark",
};

export function RootDocument({ lang, children }: { lang: Lang; children: React.ReactNode }) {
  return (
    // Un solo tema: el color sale de los tokens del CSS, así que no hay script
    // de pre-paint, ni data-theme, ni riesgo de flash de tema equivocado.
    <html lang={HTML_LANG[lang]} className={`${sans.variable} ${mono.variable} ${GeistPixelCircle.variable}`}>
      <body>
        <LangProvider lang={lang}>{children}</LangProvider>
        <PointerSpot />
      </body>
    </html>
  );
}
