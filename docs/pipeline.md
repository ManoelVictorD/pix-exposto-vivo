# Pipeline de dados

1. **Fontes oficiais (manual, versionada):** Banco Central
   (comunicados e registro de incidentes), CNJ, MP-GO, Tesouro
   Nacional e MPPR, de 2021 a 16/12/2026, transcritas para
   `src/data.mjs` com fonte e data por registro: 16 registros, 11 em
   chaves, 3 em pessoas e 2 em cadastros.
2. **Validação:** `validarIncidentes`, `validarMarcos` e
   `validarKpis` reprovam duplicidade, métrica ou natureza inválida,
   período invertido, aviso antes do fim do acesso e zero inventado.
3. **Exportação:** `npm run export-data` gera `data/` (contexto
   oficial, CSV dos incidentes, CSV só de pessoas, resumo e modelo
   de consultas) a partir de `src/`, nunca editado à mão.
4. **Frescor:** validade de 30 dias a partir de 22/12/2026; teste de
   frescor reprova o CI após 21/01/2027 e a interface diz recorte
   vencido em texto.
5. **Ingestão do usuário:** CSV local `orgao;data` com tetos de
   1 MB e 2.000 linhas, rejeição por linha com motivo e leitura só
   no navegador (`src/pipeline.mjs`, `scripts/ingest.mjs`).
