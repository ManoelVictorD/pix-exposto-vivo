# Resposta a Incidentes: Pix Exposto Vivo

Site estático sem dado de usuário: incidente aqui é **integridade** (site alterado, número oficial errado ou recorte histórico lido como aviso vigente), **disponibilidade** (Pages fora) ou **cadeia de suprimentos** (action/pacote/segredo comprometido).

## Detecção

- Uptime horário (workflow `uptime`): Pages fora de 200 abre issue de alerta (uma por vez).
- Secret scanning + push protection, Gitleaks/TruffleHog no CI e semanal, Dependabot alerts, ZAP DAST semanal/push, canary-trava a cada push.
- Teste de frescor: recorte de incidentes vencido (revisar até 21/01/2027) reprova o CI em vez de envelhecer em silêncio.
- Reporte externo via Private Vulnerability Reporting ou `security.txt`.

## Triagem (primeira hora)

1. Confirmar o fato na fonte: site ao vivo, HEAD do repo, run do CI: nunca só pelo alerta.
2. Classificar: conteúdo alterado? número oficial errado? recorte lido como vigente? segredo exposto? dependência comprometida? só indisponibilidade?
3. Se houver segredo exposto: **revogar/rotacionar primeiro**, limpar depois: histórico reescrito não desfaz vazamento.

## Contenção e correção

- **Conteúdo/dado/conta errados:** corrigir em commit novo (nunca apagar histórico sem decisão registrada), republicar via Pages, conferir ao vivo (conteúdo, console silencioso e filtros) e registrar a correção no CHANGELOG. Prazo oficial só muda com nova fonte e data do ato ou da nota técnica vigente.
- **Dependência/action comprometida:** pinar versão limpa conhecida ou remover, rodar CI completo, revisar `actions.lock` e SBOM; se o comprometimento tocou o site publicado, tratar como conteúdo alterado.
- **Conta/CI:** revisar permissões, CODEOWNERS, branch protection e runs recentes; rotacionar credenciais do mantenedor fora do repo.
- **Indisponibilidade do Pages:** confirmar status do GitHub, aguardar/redeploy via `workflow_dispatch` do deploy; fechar a issue de uptime só com 200 confirmado.

## Pós-incidente

Registrar linha do tempo, causa raiz e controle novo (baseline/checklist/CI) na mesma passada: gap encontrado vira item rastreado até zerar, sem exceção silenciosa. Evidência amarrada ao SHA corrigido: CI verde no HEAD novo + site conferido ao vivo.

## Comunicacao de incidente com dado pessoal (ESP-13, 2026-12-23)

Criterio do catalogo inserido em 2026-12-22. Fonte: LGPD, Lei
13.709/2018, artigo 48, e Resolucao CD/ANPD 15/2024.

1. Ao conhecer incidente de seguranca, avaliar na mesma passada se ha
   dado pessoal envolvido e risco ou dano relevante aos titulares.
   Neste produto: incidentes publicos agregados; nenhum dado pessoal coletado pela pagina.
2. Se o criterio legal se aplicar, comunicar a ANPD e os titulares em
   ate tres dias uteis do conhecimento, com a natureza dos dados, os
   titulares afetados, as medidas adotadas e o canal de contato;
   complemento fundamentado entra depois, sem esperar o fechamento.
3. Registrar todo incidente, comunicado ou nao, com data, avaliacao,
   decisao e prova, e guardar o registro por no minimo cinco anos.
4. Sem dado pessoal envolvido, o registro declara isso com a prova da
   avaliacao, em vez de silenciar o incidente.
