import assert from "node:assert/strict";
import test from "node:test";
import {
  analisarCsvConsultas, cruzarComRecorte, parseCodigo,
  parseCsvConsultas, parseData,
} from "../src/pipeline.mjs";

test("parseCodigo: código, nome do órgão, fora do recorte", () => {
  assert.equal(parseCodigo("mp-pr"), "MP-PR");
  assert.equal(parseCodigo(" CNJ "), "CNJ");
  assert.equal(parseCodigo("Secretaria do Tesouro Nacional"), "TESOURO");
  assert.equal(parseCodigo("XXX"), null);
  assert.equal(parseCodigo(""), null);
  assert.equal(parseCodigo(42), null);
  assert.equal(parseCodigo("x".repeat(200)), null);
});

test("parseData: ISO, BR, inexistente e lixo", () => {
  assert.equal(parseData("2026-08-10"), "2026-08-10");
  assert.equal(parseData("10/08/2026"), "2026-08-10");
  assert.equal(parseData("31/02/2026"), null);
  assert.equal(parseData("ontem"), null);
  assert.equal(parseData(42), null);
});

test("CSV válido cruza acesso, aviso e fora do período", () => {
  const { linhas, rejeitadas, erro, comPeriodo } = analisarCsvConsultas(
    "orgao;data\nMP-PR;2026-08-10\nCNJ;21/07/2025\nTESOURO;2026-11-12\nMP-GO;2020-01-01\n");
  assert.equal(erro, null);
  assert.equal(rejeitadas.length, 0);
  assert.equal(linhas.length, 4);
  assert.equal(comPeriodo, 3);
  const mppr = linhas.find((l) => l.codigo === "MP-PR");
  assert.match(mppr.leitura, /dentro do período de acesso/);
  const tesouro = linhas.find((l) => l.codigo === "TESOURO");
  assert.equal(tesouro.diaDoAviso, true);
  assert.match(tesouro.leitura, /dia do aviso público/);
  const mpgo = linhas.find((l) => l.codigo === "MP-GO");
  assert.match(mpgo.leitura, /fora dos períodos publicados/);
});

test("CSV com linhas ruins rejeita com motivo e mantém as boas", () => {
  const { linhas, rejeitadas } = analisarCsvConsultas(
    "orgao;data\nMP-PR;2026-08-10\nMP-PR;2026-08-10\nXXX;2026-08-10\nCNJ;31/02/2026\nsozinho\nCNJ;2025-07-21;extra\n");
  assert.equal(linhas.length, 1);
  assert.equal(rejeitadas.length, 5);
  assert.ok(rejeitadas.some((r) => r.motivo.includes("esperado orgao;data")));
  assert.ok(rejeitadas.some((r) => r.motivo.includes("repetida")));
  assert.ok(rejeitadas.some((r) => r.motivo.includes("fora do recorte")));
  assert.ok(rejeitadas.some((r) => r.motivo.includes("data inválida")));
});

test("tetos duros: bytes, linhas e conteúdo inválido", () => {
  assert.match(parseCsvConsultas("x".repeat(1_000_001)).erro, /1 MB/);
  const muitas = Array.from({ length: 2001 }, (_, i) =>
    `CNJ;2025-07-${String((i % 28) + 1).padStart(2, "0")}`).join("\n");
  assert.match(parseCsvConsultas(muitas).erro, /2000 linhas/);
  assert.equal(parseCsvConsultas(42).erro, "conteúdo inválido: envie um arquivo CSV em texto, com uma consulta por linha");
  const analise = analisarCsvConsultas(42);
  assert.equal(analise.erro, "conteúdo inválido: envie um arquivo CSV em texto, com uma consulta por linha");
  assert.equal(analise.comPeriodo, 0);
});

test("cruzarComRecorte ordena por data e nomeia o órgão", () => {
  const linhas = cruzarComRecorte([
    { codigo: "MP-PR", dataISO: "2026-12-16" },
    { codigo: "CNJ", dataISO: "2025-07-20" },
  ]);
  assert.equal(linhas[0].codigo, "MP-PR");
  assert.match(linhas[0].orgao, /Paraná/);
  assert.equal(linhas[0].diaDoAviso, true);
  assert.equal(linhas[1].noPeriodo, true);
});
