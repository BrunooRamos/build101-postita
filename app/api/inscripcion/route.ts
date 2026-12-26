import { after } from "next/server";
import { APPLY_CLOSED_MESSAGE, APPLY_DEADLINE, APPLY_DEADLINE_TIME, APPLY_OPEN, isApplyOpen } from "@/app/event";
import { requestLang, type Lang } from "@/app/i18n";
import { normalize, validate, type AntiSpam, type Application } from "@/lib/inscripcion";
import { notifyTelegram } from "@/lib/telegram";

// POST /api/inscripcion — recibe la postulación, la valida y la agrega como
// fila en la Google Sheet "build 101 · Postulaciones" a través de un web app de
// Apps Script (ver scripts/google-apps-script/). La URL y el secreto viven en
// variables de entorno: nunca llegan al navegador.
//
//   GOOGLE_SHEETS_WEBHOOK_URL     https://script.google.com/macros/s/…/exec
//   GOOGLE_SHEETS_WEBHOOK_SECRET  el mismo valor que SHARED_SECRET en el script

type Result = { ok: true } | { ok: false; error: string; fields?: Record<string, string> };

const ERRORS = {
  es: {
    closed: `Las inscripciones cerraron el ${APPLY_DEADLINE.es} a las ${APPLY_DEADLINE_TIME.es}.`,
    tooMany: "Recibimos muchos envíos seguidos. Esperá unos minutos y probá de nuevo.",
    unreadable: "No pudimos leer el formulario.",
    incomplete: "El formulario llegó incompleto.",
    fields: "Revisá los campos marcados.",
    save: "No pudimos guardar tu postulación.",
  },
  en: {
    closed: `Applications closed on ${APPLY_DEADLINE.en} at ${APPLY_DEADLINE_TIME.en}.`,
    tooMany: "We received too many submissions in a row. Wait a few minutes and try again.",
    unreadable: "We couldn't read the form.",
    incomplete: "The form arrived incomplete.",
    fields: "Check the highlighted fields.",
    save: "We couldn't save your application.",
  },
};

const json = (body: Result, status = 200) => Response.json(body, { status });

// Límites cada 10 minutos. Viven en memoria de cada instancia, así que son un
// freno para abusos, no una garantía.
// - Por IP, generoso: en el WiFi de una facultad todos salen por la misma IP.
// - Por IP + mail de contacto, estricto: frena reenvíos de la misma persona.
const WINDOW_MS = 10 * 60 * 1000;
const MAX_PER_IP = 40;
const MAX_PER_CONTACT = 5;
const hits = new Map<string, number[]>();

function rateLimited(key: string, max: number) {
  const now = Date.now();
  const recent = (hits.get(key) ?? []).filter((t) => now - t < WINDOW_MS);
  recent.push(now);
  hits.set(key, recent);
  return recent.length > max;
}

const tooMany = (lang: Lang) => json({ ok: false, error: ERRORS[lang].tooMany }, 429);

/** Fila plana para la sheet: una fila por postulación, hasta 3 integrantes.
 *  Las claves son los encabezados de la fila 1 (ver docs/inscripciones-google-sheets.md). */
function toRow(app: Application, id: string) {
  const row: Record<string, string> = {
    fecha: new Date().toLocaleString("sv-SE", { timeZone: "America/Montevideo" }),
    id,
    tipo: app.mode === "team" ? "equipo" : "busca equipo",
    estado: "pendiente",
    nombre_equipo: app.teamName,
    rol: app.role,
    motivacion: app.motivation,
    acepta: app.consent ? "sí" : "",
  };
  app.members.forEach((m, i) => {
    const p = `p${i + 1}_`;
    row[`${p}nombre`] = m.fullName;
    row[`${p}celular`] = m.phone;
    row[`${p}mail`] = m.email;
    row[`${p}universidad`] = m.university;
    row[`${p}empresa`] = m.company;
    row[`${p}link`] = m.link;
  });
  return row;
}

export async function POST(request: Request) {
  const lang = requestLang(request);
  const t = ERRORS[lang];
  if (!isApplyOpen()) {
    const error = APPLY_OPEN ? t.closed : APPLY_CLOSED_MESSAGE[lang];
    return json({ ok: false, error }, 403);
  }

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return json({ ok: false, error: t.unreadable }, 400);
  }

  // Anti-spam: si el honeypot viene completo o el formulario se envió en menos
  // de 3 segundos, respondemos "ok" sin guardar nada (no le avisamos al bot).
  const spam = (body ?? {}) as AntiSpam;
  if (spam.website || (spam.startedAt && Date.now() - spam.startedAt < 3000)) {
    return json({ ok: true });
  }

  const ip = request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "unknown";
  if (rateLimited(`ip:${ip}`, MAX_PER_IP)) return tooMany(lang);

  const app = normalize(body);
  if (!app) return json({ ok: false, error: t.incomplete }, 400);
  if (rateLimited(`contact:${ip}:${app.members[0].email}`, MAX_PER_CONTACT)) return tooMany(lang);

  const fields = validate(app, lang);
  if (Object.keys(fields).length > 0) {
    return json({ ok: false, error: t.fields, fields }, 422);
  }

  const url = process.env.GOOGLE_SHEETS_WEBHOOK_URL;
  const secret = process.env.GOOGLE_SHEETS_WEBHOOK_SECRET;
  if (!url || !secret) {
    console.error("[inscripcion] faltan GOOGLE_SHEETS_WEBHOOK_URL / GOOGLE_SHEETS_WEBHOOK_SECRET");
    return json({ ok: false, error: t.save }, 503);
  }

  const id = crypto.randomUUID().slice(0, 8);
  try {
    // Apps Script responde con un redirect 302 a googleusercontent.com; fetch
    // lo sigue como GET y ahí está la respuesta JSON del script.
    const res = await fetch(url, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ secret, row: toRow(app, id) }),
      signal: AbortSignal.timeout(15_000),
      cache: "no-store",
    });
    const data = (await res.json().catch(() => null)) as { ok?: boolean; error?: string } | null;
    if (!res.ok || !data?.ok) {
      console.error("[inscripcion] la sheet rechazó el envío", res.status, data?.error);
      return json({ ok: false, error: t.save }, 502);
    }
  } catch (err) {
    console.error("[inscripcion] error llamando a la sheet", err);
    return json({ ok: false, error: t.save }, 502);
  }

  // Aviso al equipo por Telegram, después de responder: no demora al usuario.
  after(() => notifyTelegram(app, id));

  return json({ ok: true });
}
