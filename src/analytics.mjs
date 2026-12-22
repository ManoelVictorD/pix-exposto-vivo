// analytics.mjs: leitura do recorte (filtros, contagens, dias até o
// aviso, compatibilidade de soma, frescor, validação e exportações).
// Regra central: chaves, pessoas e cadastros nunca se somam entre si,
// valor aproximado não entra em soma exata e não publicado (null)
// nunca vira zero.
import { FRESCOR, INCIDENTES, MARCOS, METRICAS, NATUREZAS } from "./data.mjs";

function exigir(condicao, mensagem) {
  if (!condicao) throw new RangeError(mensagem);
}

export function normalizarTexto(texto) {
  if (typeof texto !== "string") return "";
  return texto.normalize("NFD").replace(/[̀-ͯ]/g, "")
    .toLowerCase().trim().replace(/\s+/g, " ");
}

export function metricaPorId(id) {
  const metrica = METRICAS.find((m) => m.id === id);
  exigir(Boolean(metrica), `métrica desconhecida: ${id}`);
  return metrica;
}

export function naturezaPorId(id) {
  const natureza = NATUREZAS.find((n) => n.id === id);
  exigir(Boolean(natureza), `natureza desconhecida: ${id}`);
  return natureza;
}

export function incidentesPorCodigo(codigo) {
  const alvo = normalizarTexto(codigo).toUpperCase();
  const achados = INCIDENTES.filter((d) => d.codigo === alvo);
  exigir(achados.length > 0, `órgão fora do recorte: ${codigo}`);
  return achados;
}

function diasEntre(inicioISO, fimISO) {
  const inicio = Date.parse(`${inicioISO}T12:00:00Z`);
  const fim = Date.parse(`${fimISO}T12:00:00Z`);
  exigir(Number.isFinite(inicio) && Number.isFinite(fim), "data inválida");
  return Math.round((fim - inicio) / 86_400_000);
}

export function diasAcesso(incidente) {
  if (!incidente.acessoInicio || !incidente.acessoFim) return null;
  const dias = diasEntre(incidente.acessoInicio, incidente.acessoFim);
  exigir(dias >= 0, "período de acesso invertido");
  return dias + 1;
}

export function diasAteAviso(incidente) {
  if (!incidente.avisoISO || !incidente.acessoFim) return null;
  return diasEntre(incidente.acessoFim, incidente.avisoISO);
}

export function temAvisoDatado(incidente) {
  return Boolean(incidente.avisoISO);
}

export function temCamposPublicados(incidente) {
  return incidente.campos.length > 0;
}

export function filtrarIncidentes(lista, { metrica = "todos", natureza = "todos", situacao = "todos", busca = "" } = {}) {
  exigir(Array.isArray(lista), "lista de incidentes inválida");
  if (metrica !== "todos") metricaPorId(metrica);
  if (natureza !== "todos") naturezaPorId(natureza);
  exigir(["todos", "com-aviso", "sem-aviso"].includes(situacao), `situação desconhecida: ${situacao}`);
  const termo = normalizarTexto(busca);
  return lista.filter((d) => {
    if (metrica !== "todos" && d.metrica !== metrica) return false;
    if (natureza !== "todos" && d.natureza !== natureza) return false;
    if (situacao === "com-aviso" && !temAvisoDatado(d)) return false;
    if (situacao === "sem-aviso" && temAvisoDatado(d)) return false;
    if (termo && !normalizarTexto(`${d.codigo} ${d.orgao} ${d.sistema}`).includes(termo)) return false;
    return true;
  });
}

export function ordenarIncidentes(lista) {
  exigir(Array.isArray(lista), "lista de incidentes inválida");
  return [...lista].sort((a, b) =>
    a.metrica.localeCompare(b.metrica) || (b.valor ?? -1) - (a.valor ?? -1) ||
    a.codigo.localeCompare(b.codigo, "pt-BR"));
}

export function contagensDoRecorte() {
  const porMetrica = {};
  for (const metrica of METRICAS) {
    const daMetrica = INCIDENTES.filter((d) => d.metrica === metrica.id);
    porMetrica[metrica.id] = {
      total: daMetrica.length,
      comAviso: daMetrica.filter(temAvisoDatado).length,
      semAviso: daMetrica.filter((d) => !temAvisoDatado(d)).length,
    };
  }
  return {
    total: INCIDENTES.length,
    naturezas: NATUREZAS.length,
    marcos: MARCOS.length,
    orgaos: new Set(INCIDENTES.map((d) => d.codigo)).size,
    porMetrica,
  };
}

export function seriePorNatureza() {
  return NATUREZAS.map((n) => ({
    id: n.id,
    rotulo: n.rotulo,
    total: INCIDENTES.filter((d) => d.natureza === n.id).length,
    codigos: [...new Set(INCIDENTES.filter((d) => d.natureza === n.id).map((d) => d.codigo))],
  }));
}

