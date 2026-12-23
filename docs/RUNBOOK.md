# Pix Exposto Vivo: operação e contenção

O painel compara incidentes com dados ligados a chaves Pix já
comunicados pelo Banco Central e pelos órgãos atingidos. São cerca de
47,9 milhões de chaves desde 2020, com o Sisbajud do CNJ respondendo
pela imensa maioria. Operar isto é, antes de tudo, não transformar
ausência de número publicado em zero, e não expor de novo quem já foi
exposto.

## Regra que governa qualquer incidente aqui

Nenhum registro deste projeto contém chave, CPF ou conta de pessoa
atingida: só agregados publicados, com fonte e data. Se um dia um
arquivo em `data/` trouxer campo individual, isso é incidente de
privacidade do próprio projeto: retire do ar primeiro, investigue
depois, e siga `docs/INCIDENT-RESPONSE.md`. A contenção precede o
diagnóstico, sempre.

## Sintomas e leitura de cada um

- Total de chaves mudando sem incidente novo no recorte: alguém
  editou `src/data.mjs` sem fonte; o diff de
  `data/incidentes.csv` após `npm run export-data` mostra onde.
- Órgão com dias até o aviso negativo: período de acesso e data do
  comunicado trocados no registro; corrija na fonte única e rode
  `npm test`, que trava essa invariante.
- Campo exibido como zero onde a fonte não publicou: defeito grave
  de honestidade do dado. O correto é "não publicado", e o teste de
  `src/pipeline.mjs` existe para barrar a conversão silenciosa.
- Página no ar, gráfico vazio: confira `npm run console-check` e o
  carregamento de `src/app.mjs` antes de suspeitar do dado.

## Rotina de atualização do recorte

Incidente novo só entra com comunicado oficial, período, campos e
quantidades publicados. `npm run ingest` incorpora a fonte declarada,
`npm run export-data` regenera os CSVs e o resumo do recorte, e a
suíte confirma que chaves, pessoas e cadastros continuam grandezas
separadas. A subida é pelo `pages.yml`; depois dela, abra o painel e
confira o caso mais recente e o total acumulado como leitor.

## Saúde e frescor

Disponibilidade medida pelo `uptime.yml`, orçamento de erro mensal
de 1% e alerta por taxa de queima em `docs/SLO.md`. O segundo sinal
de saúde é o frescor do recorte: comunicado novo do Banco Central sem
registro correspondente por mais que a validade declarada reprova o
CI, porque painel de exposição desatualizado passa falsa sensação de
que o problema parou.

## Rollback e correção

Página quebrada volta pelo commit anterior no Pages. Número errado,
não: corrige-se para frente em `src/data.mjs`, com a fonte nova citada
e registro no CHANGELOG, preservando o histórico do que foi exibido.
Apagar um incidente do recorte sem justificativa pública é proibido
neste projeto; remoção só com erro comprovado da fonte, documentado.

## Contatos e escalação

Mantenedor: Manoel Victor Duarte. Divergência de número entra como
issue citando o comunicado oficial. Suspeita de dado pessoal no
repositório escala direto para ele pelo canal privado do
`SECURITY.md`, no mesmo dia, sem esperar a próxima rotação.
