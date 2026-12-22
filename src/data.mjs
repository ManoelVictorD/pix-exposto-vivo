// data.mjs: recorte versionado dos incidentes com dados ligados a
// chaves Pix comunicados pelo Banco Central e pelos órgãos atingidos.
// Fonte única: painel, testes e exportador leem daqui; data/ e
// gerado a partir deste arquivo.
//
// RECORTE DECLARADO (coletado em 22/12/2026): 16 registros de 12
// incidentes, de 2021 a dezembro de 2026, escolhidos por terem número
// publicado com fonte e data. Não e a lista completa do registro do
// Banco Central. Chaves, pessoas e cadastros sao grandezas diferentes
// e nunca sao somadas entre si. O que a fonte não publica entra como
// não publicado (null), nunca como zero. Valor com "cerca de" na fonte
// entra marcado como aproximado e não entra em soma exata. O mesmo
// incidente pode aparecer em mais de uma métrica (CNJ, MP-GO, Tesouro
// e MPPR): e o retrato fiel da divulgacao, não duplicidade.

export const FONTE_BCB = Object.freeze({
  nome: "Banco Central do Brasil, comunicados de ocorrência com dados ligados a chaves Pix e registro público de incidentes",
  data: "16/12/2026",
  periodo: "incidentes desde o lançamento do Pix em novembro de 2020",
  tipo: "primária",
  url: "https://www.bcb.gov.br/content/estabilidadefinanceira/pix/Incidentes%20DICT/BC_comúnica_ocorrencia_Pix-21.pdf",
});

export const FONTE_TOTAL = Object.freeze({
  nome: "Banco Central, total de cerca de 47,9 milhões de chaves expostas desde 2020, divulgado em março de 2026 e reunido pelo Metropoles",
  data: "março de 2026",
});

// Frescor (A85): incidente novo muda o recorte; validade curta obriga
// revisar em vez de exibir retrato velho como se fosse o registro.
export const FRESCOR = Object.freeze({
  coletadoEm: "2026-12-22",
  validadeDias: 30,
  revisarAte: "2027-01-21",
});

export const METRICAS = Object.freeze([
  Object.freeze({ id: "chaves", rotulo: "Chaves Pix expostas", detalhe: "Chaves com dado cadastral acessado; uma pessoa pode ter várias" }),
  Object.freeze({ id: "pessoas", rotulo: "Pessoas atingidas", detalhe: "Pessoas ou CPFs com dado acessado, quando a fonte publica" }),
  Object.freeze({ id: "cadastros", rotulo: "Cadastros e identificadores", detalhe: "Cadastros ou identificadores consultados, grandeza própria" }),
]);

export const NATUREZAS = Object.freeze([
  Object.freeze({ id: "judiciario", rotulo: "Judiciário" }),
  Object.freeze({ id: "ministerio-publico", rotulo: "Ministério Público" }),
  Object.freeze({ id: "executivo", rotulo: "Executivo federal" }),
  Object.freeze({ id: "seguranca-publica", rotulo: "Segurança pública" }),
  Object.freeze({ id: "banco", rotulo: "Banco" }),
  Object.freeze({ id: "pagamento", rotulo: "Instituição de pagamento e financeira" }),
]);

function incidente(id, codigo, orgao, sistema, natureza, metrica, valor,
  aproximado, acessoInicio, acessoFim, periodoRotulo, avisoISO, avisoRotulo,
  campos, nota, fonte, dataFonte) {
  return Object.freeze({
    id, codigo, orgao, sistema, natureza, metrica, valor, aproximado,
    acessoInicio, acessoFim, periodoRotulo, avisoISO, avisoRotulo,
    campos: Object.freeze([...campos]), nota, fonte, dataFonte,
  });
}

const CAMPOS_BCB = ["nome", "CPF", "instituição de relacionamento", "agência", "número e tipo da conta"];
const FONTE_HISTORICO = "Banco Central, histórico de incidentes reunido em março de 2026 (cerca de 47,9 milhões de chaves desde 2020)";