export function somarCompativeis(lista) {
  exigir(Array.isArray(lista) && lista.length > 0, "nada para somar");
  const primeira = lista[0];
  for (const d of lista) {
    exigir(d.metrica === primeira.metrica,
      "soma recusada: chaves, pessoas e cadastros são grandezas incompatíveis");
    exigir(d.valor !== null, "soma recusada: valor não publicado nunca vira zero");
    exigir(!d.aproximado, "soma recusada: valor aproximado não entra em soma exata");
  }
  return lista.reduce((soma, d) => soma + d.valor, 0);
}

export function diasAte(dataISO, hojeISO) {
  return diasEntre(hojeISO, dataISO);
}

export function rotuloContagem(dataISO, hojeISO) {
  if (dataISO === null) return "sem data publicada no recorte";
  const dias = diasAte(dataISO, hojeISO);
  if (dias === 0) return "é hoje";
  if (dias === 1) return "falta 1 dia";
  if (dias > 1) return `faltam ${dias} dias`;
  if (dias === -1) return "passou há 1 dia";
  return `passou há ${-dias} dias`;
}

export function ultimoMarco(hojeISO) {
  const passados = MARCOS.filter((m) => diasAte(m.dataISO, hojeISO) <= 0)
    .sort((a, b) => b.dataISO.localeCompare(a.dataISO));
  return passados[0] ?? null;
}

export function estadoFrescor(hojeISO) {
  const hoje = Date.parse(`${hojeISO}T12:00:00Z`);
  exigir(Number.isFinite(hoje), "data inválida");
  const coleta = Date.parse(`${FRESCOR.coletadoEm}T12:00:00Z`);
  const diasDesdeColeta = Math.round((hoje - coleta) / 86_400_000);
  return {
    diasDesdeColeta,
    dentroDaValidadeDoRecorte: diasDesdeColeta >= 0 && diasDesdeColeta <= FRESCOR.validadeDias,
    revisarAte: FRESCOR.revisarAte,
  };
}

export function fracaoBarra(valor, teto) {
  exigir(Number.isFinite(valor) && valor >= 0, "valor não pode ser negativo");
  exigir(Number.isFinite(teto) && teto > 0, "teto deve ser positivo");
  return Math.min(1, valor / teto);
}

export function fracaoLog(valor, teto) {
  if (valor === null) return null;
  exigir(Number.isFinite(valor) && valor > 0, "valor deve ser positivo");
  exigir(Number.isFinite(teto) && teto > 1, "teto deve ser maior que 1");
  return Math.min(1, Math.log10(valor) / Math.log10(teto));
}

const NUMERO = new Intl.NumberFormat("pt-BR", { maximumFractionDigits: 0 });
export function formatarNumero(valor) {
  exigir(Number.isFinite(valor), "valor não finito");
  return NUMERO.format(valor);
}

export function formatarValor(valor, aproximado = false) {
  if (valor === null) return "não publicado no recorte";
  const prefixo = aproximado ? "cerca de " : "";
  if (valor >= 1_000_000) {
    const milhoes = (valor / 1_000_000).toFixed(1).replace(".", ",").replace(",0", "");
    return `${prefixo}${milhoes} ${valor === 1_000_000 ? "milhão" : "milhões"}`;
  }
  if (valor >= 1000) {
    const mil = (valor / 1000).toFixed(1).replace(".", ",").replace(",0", "");
    return `${prefixo}${mil} mil`;
  }
  return `${prefixo}${formatarNumero(valor)}`;
}

export function formatarPct(valor, casas = 1) {
  exigir(Number.isFinite(valor), "valor não finito");
  return `${valor.toFixed(casas).replace(".", ",")}%`;
}

export function participacaoNatureza(id) {
  naturezaPorId(id);
  const total = INCIDENTES.filter((d) => d.natureza === id).length;
  return (total / INCIDENTES.length) * 100;
}

export function participacaoDoTotal(valor) {
  exigir(Number.isFinite(valor) && valor > 0, "valor deve ser positivo");
  return (valor / 47_900_000) * 100;
}

