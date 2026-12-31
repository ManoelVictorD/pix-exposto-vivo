# Especialistas por disciplina: pix-exposto-vivo (A110)

Camada adicional aos 9 auditores AUD-01 a AUD-09 e à auditoria
mecânica: nenhum substitui o outro, ambos crescem, nada diminui.
Achado de especialista que vira critério geral entra também no
auditor ou detector correspondente na mesma passada.

**Amarração:** nascimento em 22/12/2026; vereditos conferidos sobre o
código do nascimento e re-verificados no CI do HEAD publicado.
Referência, decisão e evidência em cada linha; departamento sem
superfície é N/A justificado, nunca pulado.

| ID | Departamento | Veredito | Referência, decisão e evidência |
|---|---|---|---|
| ESP-01 | Produto/requisitos | PASSA | dor real de 16/12/2026: cerca de 47,9 milhões de chaves expostas desde 2020, 97,9% num sistema do Estado e aviso do caso MPPR 110 dias após o corte; recorte declarado sem soma incompatível nem zero inventado |
| ESP-02 | Arquitetura de software | PASSA | site estático zero-dep runtime: data, analytics, pipeline, estados e app em módulos puros; ADR 0001 |
| ESP-03 | UX/UI/design system | PASSA | painel de partidas noturno, split-flap em CSS, tokens versionados, cor sempre com rótulo, estados completos |
| ESP-04 | Front-end | PASSA | JS com typecheck checkJs, textContent-only, CSP connect-src none, console zero |
| ESP-05 | Back-end/API | N/A | sem servidor, API ou banco: superfície inexistente |
| ESP-06 | Dados/BI | PASSA | fonte e data em cada prazo, validade de 30 dias que faz teste falhar, data/ gerado de src/, null para não publicado |
| ESP-07 | Mobile | PASSA | responsivo 390×844 conferido visualmente, manifest e service worker versionado |
| ESP-08 | Desktop | N/A | sem app desktop empacotado: superfície inexistente |
| ESP-09 | IoT/embarcado | N/A | sem firmware ou hardware: superfície inexistente |
| ESP-10 | Cloud/DevOps/SRE | PASSA | Pages, CI completo e uptime; custo zero |
| ESP-11 | Segurança ofensiva | PASSA | CSV hostil rejeitado por linha, busca e filtros fuzz, fórmula de planilha neutralizada |
| ESP-12 | Segurança defensiva/AppSec | PASSA | serve local com realpath e denylist de dotfiles, anti-rebinding, canário A49 plantado |
| ESP-13 | Privacidade/LGPD/governança IA | PASSA | CSV só no aparelho; sem conta nem envio |
| ESP-14 | QA/testes todas camadas | PASSA | cobertura com threshold, mutação com break, axe, regressão visual 3 viewports, matriz completa |
| ESP-15 | Performance | PASSA | budget de bytes medido e gate visual 3 viewports |
| ESP-16 | Acessibilidade | PASSA | axe 0 critical/serious, cor com rótulo, foco visível, aria-busy liberado |
| ESP-17 | Código limpo/higiene | PASSA | lint e typecheck checkJs reais; maior arquivo de UI abaixo de 500 linhas |
| ESP-18 | Documentação/DX | PASSA | arquitetura, pipeline, design, matriz, adversarial, auditoria, arsenal e ADR |
| ESP-19 | Release/supply chain | PASSA | lockfile com integrity, SBOM, actions pinadas por SHA e actions.lock |
| ESP-20 | Observabilidade/incidente | PASSA | uptime com issue de alerta, INCIDENT-RESPONSE, sem telemetria externa |
| ESP-21 | Dados/ML/IA | PASSA | cartão do conjunto em `docs/DATASET-CARD.md` com origem, cobertura e viés; sem modelo de ML, cartão de modelo N/A |

Canário A49 presente em README, THREAT-MODEL e SECURITY, conferido por
leitura de arquivo; URL nunca acessada.

## Práticas itemizadas ESP-08 a ESP-14 (baseline A127/A128, 2026-12-20)

Veredito prática a prática, aplicável onde a superfície existe e N/A
só por superfície inexistente, conferido ao vivo nesta passada.

- ESP-08 Desktop: N/A, sem aplicativo desktop empacotado: superfície inexistente.
- ESP-09 IoT/embarcado: N/A, sem firmware nem hardware: superfície inexistente.

