// app.mjs: interface. Sem HTML injetado: textContent + createElement.
import {
  contagensDoRecorte, diasAcesso, diasAteAviso, estadoFrescor,
  filtrarIncidentes, formatarNumero, formatarPct, formatarValor,
  fracaoBarra, fracaoLog, gerarCsvIncidentes, gerarResumoTexto,
  metricaPorId, naturezaPorId, ordenarIncidentes, participacaoNatureza,
  rotuloContagem, seriePorNatureza, somarCompativeis, ultimoMarco,
} from "./analytics.mjs";
import {
  AVISO, FONTE_BCB, FRESCOR, INCIDENTES, KPIS, MARCOS, NATUREZAS,
} from "./data.mjs";
import { analisarCsvConsultas } from "./pipeline.mjs";
import { montarCarregando, linhaVazia } from "./estados.mjs";

if (window.top !== window.self) {
  try { window.top.location.href = window.self.location.href; } catch { /* cross-origin: segue */ }
}

/** @returns {HTMLElement & HTMLInputElement & HTMLSelectElement} */
const $ = (id) => /** @type {any} */ (document.getElementById(id));
function el(tag, classe, texto) {
  const no = document.createElement(tag);
  if (classe) no.className = classe;
  if (texto !== undefined) no.textContent = texto;
  return no;
}

const hojeISO = new Date().toISOString().slice(0, 10);
const frescor = estadoFrescor(hojeISO);
$("frescor-aviso").textContent = frescor.dentroDaValidadeDoRecorte
  ? "Recorte dentro da validade de revisão: coletado em 22/12/2026, revisar até 21/01/2027. Incidente novo muda o retrato."
  : "Recorte vencido para decisão: a validade de revisão terminou em 21/01/2027. Confira o registro vigente do Banco Central.";
$("hero-fonte").textContent =
  `Fonte principal: ${FONTE_BCB.nome} (${FONTE_BCB.periodo}), ` +
  `cruzada com os comunicados de cada órgão atingido. Recorte coletado em 22/12/2026, revisar até 21/01/2027.`;

const kpis = $("kpis");
kpis.replaceChildren();
for (const k of KPIS) {
  const placa = el("article", "kpi");
  placa.append(
    el("div", "kpi-valor", k.valor),
    el("div", "kpi-rotulo", k.rotulo),
    el("p", "kpi-detalhe", k.detalhe),
    el("p", "kpi-fonte", `Fonte: ${k.fonte} · ${k.dataFonte}`),
  );
  kpis.append(placa);
}

// Linha do tempo: cada marco filtra a métrica correspondente.
const METRICA_DO_MARCO = ["chaves", "chaves", "chaves", "chaves",
  "chaves", "chaves", "pessoas", "pessoas"];
const marcosCaixa = $("marcos");
MARCOS.forEach((marco, indice) => {
  const bloco = el("button", "marco");
  bloco.type = "button";
  bloco.dataset.passou = String(rotuloContagem(marco.dataISO, hojeISO).startsWith("passou"));
  bloco.append(
    el("div", "marco-data", marco.rotulo),
    el("div", "marco-titulo", marco.titulo),
    el("div", "marco-detalhe", marco.detalhe),
    el("div", "marco-contagem", rotuloContagem(marco.dataISO, hojeISO)),
    el("span", "sr-only", ". Filtrar registros desta métrica."),
  );
  bloco.addEventListener("click", () => {
    $("filtro-tipo").value = METRICA_DO_MARCO[indice];
    renderizarFiltro();
    $("explorar").scrollIntoView({ block: "start" });
  });
  marcosCaixa.append(bloco);
});
const ultimo = ultimoMarco(hojeISO);
$("ultimo-marco").textContent = ultimo
  ? `Marco mais recente do recorte: ${ultimo.rotulo}, ${ultimo.titulo.toLowerCase()} (${rotuloContagem(ultimo.dataISO, hojeISO)}). Fonte: ${ultimo.fonte}.`
  : "Nenhum marco do recorte até hoje: confira o registro vigente do Banco Central.";

const selectNatureza = $("filtro-nivel");
for (const n of NATUREZAS) {
  const opcao = el("option", null, n.rotulo);
  opcao.value = n.id;
  selectNatureza.append(opcao);
}
$("aviso").textContent = AVISO;

let exibidos = ordenarIncidentes(INCIDENTES);
let metricaAtual = "chaves";
const TETO_LOG = 46_893_242;