export function validarIncidentes(lista) {
  const problemas = [];
  if (lista.length !== 16) problemas.push(`Recorte com ${lista.length} registros, esperado 16`);
  const ids = new Set();
  for (const d of lista) {
    if (!d.id || ids.has(d.id)) problemas.push(`Id ausente/duplicado: ${d.id}`);
    ids.add(d.id);
    if (!METRICAS.some((m) => m.id === d.metrica)) problemas.push(`${d.id}: métrica inválida ${d.metrica}`);
    if (!NATUREZAS.some((n) => n.id === d.natureza)) problemas.push(`${d.id}: natureza inválida ${d.natureza}`);
    if (!d.codigo || !d.orgao || !d.sistema) problemas.push(`${d.id} sem código, órgão ou sistema`);
    if (!d.fonte || !d.dataFonte) problemas.push(`${d.id} sem fonte/data`);
    if (!d.nota || !d.periodoRotulo || !d.avisoRotulo) problemas.push(`${d.id} sem nota ou rótulo`);
    if (typeof d.aproximado !== "boolean") problemas.push(`${d.id}: aproximado deve ser booleano`);
    if (d.valor !== null && (!Number.isFinite(d.valor) || d.valor <= 0)) {
      problemas.push(`${d.id}: valor inválido ${d.valor} (não publicado é null, nunca zero)`);
    }
    for (const campo of ["acessoInicio", "acessoFim", "avisoISO"]) {
      if (d[campo] !== null && !/^\d{4}-\d{2}-\d{2}$/.test(d[campo])) {
        problemas.push(`${d.id}: ${campo} inválido`);
      }
    }
    if (d.acessoInicio && d.acessoFim && d.acessoFim < d.acessoInicio) {
      problemas.push(`${d.id}: período de acesso invertido`);
    }
    if (d.avisoISO && d.acessoFim && d.avisoISO < d.acessoFim) {
      problemas.push(`${d.id}: aviso antes do fim do acesso`);
    }
    if (!Array.isArray(d.campos)) problemas.push(`${d.id}: campos deve ser lista`);
  }
  return problemas;
}

export function validarMarcos(marcos) {
  const problemas = [];
  let anterior = "";
  for (const m of marcos) {
    if (!/^\d{4}-\d{2}-\d{2}$/.test(m.dataISO)) problemas.push(`Marco com data inválida: ${m.dataISO}`);
    if (m.dataISO < anterior) problemas.push(`Marco fora de ordem: ${m.dataISO}`);
    anterior = m.dataISO;
    if (!m.titulo || !m.detalhe) problemas.push(`Marco ${m.dataISO} sem título ou detalhe`);
    if (!m.fonte || !m.dataFonte) problemas.push(`Marco ${m.dataISO} sem fonte/data`);
  }
  return problemas;
}

export function validarKpis(kpis) {
  const problemas = [];
  const ids = new Set();
  for (const k of kpis) {
    if (!k.id || ids.has(k.id)) problemas.push(`KPI com id ausente/duplicado: ${k.id}`);
    ids.add(k.id);
    if (!k.rotulo || !k.valor) problemas.push(`KPI ${k.id} sem rótulo/valor`);
    if (!k.fonte || !k.dataFonte) problemas.push(`KPI ${k.id} sem fonte/data`);
  }
  return problemas;
}

function csvCelula(valor) {
  const texto = String(valor ?? "");
  const seguro = /^[=+\-@]/.test(texto) ? `'${texto}` : texto;
  return seguro.replace(/;/g, ",").replace(/\r?\n/g, " ");
}

export function gerarCsvIncidentes(lista, metrica = "chaves") {
  exigir(Array.isArray(lista), "lista de incidentes inválida");
  metricaPorId(metrica);
  const linhas = [
    "codigo;orgao;sistema;natureza;metrica;valor;aproximado;acesso_inicio;acesso_fim;periodo;aviso;dias_ate_aviso;campos;nota;fonte;data_fonte",
    ...ordenarIncidentes(lista).map((d) => [
      csvCelula(d.codigo), csvCelula(d.orgao), csvCelula(d.sistema), d.natureza,
      d.metrica, d.valor ?? "", d.aproximado ? "sim" : "nao",
      d.acessoInicio ?? "", d.acessoFim ?? "", csvCelula(d.periodoRotulo),
      d.avisoISO ?? "", diasAteAviso(d) ?? "",
      csvCelula(d.campos.length ? d.campos.join(" | ") : "nao publicado no recorte"),
      csvCelula(d.nota), csvCelula(d.fonte), d.dataFonte,
    ].join(";")),
  ];
  return linhas.join("\n") + "\n";
}

export function gerarResumoTexto(lista, aviso, metrica = "chaves", hojeISO = "2026-12-22") {
  const c = contagensDoRecorte();
  const rotuloMetrica = metricaPorId(metrica).rotulo;
  const linhas = [
    `PIX EXPOSTO VIVO: incidentes com dados ligados a chaves Pix (${rotuloMetrica.toLowerCase()})`,
    `Registros no recorte: ${c.total} (${c.porMetrica.chaves.total} em chaves, ${c.porMetrica.pessoas.total} em pessoas, ${c.porMetrica.cadastros.total} em cadastros). Nunca some as grandezas.`,
    `Registros exibidos: ${lista.length} de ${c.total}.`,
    ...ordenarIncidentes(lista).map((d) => {
      const dias = diasAteAviso(d);
      return `${d.codigo} ${d.orgao}: ${formatarValor(d.valor, d.aproximado)} ${d.metrica}, acesso ${d.periodoRotulo}` +
        (dias !== null ? `; aviso público ${dias} dias após o fim do acesso (${d.avisoRotulo})`
          : `; aviso ${d.avisoRotulo}`) +
        `; campos: ${d.campos.length ? d.campos.join(", ") : "não publicados no recorte"}`;
    }),
    `Resumo gerado em ${hojeISO}.`,
    aviso,
  ];
  return linhas.join("\n");
}
