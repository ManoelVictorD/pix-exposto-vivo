import assert from "node:assert/strict";
import test from "node:test";
import {
  estadoFrescor, filtrarIncidentes, fracaoBarra, gerarCsvIncidentes,
  normalizarTexto, somarCompativeis,
} from "../src/analytics.mjs";
import { INCIDENTES } from "../src/data.mjs";
import { parseCodigo, parseCsvConsultas, parseData } from "../src/pipeline.mjs";

let semente = 20261222;
function aleatorio() {
  semente = (semente * 1103515245 + 12345) % 2147483648;
  return semente / 2147483648;
}
const escolher = (lista) => lista[Math.floor(aleatorio() * lista.length)];

test("fuzz 3000: filtro com eixos aleatórios sempre subconjunto válido ou RangeError", () => {
  for (let i = 0; i < 3000; i++) {
    try {
      const achados = filtrarIncidentes(INCIDENTES, {
        metrica: escolher(["todos", "chaves", "pessoas", "cadastros", "voos"]),
        natureza: escolher(["todos", "judiciario", "ministerio-publico", "executivo", "banco", "pagamento", "seguranca-publica", "leste"]),
        situacao: escolher(["todos", "com-aviso", "sem-aviso", "talvez"]),
        busca: escolher(["", "cnj", "parana", "xyz", "a"]),
      });
      assert.ok(achados.length <= INCIDENTES.length);
      for (const d of achados) assert.ok(INCIDENTES.includes(d));
    } catch (erro) {
      assert.ok(erro instanceof RangeError);
    }
  }
});

test("fuzz 2000: soma aleatória nunca mistura grandezas nem aproximado em silêncio", () => {
  for (let i = 0; i < 2000; i++) {
    const amostra = Array.from({ length: 1 + Math.floor(aleatorio() * 4) },
      () => escolher(INCIDENTES));
    try {
      const soma = somarCompativeis(amostra);
      assert.ok(amostra.every((d) => d.metrica === amostra[0].metrica && !d.aproximado));
      assert.equal(soma, amostra.reduce((s, d) => s + d.valor, 0));
    } catch (erro) {
      assert.ok(erro instanceof RangeError);
    }
  }
});

test("fuzz 2000: fração da barra sempre entre 0 e 1", () => {
  for (let i = 0; i < 2000; i++) {
    const f = fracaoBarra(aleatorio() * 1000, 1 + aleatorio() * 1000);
    assert.ok(f >= 0 && f <= 1);
  }
});

test("fuzz 2000: normalizarTexto nunca lança e devolve texto", () => {
  const entradas = ["Paraná", "GOIÁS", "", "  a  b ", 42, null, undefined, {}, []];
  for (let i = 0; i < 2000; i++) {
    const v = normalizarTexto(escolher(entradas));
    assert.equal(typeof v, "string");
    assert.equal(v, v.toLowerCase());
  }
});

test("fuzz 1000: CSV aleatório nunca lança nem gera consulta inválida", () => {
  const codigos = ["CNJ", "MP-PR", "XXX", "cnj", "", "=cmd"];
  const datas = ["2026-08-10", "10/08/2026", "31/02/2026", "x", ""];
  for (let i = 0; i < 1000; i++) {
    const linhas = Array.from({ length: Math.floor(aleatorio() * 6) },
      () => `${escolher(codigos)};${escolher(datas)}`).join("\n");
    const { itens } = parseCsvConsultas(linhas);
    const vistos = new Set();
    for (const item of itens) {
      assert.equal(parseCodigo(item.codigo), item.codigo);
      assert.equal(parseData(item.dataISO), item.dataISO);
      const chave = `${item.codigo}|${item.dataISO}`;
      assert.ok(!vistos.has(chave));
      vistos.add(chave);
    }
  }
});

test("fuzz 500: CSV gerado nunca tem fórmula executável nas células", () => {
  for (let i = 0; i < 500; i++) {
    const amostra = [escolher(INCIDENTES)];
    const csv = gerarCsvIncidentes(amostra, amostra[0].metrica);
    for (const celula of csv.split(/[;\n]/)) {
      assert.ok(!/^[=+@]/.test(celula), celula);
    }
  }
});

test("fuzz 500: frescor de datas válidas é consistente", () => {
  for (let i = 0; i < 500; i++) {
    const dia = 1 + Math.floor(aleatorio() * 28);
    const mes = 1 + Math.floor(aleatorio() * 12);
    const e = estadoFrescor(`2027-${String(mes).padStart(2, "0")}-${String(dia).padStart(2, "0")}`);
    assert.equal(typeof e.dentroDaValidadeDoRecorte, "boolean");
    assert.ok(Number.isInteger(e.diasDesdeColeta));
  }
});
