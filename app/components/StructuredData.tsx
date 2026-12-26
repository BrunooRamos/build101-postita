import {
  AFTERMOVIE,
  APPLY_DEADLINE_ISO,
  APPLY_OPEN,
  CANONICAL_URL,
  CONTACT_EMAIL,
  CONTENT_UPDATED_ISO,
  EVENT_DESCRIPTION,
  EVENT_END_ISO,
  EVENT_KICKOFF_ISO,
  LOGO_URL,
  OG_IMAGE_URL,
  SEO_DESCRIPTION,
  SITE_NAME,
  SITE_URL,
  SOCIAL_PROFILES,
  TEAM_SIZE,
  VENUE,
  VENUE_ADDRESS,
  VENUE_GEO,
  VENUE_POSTAL_CODE,
  VENUE_REGION,
} from "../event";
import { HTML_LANG, ROUTES, type Lang } from "../i18n";
import { absoluteUrl } from "../metadata";
import { FAQS } from "../faqs";
import { TIERS } from "../sponsors";
import { PRESS } from "../press";

const COPY = {
  es: {
    page: "build 101: la hackathon de IA más grande de uruguay, en montevideo",
    video: "Así fue la primera edición de build 101, la hackathon de IA en Montevideo (17 y 18 de octubre de 2026).",
    keywords: "hackathon uruguay, hackathon montevideo, hackathon de ia, build 101, inteligencia artificial, builders uruguay",
    audience: `builders de uruguay en equipos de ${TEAM_SIZE} personas`,
  },
  en: {
    page: "build 101: Uruguay's largest AI hackathon, in Montevideo",
    video: "A look back at the first edition of build 101, the AI hackathon in Montevideo (October 17–18, 2026).",
    keywords: "uruguay hackathon, montevideo hackathon, ai hackathon, build 101, artificial intelligence, uruguay builders",
    audience: `builders from Uruguay in teams of ${TEAM_SIZE}`,
  },
};

// Oferta del evento. Con las inscripciones cerradas no publicamos el link de
// postulación ni la ventana de fechas: la entrada sigue siendo gratis, pero
// ya no se puede reservar.
const offer = (lang: Lang) => APPLY_OPEN
  ? {
      "@type": "Offer",
      url: absoluteUrl(ROUTES.apply[lang]),
      price: "0",
      priceCurrency: "UYU",
      availability: "https://schema.org/LimitedAvailability",
      validThrough: APPLY_DEADLINE_ISO,
    }
  : {
      "@type": "Offer",
      url: pageUrl(lang),
      price: "0",
      priceCurrency: "UYU",
      availability: "https://schema.org/SoldOut",
    };

const pageUrl = (lang: Lang) => absoluteUrl(ROUTES.home[lang]);

// La organización, el sitio, el evento y el video son los mismos en los dos
// idiomas (mismo @id); la página y sus preguntas, no.
const organizationId = `${SITE_URL}/#organization`;
const websiteId = `${SITE_URL}/#website`;
const eventId = `${SITE_URL}/#event`;
const videoId = `${SITE_URL}/#aftermovie`;

