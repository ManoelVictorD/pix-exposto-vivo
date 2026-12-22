# Matriz de testes: Pix Exposto Vivo (A65)

Regra: camada só é declarada com evidência localizável (arquivo de
teste, job de CI ou leitura ao vivo); o resto é **GAP** nomeado ou
**N/A** por superfície inexistente: nunca por improbabilidade, custo
ou conveniência. Enumeração completa das camadas da matriz vigente.

| Camada | Estado | Evidência / justificativa |
|---|---|---|
| Unidade | ✅ | 67 testes do runner (`npm test`): analytics, pipeline, fuzz, frescor, segurança, serve, estados, regressão de nascimento |
| Componente | GAP nomeado | sem teste de componente isolado da UI: dono: mantenedor |
| Integração | ✅ | pipeline CSV completo (`tests/pipeline.test.js`) + ingest/export |
| Contrato/API | N/A | sem API/back-end; contrato é o CSV de importação, testado no pipeline |
| Sistema | ✅ | fluxo filtrar, buscar, detalhar e exportar nos testes + console-check |
| E2E/UI | ✅ | Playwright headless com interação real (`scripts/console-check.mjs`) local + CI |
| Acessibilidade | ✅ | axe-core real no navegador (`scripts/axe-check.mjs`), critical/serious reprova; 0 violações no nascimento |
| Visual/regressão | ✅ | `scripts/visual-check.mjs`: 3 viewports (1440×900, 768×1024, 390×844), regressão pixelmatch com baselines versionadas em `tests/visual-baselines/`, gate de rolagem horizontal e rótulo sobreposto/cortado; screenshots olhados |
| Performance | ✅ | `scripts/perf-budget.mjs`: orçamento de bytes da UI (medido 55.444, budget 57.662) |
| Carga | N/A | estático no Pages; cálculo local limitado por tetos do parser |
| Estresse | GAP nomeado | tetos de parser testados; sem estresse de UI com CSV máximo |
| Soak | N/A | página estática sem processo de longa duração |
| Spike | N/A | sem serviço próprio para pico |
| Segurança SAST | ✅ | Semgrep ERROR + CodeQL security-extended + `tests/security.test.js` |
| Segurança DAST | ✅ | ZAP baseline contra o Pages (falha em HIGH) |
| Segurança IAST | N/A | sem aplicação servida instrumentável |
| SCA | ✅ | npm audit, Trivy fs, Dependabot com cooldown, Socket Firewall, SBOM CycloneDX |
| Secret scan | ✅ | Gitleaks histórico + trava A51, TruffleHog, pre-commit |
| Fuzz | ✅ | `tests/fuzz.test.js` (filtros, fração, normalização, CSV, fórmula e frescor, seed fixa) |
| Pentest | GAP nomeado | sem pentest dedicado; serve local com trava Host/Origin testada: dono: mantenedor |
| Mutação | ✅ | Stryker `src/analytics.mjs` + `src/pipeline.mjs`, score medido 72,82 (351 mortos, 131 sobreviventes), break=72; workflow agendado `elevacao.yml` |
| Property-based | ✅ | fuzz com invariantes e seed fixa (`tests/fuzz.test.js`) |
| Snapshot | GAP nomeado | sem snapshot de saída automatizado além das baselines visuais comparadas |
| Compatibilidade | GAP nomeado | Node pinado; sem matriz de navegadores |
| Dispositivo | GAP nomeado | sem teste em dispositivo real |
| Responsivo | ✅ | visual-check em desktop/tablet/celular com gate mecânico |
| Offline/PWA | GAP nomeado | manifest, ícones maskable e service worker versionado; sem teste offline dedicado |
| Migração/dados | N/A | sem banco; dados versionados em `data/` |
| Backup/restore | N/A | sem persistência do usuário além do navegador; exportação CSV/resumo testada |
| Caos/resiliência | GAP nomeado | sem injeção de falha; uptime monitorado (A28) |
| Observabilidade | ✅ | uptime do Pages; zero coleta/telemetria |
| Aceitação/UAT | GAP nomeado | sem UAT formal |
| Regressão | ✅ | suíte completa a cada mudança (`npm test` no CI) + `tests/regressao-nascimento.test.js` |
| Smoke/sanidade | ✅ | uptime + console-check no CI |
| Exploratório | GAP nomeado | sem sessão charter registrada |
| i18n | N/A | produto pt-BR por desenho (incidentes brasileiros do Pix) |
| Usabilidade | GAP nomeado | sem teste com usuário |
| Conformidade LGPD | ✅ | cálculo 100% local, sem coleta; CSV importado não sai do navegador |
| Firmware/HIL | N/A | superfície inexistente |
| Console silencioso (A39) | ✅ | console-check Playwright + CSP `connect-src 'none'` |

## Piso de nascimento: 694 + design/QA (baseline v2.33, regras 46–54)

Ferramenta real com comando que reprova, não menção. Ratchet medido no
nascimento (22/12/2026): threshold no valor medido ou acima.

| Camada | Ferramenta real + comando |
|---|---|
| Coverage threshold | node --experimental-test-coverage sobre src/analytics.mjs, src/pipeline.mjs, src/data.mjs, src/estados.mjs (`npm run test:coverage` no CI de push): medido no nascimento: linhas 100, branches 97,45, funções 100; thresholds 100/97/100 |
| Mutação | Stryker analytics+pipeline (command runner), score medido 72,82, break=72 em `stryker.conf.json`; workflow agendado `elevacao.yml` (mutação + frescor) |
| Axe/a11y | axe-core no Chromium real via `scripts/axe-check.mjs` no CI; 0 violações no nascimento |
| Regressão visual | `scripts/visual-check.mjs` 1440×900/768×1024/390×844 + baselines pixelmatch versionadas + screenshots artefato; gate de sobreposição/corte de rótulo e rolagem horizontal; screenshots olhados |
| Performance | `scripts/perf-budget.mjs` + `scripts/perf-budget.json` (55.444 medidos, budget 57.662) no CI |
| Frescor | `tests/frescor.test.js`: validade declarada de 30 dias (revisar até 18/01/2027) + fonte/data em cada número; workflow agendado de mutação/frescor |
| innerHTML | zero atribuições em src (DOM/textContent), travado em `tests/security.test.js` |
| Monolito UI | maior arquivo de UI: `src/app.mjs` com 301 linhas (limite 800, ideal 500) |
| Snapshot local | nascimento publicado via API com parent confirmado; snapshot local sincronizado após o push |
| Design/QA A92–A97 | identidade termômetro e pluviômetro sobre areia clara com tokens versionados (`docs/DESIGN.md`), cor sempre com rótulo, estados carregando/vazio/erro, dados extremos validados, gate conjunto visual+axe+console zero |

## Auditores especializados AUD-01–AUD-09 (A98–A106)

Vereditos em `docs/AUDITORIA-ESPECIALIZADA.md`; especialistas
ESP-01–21 em `docs/ESPECIALISTAS.md`; canário A49 plantado em
22/12/2026, sem ressalva.
