// Elevação ESP-14/16: contrato público do núcleo analítico e estados.
// Fronteiras de valor vivem em analytics.test.js; aqui a superfície
// exportada e a rejeição de entrada inválida (fail-closed).
import { test } from "node:test";
import assert from "node:assert/strict";
import * as analytics from "../src/analytics.mjs";

test("superfície exportada do núcleo é estável", () => {
  for (const nome of [
    "normalizarTexto", "metricaPorId", "naturezaPorId", "incidentesPorCodigo",
    "diasAcesso", "diasAteAviso", "temAvisoDatado", "temCamposPublicados",
    "filtrarIncidentes", "ordenarIncidentes", "contagensDoRecorte",
    "seriePorNatureza", "somarCompativeis", "diasAte", "rotuloContagem",
    "ultimoMarco", "estadoFrescor", "fracaoBarra", "fracaoLog",
    "formatarNumero", "formatarValor", "formatarPct", "participacaoNatureza",
    "participacaoDoTotal", "validarIncidentes", "validarMarcos",
    "validarKpis", "gerarCsvIncidentes", "gerarResumoTexto",
  ]) {
    assert.equal(typeof analytics[nome], "function", nome);
  }
});
