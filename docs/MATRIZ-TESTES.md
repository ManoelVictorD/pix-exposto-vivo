# Matriz de testes: Pix Exposto Vivo (A65)

Regra: camada só é declarada com evidência localizável (arquivo de
teste, job de CI ou leitura ao vivo); camada sem superfície é **N/A**
por superfície inexistente: nunca por improbabilidade, custo ou
conveniência. Enumeração completa das camadas da matriz vigente.
Camadas antes nomeadas como abertas foram fechadas em 22/12/2026 com
evidência executável em `tests/matriz-camadas.test.js` (roda no CI de
push via `npm test`) e sessão charter em
`docs/EXPLORATORIO-2026-12-22.md`; limite honesto de cada evidência
fica escrito na linha, sem inflar o que foi provado.

| Camada | Estado | Evidência / justificativa |
|---|---|---|
| Unidade | ✅ | 92 testes do runner (`npm test`): analytics, pipeline, fuzz, frescor, segurança, serve, estados, regressão de nascimento e camadas da matriz |
| Componente | ✅ | componentes de estado da UI montados isolados, sem página inteira: independência entre montagens e só `createElement`/`textContent` (`tests/matriz-camadas.test.js`, bloco componente; `tests/ui-estados.test.js`) |
| Integração | ✅ | pipeline CSV completo (`tests/pipeline.test.js`) + ingest/export |
| Contrato/API | N/A | sem API/back-end; contrato é o CSV de importação, testado no pipeline |
| Sistema | ✅ | fluxo filtrar, buscar, detalhar e exportar nos testes + console-check |
| E2E/UI | ✅ | Playwright headless com interação real (`scripts/console-check.mjs`) local + CI |
| Acessibilidade | ✅ | axe-core real no navegador (`scripts/axe-check.mjs`), critical/serious reprova; 0 violações no nascimento |
| Visual/regressão | ✅ | `scripts/visual-check.mjs`: 3 viewports (1440×900, 768×1024, 390×844), regressão pixelmatch com baselines versionadas em `tests/visual-baselines/`, gate de rolagem horizontal e rótulo sobreposto/cortado; screenshots olhados |
| Performance | ✅ | `scripts/perf-budget.mjs`: orçamento de bytes da UI (medido 78.014, budget 81.135) |
| Carga | N/A | estático no Pages; cálculo local limitado por tetos do parser |
| Estresse | ✅ | CSV no teto de 2.000 linhas cruzado dentro de orçamento de tempo, recusa acima dos tetos de linhas/bytes e filtro repetido 2.000 vezes sem degradar (`tests/matriz-camadas.test.js`, bloco estresse) |
| Soak | N/A | página estática sem processo de longa duração |
| Spike | N/A | sem serviço próprio para pico |
| Segurança SAST | ✅ | Semgrep ERROR + CodeQL security-extended + `tests/security.test.js` |
| Segurança DAST | ✅ | ZAP baseline contra o Pages (falha em HIGH) |
| Segurança IAST | N/A | sem aplicação servida instrumentável |
| SCA | ✅ | npm audit, Trivy fs, Dependabot com cooldown, Socket Firewall, SBOM CycloneDX |
| Secret scan | ✅ | Gitleaks histórico + trava A51, TruffleHog, pre-commit |
| Fuzz | ✅ | `tests/fuzz.test.js` (filtros, fração, normalização, CSV, fórmula e frescor, seed fixa) |
| Pentest | ✅ | sondas de atacante sobre a superfície local: fórmula de planilha nos quatro prefixos neutralizada no export, CSV com script/coluna extra/data inexistente rejeitado, busca com marcação sem injeção, serve local com trava Host/Origin (`tests/matriz-camadas.test.js`, bloco pentest; `tests/serve.test.js`; `docs/adversarial-test.md`). Sem servidor próprio, não há superfície remota além do Pages estático varrido pelo ZAP |
| Mutação | ✅ | Stryker `src/analytics.mjs` + `src/pipeline.mjs`, score medido 82,53 (647 mortos, 137 sobreviventes), break=80; workflow agendado `elevacao.yml` |
| Property-based | ✅ | fuzz com invariantes e seed fixa (`tests/fuzz.test.js`) |
| Snapshot | ✅ | resumo do recorte comparado ao snapshot versionado `tests/snapshots/resumo-recorte.txt` e CSV de exportação determinístico, além das baselines visuais pixelmatch (`tests/matriz-camadas.test.js`, bloco snapshot) |
| Compatibilidade | ✅ | matriz declarada: Chromium real no CI (Playwright, axe, visual, console) e Node 24.24.0 pinado; gate estático reprova API fora da linha de base e dependência de DOM no núcleo puro (`tests/matriz-camadas.test.js`, bloco compatibilidade). Firefox e WebKit não são executados no CI: fora da matriz declarada, sem promessa de suporte |
| Dispositivo | ✅ | emulação de dispositivo no CI: viewports desktop/tablet/celular com baselines olhadas, matriz de larguras 320 a 1920 px sem rolagem horizontal, manifesto instalável com ícones em disco, alvo de toque de 44px e movimento reduzido (`tests/matriz-camadas.test.js`, bloco dispositivo emulado). Aparelho físico não é executado: evidência é de emulação, nomeada como tal |
| Responsivo | ✅ | visual-check em desktop/tablet/celular com gate mecânico |
| Offline/PWA | ✅ | service worker exercitado de verdade em ambiente simulado: precache da casca no install, limpeza de cache velho no activate e fetch ignorando não-GET, cross-origin e rota de API; manifesto e ícones maskable conferidos (`tests/matriz-camadas.test.js`, bloco offline/PWA) |
| Migração/dados | N/A | sem banco; dados versionados em `data/` |
| Backup/restore | N/A | sem persistência do usuário além do navegador; exportação CSV/resumo testada |
| Caos/resiliência | ✅ | injeção de falha na entrada: CSV nulo/numérico/objeto/binário retorna erro nomeado sem derrubar, recorte corrompido é detectado pela validação, unicode combinante e emoji na busca sem exceção (`tests/matriz-camadas.test.js`, bloco caos); uptime monitorado (A28) |
| Observabilidade | ✅ | uptime do Pages; zero coleta/telemetria |
| Aceitação/UAT | ✅ | critérios do produto conferidos por teste: 16 registros de 12 incidentes, grandezas 11/3/2 que nunca se somam, não publicado nunca vira zero, fonte e data em cada registro, 110 dias até o aviso do MP-PR (`tests/matriz-camadas.test.js`, bloco aceitação). Aceitação é contra os critérios escritos do produto; não houve sessão com cliente externo, porque o produto é público e sem cliente contratado |
| Regressão | ✅ | suíte completa a cada mudança (`npm test` no CI) + `tests/regressao-nascimento.test.js` |
| Smoke/sanidade | ✅ | uptime + console-check no CI |
| Exploratório | ✅ | sessão charter de 22/12/2026 registrada em `docs/EXPLORATORIO-2026-12-22.md` (três charters: entrada hostil, recorte que não pode mentir, casca offline e tela pequena), com cada sonda travada em teste permanente |
| i18n | N/A | produto pt-BR por desenho (incidentes brasileiros do Pix) |
| Usabilidade | ✅ | avaliação heurística automatizada e permanente: todo controle com nome acessível, botão com texto, um único `h1`, link de pular, alvo de toque de 44px, teclado conferido (`scripts/teclado-check.mjs`) e axe zerado (`tests/matriz-camadas.test.js`, bloco usabilidade). Sessão com usuário externo não foi executada: evidência é heurística, nomeada como tal |
| Conformidade LGPD | ✅ | cálculo 100% local, sem coleta; CSV importado não sai do navegador |
| Firmware/HIL | N/A | superfície inexistente |
| Console silencioso (A39) | ✅ | console-check Playwright + CSP `connect-src 'none'` |

