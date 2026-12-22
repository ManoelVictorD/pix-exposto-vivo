# Design: Pix Exposto Vivo

Identidade própria, distinta dos dashboards anteriores e do modelo:
**dossiê forense em papel**. Capa de processo com margem de registro
vertical, ficha do caso mais recente com varredura de prova em CSS
(com `prefers-reduced-motion` respeitado), carimbo girado com a data
do aviso, índice colado no topo e tabelas de prova com borda
tracejada. Nada de painel noturno, split-flap ou sinalização do
modelo: estrutura, layout e tipografia mudaram de verdade, não só
a cor.

## Tokens versionados

| Token | Valor | Uso |
|---|---|---|
| `--papel` | `#f6f1e7` | fundo de papel do dossiê |
| `--papel-claro` | `#fffdf6` | ficha, tabela e cartões de prova |
| `--tinta` | `#201a17` | texto principal e bordas fortes |
| `--tinta-suave` | `#4a4038` | texto secundário |
| `--vermelho` | `#9b2226` | carimbo, alerta e caso recente |
| `--azul` | `#1d4e89` | caneta de anotação, links e foco |
| `--verde` | `#2f5d3a` | natureza executivo e confirmação |
| `--linha` | `#c9bda6` | bordas tracejadas de prova |

Tipografia do sistema, sem fonte externa: título serifado de capa
de processo (`Georgia` e equivalentes), texto em `Segoe UI`/system-ui
e números em monoespacada de ficha (`Consolas`/`SF Mono`). Contraste
WCAG AA conferido pelo gate axe nos três viewports.

## Referências criativas (baseline A140 a A147, regras 65 a 67)

Consultadas antes de codar: Henry Desroches, Ines Cherif, Bruno
Arizio, Luis Bizarro, David Heckhoff, ITom, Naresh Khatri, Jay
Perry, GSAP ScrollTrigger, Lenis, Three.js, OGL e as skills oil-ui,
superdesign-skill, ui-craft e designtaste. Decisões:

| Decisão | Referência | Adotado, adaptado ou rejeitado |
|---|---|---|
| Identidade | Dossiês forenses, fichas de caso e carimbos de protocolo, na linha de identidade forte de Bruno Arizio e David Heckhoff | Adaptado: objeto assinatura é a ficha do caso com carimbo, coerente com BI de incidentes |
| Layout | Grade editorial densa de Ines Cherif e Luis Bizarro | Adaptado: capa de processo com margem de registro, ficha do caso e índice colado |
| Movimento | GSAP ScrollTrigger e Lenis como régua de suavidade | Adaptado sem biblioteca: varredura de prova e barras que crescem em CSS com movimento reduzido; rejeitado scroll hijacking por acessibilidade e orçamento |
| Tipografia | Monoespacada de ficha como voz de dado, referência Jay Perry | Adotado: código, valor e período em monoespacada |
| 3D | Three.js e OGL | Rejeitado neste tipo: dashboard de decisão pede leitura rápida; WebGL custaria performance de celular sem servir à dor |
| Anti-referências | Dashboard genérico de cards recolordidos, identidade do repo modelo, paleta Armadaine, gradiente roxo de IA, travessão visível | Rejeitados e travados por teste de identidade e varredura de sinais |

Licenças: nenhuma referência sem licença foi copiada; código, texto
e ícones são próprios, fontes são do sistema e as bibliotecas de
desenvolvimento têm licença registrada no lockfile. A skill interna
de design manda sobre as externas.

## Stack justificada (A149)

Alternativas comparadas: Astro ou Vite com GSAP/Lenis dariam build e
animações ricas, mas este painel é uma página de dados versionados
sem rota, sem estado de servidor e com orçamento de celular apertado.
HTML, CSS e JavaScript puros em módulos são a escolha certa aqui
porque o gate de performance mede bytes reais, o conteúdo funciona
sem JavaScript nos KPIs estáticos e não há bundler para auditar.
Não é teto criativo: a varredura de prova, a ficha com carimbo e a identidade
são autorais em CSS. Orçamento declarado: LCP até 2,5 s, CLS até
0,1, INP até 200 ms em celular intermediário; JavaScript inicial até
200 KB gzip, CSS até 50 KB gzip, fontes do sistema (0 KB), imagem
principal nenhuma (ícones pequenos). Degrada sem JavaScript, sem
WebGL (não há WebGL), com movimento reduzido e economia de dados.

## Responsividade e alinhamento (A149, A150)

Matriz de larguras 320, 390, 430, 768, 1024, 1280, 1440 e 1920 px,
mais paisagem de celular e tablet: rolagem até o fim, zero rolagem
horizontal, alvo de toque de pelo menos 44 por 44 px, nenhuma ação
essencial em hover, margens pareadas e texto dentro da caixa. O gate
visual executável cobre 1440, 768 e 390 com baseline versionada,
axe e console zero; as demais larguras são conferidas no nascimento
com capturas olhadas e registro no relatório do lote.

## Estados e dados extremos

Carregando com skeleton e `aria-busy`, vazio com próxima ação, erro
com recuperação, sucesso, desabilitado, hover, focus e active.
Busca sem resultado, CSV hostil e valor extremo não quebram o
layout: tabela rola na própria região focável por teclado.
