import assert from "node:assert/strict";
import { execFileSync, spawnSync } from "node:child_process";
import { request } from "node:http";
import test from "node:test";
import { filtrarIncidentes } from "../src/analytics.mjs";
import { INCIDENTES } from "../src/data.mjs";
import { criarServidor } from "../scripts/serve.mjs";

function casosDePares(modelo, inviaveis = new Set()) {
  const nomes = Object.keys(modelo);
  const todos = modelo[nomes[0]].map((v) => ({ [nomes[0]]: v }));
  let combinacoes = todos;
  for (const nome of nomes.slice(1)) {
    combinacoes = combinacoes.flatMap((c) => modelo[nome].map((v) => ({ ...c, [nome]: v })));
  }
  const chave = (a, va, b, vb) => `${a}=${String(va)}|${b}=${String(vb)}`;
  const pares = new Set();
  for (let i = 0; i < nomes.length; i += 1) {
    for (let j = i + 1; j < nomes.length; j += 1) {
      for (const va of modelo[nomes[i]]) {
        for (const vb of modelo[nomes[j]]) {
          const k = chave(nomes[i], va, nomes[j], vb);
          if (!inviaveis.has(k)) pares.add(k);
        }
      }
    }
  }
  const cobertos = new Set();
  const casos = [];
  const paresDoCaso = (c) => {
    const lista = [];
    for (let i = 0; i < nomes.length; i += 1) {
      for (let j = i + 1; j < nomes.length; j += 1) {
        lista.push(chave(nomes[i], c[nomes[i]], nomes[j], c[nomes[j]]));
      }
    }
    return lista;
  };
  while (cobertos.size < pares.size) {
    let melhor = null;
    let ganho = -1;
    for (const c of combinacoes) {
      const g = paresDoCaso(c).filter((k) => pares.has(k) && !cobertos.has(k)).length;
      if (g > ganho) { ganho = g; melhor = c; }
    }
    if (!melhor || ganho <= 0) break;
    casos.push(melhor);
    for (const k of paresDoCaso(melhor)) if (pares.has(k)) cobertos.add(k);
  }
  return { casos, cobertura: cobertos.size / pares.size, pares: pares.size, produto: combinacoes.length };
}

test("ESP-14 pares dos filtros do recorte de incidentes", () => {
  const modelo = {
    metrica: ["todos", "chaves", "pessoas", "cadastros"],
    natureza: ["todos", "judiciario", "banco"],
    situacao: ["todos", "com-aviso", "sem-aviso"],
    busca: ["", "cnj", "parana"],
  };
  const { casos, cobertura, produto } = casosDePares(modelo);
  assert.equal(cobertura, 1);
  assert.ok(casos.length < produto);
  for (const c of casos) {
    const recorte = filtrarIncidentes(INCIDENTES, c);
    for (const item of recorte) {
      if (c.metrica !== "todos") assert.equal(item.metrica, c.metrica);
      if (c.natureza !== "todos") assert.equal(item.natureza, c.natureza);
    }
  }
});

test("ESP-10 queima multijanela calculável nos limiares declarados", () => {
  const rodar = (erros, total) => spawnSync(
    process.execPath, ["scripts/taxa-de-queima.mjs", String(erros), String(total), "0.01"],
    { encoding: "utf8" },
  );
  const incidente = rodar(15, 250);
  assert.equal(incidente.status, 1);
  assert.equal(JSON.parse(incidente.stdout).taxaDeQueima, 6);
  const calmo = rodar(1, 1000);
  assert.equal(calmo.status, 0);
  assert.equal(JSON.parse(calmo.stdout).taxaDeQueima, 0.1);
  assert.ok(execFileSync(process.execPath, ["--version"], { encoding: "utf8" }).startsWith("v"));
});

test("ESP-11 método adulterado no servidor estático local recebe 405", async () => {
  const porta = 45104;
  const servidor = criarServidor(undefined, porta);
  await new Promise((r) => servidor.listen(porta, "127.0.0.1", r));
  const pedir = (metodo, cabecalhos = {}) => new Promise((resolve, reject) => {
    const req = request(
      { host: "127.0.0.1", port: porta, path: "/index.html", method: metodo, headers: cabecalhos },
      (res) => {
        let corpo = "";
        res.on("data", (d) => { corpo += d; });
        res.on("end", () => resolve({ status: res.statusCode, corpo, allow: res.headers.allow }));
      },
    );
    req.on("error", reject);
    req.end();
  });
  try {
    assert.equal((await pedir("GET")).status, 200);
    const cabeca = await pedir("HEAD");
    assert.equal(cabeca.status, 200);
    assert.equal(cabeca.corpo, "");
    for (const metodo of ["POST", "PUT", "PATCH", "DELETE"]) {
      const r = await pedir(metodo);
      assert.equal(r.status, 405, metodo);
      assert.match(r.allow, /GET/);
    }
    const inventado = await pedir("BREW");
    assert.ok([400, 405].includes(inventado.status));
    const sobrescrito = await pedir("POST", { "x-http-method-override": "GET" });
    assert.equal(sobrescrito.status, 405);
  } finally {
    await new Promise((r) => servidor.close(r));
  }
});
