import type { Metadata } from "next";
import Link from "next/link";
import { FlowNav } from "../components/SiteChrome";
import { PixelBlocks, PIXELS_SMALL } from "../components/PixelBlocks";
import { APPLY_OPEN } from "../event";
import { ROUTES, type Lang } from "../i18n";

const COPY = {
  es: {
    title: "página no encontrada · build 101",
    cmd: "$ cd esta-pagina",
    text: "Esta página no existe o se movió. Lo que buscás seguro está en el inicio.",
    home: "volver al inicio →",
    apply: APPLY_OPEN ? "o inscribite" : "ver estado de las inscripciones",
  },
  en: {
    title: "page not found · build 101",
    cmd: "$ cd this-page",
    text: "This page doesn't exist or has moved. What you're looking for is probably on the home page.",
    home: "back to home →",
    apply: APPLY_OPEN ? "or apply" : "check application status",
  },
};

export const notFoundMetadata = (lang: Lang): Metadata => ({
  title: COPY[lang].title,
  robots: { index: false },
});

// 404 con la voz de la terminal: mismo marco de celdas que el resto del sitio.
export function NotFoundView({ lang }: { lang: Lang }) {
  const c = COPY[lang];
  return (
    <>
      <FlowNav lang={lang} />
      <main className="wrap nf">
        <div className="nf-frame">
          <PixelBlocks id="px-404" cells={PIXELS_SMALL} cols={4} rows={4} className="nf-pixels" />
          <p className="mono-line">{c.cmd}</p>
          <p className="nf-error">no such file or directory</p>
          <h1 className="h2 nf-code">404.</h1>
          <p className="lede">{c.text}</p>
          <div className="nf-actions">
            <Link href={ROUTES.home[lang]} className="btn btn-primary">
              {c.home}
            </Link>
            <Link href={ROUTES.apply[lang]} className="link-quiet">
              {c.apply}
            </Link>
          </div>
        </div>
      </main>
    </>
  );
}
