// Regressões da auditoria de 19/12/2026 herdadas do modelo e
// reaplicadas ao nascimento: marco sem aria-label que esconde o
// conteúdo, estado inicial sem salto e KPIs estáticos conferíveis.
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import test from "node:test";
import { KPIS } from "../src/data.mjs";

const ler = (p) => readFileSync(new URL(`../${p}`, import.meta.url), "utf8");

test("marco anuncia a ação sem esconder o conteúdo do botão", () => {
  const app = ler("src/app.mjs");
  assert.doesNotMatch(app, /bloco\.setAttribute\("aria-label"/);
  assert.match(app, /el\("span", "sr-only", "\. Filtrar registros desta métrica\."\)/);
});

test("estado inicial estático: frescor, fonte e KPIs sem salto", () => {
  const html = ler("index.html");
  assert.match(html, /id="frescor-aviso" role="status">Recorte coletado/);
  assert.match(html, /id="hero-fonte">Fonte principal: Banco Central do Brasil/);
  for (const k of KPIS.slice(0, 3)) assert.ok(html.includes(`>${k.valor}</div>`), k.id);
  const app = ler("src/app.mjs");
  assert.match(app, /kpis\.replaceChildren\(\)/);
});