export const INCIDENTES = Object.freeze([
  incidente("cnj-chaves", "CNJ", "Conselho Nacional de Justiça", "Sisbajud, busca de ativos do Judiciário",
    "judiciario", "chaves", 46893242, false, "2025-07-20", "2025-07-21", "20 e 21/07/2025",
    "2025-07-23", "23/07/2025",
    ["nome", "CPF", "chave Pix", "instituição financeira", "agência", "número e tipo da conta", "datas de criação da chave"],
    "Maior incidente da série: captura criminosa de credenciais de usuários do Sisbajud. O Banco Central classificou o impacto potencial como baixo e divulgou por transparência. Foi o 21º incidente com dados do Pix desde 2020.",
    "CNJ, nota e comúnicado de incidente de 23/07/2025; Banco Central, comúnicado de julho de 2025", "23/07/2025"),
  incidente("cnj-pessoas", "CNJ", "Conselho Nacional de Justiça", "Sisbajud, busca de ativos do Judiciário",
    "judiciario", "pessoas", 11003398, false, "2025-07-20", "2025-07-21", "20 e 21/07/2025",
    "2025-07-23", "23/07/2025",
    ["nome", "chave Pix", "nome do banco", "agência", "número da conta"],
    "Mesmo incidente do registro em chaves, na grandeza pessoas: 46.893.242 chaves de 11.003.398 pessoas. Somar chaves com pessoas contaria a mesma exposição duas vezes em grandezas diferentes.",
    "CNJ, comúnicado de incidente de segurança de 23/07/2025 (art. 48 da LGPD)", "23/07/2025"),
  incidente("banese-chaves", "BANESE", "Banco do Estado de Sergipe (Banese)", "instituição participante do Pix",
    "banco", "chaves", 414000, true, null, null, "2021, período exato não publicado no recorte",
    null, "avisó não datado no recorte", [],
    "Um dos primeiros casos apos o lançamento do Pix, com cerca de 414 mil chaves. Campos expostos e período exato não constam das fontes do recorte: não publicado, nunca zero nem lista inventada.",
    FONTE_HISTORICO, "março de 2026"),
  incidente("acesso-chaves", "ACESSO", "Acessó Soluções de Pagamento", "instituição participante do Pix",
    "pagamento", "chaves", 160000, true, null, null, "2021, período exato não publicado no recorte",
    null, "avisó não datado no recorte", [],
    "Cerca de 160 mil chaves em 2021. Campos e período exato não publicados nas fontes do recorte.",
    FONTE_HISTORICO, "março de 2026"),
  incidente("abastece-chaves", "ABASTECE", "Abastece Ai Clube Automobilista Payment", "instituição participante do Pix",
    "pagamento", "chaves", 137000, true, null, null, "2022, período exato não publicado no recorte",
    null, "avisó não datado no recorte", [],
    "Cerca de 137 mil chaves em 2022. Campos e período exato não publicados nas fontes do recorte.",
    FONTE_HISTORICO, "março de 2026"),
  incidente("banpara-chaves", "BANPARA", "Banco do Estado do Pará (Banpará)", "instituição participante do Pix",
    "banco", "chaves", 3020, false, "2024-03-20", "2024-04-13", "20/03 a 13/04/2024",
    null, "avisó não datado no recorte", [],
    "3.020 chaves expostas com acessos entre 20 de março e 13 de abril de 2024. Causa e campos não constam da apuracao do recorte.",
    "Banco Central, comúnicado de 2024 reunido na apuracao de 16/12/2026", "2024"),
  incidente("99pay-chaves", "99PAY", "99Pay Instituição de Pagamento", "instituição participante do Pix",
    "pagamento", "chaves", 39000, true, null, null, "2024, período exato não publicado no recorte",
    null, "avisó não datado no recorte", [],
    "Cerca de 39 mil chaves em 2024. Campos e período exato não publicados nas fontes do recorte.",
    FONTE_HISTORICO, "março de 2026"),
  incidente("agibank-chaves", "AGIBANK", "Banco Agibank", "instituição participante do Pix",
    "banco", "chaves", 5290, false, "2025-12-26", "2026-01-30", "26/12/2025 a 30/01/2026",
    null, "fevereiro de 2026, dia não publicado no recorte",
    ["nome", "CPF parcialmente mascarado", "instituição de relacionamento", "agência", "número e tipo da conta"],
    "5.290 chaves sob responsabilidade do Agibank, por falhas pontuais nos sistemas da instituição segundo o Banco Central.",
    "Banco Central, comúnicado de fevereiro de 2026", "fevereiro de 2026"),
  incidente("pefisa-chaves", "PEFISA", "Pefisa (financeira da Pernambucanas)", "instituição participante do Pix",
    "pagamento", "chaves", 28203, false, "2025-08-30", "2026-02-27", "30/08/2025 a 27/02/2026",
    "2026-03-20", "20/03/2026",
    [...CAMPOS_BCB, "data de abertura da conta", "data de criacao e de posse da chave Pix"],
    "Exposição de 181 dias, atravessando a temporada de compras, por falhas pontuais. Terceiro incidente de 2026 e 23º desde o lançamento do Pix, segundo a Agencia Brasil.",
    "Banco Central, detalhamento do casó Pefisa, avisó de 20/03/2026", "20/03/2026"),
  incidente("mpgo-chaves", "MP-GO", "Ministério Público de Goiás", "sistema de consulta de chaves Pix (bcbsearch)",
    "ministerio-publico", "chaves", 93, false, "2026-03-01", "2026-03-01", "01/03/2026",
    "2026-03-17", "17/03/2026",
    ["nome", "CPF parcialmente oculto", "nome da conta", "número da conta"],
    "Credencial de integrante comprometida pela reutilizacao da senha institucional em serviço externo. O órgão comúnicou Banco Central, CyberGaeco e ANPD.",
    "MP-GO, comúnicado de incidente (art. 48 da LGPD); Banco Central, avisó de 17/03/2026", "17/03/2026"),
  incidente("mpgo-pessoas", "MP-GO", "Ministério Público de Goiás", "sistema de consulta de chaves Pix (bcbsearch)",
    "ministerio-publico", "pessoas", 51, false, "2026-03-01", "2026-03-01", "01/03/2026",
    "2026-03-17", "17/03/2026",
    ["nome", "CPF parcialmente oculto", "nome da conta", "número da conta"],
    "Mesmo incidente do registro em chaves: 93 chaves ligadas a 51 CPFs. Nenhum CPF de integrante do MP-GO estava na lista consultada, segundo o órgão.",
    "MP-GO, comúnicado de incidente de março de 2026", "março de 2026"),
  incidente("pcma-chaves", "PC-MA", "Polícia Civil do Maranhão", "consulta de dados ligados a chaves Pix por órgão público",
    "seguranca-publica", "chaves", 828, false, "2026-04-23", "2026-04-30", "23 a 30/04/2026",
    null, "avisó não datado no recorte", [],
    "828 chaves no registro do Banco Central compilado em 10/11/2026. Campos e data do avisó não publicados nas fontes do recorte.",
    "Registro do Banco Central compilado pela CyberX em 10/11/2026", "10/11/2026"),
  incidente("tesouro-chaves", "TESOURO", "Secretaria do Tesouro Nacional", "base de consultas analíticas internas",
    "executivo", "chaves", 4000, true, null, null, "identificado em 04/11/2026, inicio não publicado",
    "2026-11-12", "12/11/2026, nota publicada em 13/11/2026",
    ["chave Pix do destinatário", "dados de pagamentos do Governo Federal"],
    "Cerca de 4 mil chaves de beneficiários de pagamentos federais numa base analítica interna. Sem impacto financeiro e sem sistema estruturante atingido, segundo o Tesouro. Comúnicado a ANPD e ao CTIR Gov.",
    "Secretaria do Tesouro Nacional, comúnicado de 13/11/2026 (art. 48 da LGPD)", "13/11/2026"),
  incidente("tesouro-cadastros", "TESOURO", "Secretaria do Tesouro Nacional", "portal e-Serviços",
    "executivo", "cadastros", 30000, true, null, null, "identificado em 04/11/2026, inicio não publicado",
    "2026-11-12", "12/11/2026, nota publicada em 13/11/2026",
    ["nome", "CPF", "e-mail cadastrado"],
    "Mesmo incidente do registro em chaves, outra base e outra grandeza: cerca de 30 mil cadastros do e-Serviços. Cadastro não e chave nem pessoa confirmada.",
    "Secretaria do Tesouro Nacional, comúnicado de 13/11/2026", "13/11/2026"),
  incidente("mppr-pessoas", "MP-PR", "Ministério Público do Paraná", "sistema de consulta a bases cadastrais de órgãos públicos",
    "ministerio-publico", "pessoas", 530, false, "2026-08-03", "2026-08-28", "03 a 28/08/2026",
    "2026-12-16", "16/12/2026",
    ["nome", "CPF ou CNPJ", "chave Pix (telefone ou e-mail) com tipo, situação e histórico", "instituição financeira", "agência", "número e tipo da conta", "data de abertura da conta"],
    "Pessoa não autorizada usou credenciais legítimas de contas institucionais e consultou em volume muito acima do padrao por 25 dias. Identificado em verificação de rotina e cortado em 28/08/2026. Senha, saldo, extrato e movimentações não foram expostos, segundo o Banco Central, que divulgou por transparência. Sexto incidente de 2026, todos por sistema de terceiro.",
    "Banco Central e MPPR, comunicados oficiais de 16/12/2026", "16/12/2026"),
  incidente("mppr-identificadores", "MP-PR", "Ministério Público do Paraná", "sistema de consulta a bases cadastrais de órgãos públicos",
    "ministerio-publico", "cadastros", 12000, true, "2026-08-03", "2026-08-28", "03 a 28/08/2026",
    "2026-12-16", "16/12/2026",
    ["identificadores consultados (CPF, CNPJ e chaves Pix)", "retorno integral em 748 consultas"],
    "No minimo 12 mil identificadores distintos consultados, com retorno integral dos dados de chaves Pix em 748 consultas. O total exato de pessoas seguia em consolidação na pagina do comúnicado: identificador consultado não e pessoa atingida.",
    "MPPR, pagina do comúnicado do incidente, dezembro de 2026", "dezembro de 2026"),
]);