- ESP-10 Cloud/DevOps/SRE: sem servidor próprio nem nuvem paga; IaC,
  multi-AZ, IAM, cofre de segredo de nuvem, drift e FinOps são N/A por
  superfície inexistente (custo zero, GitHub Pages e Actions). SLO e
  orçamento de erro em `docs/SLO.md`, rollback em `docs/ROLLBACK.md`,
  entrega progressiva com canary de tráfego é N/A sem tráfego próprio:
  a promoção é o merge com CI verde e o rollback é a release anterior.
  Game day de resiliência é N/A sem serviço operado; a resiliência
  provada é a recuperação pela release anterior.
- ESP-11 Segurança ofensiva: superfície mapeada e ameaças em
  `THREAT-MODEL.md` (leitura STRIDE por ativo e fronteira), classes
  IDOR, corrida e exfiltração tratadas conforme a superfície abaixo,
  red team do próprio produto registrado em `docs/TESTE-ADVERSARIO.md`
  quando existe e purple team como validação de detecção pelo canário
  A49 e pelos scanners bloqueantes do CI.
- ESP-12 AppSec: OWASP SAMM como referência de maturidade; SCA com
  ferramenta e gate nomeados no CI (Dependabot com cooldown, Socket,
  Trivy e auditoria do ecossistema), DAST ZAP com `fail_action: true` e
  `.zap/rules.tsv` só com header impossível no GitHub Pages, lockfile
  íntegro conferido na instalação do CI, assinatura de artefato pela
  atestação do workflow de release com SBOM. VEX é N/A sem advisory não
  aplicável aberto; havendo um, o VEX nasce com ele. Análise de
  alcançabilidade: CodeQL e Semgrep no código próprio; govulncheck é
  N/A sem Go. Revisão obrigatória de pull request é N/A sem time: o
  gate é o CI bloqueante com CODEOWNERS.
- ESP-14 QA: pirâmide declarada em `docs/MATRIZ-TESTES.md` (muita
  unidade, integração e adversarial no meio, E2E e visual no topo),
  flaky zero: quarentena só com dono e prazo escritos na matriz, nunca
  teste desligado em silêncio; dados de teste isolados, sintéticos e
  limpos após a rodada; teste exploratório por sessão com charter
  registrado na matriz quando a superfície de UI muda.
- ESP-11 (superfície deste repositório): sem conta nem servidor, IDOR é N/A; corrida N/A sem estado compartilhado; exfiltração bloqueada por CSP `connect-src 'none'` e CSV só no aparelho, fórmula de planilha neutralizada na exportação.
- ESP-13 Privacidade/LGPD/governança de IA Aplicada: CSV só no aparelho, base legal, retenção e direitos em `PRIVACY.md`, zero telemetria de terceiros, cálculo determinístico declarado sem IA própria e com revisão humana como canal do art. 20 da LGPD, Shadow AI N/A sem ferramenta de IA no produto.

## Práticas itemizadas ESP-15 a ESP-21 (baseline A129/A130, 2026-12-20)

Veredito prática a prática, aplicável onde a superfície existe e N/A
só por superfície inexistente, conferido ao vivo nesta passada.

- ESP-15 Performance: aplicado. Orçamento medido no CI e
  `lighthouserc.json` com LCP até 2,5 s, CLS até 0,1, bloqueio até
  200 ms e teto de JavaScript e CSS do resumo de recursos.
  Core Web Vitals de campo medidos no aparelho por
  `observabilidade-ui.js`, com diagnóstico de INP por Long Animation
  Frames: quadro acima de 50 ms com bloqueio e script causador.
  RAIL, CSS crítico, preload, cache e perfil antes de otimizar
  declarados em `docs/PERFORMANCE.md`; teste de carga com p95 e p99 além do erro em `tests/carga.k6.js`. HTTP/2 ou superior é o
  do GitHub Pages onde a demonstração mora, sem servidor próprio
  para declarar; índice de banco e N+1 são N/A sem banco próprio.
- ESP-16 Acessibilidade: aplicado e verificado. Skip link com âncora
  real, landmarks, rótulos e regiões vivas nomeados, foco visível,
  alvo de toque de 44 por 44 px e linguagem simples. Critérios novos
  da WCAG 2.2 conferidos um a um: foco não obscurecido (2.4.11) sem
  elemento fixo cobrindo o foco e com margem de rolagem nos alvos,
  arrastar com alternativa de toque simples (2.5.7) sem gesto de
  arrastar obrigatório, alvo mínimo (2.5.8) acima do piso interno de
  44, ajuda consistente (3.2.6) no mesmo lugar em toda tela, entrada
  redundante evitada (3.3.7) sem pedir de novo o que já foi dado e
  autenticação acessível (3.3.8) sem teste de memória onde houver
  entrada. Axe executável e teclado conferidos no CI.
