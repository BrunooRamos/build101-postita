import type { MetadataRoute } from "next";
import { APPLY_OPEN, CONTENT_UPDATED_ISO, OG_IMAGE_URL } from "./event";
import { LANGS, ROUTES, type Localized } from "./i18n";
import { absoluteUrl, languageUrls } from "./metadata";

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date(CONTENT_UPDATED_ISO);
  // Cada página entra una vez por idioma, y cada una declara a la otra.
  const page = (paths: Localized, priority: number, images?: Localized) =>
    LANGS.map((lang) => ({
      url: absoluteUrl(paths[lang]),
      lastModified,
      changeFrequency: "weekly" as const,
      priority,
      alternates: { languages: languageUrls(paths) },
      ...(images ? { images: [images[lang]] } : {}),
    }));
  return [
    ...page(ROUTES.home, 1, OG_IMAGE_URL),
    ...page(ROUTES.press, 0.7),
    ...page(ROUTES.apply, 0.8),
    // Con las inscripciones cerradas, /equipo y /solo redirigen a /inscripcion:
    // no se listan.
    ...(APPLY_OPEN ? [...page(ROUTES.applyTeam, 0.6), ...page(ROUTES.applySolo, 0.6)] : []),
  ];
}
