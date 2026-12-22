// ui-estados.test.js: estados carregando/vazio/erro exercitados
// de verdade (A95), com documento mínimo fiel à API usada.
import { describe, it } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { montarCarregando, montarVazio, linhaVazia } from "../src/estados.mjs";

function fakeDoc() {
  return {
    createElement(tag) {
      return {
        tag, className: "", dataset: {}, children: [], textContent: "",
        attrs: {},
        setAttribute(nome, valor) { this.attrs[nome] = valor; },
        append(...nos) { this.children.push(...nos); },
      };
    },
  };
}

describe("estados da interface (A95)", () => {
  it("carregando: skeleton com aria-busy e role status", () => {
    const node = montarCarregando(fakeDoc(), "Carregando a lista do arquivo…");
    assert.equal(node.dataset.estado, "carregando");
    assert.equal(node.attrs["aria-busy"], "true");
    assert.equal(node.attrs.role, "status");
    assert.equal(node.children[0].className, "skeleton skeleton-linha");
    assert.match(node.children[1].textContent, /Carregando/);
  });

  it("vazio: mensagem com próxima ação, nunca beco sem saída", () => {
    const node = montarVazio(fakeDoc(), "Nenhuma lista cruzada ainda.",
      "Cole um CSV ou importe o arquivo para cruzar com o recorte.");
    assert.equal(node.dataset.estado, "vazio");
    assert.match(node.children[0].textContent, /importe o arquivo/);
    const linha = linhaVazia(fakeDoc(), 3, "Nenhum documento válido no CSV.",
      "Confira o cabeçalho documento;regime e tente de novo.");
    assert.equal(linha.children[0].colSpan, 3);
    assert.equal(linha.children[0].dataset.estado, "vazio");
  });

  it("vazio sem próxima ação e carregando com mensagem padrão", () => {
    const vazio = montarVazio(fakeDoc(), "Nada aqui.");
    assert.equal(vazio.children[0].textContent, "Nada aqui.");
    const carregando = montarCarregando(fakeDoc());
    assert.match(carregando.children[1].textContent, /Carregando/);
    const linha = linhaVazia(fakeDoc(), 5, "Sem documentos.");
    assert.equal(linha.children[0].textContent, "Sem documentos.");
  });

  it("erro de validação segue com role alert no HTML", () => {
    const html = readFileSync(new URL("../index.html", import.meta.url), "utf8");
    assert.match(html, /id="filtro-erro" class="erro" role="alert"/);
    assert.match(html, /aria-busy="true"/); // skeleton inicial do resultado
  });
});
