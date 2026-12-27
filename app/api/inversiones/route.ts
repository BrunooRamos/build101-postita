import { requestLang } from "@/app/i18n";
import { INVESTMENT_GAME, validatePortfolio } from "@/lib/investment-game";
import { gameSnapshot, savePortfolio } from "@/lib/investment-store";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";
const ERRORS = {
  es: {
    load: "No pudimos cargar la ronda. Volvé a intentar.",
    closed: "La ronda de inversión está cerrada.",
    origin: "Origen no permitido.",
    tooBig: "La cartera es demasiado grande.",
    unreadable: "No pudimos leer la cartera.",
    save: "No pudimos guardar tu inversión. Tu cartera sigue acá; probá otra vez.",
  },
  en: {
    load: "We couldn't load the round. Try again.",
    closed: "The investment round is closed.",
    origin: "Origin not allowed.",
    tooBig: "The portfolio is too large.",
    unreadable: "We couldn't read the portfolio.",
    save: "We couldn't save your investment. Your portfolio is still here; try again.",
  },
};

const json = (body: unknown, status = 200) => Response.json(body, { status, headers: { "Cache-Control": "no-store" } });

export async function GET(request: Request) {
  try {
    return json(await gameSnapshot(new URL(request.url).searchParams.get("investorId")));
  } catch {
    return json({ error: ERRORS[requestLang(request)].load }, 503);
  }
}

export async function POST(request: Request) {
  const lang = requestLang(request);
  const t = ERRORS[lang];
  if (!INVESTMENT_GAME.open) return json({ error: t.closed }, 403);
  const origin = request.headers.get("origin");
  if (origin && origin !== new URL(request.url).origin) return json({ error: t.origin }, 403);
  let body: unknown;
  try {
    const raw = await request.text();
    if (raw.length > 8192) return json({ error: t.tooBig }, 413);
    body = JSON.parse(raw);
  } catch {
    return json({ error: t.unreadable }, 400);
  }
  const valid = validatePortfolio(body, lang);
  if (!valid.portfolio) return json({ error: valid.error }, 422);
  try {
    await savePortfolio(valid.portfolio);
    return json(await gameSnapshot(valid.portfolio.investorId));
  } catch {
    return json({ error: t.save }, 503);
  }
}