- ESP-17 Código limpo: aplicado. `.editorconfig` e `.gitattributes`
  presentes, lint, formato e typecheck reais reprovando no CI,
  cache e artefato gerado fora do versionamento, conventional
  commits declarados no `CONTRIBUTING.md`, refatoração protegida por
  teste de caracterização antes de mexer no comportamento. Knip executável no CI com entradas declaradas em `knip.json`, achado removido ou justificado um a um, com exceções declaradas para o axe-core lido de node_modules e para o runtime externo do k6.
- ESP-18 Documentação e DX: aplicado. README com o que é, por que,
  como usar e captura da interface; `CONTRIBUTING.md`,
  `CODE_OF_CONDUCT.md`, templates de issue e de pull request,
  `CHANGELOG.md` no formato Keep a Changelog e `SUPPORT.md`.
  Documentação nos quatro modos do Diátaxis declarada em
  `docs/DOCUMENTACAO.md`, exemplo executável como está escrito,
  link relativo quebrado zero conferido por ferramenta no CI e
  onboarding pelo caminho do README em minutos. Documentação
  versionada separada é N/A sem versão pública paralela: o documento
  acompanha a release.
- ESP-19 Release e supply chain: aplicado. Tag SemVer com release e
  notas por versão, SBOM anexado e atestação de proveniência do
  workflow de release. Canal estável e de prévia declarados em
  `docs/RELEASE.md`, com verificação da atestação por quem consome
  em `scripts/verificar-atestacao.sh`, identidade do assinante
  conferida e caminho offline com bundle registrado.
- ESP-20 Observabilidade: aplicado. Fronteira de erro acessível na
  interface por `observabilidade-ui.js`, sem vazar dado pessoal.
  Runbook em `docs/RUNBOOK.md` com sinais, recuperação, postmortem
  sem culpa, painel de operação e custo de observabilidade zero
  declarado. Alerta de uptime que fecha só na recuperação e alerta
  por taxa de queima do orçamento de erro em janelas múltiplas no
  runbook e em `docs/SLO.md`, com calculadora executável. Métricas
  RED em serviço e USE em recurso declaradas por superfície no
  runbook; tracing distribuído é N/A sem serviço próprio em rede e
  log estruturado vale onde há serviço, sem dado pessoal.
- ESP-21 Dados, ML e IA Aplicada: aplicado: cartão do conjunto de dados em `docs/DATASET-CARD.md` com origem, cobertura e viés declarado, precisão medida por teste e deriva por frescor; sem modelo de ML, cartão de modelo é N/A por superfície inexistente. Avaliação humana amostral com rubrica e avaliador independente declarada no cartão.

## Revalidacao ESP-15 a ESP-21 (22/12/2026, passada das 16:30)

Conferencia ao vivo sobre o HEAD 7ee5060929 (arvore remota, workflows e
check-runs verdes), frente E do lote de 22/12. Correcao aplicada nesta
passada onde faltava, um commit por repo. Veredito sem prova nao conta:
cada linha cita o arquivo ou job conferido.

- ESP-15 Performance: PASSA. `scripts/perf-budget.mjs` executado no CI e job UI: console (A39), axe, visual e performance verde no HEAD.
- ESP-16 Acessibilidade: PASSA. axe 0 critical/serious no job UI e teclado em `scripts/teclado-check.mjs`.
- ESP-17 Codigo limpo e higiene: PASSA. npm run typecheck (tsc checkJs) e design-lint no CI.
- ESP-18 Documentacao e DX: PASSA. README com exemplo executavel em
  bloco de codigo, SECURITY.md, CHANGELOG.md e CONTRIBUTING.md na raiz
  e `llms.txt` criado nesta passada na raiz do repositorio, com links
  para as paginas em Markdown (baseline A159).
