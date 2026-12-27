import type { Metadata } from "next";
import { OG_IMAGE_ALT, OG_IMAGE_URL, SITE_NAME, SITE_URL } from "./event";
import { HTML_LANG, type Lang, type Localized } from "./i18n";

const OG_LOCALE: Localized = { es: "es_UY", en: "en_US" };

export const absoluteUrl = (path: string) => `${SITE_URL}${path}`;

/** hreflang de una página: las dos versiones y el español por defecto. */
export const languageUrls = (paths: Localized) => ({
  [HTML_LANG.es]: absoluteUrl(paths.es),
  [HTML_LANG.en]: absoluteUrl(paths.en),
  "x-default": absoluteUrl(paths.es),
});

/** Título, descripción, canonical, hreflang y vista previa de una página. */
export function pageMetadata(
  lang: Lang,
  paths: Localized,
  { title, description, image, index = true }: { title: string; description: string; image?: string | null; index?: boolean },
): Metadata {
  return {
    title,
    description,
    alternates: { canonical: absoluteUrl(paths[lang]), languages: languageUrls(paths) },
    ...(index ? {} : { robots: { index: false, follow: false } }),
    openGraph: {
      title,
      description,
      url: absoluteUrl(paths[lang]),
      siteName: SITE_NAME,
      locale: OG_LOCALE[lang],
      alternateLocale: OG_LOCALE[lang === "es" ? "en" : "es"],
      type: "website",
      images: [image ?? { url: OG_IMAGE_URL[lang], width: 1200, height: 630, alt: OG_IMAGE_ALT[lang] }],
    },
    twitter: { card: "summary_large_image", title, description },
  };
}
