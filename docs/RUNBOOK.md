# Operacao do painel de incidentes com chaves Pix

## Publicacao dos dados
O painel sobe pelo Pages depois da ingestao conferida: cada incidente entra
com orgao, periodo, campos expostos, chaves afetadas e dias ate o aviso,
com fonte do Banco Central ou do orgao atingido. Rodar a suite com
`npm test` antes de publicar qualquer numero novo.

## Saude e frescor
Uptime da pagina e do security.txt, e frescor da serie: cerca de 47,9
milhoes de chaves expostas desde 2020, com 97,9 por cento vindas do Sisbajud
do CNJ. Numero sem comunicacao oficial nova nao entra; painel parado com
frescor vencido mostra a data da ultima conferencia em vez de fingir tempo
real.

## Diagnostico de divergencia
Se um total nao bate com o comunicado, confira se chaves e pessoas foram
somadas juntas, se o periodo e o da exposicao ou o do aviso e se o mesmo
incidente entrou duas vezes com nomes de orgao diferentes. Corrija na
ingestao e no teste de regressao, nao no texto da pagina.

## Rollback
Rollback reverte o commit de dados e republica a serie anterior. Comunicado
retratado pelo orgao pede nota visivel de retratacao junto do numero antigo
ate a serie nova ser conferida, nunca apagamento silencioso do historico.

## Escalacao
Responsavel: Manoel Victor Duarte. Divergencia com comunicado do Banco
Central escala antes de republicar, porque imprensa e titular de chave usam
esse painel para decidir se foram atingidos.
