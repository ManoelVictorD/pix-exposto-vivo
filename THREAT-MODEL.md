# Modelo de ameaças: Pix Exposto Vivo

Superfície: site estático no GitHub Pages, sem back-end, sem contas,
sem coleta. O ativo é a integridade dos números exibidos e a
confiança de quem decide controle, pauta ou proteção a partir deles.
O painel trata de vazamento de dado cadastral e não coleta dado
pessoal nenhum de vítima.

## Ameaças e controles (A57, A58, A59, A60, A61, A62, A63 e A64)

| Ameaça | Controle | Evidência |
|---|---|---|
| Número adulterado ou transcrito errado | Fonte única versionada, validação que reprova duplicidade, período invertido, aviso antes do fim do acesso e zero inventado | `src/data.mjs`, `validarIncidentes`, testes de nascimento |
| Soma enganosa de grandezas incompatíveis | `somarCompativeis` recusa chaves com pessoas ou cadastros, valor aproximado e valor não publicado | `tests/analytics.test.js`, fuzz de soma |
| Prazo até o aviso inventado sem datas | `diasAteAviso` devolve `null` sem as duas datas publicadas e a interface diz que não calcula | `src/analytics.mjs`, detalhe do registro |
| Recorte velho lido como registro vigente | Frescor de 30 dias dito em texto e teste que reprova o CI após 21/01/2027 | `FRESCOR`, `tests/frescor.test.js` |
| CSV hostil do visitante | Tetos de 1 MB e 2.000 linhas, rejeição por linha com motivo, data inexistente recusada, leitura só no navegador | `src/pipeline.mjs`, `tests/pipeline.test.js` |
| XSS por busca, filtro ou CSV | Só `textContent` e `createElement`, sem `innerHTML` com dado externo, CSP com `connect-src 'none'` | `tests/security.test.js`, gate de console |
| Fórmula executável no CSV exportado | Neutralização de célula que começa com `=`, `+`, `-` ou `@` | `gerarCsvIncidentes`, fuzz de CSV |
| Cadeia de suprimentos | Actions pinadas por SHA com `actions.lock`, Dependabot, gitleaks, CodeQL, Semgrep, Trivy, SBOM e Scorecard no CI | `.github/workflows/` |
| Vazamento de segredo | Secret scanning com push protection, gitleaks no histórico, nenhum segredo em código ou log | `SECURITY.md`, CI |
| Acesso indevido a arquivo local pelo servidor de desenvolvimento | Servidor confinado ao diretório, host e origem só loopback, symlink para fora recusado | `scripts/serve.mjs`, `tests/serve.test.js` |
| Clique ou raspagem do canário | Canário A49 plantado e nunca acessado por nós; trava confere presença sem acessar | `canary-trava.yml` |

Canary token de detecção (A49), plantado em 22/12/2026:
https://wbru4u9qw7l26o7q93f0hx4qx.canarytokens.com/

Fora de escopo por superfície inexistente: autenticação, sessão,
banco de dados, pagamento e dado pessoal, porque nenhum existe
neste produto.