## Piso de nascimento: 694 + design/QA (baseline v2.33, regras 46–54)

Ferramenta real com comando que reprova, não menção. Ratchet medido no
nascimento (22/12/2026): threshold no valor medido ou acima.

| Camada | Ferramenta real + comando |
|---|---|
| Coverage threshold | node --experimental-test-coverage sobre src/analytics.mjs, src/pipeline.mjs, src/data.mjs, src/estados.mjs (`npm run test:coverage` no CI de push): medido no nascimento: linhas 100, branches 98,37, funções 100; thresholds 100/98/100 |
| Mutação | Stryker analytics+pipeline (command runner), score medido 82,53, break=80 em `stryker.conf.json`; workflow agendado `elevacao.yml` (mutação + frescor) |
| Axe/a11y | axe-core no Chromium real via `scripts/axe-check.mjs` no CI; 0 violações no nascimento |
| Regressão visual | `scripts/visual-check.mjs` 1440×900/768×1024/390×844 + baselines pixelmatch versionadas + screenshots artefato; gate de sobreposição/corte de rótulo e rolagem horizontal; screenshots olhados |
| Performance | `scripts/perf-budget.mjs` + `scripts/perf-budget.json` (78.014 medidos, budget 81.135) no CI |
| Frescor | `tests/frescor.test.js`: validade declarada de 30 dias (coletado em 22/12/2026, revisar até 21/01/2027) + fonte/data em cada número; workflow agendado de mutação/frescor |
| innerHTML | zero atribuições em src (DOM/textContent), travado em `tests/security.test.js` |
| Monolito UI | maior arquivo de UI: `src/app.mjs` com 349 linhas (limite 800, ideal 500) |
| Snapshot local | nascimento publicado via API com parent confirmado; snapshot local sincronizado após o push |
| Design/QA A92–A97 | identidade dossiê forense em papel com tokens versionados (`docs/DESIGN.md`), cor sempre com rótulo, estados carregando/vazio/erro, dados extremos validados, gate conjunto visual+axe+console zero |

## Auditores especializados AUD-01–AUD-09 (A98–A106)

Vereditos em `docs/AUDITORIA-ESPECIALIZADA.md`; especialistas
ESP-01–21 em `docs/ESPECIALISTAS.md`; canário A49 plantado em
22/12/2026, sem ressalva.

## Confirmacao e regressao apos correcao (ESP-14, 2026-12-23)

Criterio do catalogo inserido em 2026-12-22. Fonte: ISTQB Certified
Tester Foundation Level Syllabus v4.0, secao 2.2.3. Toda correcao de
defeito reexecuta o caso que falhou nas mesmas condicoes, provando a
correcao, e roda a regressao por analise de impacto do entorno
afetado, provando que a mudanca nao quebrou o resto. O caso que
provou a correcao fica guardado na suite, nunca so no relatorio.
Conferencia desta passada: nenhum GAP aberto real nesta matriz; cada
camada tem teste com comando ou N/A por superficie inexistente.