function renderizarDetalhe(incidente) {
  const caixa = $("detalhe");
  caixa.replaceChildren();
  if (!incidente) {
    caixa.dataset.tipo = "";
    caixa.append(
      el("h3", null, "Nenhum registro selecionado"),
      el("p", null, "Ajuste os filtros ou a busca e toque em Detalhe num registro para ver período, campos, aviso e fonte."),
    );
    return;
  }
  caixa.dataset.tipo = incidente.metrica;
  const dias = diasAteAviso(incidente);
  const duracao = diasAcesso(incidente);
  const campos = el("ul", "detalhe-campos");
  if (incidente.campos.length) {
    for (const campo of incidente.campos) campos.append(el("li", null, campo));
  } else {
    campos.append(el("li", "prazo-sem-data",
      "Campos expostos não publicados nas fontes do recorte. Não publicado nunca vira lista vazia nem zero."));
  }
  const outras = INCIDENTES.filter((d) => d.codigo === incidente.codigo && d.id !== incidente.id);
  const trilho = el("div", "escala-trilho");
  trilho.setAttribute("role", "img");
  trilho.setAttribute("aria-label",
    `Escala logarítmica: ${formatarValor(incidente.valor, incidente.aproximado)} ${incidente.metrica}, teto do recorte ${formatarNumero(TETO_LOG)} chaves do CNJ`);
  const barra = el("div", "escala-barra");
  const fracao = fracaoLog(incidente.valor, TETO_LOG);
  barra.style.width = `${((fracao ?? 0) * 100).toFixed(1)}%`;
  trilho.append(barra);
  caixa.append(
    el("h3", null, `${incidente.codigo}: ${incidente.orgao}`),
    el("p", "medida",
      `${formatarValor(incidente.valor, incidente.aproximado)} ${incidente.metrica}` +
      `${incidente.valor !== null && !incidente.aproximado ? ` (${formatarNumero(incidente.valor)})` : ""}` +
      `, acesso ${incidente.periodoRotulo}` +
      `${duracao !== null ? `, ${duracao} ${duracao === 1 ? "dia" : "dias"} de janela publicada` : ""}. ` +
      `${naturezaPorId(incidente.natureza).rotulo}, ${incidente.sistema}.`),
    trilho,
    el("p", "escala-nota", "Barra em escala logarítmica contra o maior valor do recorte. O número escrito manda; a barra só compara ordens de grandeza."),
    el("p", null, incidente.nota),
    el("p", "medida", dias !== null
      ? `Aviso público em ${incidente.avisoRotulo}: ${dias} ${dias === 1 ? "dia" : "dias"} após o fim do acesso publicado.`
      : `Aviso público: ${incidente.avisoRotulo}. Sem as duas datas publicadas, o painel não calcula prazo.`),
    el("p", null, "Campos expostos publicados:"),
    campos,
  );
  if (outras.length) {
    caixa.append(el("p", "medida",
      `O mesmo órgão aparece em outra grandeza: ${outras.map((d) =>
        `${formatarValor(d.valor, d.aproximado)} ${d.metrica}`).join("; ")}. ` +
      "Grandezas diferentes do mesmo incidente: não some nem compare direto."));
  }
  caixa.append(el("p", "fonte",
    `Fonte: ${incidente.fonte} · ${incidente.dataFonte}. Consulta de exposição só pelo canal oficial do órgão.`));
}

