# Arquitetura: Pix Exposto Vivo

Site estático sem build e sem dependência de runtime. Camadas puras
e interface:

- `src/data.mjs`: recorte versionado dos 16 registros com fonte e
  data por número, marcos, KPIs, frescor e limites. Fonte única.
- `src/analytics.mjs`: filtros, contagens, média diária, soma
  compatível que recusa grandezas e períodos diferentes, contagem
  regressiva, frescor, validação e exportações. Funções puras.
- `src/pipeline.mjs`: ingestão defensiva do CSV local de viagens.
- `src/estados.mjs`: estados carregando, vazio e erro.
- `src/app.mjs`: interface com `textContent` e `createElement`,
  sem HTML injetado, abaixo de 500 linhas.
- `scripts/`: exportação de dados, ingestão, servidor local
  confinado, gates de console, axe, visual, teclado, performance,
  lint, formato e links.
- `data/`: gerado de `src/` por `scripts/export-data.mjs` e
  conferido por teste; nunca editado à mão.

Decisões registradas em `docs/adr/0001-registro-de-decisoes.md`.