export const MARCOS = Object.freeze([
  Object.freeze({ dataISO: "2021-01-01", rotulo: "2021", titulo: "Primeiros casos: Banese e Acessó Soluções", detalhe: "Cerca de 414 mil e 160 mil chaves nos dois primeiros registros do recorte, logo apos o lançamento do Pix.", fonte: FONTE_HISTORICO, dataFonte: "março de 2026" }),
  Object.freeze({ dataISO: "2025-07-20", rotulo: "20/07/2025", titulo: "Sisbajud: 46,9 milhões de chaves em dois dias", detalhe: "Captura de credenciais no sistema do CNJ expoe dados de 11.003.398 pessoas. Avisó público em 23/07/2025.", fonte: "CNJ e Banco Central, julho de 2025", dataFonte: "23/07/2025" }),
  Object.freeze({ dataISO: "2026-03-01", rotulo: "01/03/2026", titulo: "MP de Goiás: senha reutilizada", detalhe: "93 chaves de 51 CPFs consultadas com credencial comprometida fora da rede corporativa. Avisó em 17/03/2026.", fonte: "MP-GO e Banco Central, março de 2026", dataFonte: "17/03/2026" }),
  Object.freeze({ dataISO: "2026-03-20", rotulo: "20/03/2026", titulo: "Pefisa: 181 dias de exposição", detalhe: "28.203 chaves acessadas entre 30/08/2025 e 27/02/2026. No mesmo mes, o Banco Central soma cerca de 47,9 milhões de chaves expostas desde 2020.", fonte: "Banco Central, 20/03/2026", dataFonte: "20/03/2026" }),
  Object.freeze({ dataISO: "2026-04-23", rotulo: "23/04/2026", titulo: "Polícia Civil do Maranhão", detalhe: "828 chaves entre 23 e 30/04/2026 no registro do Banco Central. Órgão público consultando dado de chave vira padrao, não excecao.", fonte: "Registro do Banco Central compilado em 10/11/2026", dataFonte: "10/11/2026" }),
  Object.freeze({ dataISO: "2026-11-04", rotulo: "04/11/2026", titulo: "Tesouro Nacional identifica acessó indevido", detalhe: "Cerca de 30 mil cadastros e 4 mil chaves em duas bases. Avisó público oito dias depois, em 12/11/2026.", fonte: "Secretaria do Tesouro Nacional, 13/11/2026", dataFonte: "13/11/2026" }),
  Object.freeze({ dataISO: "2026-08-03", rotulo: "03/08/2026", titulo: "Comeca o acessó indevido no MP do Paraná", detalhe: "Credenciais legítimas, volume anormal, 25 dias até o corte em 28/08/2026. O público só soube em 16/12/2026, 110 dias apos o corte.", fonte: "Banco Central e MPPR, 16/12/2026", dataFonte: "16/12/2026" }),
  Object.freeze({ dataISO: "2026-12-16", rotulo: "16/12/2026", titulo: "Avisó público do casó MPPR: 530 pessoas", detalhe: "Nome, CPF ou CNPJ, chave e conta vinculada acessados. Consulta de exposição só pelo canal oficial do MPPR.", fonte: "Banco Central e MPPR, 16/12/2026", dataFonte: "16/12/2026" }),
].sort((a, b) => a.dataISO.localeCompare(b.dataISO)));

