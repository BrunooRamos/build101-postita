import { NextResponse, type NextRequest } from "next/server";
import { isLang, LANG_COOKIE, preferredLang, ROUTES } from "./app/i18n";

// Google y los que arman el preview de un link: ven "/" siempre en español.
const BOT = /bot\b|crawl|spider|facebookexternalhit|^whatsapp\/|skypeuripreview|embedly/i;

/** Si el pedido sale de una página del sitio. Safari viejo no manda
 *  Sec-Fetch-Site: ahí se mira el referer. */
function fromSite(request: NextRequest): boolean {
  const site = request.headers.get("sec-fetch-site");
  if (site) return site === "same-origin";
  const referer = request.headers.get("referer");
  return !!referer && URL.canParse(referer) && new URL(referer).host === request.headers.get("host");
}

/** Quien llega de afuera a "/" va al idioma que eligió en el selector o, si no
 *  eligió, al de su navegador. Las demás URLs abren siempre en su idioma, y
 *  navegando dentro del sitio nunca se cambia solo. */
export function proxy(request: NextRequest) {
  if (fromSite(request) || BOT.test(request.headers.get("user-agent") ?? "")) return NextResponse.next();

  const chosen = request.cookies.get(LANG_COOKIE)?.value;
  const lang = isLang(chosen) ? chosen : preferredLang(request.headers.get("accept-language"));
  if (lang === "es") return NextResponse.next();

  const url = request.nextUrl.clone(); // conserva ?utm_…
  url.pathname = ROUTES.home[lang];
  return NextResponse.redirect(url, { headers: { "Cache-Control": "private, no-store" } });
}

export const config = { matcher: "/" };