- ESP-19 Release e supply chain: PASSA. `.github/workflows/release.yml` com SBOM SPDX e attestations write, job SBOM (CycloneDX) verde; drill de rollback N/A itemizado sem servico operado.
- ESP-20 Observabilidade e incidente: PASSA. `.github/workflows/uptime.yml`, `docs/SLO.md`, `docs/RUNBOOK.md`, `INCIDENT-RESPONSE.md` e security.txt publicado.
- ESP-21 Dados, ML e IA Aplicada: PASSA em dados: `docs/DATASET-CARD.md` com origem, cobertura e vies declarado e precisao medida por teste; sem modelo de ML, cartao de modelo N/A por superficie inexistente.

## Revalidação ESP-01 a ESP-07 (23/12/2026, passada das 06:15)

Conferência sobre o HEAD remoto 1678d9759c e correções aplicadas nesta passada, um dono por repo. Veredito sem prova não conta.

- ESP-01 Produto: PASSA. JTBD, North Star, métrica de guarda, árvore de oportunidade e solução (OST) e classificação de Kano como hipótese sem amostra aplicados nesta passada em `docs/PRODUTO.md`. Nenhuma telemetria é coletada.
- ESP-02 Arquitetura: PASSA. `docs/architecture.md` e ADR 0001 conferidos.
- ESP-03 UX/UI: PASSA. `docs/DESIGN.md` com referências adotadas, rejeitadas e anti-referências e identidade própria conferidos.
- ESP-04 Front-end: PASSA. schema.org, Open Graph e sitemap já existiam; canonical e og:url aplicados nesta passada no `index.html`.
- ESP-05 Back-end/API: N/A justificado. Sem servidor, API ou banco, painel estático.
- ESP-06 Dados/BI: PASSA. `docs/DICIONARIO-DE-DADOS.md`, fonte e data em cada número e não publicado nunca como zero conferidos.
- ESP-07 Mobile/PWA: PASSA. Manifest com maskable distinto, shortcuts, capturas wide e narrow e share_target N/A justificado já existiam; id e descrição do manifest aplicados nesta passada.

## Passada ESP-08 a ESP-14 de 2026-12-23 (13:30, frente lote)

Conferencia sobre o HEAD remoto `3501e8f1357ddd88cc53bf0dfebcb1c4e42da4b1` lido ao vivo antes de
editar, com snapshot local identico e diff vazio. Catalogo de boas
praticas, secoes ESP-08 a ESP-14, cruzado pratica a pratica contra a
superficie real: painel estatico de incidentes publicos do Pix, sem servidor. Veredito sem prova nao conta; N/A so
por superficie inexistente, com o motivo na linha.

| Codigo | Catalogo para decisao | Veredito e evidencia |
|---|---|---|
| ESP-08 Desktop | Electron endurecido e particao de sessao por contexto (inserido em 2026-12-22, documentacao do Electron, session e clearStorageData) | N/A justificado: sem aplicativo desktop empacotado, superficie inexistente |
| ESP-09 IoT/embarcados | Validacao de todo dado de entrada do dispositivo por tamanho, estrutura e conteudo (inserido em 2026-12-22, ETSI EN 303 645, provisao 5.13) | N/A justificado: sem firmware, sensor ou hardware proprio, superficie inexistente |
| ESP-10 Cloud/DevOps/SRE | SLO com orcamento de erro, rollback exercitado e postmortem sem culpa (inserido em 2026-12-22, Google SRE Book, capitulo 15) | PASSA: `docs/SLO.md`, `docs/ROLLBACK.md` e `docs/RUNBOOK.md` conferidos, com postmortem sem culpa registrado onde faltava nesta passada |
| ESP-11 Seguranca ofensiva | Engano de cache web e confusao de caminho pelo caminho real (inserido em 2026-12-22, OWASP Cheat Sheet Series, Web Cache Security) | N/A justificado para engano de cache: sem rota autenticada, sem sessao e sem resposta privada; painel estatico publico |
| ESP-12 Seguranca defensiva/AppSec | DAST ZAP com fail_action e instalacao Python com verificacao de hash onde houver requirements (inserido em 2026-12-22, documentacao oficial do pip, Secure installs) | PASSA: ZAP com fail_action true conferido em `.github/workflows/zap.yml`; sem requirements Python, hash de pip e N/A por superficie inexistente |
| ESP-13 Privacidade/LGPD/governanca de IA Aplicada | Plano de comunicacao de incidente com dado pessoal (inserido em 2026-12-22, LGPD artigo 48 e Resolucao CD/ANPD 15/2024) | PASSA aplicado nesta passada em `INCIDENT-RESPONSE.md`: avaliacao de risco, comunicacao em ate tres dias uteis quando o criterio legal se aplicar e registro de todo incidente por no minimo cinco anos; `PRIVACY.md` conferido |
| ESP-14 QA todas as camadas | Teste de confirmacao e de regressao apos correcao de defeito (inserido em 2026-12-22, ISTQB CTFL v4.0, secao 2.2.3) | PASSA aplicado nesta passada em `docs/MATRIZ-TESTES.md`, com conferencia de zero GAP aberto real na matriz |

