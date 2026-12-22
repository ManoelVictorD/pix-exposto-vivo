import assert from "node:assert/strict";
import test from "node:test";
import {
  contagensDoRecorte, diasAcesso, diasAte, diasAteAviso, estadoFrescor,
  filtrarIncidentes, formatarNumero, formatarPct, formatarValor, fracaoBarra,
  fracaoLog, gerarCsvIncidentes, gerarResumoTexto, incidentesPorCodigo,
  metricaPorId, naturezaPorId, normalizarTexto, ordenarIncidentes,
  participacaoDoTotal, participacaoNatureza, rotuloContagem, seriePorNatureza,
  somarCompativeis, temAvisoDatado, temCamposPublicados, ultimoMarco,
  validarIncidentes, validarKpis, validarMarcos,
} from "../src/analytics.mjs";
import { AVISO, INCIDENTES, KPIS, MARCOS } from "../src/data.mjs";

const porId = (id) => INCIDENTES.find((d) => d.id === id);

test("recorte: 16 registros, ids únicos, validação limpa", () => {
  assert.equal(INCIDENTES.length, 16);
  assert.equal(new Set(INCIDENTES.map((d) => d.id)).size, 16);
  assert.deepEqual(validarIncidentes(INCIDENTES), []);
  assert.deepEqual(validarMarcos(MARCOS), []);
  assert.deepEqual(validarKpis(KPIS), []);
});

test("números da dor real: CNJ, MPPR, Tesouro, MP-GO", () => {
  assert.equal(porId("cnj-chaves").valor, 46893242);
  assert.equal(porId("cnj-pessoas").valor, 11003398);
  assert.equal(porId("mppr-pessoas").valor, 530);
  assert.equal(porId("mppr-pessoas").avisoISO, "2026-12-16");
  assert.equal(porId("tesouro-chaves").valor, 4000);
  assert.equal(porId("tesouro-chaves").aproximado, true);
  assert.equal(porId("mpgo-chaves").valor, 93);
  assert.equal(porId("mpgo-pessoas").valor, 51);
  assert.equal(porId("pefisa-chaves").valor, 28203);
});

test("contagens por métrica: 11 chaves, 3 pessoas, 2 cadastros", () => {
  const c = contagensDoRecorte();
  assert.equal(c.total, 16);
  assert.equal(c.porMetrica.chaves.total, 11);
  assert.equal(c.porMetrica.pessoas.total, 3);
  assert.equal(c.porMetrica.cadastros.total, 2);
  assert.equal(c.marcos, 8);
  assert.equal(c.orgaos, 12);
});

test("mesmo órgão, grandezas diferentes: CNJ, MP-GO, Tesouro, MP-PR", () => {
  assert.equal(incidentesPorCodigo("cnj").length, 2);
  assert.equal(incidentesPorCodigo("MP-PR").length, 2);
  assert.equal(incidentesPorCodigo("TESOURO").length, 2);
  assert.throws(() => incidentesPorCodigo("XXX"), RangeError);
});

test("dias até o aviso: MPPR 110, CNJ 2, MP-GO 16, Pefisa 21, sem data null", () => {
  assert.equal(diasAteAviso(porId("mppr-pessoas")), 110);
  assert.equal(diasAteAviso(porId("cnj-chaves")), 2);
  assert.equal(diasAteAviso(porId("mpgo-chaves")), 16);
  assert.equal(diasAteAviso(porId("pefisa-chaves")), 21);
  assert.equal(diasAteAviso(porId("banese-chaves")), null);
  assert.equal(diasAteAviso(porId("tesouro-chaves")), null);
  assert.equal(diasAcesso(porId("mppr-pessoas")), 26);
  assert.equal(diasAcesso(porId("pefisa-chaves")), 182);
  assert.equal(diasAcesso(porId("banese-chaves")), null);
  assert.throws(() => diasAcesso({ acessoInicio: "2026-02-01", acessoFim: "2026-01-01" }), RangeError);
});

test("soma só mesma métrica e valor exato; aproximado e mistura recusam", () => {
  assert.equal(somarCompativeis([porId("mpgo-chaves"), porId("pcma-chaves")]), 921);
  assert.throws(() => somarCompativeis([porId("cnj-chaves"), porId("cnj-pessoas")]), /incompatíveis/);
  assert.throws(() => somarCompativeis([porId("banese-chaves")]), /aproximado/);
  assert.throws(() => somarCompativeis([{ ...porId("mpgo-chaves"), valor: null }]), /nunca vira zero/);
  assert.throws(() => somarCompativeis([]), RangeError);
  assert.throws(() => somarCompativeis("x"), RangeError);
});

