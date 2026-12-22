# Pix Exposto Vivo

Painel comparável dos incidentes com dados ligados a chaves Pix
comunicados pelo Banco Central e pelos órgãos atingidos. São **cerca
de 47,9 milhões de chaves expostas desde 2020** e **97,9% saíram de
um único sistema do Estado**, o Sisbajud do CNJ (46.893.242 chaves de
11.003.398 pessoas em julho de 2025). No caso mais recente do
recorte, o MP do Paraná, **530 pessoas** tiveram nome, CPF ou CNPJ,
chave e conta vinculada acessados entre 03 e 28/08/2026 com
credencial legítima, e o aviso público saiu em 16/12/2026, **110 dias
após o corte**. Cada incidente vira nota isolada; este painel junta
órgão, período, campos, pessoas e dias até o aviso, **sem somar
grandezas incompatíveis**, com fonte e data em cada número.

**Demonstração:** https://manoelvictord.github.io/pix-exposto-vivo/

![Tela principal no computador](screenshots/desktop.png)

![Tela principal no celular](screenshots/celular.png)

## O que tem dentro

- **16 registros de 12 incidentes** (11 em chaves, 3 em pessoas, 2 em
  cadastros e identificadores), de 2021 a dezembro de 2026, com
  órgão, sistema, natureza, período de acesso, campos expostos,
  aviso público, nota, fonte e data. O mesmo incidente em duas
  grandezas (CNJ, MP-GO, Tesouro, MP-PR) aparece lado a lado, sem
  fundir as contas. Recorte declarado: não é a lista completa do
  registro do Banco Central.
- **Dias até o aviso calculados por código:** CNJ 2 dias, MP-GO 16,
  Pefisa 21, MP-PR 110. Sem as duas datas publicadas, o painel não
  calcula prazo.
- **Soma que se recusa a enganar:** total do filtro só dentro da
  mesma métrica e com valores exatos. Chaves com pessoas, ou valor
  aproximado em soma exata, não formam total, e a recusa é código
  testado, não texto de aviso.
- **Não publicado nunca vira zero:** período, campos ou data de aviso
  que a fonte não divulgou aparecem como não publicado no recorte,
  com valor `null` nos dados.
- **Escala logarítmica no detalhe**, para 93 chaves continuarem
  visíveis ao lado de 46,9 milhões, com o número exato escrito.
- **Linha do tempo** com oito marcos, filtros por métrica, natureza
  e situação do aviso, busca tolerante a acento, registros por
  natureza em gráfico e lista acessível, exportação CSV com
  neutralização de fórmula e copiar resumo.
- **Sua consulta (CSV local):** cole `orgao;data` e receba a leitura
  de cada data, dentro do período de acesso, dia do aviso público
  ou fora dos períodos publicados. O arquivo é lido só no seu
  navegador.
- **Frescor com validade:** recorte coletado em 22/12/2026, revisar
  até 21/01/2027. Recorte vencido é dito em texto, e o teste de
  frescor reprova o CI depois do vencimento.

## Fontes

Banco Central do Brasil, comunicados de ocorrência com dados ligados
a chaves Pix e registro público de incidentes, cruzados com CNJ
(23/07/2025), MP-GO (março de 2026), Secretaria do Tesouro Nacional
(13/11/2026), Banco Central e MPPR (16/12/2026) e o histórico do
Banco Central reunido em março de 2026 (cerca de 47,9 milhões de
chaves desde 2020, contando casos, não chaves únicas). Dado
cadastral exposto não movimenta dinheiro nem abre a conta, segundo
o Banco Central, mas monta o roteiro do golpe convincente. Consulta
de exposição só pelo canal oficial do órgão atingido.

## Como usar

Abra a demonstração ou sirva a pasta com qualquer servidor estático:

```sh
npm run serve
```

Para trabalhar no código:

```sh
npm ci
npm test
npm run test:coverage
npm run export-data
```

## Estrutura

- `src/data.mjs`: recorte versionado, fonte única dos números.
- `src/analytics.mjs`: filtros, contagens, dias até o aviso, soma
  compatível, frescor, validação e exportações.
- `src/pipeline.mjs`: ingestão defensiva do CSV local de consultas.
- `src/app.mjs`: interface sem HTML injetado.
- `data/`: gerado de `src/` por `scripts/export-data.mjs`.
- `docs/`: produto, design, dicionário de dados, pipeline,
  arquitetura, `docs/MATRIZ-TESTES.md` e especialistas.

## Segurança

Site estático, zero dependência de runtime, CSP com
`connect-src 'none'`, nenhum dado sai do navegador. Política em
`SECURITY.md` e modelo de ameaças em `THREAT-MODEL.md`. Cybersecurity
e LGPD são o assunto do painel e também a régua dele: nenhum dado
pessoal real de vítima é coletado, exibido ou pedido.

Canary token de detecção (A49), plantado em 22/12/2026 e nunca
acessado por nós: https://wbru4u9qw7l26o7q93f0hx4qx.canarytokens.com/

## Licença

MIT. Veja `LICENSE`.
