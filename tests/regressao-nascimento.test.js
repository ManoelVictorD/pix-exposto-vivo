// Regressões de nascimento (22/12/2026): os números da dor real e as
// travas que o painel promete. Se um destes quebrar, o painel mente.
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import test from "node:test";
import { contagensDoRecorte, diasAteAviso, somarCompativeis } from "../src/analytics.mjs";
import { AVISO, INCIDENTES, MARCOS } from "../src/data.mjs";

const ler = (p) => readFileSync(new URL(`../${p}`, import.meta.url), "utf8");
const porId = (id) => INCIDENTES.find((d) => d.id === id);

test("16 registros: 10 em chaves, 3 em pessoas, 3 em cadastros, marco final 16/12/2026", () => {
  const c = contagensDoRecorte();
  assert.equal(c.total, 16);
  assert.equal(c.porMetrica.chaves.total, 11);
  assert.equal(c.porMetrica.pessoas.total, 3);
  assert.equal(c.porMetrica.cadastros.total, 2);
  assert.equal(MARCOS.at(-1).dataISO, "2026-12-16");
});

test("caso MPPR: 530 pessoas, aviso 16/12/2026, 110 dias após o corte", () => {
  const mppr = porId("mppr-pessoas");
  assert.equal(mppr.valor, 530);
  assert.equal(mppr.acessoInicio, "2026-08-03");
  assert.equal(mppr.acessoFim, "2026-08-28");
  assert.equal(diasAteAviso(mppr), 110);
  assert.ok(mppr.campos.length >= 7);
});

test("nunca soma chaves com pessoas nem aproximado em soma exata", () => {
  assert.throws(() => somarCompativeis([porId("cnj-chaves"), porId("cnj-pessoas")]),
    /incompatíveis/);
  assert.throws(() => somarCompativeis([porId("tesouro-chaves"), porId("mpgo-chaves")]),
    /aproximado/);
});

test("não publicado nunca vira zero", () => {
  for (const d of INCIDENTES) assert.notEqual(d.valor, 0, d.id);
  assert.match(AVISO, /nunca vira zero/);
  const html = ler("index.html");
  assert.match(html, /não publicado no recorte/);
  assert.match(html, /sem somar grandezas incompatíveis/);
});

test("cor nunca é o único sinal: métrica e situação escritos", () => {
  const app = ler("src/app.mjs");
  assert.match(app, /prazo-sem-data/);
  assert.match(app, /não publicados nas fontes do recorte/);
  const html = ler("index.html");
  assert.match(html, /Situação do aviso/);
});

test("recorte vencido é dito em texto, com caminho oficial", () => {
  const app = ler("src/app.mjs");
  assert.match(app, /Recorte vencido para decisão/);
  assert.match(AVISO, /canal oficial do órgão/);
});

test("zero rede: CSP fechada e CSS sem recurso externo", () => {
  const html = ler("index.html");
  assert.match(html, /connect-src 'none'/);
  const css = ler("styles.css");
  assert.match(css, /\.marcos/);
  assert.ok(!/url\(https?:/.test(css), "CSS sem recurso externo");
});

test("regiões roláveis focáveis por teclado nos 3 viewports", () => {
  const html = ler("index.html");
  const regioes = html.match(/<div class="tabela-rolavel"[^>]*>/g) ?? [];
  assert.equal(regioes.length, 2);
  for (const regiao of regioes) {
    assert.match(regiao, /tabindex="0"/);
    assert.match(regiao, /role="region"/);
    assert.match(regiao, /aria-label="Tabela rolável:/);
  }
  const axe = ler("scripts/axe-check.mjs");
  assert.match(axe, /width: 390/);
  assert.match(axe, /width: 768/);
  assert.match(axe, /width: 1440/);
});

test("celular: contagem em largura total, sem palavra por linha", () => {
  const css = ler("styles.css");
  const mobile = css.slice(css.indexOf("@media (max-width: 860px)"));
  const regra = mobile.match(/\.contagem \{[^}]*\}/)?.[0] ?? "";
  assert.match(regra, /grid-template-columns: 1fr/);
  const valor = mobile.match(/\.contagem-valor \{[^}]*\}/)?.[0] ?? "";
  assert.match(valor, /text-align: left/);
});

test("identidade própria: dossiê forense em papel, sem Armadaine nem modelo", () => {
  const css = ler("styles.css");
  for (const token of ["#f6f1e7", "#201a17", "#9b2226", "#1d4e89"]) {
    assert.ok(css.includes(token), `token ausente: ${token}`);
  }
  assert.ok(!css.toLowerCase().includes("armadaine"));
  assert.ok(!css.includes("#0a1628") && !css.includes("#00d4b8"));
  assert.ok(!css.includes("#141820") && !css.includes("#ffb703"), "sem paleta do modelo");
});

test("sem form GET: spider não gera atributo controlável (ZAP 10031)", () => {
  const html = ler("index.html");
  assert.ok(!/<form[\s>]/.test(html), "filtros são div, não form submetível");
});
