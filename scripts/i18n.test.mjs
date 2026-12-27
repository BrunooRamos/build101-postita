import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { registerHooks } from "node:module";
import test from "node:test";

// Los archivos de app/ se importan entre sí sin extensión, como pide Next.
registerHooks({
  resolve: (specifier, context, next) =>
    next(/^\.\.?\/[^.]+$/.test(specifier) ? `${specifier}.ts` : specifier, context),
});
const { PRESS } = await import("../app/press.ts");
const { preferredLang, ROUTES, translatePath } = await import("../app/i18n.ts");

const read = (path) => JSON.parse(readFileSync(new URL(path, import.meta.url), "utf8"));
const teams = read("../app/equipos/equipos.json");
const teamsEn = read("../app/equipos/equipos.en.json");

// Palabras que en un texto en inglés solo aparecen si quedó algo sin traducir.
const SPANISH = /\b(el|los|las|una|del|que|con|para|por|equipo|equipos|está|más|según|desde)\b/i;

test("every team has its hand-written text in English", () => {
  assert.equal(Object.keys(teamsEn).length, teams.length);
  for (const team of teams) {
    const en = teamsEn[team.numero];
    assert.ok(en, `falta el equipo ${team.numero} en equipos.en.json`);
    for (const key of ["oneliner", "detalle"]) assert.equal(Boolean(en[key]), Boolean(team[key]), `${team.numero}.${key}`);
    assert.deepEqual(en.aportes.map(Boolean), team.integrantes.map((p) => Boolean(p.aporte)), `${team.numero}.aportes`);
    for (const text of [en.oneliner, en.detalle, ...en.aportes].filter(Boolean))
      assert.doesNotMatch(text, SPANISH, `equipo ${team.numero}`);
  }
});

test("every press item has its headline in English", () => {
  for (const p of PRESS) {
    assert.ok(p.en?.title && p.en?.kind, p.key);
    assert.equal(Boolean(p.en.dek), Boolean(p.dek), `${p.key}.dek`);
  }
});

test("the language switch goes to the same page and back", () => {
  for (const { es, en } of Object.values(ROUTES)) {
    assert.equal(translatePath(es, "en"), en);
    assert.equal(translatePath(en, "es"), es);
    assert.equal(translatePath(es, "es"), es);
  }
  assert.equal(translatePath("/equipos/07", "en"), "/en/teams/07");
  assert.equal(translatePath("/en/teams/07", "es"), "/equipos/07");
});

test("the browser language picks the home", () => {
  for (const [header, lang] of [
    [null, "es"], ["", "es"], ["*", "es"],
    ["es-UY,es;q=0.9,en;q=0.8", "es"], ["es-419", "es"],
    ["en-US,en;q=0.9,es;q=0.8", "en"], ["en;q=0.5, es;q=0.9", "es"],
    ["pt-BR,pt;q=0.9,en;q=0.8", "en"], ["ca,es;q=0.9,en;q=0.8", "es"],
    ["de", "en"], ["en;q=0,es", "es"],
  ]) assert.equal(preferredLang(header), lang, String(header));
});