test("filtros: métrica, natureza, situação e busca sem acento", () => {
  assert.equal(filtrarIncidentes(INCIDENTES, { metrica: "chaves" }).length, 11);
  assert.equal(filtrarIncidentes(INCIDENTES, { metrica: "pessoas" }).length, 3);
  assert.equal(filtrarIncidentes(INCIDENTES, { situacao: "com-aviso" }).length, 9);
  assert.equal(filtrarIncidentes(INCIDENTES, { situacao: "sem-aviso" }).length, 7);
  assert.equal(filtrarIncidentes(INCIDENTES, { natureza: "ministerio-publico" }).length, 4);
  assert.equal(filtrarIncidentes(INCIDENTES, { busca: "parana" }).length, 2);
  assert.equal(filtrarIncidentes(INCIDENTES, { busca: "tesouro" }).length, 2);
  assert.equal(filtrarIncidentes(INCIDENTES).length, 16);
  assert.throws(() => filtrarIncidentes(INCIDENTES, { metrica: "voos" }), RangeError);
  assert.throws(() => filtrarIncidentes(INCIDENTES, { natureza: "leste" }), RangeError);
  assert.throws(() => filtrarIncidentes(INCIDENTES, { situacao: "talvez" }), RangeError);
  assert.throws(() => filtrarIncidentes("x"), RangeError);
});

test("ordenação: cadastros antes, maior valor primeiro, sem mutar", () => {
  const ordenados = ordenarIncidentes(INCIDENTES);
  assert.equal(ordenados[0].id, "tesouro-cadastros");
  assert.equal(INCIDENTES[0].id, "cnj-chaves");
  const comNull = ordenarIncidentes([
    { ...porId("mpgo-chaves"), id: "a", valor: null },
    { ...porId("mpgo-chaves"), id: "b", valor: 5 },
  ]);
  assert.equal(comNull[0].id, "b");
  assert.throws(() => ordenarIncidentes("x"), RangeError);
  const empate = ordenarIncidentes([
    { ...porId("mpgo-chaves"), id: "a", codigo: "ZZZ", valor: 10 },
    { ...porId("mpgo-chaves"), id: "b", codigo: "AAA", valor: 10 },
  ]);
  assert.equal(empate[0].codigo, "AAA");
});

test("aviso e campos publicados são booleanos honestos", () => {
  assert.equal(temAvisoDatado(porId("mppr-pessoas")), true);
  assert.equal(temAvisoDatado(porId("banese-chaves")), false);
  assert.equal(temCamposPublicados(porId("mppr-pessoas")), true);
  assert.equal(temCamposPublicados(porId("banese-chaves")), false);
  assert.ok(porId("mppr-pessoas").campos.some((c) => c.includes("data de abertura")));
});

test("contagem, último marco e frescor", () => {
  assert.equal(diasAte("2026-12-16", "2026-12-22"), -6);
  assert.equal(rotuloContagem(null, "2026-12-22"), "sem data publicada no recorte");
  assert.equal(rotuloContagem("2026-12-22", "2026-12-22"), "é hoje");
  assert.equal(rotuloContagem("2026-12-23", "2026-12-22"), "falta 1 dia");
  assert.equal(rotuloContagem("2026-12-25", "2026-12-22"), "faltam 3 dias");
  assert.equal(rotuloContagem("2026-12-21", "2026-12-22"), "passou há 1 dia");
  assert.equal(rotuloContagem("2026-12-16", "2026-12-22"), "passou há 6 dias");
  assert.equal(ultimoMarco("2026-12-22").dataISO, "2026-12-16");
  assert.equal(ultimoMarco("2020-01-01"), null);
  assert.throws(() => diasAte("x", "2026-12-22"), RangeError);
  const f = estadoFrescor("2026-12-22");
  assert.equal(f.dentroDaValidadeDoRecorte, true);
  assert.equal(estadoFrescor("2027-03-01").dentroDaValidadeDoRecorte, false);
  assert.throws(() => estadoFrescor("x"), RangeError);
});

test("formatação pt-BR, aproximado, null e percentuais", () => {
  assert.equal(formatarNumero(46893242), "46.893.242");
  assert.equal(formatarValor(null), "não publicado no recorte");
  assert.equal(formatarValor(46893242), "46,9 milhões");
  assert.equal(formatarValor(1000000), "1 milhão");
  assert.equal(formatarValor(414000, true), "cerca de 414 mil");
  assert.equal(formatarValor(530), "530");
  assert.equal(formatarPct(97.9), "97,9%");
  assert.equal(metricaPorId("chaves").rotulo, "Chaves Pix expostas");
  assert.equal(naturezaPorId("judiciario").rotulo, "Judiciário");
  assert.throws(() => metricaPorId("x"), RangeError);
  assert.throws(() => naturezaPorId("x"), RangeError);
  assert.throws(() => formatarNumero(NaN), RangeError);
  assert.throws(() => formatarPct(NaN), RangeError);
  assert.equal(normalizarTexto("Paraná  MP"), "parana mp");
  assert.equal(normalizarTexto(42), "");
});