function renderizarFiltro() {
  const metrica = $("filtro-tipo").value;
  metricaAtual = metrica === "todos" ? "chaves" : metrica;
  const filtro = {
    metrica,
    natureza: $("filtro-nivel").value,
    situacao: $("filtro-uf").value,
    busca: $("busca").value,
  };
  exibidos = ordenarIncidentes(filtrarIncidentes(INCIDENTES, filtro));
  const contagens = contagensDoRecorte();
  const resultado = $("resultado");
  let leituraSoma = "";
  if (exibidos.length) {
    try {
      const soma = somarCompativeis(exibidos);
      leituraSoma = ` Soma válida do filtro: ${formatarNumero(soma)} ${exibidos[0].metrica} somando casos exatos (a mesma chave pode aparecer em dois incidentes).`;
    } catch {
      leituraSoma = " Sem soma do filtro: grandezas diferentes ou valor aproximado não formam total exato.";
    }
  }
  resultado.replaceChildren(el("p", null,
    exibidos.length
      ? `${exibidos.length} de ${contagens.total} registros (${contagens.porMetrica.chaves.total} em chaves, ${contagens.porMetrica.pessoas.total} em pessoas, ${contagens.porMetrica.cadastros.total} em cadastros).${leituraSoma}`
      : "Nenhum registro bate com esse filtro. Limpe a busca ou volte os filtros para todos."));
  const corpo = $("tabela-incidentes").querySelector("tbody");
  corpo.replaceChildren();
  if (!exibidos.length) {
    corpo.append(linhaVazia(document, 5, "Nenhum registro nesse filtro.",
      "Ajuste métrica, natureza, situação ou busca para ver os 16 registros."));
    renderizarDetalhe(null);
    return;
  }
  for (const d of exibidos) {
    const tr = el("tr");
    const dias = diasAteAviso(d);
    tr.append(
      el("td", null, `${d.codigo} ${d.orgao}`),
      el("td", null, `${metricaPorId(d.metrica).rotulo} · ${naturezaPorId(d.natureza).rotulo}`),
      el("td", "prazo-data", `${formatarValor(d.valor, d.aproximado)} ${d.metrica}, acesso ${d.periodoRotulo}`),
      el("td", dias !== null ? null : "prazo-sem-data",
        dias !== null ? `${d.avisoRotulo} (${dias} dias após o fim do acesso)` : `Aviso ${d.avisoRotulo}`),
    );
    const tdBotao = el("td");
    const botao = el("button", "btn-detalhe", "Detalhe");
    botao.type = "button";
    botao.setAttribute("aria-label", `Ver detalhe de ${d.codigo} ${d.orgao} em ${d.metrica}`);
    botao.addEventListener("click", () => renderizarDetalhe(d));
    tdBotao.append(botao);
    tr.append(tdBotao);
    corpo.append(tr);
  }
  renderizarDetalhe(exibidos[0]);
}

for (const id of ["filtro-tipo", "filtro-nivel", "filtro-uf", "busca"]) {
  $(id).addEventListener("input", renderizarFiltro);
  $(id).addEventListener("change", renderizarFiltro);
}
renderizarFiltro();
$("resultado").setAttribute("aria-busy", "false");

$("btn-copiar").addEventListener("click", async () => {
  const status = $("acao-status");
  try {
    await navigator.clipboard.writeText(gerarResumoTexto(exibidos, AVISO, metricaAtual, hojeISO));
    status.textContent = "Resumo copiado.";
  } catch {
    status.textContent = "Não foi possível copiar neste navegador.";
  }
});
$("btn-csv").addEventListener("click", () => {
  const blob = new Blob([gerarCsvIncidentes(exibidos, metricaAtual)], { type: "text/csv;charset=utf-8" });
  const url = URL.createObjectURL(blob);
  const a = el("a");
  a.href = url;
  a.download = `pix-exposto-vivo-incidentes-${metricaAtual}.csv`;
  a.click();
  URL.revokeObjectURL(url);
  $("acao-status").textContent = "CSV baixado.";
});

const tetoNatureza = Math.max(...seriePorNatureza().map((r) => r.total));
{
  const tela = /** @type {HTMLCanvasElement} */ (/** @type {unknown} */ ($("grafico-naturezas")));
  const ctx = tela.getContext("2d");
  const serie = seriePorNatureza();
  const cores = ["#9b2226", "#1d4e89", "#386641", "#7f4f24", "#5a189a", "#201a17"];
  ctx.fillStyle = "#fffdf6";
  ctx.fillRect(0, 0, tela.width, tela.height);
  const larguraBarra = tela.width / serie.length;
  serie.forEach((r, i) => {
    const altura = (r.total / tetoNatureza) * 190;
    ctx.fillStyle = cores[i % cores.length];
    ctx.fillRect(i * larguraBarra + 28, 230 - altura, larguraBarra - 56, altura);
    ctx.fillStyle = "#201a17";
    ctx.font = "bold 20px monospace";
    ctx.textAlign = "center";
    ctx.fillText(String(r.total), i * larguraBarra + larguraBarra / 2, 218 - altura);
    ctx.font = "15px sans-serif";
    const rotulo = r.rotulo.length > 18 ? `${r.rotulo.slice(0, 17)}…` : r.rotulo;
    ctx.fillText(rotulo, i * larguraBarra + larguraBarra / 2, 258);
  });
}
const contagensCaixa = $("contagens");
for (const r of seriePorNatureza()) {
  const linha = el("div", "contagem");
  linha.dataset.tipo = r.id;
  const texto = el("div");
  const nome = el("div", "contagem-nome");
  const ponto = el("span", "contagem-ponto");
  ponto.setAttribute("aria-hidden", "true");
  nome.append(ponto, el("span", null, r.rotulo));
  texto.append(nome, el("p", "contagem-leitura", r.codigos.join(", ")));
  const trilho = el("div", "contagem-trilho");
  trilho.setAttribute("role", "img");
  trilho.setAttribute("aria-label", `${r.rotulo}: ${formatarNumero(r.total)} registros`);
  const barra = el("div", "contagem-barra");
  barra.style.width = `${(fracaoBarra(r.total, tetoNatureza) * 100).toFixed(1)}%`;
  trilho.append(barra);
  const valor = el("div", "contagem-valor", formatarNumero(r.total));
  valor.append(el("small", null, `registros, ${formatarPct(participacaoNatureza(r.id))} dos 16`));
  linha.append(texto, trilho, valor);
  contagensCaixa.append(linha);
}

