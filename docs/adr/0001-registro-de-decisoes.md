# ADR 0001: registro de decisões

## Contexto

Painel comparável dos incidentes com dados ligados a chaves Pix. O
erro que o produto existe para impedir é somar chaves com pessoas
ou cadastros, tratar valor aproximado como exato e transformar não
publicado em zero.

## Decisões

1. Registro é a unidade do dado, não o incidente: o mesmo órgão pode
   aparecer em métricas diferentes sem fundir as contas.
2. Soma só dentro da mesma métrica e com valores exatos publicados;
   a soma conta casos e a interface declara isso.
3. Dias até o aviso só com as duas datas publicadas; sem data, o
   resultado é `null` dito em texto.
4. Site estático sem runtime, dados versionados em `src/data.mjs` e
   `data/` gerado, frescor com validade que reprova o CI.
5. Identidade própria de dossiê forense em papel, distinta do
   modelo, com movimento em CSS e movimento reduzido respeitado.