export const KPIS = Object.freeze([
  Object.freeze({ id: "total-479", rotulo: "Chaves expostas desde 2020", valor: "cerca de 47,9 milhões", detalhe: "Soma de casos do registro do Banco Central até março de 2026. Conta casos, não chaves únicas: a mesma chave pode aparecer em mais de um incidente.", fonte: FONTE_TOTAL.nome, dataFonte: FONTE_TOTAL.data }),
  Object.freeze({ id: "cnj-979", rotulo: "Parte do total num único sistema do Estado", valor: "97,9%", detalhe: "46.893.242 das cerca de 47,9 milhões de chaves sairam do Sisbajud, do CNJ, em julho de 2025.", fonte: "CNJ, 23/07/2025, e Banco Central, março de 2026", dataFonte: "março de 2026" }),
  Object.freeze({ id: "mppr-530", rotulo: "Pessoas no casó mais recente do recorte", valor: "530 pessoas", detalhe: "MP do Paraná, acessó de 03 a 28/08/2026 com credencial legitima, avisó público em 16/12/2026.", fonte: "Banco Central e MPPR, 16/12/2026", dataFonte: "16/12/2026" }),
  Object.freeze({ id: "mppr-110", rotulo: "Dias do corte do acessó ao avisó público (MPPR)", valor: "110 dias", detalhe: "Acessó cortado em 28/08/2026; avisó em 16/12/2026. No CNJ foram 2 dias; no Tesouro, 8 dias da identificação ao aviso.", fonte: "Banco Central e MPPR, 16/12/2026", dataFonte: "16/12/2026" }),
  Object.freeze({ id: "sexto-2026", rotulo: "Incidentes com dados do Pix só em 2026", valor: "6 até 16/12", detalhe: "Todos por sistema de terceiro, não pela infraestrutura central do Pix, segundo o Banco Central e a cobertura do casó MPPR.", fonte: "Banco Central, 16/12/2026", dataFonte: "16/12/2026" }),
]);

export const AVISO =
  "Recorte declarado de 22/12/2026: 16 registros de 12 incidentes com número publicado, não a lista completa " +
  "do registro do Banco Central. Chaves, pessoas e cadastros sao grandezas diferentes e este painel nunca soma " +
  "as três. Valor marcado como não publicado no recorte não foi divulgado na fonte consultada, e aqui ele nunca " +
  "vira zero. Dado cadastral exposto não movimenta dinheiro nem abre a conta, mas monta o roteiro do golpe " +
  "convincente: desconfie de contato que já sabe seu nome, CPF e chave. Consulta de exposição só no canal " +
  "oficial do órgão atingido; Banco Central e bancos não ligam, não mandam SMS, e-mail nem mensagem aos afetados.";

export const LIMITES = Object.freeze({ maxBytesCsv: 1_000_000, maxLinhasCsv: 2000, maxNome: 80 });