function analisarLista(texto) {
  const status = $("csv-status");
  const corpo = $("tabela-importados").querySelector("tbody");
  const { linhas, rejeitadas, erro, comPeriodo } = analisarCsvConsultas(texto);
  corpo.replaceChildren();
  if (erro) {
    status.textContent = `Importação recusada: ${erro}.`;
    corpo.append(linhaVazia(document, 3, "Nenhuma consulta cruzada.",
      "Confira o CSV e tente de novo."));
    return;
  }
  for (const linha of linhas) {
    const tr = el("tr");
    for (const celula of [linha.codigo, linha.dataISO, linha.leitura]) {
      tr.append(el("td", null, celula));
    }
    corpo.append(tr);
  }
  if (!linhas.length) {
    corpo.append(linhaVazia(document, 3, "Nenhuma consulta válida no CSV.",
      "Confira o cabeçalho orgao;data e tente de novo."));
  }
  const rejeitadasTxt = rejeitadas.length
    ? ` ${rejeitadas.length} linha(s) rejeitada(s): ${rejeitadas.map((r) => `linha ${r.numero} (${r.motivo})`).join("; ")}.`
    : "";
  status.textContent = linhas.length
    ? `${linhas.length} consulta(s) cruzada(s); ${comPeriodo} dentro de período ou dia de aviso publicado.${rejeitadasTxt}`
    : `Nenhuma consulta válida.${rejeitadasTxt}`;
}
$("btn-importar").addEventListener("click", () => analisarLista($("csv-texto").value));
$("csv-arquivo").addEventListener("change", async (evento) => {
  const arquivo = /** @type {HTMLInputElement} */ (evento.target).files?.[0];
  if (!arquivo) return;
  if (arquivo.size > 1_000_000) {
    $("csv-status").textContent = "Importação recusada: arquivo acima do teto de 1 MB.";
    return;
  }
  const corpo = $("tabela-importados").querySelector("tbody");
  const tr = el("tr");
  const td = el("td");
  td.colSpan = 3;
  td.append(montarCarregando(document, "Carregando a lista do arquivo…"));
  tr.append(td);
  corpo.replaceChildren(tr);
  $("tabela-importados").setAttribute("aria-busy", "true");
  try {
    analisarLista(await arquivo.text());
  } catch {
    $("csv-status").textContent = "Não foi possível ler o arquivo. Confira o CSV e tente de novo.";
  } finally {
    $("tabela-importados").setAttribute("aria-busy", "false");
  }
});

const ITENS_CHECKLIST = [
  "Desconfie de contato que já sabe seu nome, CPF e chave: dado cadastral vazado monta o roteiro do golpe convincente.",
  "Nunca informe senha, código de autenticação nem instale aplicativo a pedido de quem ligou ou mandou mensagem.",
  "Banco Central, bancos e o órgão atingido não ligam, não mandam SMS, e-mail nem mensagem aos afetados.",
  "Consulta de exposição só pelo canal oficial do órgão atingido, digitando o endereço você mesmo.",
  "Confira suas chaves Pix no aplicativo do banco e exclua as que você não usa.",
  "Ative o BC Protege+ para bloquear abertura de conta no seu CPF quando fizer sentido para você.",
  `Guarde fonte e data de cada número conferido: recorte de ${FONTE_BCB.data}, revisar até 21/01/2027.`,
];
const lista = $("checklist");
for (const item of ITENS_CHECKLIST) {
  const li = el("li");
  const rotulo = el("label");
  const caixa = el("input");
  caixa.type = "checkbox";
  rotulo.append(caixa, el("span", null, item));
  li.append(rotulo);
  lista.append(li);
}
$("fontes").textContent =
  `Fontes: ${FONTE_BCB.nome} (detalhamento oficial de exemplo: ${FONTE_BCB.url}); ` +
  `comunicados do CNJ, MP-GO, Tesouro Nacional e MPPR, de julho de 2025 a dezembro de 2026, ` +
  `e histórico do Banco Central reunido em março de 2026; recorte com validade de ${FRESCOR.validadeDias} dias ` +
  `para revisão (revisar até 21/01/2027). ` + AVISO;