const structuredData = (lang: Lang) => ({
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": organizationId,
      name: SITE_NAME,
      url: SITE_URL,
      email: CONTACT_EMAIL,
      logo: {
        "@type": "ImageObject",
        url: LOGO_URL,
        width: 512,
        height: 512,
      },
      ...(SOCIAL_PROFILES.length > 0 ? { sameAs: SOCIAL_PROFILES } : {}),
      areaServed: {
        "@type": "Country",
        name: "Uruguay",
      },
      // la prensa es sobre build 101 (no solo la hackathon): cuelga de la organización
      subjectOf: PRESS.map((p) => ({
        "@type": p.schemaType ?? (p.video ? "WebPage" : "NewsArticle"),
        headline: p.title,
        inLanguage: "es",
        url: p.url,
        datePublished: p.date,
        image: `${SITE_URL}${p.image}`,
        publisher: { "@type": "Organization", name: p.outlet },
        ...(p.author ? { author: { "@type": "Person", name: p.author } } : {}),
      })),

      contactPoint: {
        "@type": "ContactPoint",
        email: CONTACT_EMAIL,
        contactType: "customer support",
        availableLanguage: ["es"],
      },
    },
    {
      "@type": "WebSite",
      "@id": websiteId,
      name: SITE_NAME,
      url: CANONICAL_URL,
      description: SEO_DESCRIPTION[lang],
      inLanguage: Object.values(HTML_LANG),
      publisher: { "@id": organizationId },
    },
    {
      "@type": "WebPage",
      "@id": `${pageUrl(lang)}#webpage`,
      url: pageUrl(lang),
      name: COPY[lang].page,
      isPartOf: { "@id": websiteId },
      about: { "@id": eventId },
      primaryImageOfPage: OG_IMAGE_URL[lang],
      inLanguage: HTML_LANG[lang],
      dateModified: CONTENT_UPDATED_ISO,
    },
    {
      "@type": "VideoObject",
      "@id": videoId,
      name: "after movie · build 101",
      description: COPY[lang].video,
      contentUrl: `${SITE_URL}${AFTERMOVIE.src}`,
      thumbnailUrl: `${SITE_URL}${AFTERMOVIE.poster}`,
      uploadDate: AFTERMOVIE.uploadDate,
      duration: AFTERMOVIE.duration,
      inLanguage: HTML_LANG.es,
      recordedAt: { "@id": eventId },
      publisher: { "@id": organizationId },
    },
    {
      "@type": "Event",
      "@id": eventId,
      name: "build 101",
      alternateName: SITE_NAME,
      description: EVENT_DESCRIPTION[lang],
      url: pageUrl(lang),
      image: [OG_IMAGE_URL[lang], LOGO_URL],
      startDate: EVENT_KICKOFF_ISO,
      endDate: EVENT_END_ISO,
      eventAttendanceMode: "https://schema.org/OfflineEventAttendanceMode",
      eventStatus: "https://schema.org/EventScheduled",
      inLanguage: HTML_LANG.es,
      keywords:
        COPY[lang].keywords,
      location: {
        "@type": "Place",
        name: VENUE,
        address: {
          "@type": "PostalAddress",
          streetAddress: VENUE_ADDRESS,
          addressLocality: "Montevideo",
          addressRegion: VENUE_REGION,
          postalCode: VENUE_POSTAL_CODE,
          addressCountry: "UY",
        },
        geo: {
          "@type": "GeoCoordinates",
          latitude: VENUE_GEO.lat,
          longitude: VENUE_GEO.lng,
        },
      },
      organizer: [
        { "@id": organizationId },
        {
          "@type": "EducationalOrganization",
          name: "Universidad de Montevideo · Facultad de Ingeniería (FIUM)",
          url: "https://um.edu.uy",
        },
        {
          "@type": "Organization",
          name: "MÜTÜÖ",
          url: "https://canalmutuo.com",
        },
      ],
      // todos los sponsors, con su categoría tal como se muestra en la página
      sponsor: TIERS.flatMap((t) =>
        t.items.map((s) => ({
          "@type": "Organization",
          name: s.name,
          ...(s.url ? { url: s.url } : {}),
          logo: `${SITE_URL}${s.logo}`,
          description: t.label[lang],
        })),
      ),
      offers: offer(lang),
      audience: {
        "@type": "Audience",
        audienceType: COPY[lang].audience,
      },
      isAccessibleForFree: true,
    },
    {
      "@type": "FAQPage",
      "@id": `${pageUrl(lang)}#faq`,
      inLanguage: HTML_LANG[lang],
      mainEntity: FAQS[lang].map((item) => ({
        "@type": "Question",
        name: item.q,
        acceptedAnswer: {
          "@type": "Answer",
          text: item.aText,
        },
      })),
    },
  ],
});

export function StructuredData({ lang }: { lang: Lang }) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{
        __html: JSON.stringify(structuredData(lang)).replace(/</g, "\\u003c"),
      }}
    />
  );
}
