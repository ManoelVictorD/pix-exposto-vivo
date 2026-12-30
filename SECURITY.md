# Política de Segurança: Pix Exposto Vivo

## Escopo

Site estático (HTML/CSS/JS vanilla, zero dependência de runtime) publicado no GitHub Pages. Sem back-end, sem banco, sem contas, sem coleta de dados: a CSP declara `connect-src 'none'` e toda a leitura (filtros, busca, cruzamento do CSV de viagens) acontece no navegador do visitante. A lista de viagens informada nunca sai da máquina do usuário. Não há dado pessoal para vazar porque nenhum é coletado.

## Como reportar

Use o **Private Vulnerability Reporting** do GitHub deste repositório (aba Security → Report a vulnerability) ou o contato em `.well-known/security.txt`. Não abra issue pública com detalhe explorável antes da correção. Resposta alvo: confirmação em até 7 dias.

## Controles aplicados (baseline do portfólio)

- **CI bloqueante:** testes `node:test` com coverage threshold (ratchet), `node --check`, typecheck `tsc` checkJs, `npm audit --audit-level=high`, Gitleaks no histórico completo com trava A51 (config sem `[extend] useDefault = true` reprova antes do scan), TruffleHog `--results=verified,unknown` (validade de segredo; sem `--fail` repetido: a action já injeta), Semgrep ERROR + SARIF, CodeQL `security-extended`, Trivy CRITICAL/HIGH, zizmor nos workflows, SBOM CycloneDX, `actions.lock` verificado (`gh actions-lock --verify`, entradas em `workflows:` e `dependencies:`), console silencioso A39 com interação real, axe (critical/serious reprova), regressão visual em 3 viewports com baselines pixelmatch e screenshots como artefato, orçamento de performance em bytes, trava do canário A49. Mutação Stryker agendada semanalmente com `break`.
- **Cadeia de suprimentos:** actions de terceiros fixadas por SHA de 40 caracteres, permissões mínimas por job, `timeout-minutes` em todo job, `persist-credentials: false`, Dependabot semanal com **cooldown** (7/14/3 dias), Socket Firewall Free no `npm ci`, pre-commit com Gitleaks, CODEOWNERS cobrindo workflows e pastas de agente/IDE (A70).
- **Site:** CSP via `<meta>` (Pages não permite header; `frame-ancestors` nunca vai para a meta: A39), frame-buster em JS, `referrer: no-referrer`, nenhum `innerHTML`/`eval` com dado do usuário (DOM via `createElement`/`textContent`), ingestão de CSV com tetos de tamanho/linhas e rejeição contada com motivo.
- **Repositório:** secret scanning + push protection, Dependabot alerts/security updates, PVR, branch protection sem exigência de PR (fluxo de mantenedor único), homepage/topics, uptime horário do Pages com issue de alerta, ZAP DAST baseline contra o site (falha só em HIGH).
- **Histórico limpo desde o nascimento (regra 40):** nenhuma URI placeholder literal em commit algum: valores de teste são montados em pedaços em tempo de execução.

## Canário A49

- **Canary token (A49) plantado em 22/12/2026:** https://wbru4u9qw7l26o7q93f0hx4qx.canarytokens.com/ -
  tripwire de detecção (web bug); se alguém acessar, o alerta chega
  ao e-mail do mantenedor. Nunca acessada por nós; a trava
  `canary-trava` confere a presença sem acessar a URL.
A canary token tipo URL (A49) consta no README e no THREAT-MODEL (nunca acessada por nós) e a trava `canary-trava` confere a presença nos dois arquivos a cada push.

## Fora de escopo / N/A justificado

Sem servidor, banco, autenticação, sessão, upload para servidor, IA/LLM, IoT ou app móvel: as classes correspondentes da baseline são N/A por superfície inexistente: detalhe no [THREAT-MODEL.md](THREAT-MODEL.md) (A57–A64) e na [matriz de testes](docs/MATRIZ-TESTES.md).

## Canais com link direto

- Relato privado de vulnerabilidade: https://github.com/ManoelVictorD/pix-exposto-vivo/security/advisories/new
- security.txt ao vivo: https://manoelvictord.github.io/pix-exposto-vivo/.well-known/security.txt

## Análise de causa raiz de vulnerabilidade (SSDF RV.3), 2026-12-30

Registro vivo deste repositório. Toda vulnerabilidade confirmada entra
aqui com sintoma, causa raiz além do sintoma, correção, busca de
semelhante da mesma classe no restante do código e mudança de processo
quando a causa puder voltar. As causas são relidas em conjunto a cada
rotação de especialistas em busca de padrão, e padrão encontrado vira
trava mecânica ou item de checklist, nunca só recomendação.

Primeiro registro, confirmado em 2026-12-25 no commit
`041f629`: verificadores do repositório abriam URL sem restringir
o esquema, alerta dynamic-urllib. Causa raiz: o código de verificação
confiava na URL de entrada e não tinha lista de esquemas permitidos,
porque nasceu como ferramenta interna e a fronteira de confiança não foi
nomeada. Correção: abridor restrito a HTTP e HTTPS. Busca de semelhante
nesta passada: varredura de abridores de URL e chamadas de rede em
scripts e src, sem outro abridor irrestrito encontrado. Processo
atualizado: verificador novo que busca rede declara esquemas permitidos
antes da primeira requisição.
Segundo registro, confirmado nesta passada em 2026-12-30: o servidor
estático local de conferência respondia a qualquer método HTTP com o
arquivo pedido. Causa raiz: o tratador de requisição nunca conferia o
método, porque nasceu para conferência visual em loopback e a checagem
de Host e caminho ocupou o lugar da checagem de método. Correção:
somente GET e HEAD, o restante recebe 405 com Allow, provado por teste
com requisição real incluindo método inventado. Busca de semelhante:
outros tratadores HTTP do repositório foram varridos nesta passada e
este era o único servidor estático local. Processo atualizado: servidor
novo, mesmo de conferência, nasce com lista de métodos permitidos.
