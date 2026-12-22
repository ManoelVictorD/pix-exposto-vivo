import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import test from "node:test";
import { INCIDENTES, FRESCOR, KPIS, MARCOS } from "../src/data.mjs";

const ler = (p) => readFileSync(new URL(`../${p}`, import.meta.url), "utf8");

test("frescor: dentro da validade declarada do recorte", () => {
  const hoje = new Date();
  const coleta = Date.parse(`${FRESCOR.coletadoEm}T12:00:00Z`);
  const idade = Math.round((hoje.getTime() - coleta) / 86_400_000);
  assert.ok(idade >= -1 && idade <= FRESCOR.validadeDias,
    `recorte com ${idade} dias, validade ${FRESCOR.validadeDias}: revisar as fontes`);
});

test("frescor: data/ gerado bate com src/ e carrega fonte/data", () => {
  const contexto = JSON.parse(ler("data/contexto-oficial.json"));
  assert.equal(contexto.frescor.coletadoEm, FRESCOR.coletadoEm);
  assert.equal(contexto.kpis.length, KPIS.length);
  assert.equal(contexto.incidentes.length, INCIDENTES.length);
  assert.equal(contexto.marcos.length, MARCOS.length);
  for (const item of [...contexto.kpis, ...contexto.incidentes, ...contexto.marcos]) {
    assert.ok(item.fonte && item.dataFonte, `item sem fonte/data: ${item.id ?? item.codigo}`);
  }
  const csv = ler("data/incidentes.csv");
  assert.match(csv, /^codigo;orgao;/);
  assert.ok(csv.includes("MP-PR"));
});