## Passada ESP-15 a ESP-21 de 2026-12-23 (16:30, frente lote)

Base conferida ao vivo no HEAD remoto `3d98b4096fc352ca6380a07d7c9434868381cdab` antes desta passada,
snapshot local idêntico ao remoto pelo dry-run do api_push.py e
check-runs do HEAD lidos pela API. Vereditos valem para a árvore
resultante desta passada; o SHA final está no relatório da passada
no goal do programa.

- ESP-15 Performance: PASSA: orçamento de performance executável no
  CI e `lighthouserc.json` conferidos. Dicas antecipadas 103 Early
  Hints da fila A167 são N/A por superfície inexistente: sem
  servidor HTTP/2 próprio com espera e recurso crítico previsível
  sob controle deste repositório, a demonstração é estática e o
  serviço, quando existe, é local.
- ESP-16 Acessibilidade: CORRIGIDO nesta passada (fila A167, WCAG 3.3.3): as recusas de importação de CSV ganharam sugestão de correção conhecida (formato esperado e divisão em partes menores que os tetos) em `src/pipeline.mjs`, com teste atualizado. Axe segue no job de UI do CI.
- ESP-17 Código limpo e higiene: PASSA: lint e tipos reais no CI
  conferidos. Relatório de superfície pública da fila A167 é N/A
  por superfície inexistente: sem biblioteca ou pacote TypeScript
  publicado para consumidores externos.
- ESP-18 Documentação e DX: PASSA: README com uso executável,
  SECURITY, CHANGELOG, CONTRIBUTING e `llms.txt` conferidos, com
  todos os links do `llms.txt` resolvendo para arquivo existente.
  Lint de prosa Vale da fila A167 segue na fila de aplicação da
  frota, sem `.vale.ini` ainda neste repositório, registrado sem
  declarar aplicação que não existe.
- ESP-19 Release e supply chain: PASSA: `.github/workflows/release.yml`
  com SBOM SPDX e atestação conferidos. Nível SLSA Build L3 da fila
  A167 não é declarado neste repositório, então não há nível sem
  prova; a proveniência existente é a atestação do GitHub.
- ESP-20 Observabilidade e incidente: PASSA: `docs/RUNBOOK.md` específico, `docs/SLO.md`, workflow de uptime e plano de incidente conferidos. Profiling contínuo da fila A167 é N/A por superfície inexistente: sem serviço de longa duração operado continuamente.
- ESP-21 Dados, ML e IA Aplicada: PASSA em dados: `docs/DATASET-CARD.md` conferido; sem modelo treinado. Divisão treino e teste da fila A167 é N/A por superfície inexistente.

- ESP-20 Observabilidade e incidente, 2026-12-23: PASSA, runbook refeito com a regra de contenção de dado pessoal e a proibição de transformar não publicado em zero; o anterior caiu na re-auditoria por parecer molde trocando o nome.

## ESP-01 Produto: passada de 27/12/2026

Veredito ESP-01: PASSA nesta passada, amarrado ao HEAD base `5be8e438eca9` (`5be8e438eca933e768237122aac1131ec474855d`) e ao commit filho direto desta passada, que contém este registro; o HEAD final publicado e o CI são conferidos no relatório do grupo G da passada de 27/12/2026 às 06:15. Aplicado em `docs/PRODUTO.md`, preservando tudo o que existia: feature toggles com ciclo de vida ou N/A nomeado justificado por superfície, árvore de oportunidade e solução com North Star sem telemetria afirmada, Kano com 10 itens, 2 em cada classe obrigatória, desempenho, atrativa, indiferente e reversa, CD3 com 5 candidatos ordenados com valores estimados próprios deste repo, pré-mortem com 5 causas com mitigação, sinal ou decisão e dono, mapeamento de suposições em desejabilidade, viabilidade e factibilidade com teste mais barato, mapa de impacto de Gojko Adzic com ator, impacto, entregável e suposição testável e teste de porta falsa com hipótese, limiar definido antes, registro do resultado e retirada do artefato. Nenhum número, usuário, métrica ou amostra inventado; hipótese registrada como hipótese. Vereditos existentes das demais disciplinas preservados sem alteração.