test("barras: fração, log e participações", () => {
  assert.equal(fracaoBarra(5, 10), 0.5);
  assert.equal(fracaoBarra(20, 10), 1);
  assert.throws(() => fracaoBarra(-1, 10), RangeError);
  assert.throws(() => fracaoBarra(1, 0), RangeError);
  assert.equal(fracaoLog(null, 100), null);
  assert.ok(fracaoLog(93, 46893242) > 0.2 && fracaoLog(93, 46893242) < 0.35);
  assert.equal(fracaoLog(46893242, 46893242), 1);
  assert.throws(() => fracaoLog(0, 100), RangeError);
  assert.throws(() => fracaoLog(10, 1), RangeError);
  assert.equal(participacaoNatureza("ministerio-publico"), 25);
  assert.ok(Math.abs(participacaoDoTotal(46893242) - 97.9) < 0.05);
  assert.throws(() => participacaoDoTotal(0), RangeError);
  const serie = seriePorNatureza();
  assert.equal(serie.length, 6);
  assert.equal(serie.reduce((s, r) => s + r.total, 0), 16);
});

test("validação reprova registro quebrado em cada eixo", () => {
  const base = INCIDENTES.map((d) => ({ ...d, campos: [...d.campos] }));
  const casos = [
    [{ metrica: "voos" }, "métrica inválida"],
    [{ natureza: "leste" }, "natureza inválida"],
    [{ orgao: "" }, "sem código"],
    [{ fonte: "" }, "sem fonte"],
    [{ nota: "" }, "sem nota"],
    [{ aproximado: "sim" }, "booleano"],
    [{ valor: 0 }, "valor inválido"],
    [{ valor: -5 }, "valor inválido"],
    [{ acessoInicio: "ontem" }, "acessoInicio inválido"],
    [{ acessoInicio: "2026-02-01", acessoFim: "2026-01-01" }, "invertido"],
    [{ avisoISO: "2020-01-01" }, "aviso antes"],
    [{ campos: "nome" }, "campos deve ser lista"],
  ];
  for (const [mudanca, trecho] of casos) {
    const lista = base.map((d, i) => (i === 0 ? { ...d, ...mudanca } : d));
    assert.ok(validarIncidentes(lista).some((p) => p.includes(trecho)), trecho);
  }
  assert.ok(validarIncidentes(base.slice(1)).some((p) => p.includes("esperado 16")));
  const dup = base.map((d, i) => (i === 1 ? { ...d, id: base[0].id } : d));
  assert.ok(validarIncidentes(dup).some((p) => p.includes("duplicado")));
  assert.ok(validarMarcos([{ dataISO: "x", titulo: "", detalhe: "", fonte: "", dataFonte: "" }]).length >= 3);
  assert.ok(validarMarcos([
    { dataISO: "2026-02-01", titulo: "a", detalhe: "b", fonte: "c", dataFonte: "d" },
    { dataISO: "2026-01-01", titulo: "a", detalhe: "b", fonte: "c", dataFonte: "d" },
  ]).some((p) => p.includes("fora de ordem")));
  assert.ok(validarKpis([{ id: "a", rotulo: "", valor: "", fonte: "", dataFonte: "" },
    { id: "a", rotulo: "x", valor: "y", fonte: "z", dataFonte: "w" }]).length >= 3);
});

test("CSV exportado: cabeçalho, neutralização de fórmula, null vazio", () => {
  const csv = gerarCsvIncidentes(INCIDENTES, "chaves");
  const linhas = csv.trim().split("\n");
  assert.equal(linhas.length, 17);
  assert.match(linhas[0], /^codigo;orgao;/);
  assert.ok(csv.includes("MP-PR"));
  assert.ok(csv.includes("110"));
  const malicioso = [{ ...porId("mpgo-chaves"), orgao: "=2+2", nota: "@x" }];
  const seguro = gerarCsvIncidentes(malicioso, "chaves");
  assert.ok(seguro.includes("'=2+2"));
  assert.ok(seguro.includes("'@x"));
  assert.throws(() => gerarCsvIncidentes(INCIDENTES, "voos"), RangeError);
  assert.throws(() => gerarCsvIncidentes("x", "chaves"), RangeError);
});

test("resumo em texto: grandezas separadas e dias até o aviso", () => {
  const resumo = gerarResumoTexto(INCIDENTES, AVISO, "pessoas", "2026-12-22");
  assert.match(resumo, /PIX EXPOSTO VIVO/);
  assert.match(resumo, /MP-PR .*530 pessoas/);
  assert.match(resumo, /110 dias após o fim do acesso/);
  assert.match(resumo, /Nunca some as grandezas/);
  assert.match(resumo, /não publicados no recorte/);
});