## Passada de 2026-12-30, práticas novas ESP-08 a ESP-14 (A196)

Base relida no remoto antes da edição: `342b3383261b2fbe1ac96fc064458c85e3cc267a`. Produto em questão:
painel comparável dos incidentes de dados ligados a chaves Pix. Vereditos desta passada, só destas sete práticas:

| Prática | Veredito |
| --- | --- |
| ESP-08 | N/A |
| ESP-09 | N/A |
| ESP-10 | PASSA |
| ESP-11 | PASSA |
| ESP-12 | PASSA |
| ESP-13 | N/A |
| ESP-14 | PASSA |

Este painel já tinha orçamento de erro de 1% sobre verificações horárias e alerta por taxa de queima em três pares de janela, 24 h com 1 h, 72 h com 6 h e 30 dias com 72 h, com a janela curta perto de um doze avos da longa nas duas primeiras. A passada transformou essa regra em prova executável: o teste roda scripts/taxa-de-queima.mjs nos limiares 6, 3 e 1 e confere código de saída e valor calculado, e registra precisão, cobertura e rearme no SLO. O servidor estático local, que serve o projeto em loopback para conferência, respondia a POST, PUT e DELETE com o arquivo pedido; a correção recusa método fora de GET e HEAD com 405 e o teste exercita o servidor real em porta efêmera, incluindo método inventado. Os pares cruzam métrica (chaves, pessoas e cadastros), natureza do órgão, situação do aviso e termo de busca sobre o recorte real de incidentes, com o oráculo de que todo item devolvido satisfaz os quatro filtros ao mesmo tempo. Sem aplicativo desktop para macOS e sem dispositivo associado, as duas primeiras práticas são N/A por superfície buscada e não encontrada. O sigilo pós-término também é N/A aqui, e por motivo diferente: o painel não trata dado pessoal individual, só agregado público, então não existe titular, operador ou cópia para recolher.

A análise de causa raiz ficou operacional no SECURITY.md, com registro
semeado pela correção confirmada de 2026-12-25 e processo de padrão,
busca de semelhante da mesma classe e atualização do processo. O teste
novo desta passada roda na suíte do repositório e mede a cobertura de
pares em vez de apenas afirmar que ela existe. Fonte das práticas:
baseline A196, com Apple Developer Documentation, NCSC, Google SRE
Workbook capítulo 5, OWASP WSTG-CONF-06, NIST SP 800-218 prática RV.3,
LGPD artigo 47 e NIST SP 800-142.

## ESP-15 a ESP-21 (2026-12-31)

Um dossiê de incidentes com chaves Pix vale pela confiança no número e
na data. Se uma falha de leitura some calada, o leitor conclui que o
órgão avisou rápido quando ninguém sabe. Foi contra esse estrago que
as sete práticas foram relidas hoje.

- ESP-15, N/A: a página não exibe fotografia nem ilustração de
  conteúdo; os PNG do repo são ícones, capturas de vitrine e baselines
  de teste visual, buscados em `index.html`, `src/`, `icons/` e
  `screenshots/`.
- ESP-16, PASSA: página única com título descritivo próprio no
  `index.html`, nomeando órgão, período, campos e dias até o aviso; o
  índice interno é âncora da mesma página, não vista separada.
- ESP-17, PASSA: o registro do service worker em `sw-register.js`
  ganhou a justificativa no lugar, e o `except` do conferidor de links
  explica por que o arquivo ilegível fica fora do índice.
- ESP-18, PASSA: `.env.example` criado com o Chrome do QA e o endereço
  do teste de carga, sem valor real; `.gitignore` passou a barrar
  `.env` e variantes mantendo o exemplo.
- ESP-19, PASSA: dependency review restrito a pull request, action
  presa por SHA completo e severidade alta reprovando, no `ci.yml`.
- ESP-20, PASSA: `docs/SLO.md` define quando chamar uma pessoa, dado
  errado que induz decisão ou página fora do ar no dia do incidente.
- ESP-21, N/A: nenhum modelo é treinado ou servido; o conjunto é dado
  versionado de incidentes, conferido em `data/` e `scripts/`, sem
  inferência em tempo de leitura.
