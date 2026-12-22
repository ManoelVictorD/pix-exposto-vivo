# Sessão exploratória charter: 22/12/2026

Sessão executada em 22/12/2026 para fechar a camada exploratória da
matriz de testes (`docs/MATRIZ-TESTES.md`). Método: três charters com
missão, áreas e sondas executáveis; cada sonda virou teste permanente
em `tests/matriz-camadas.test.js`, para a exploração não depender de
memória. Limite honesto: sessão conduzida por automação e leitura do
código, sem participante externo; usabilidade com usuário real segue
fora desta evidência e está nomeada assim na matriz.

## Charter 1: entrada hostil no cruzamento local

Missão: tentar quebrar o importador de CSV e a busca com entrada de
atacante. Áreas: `src/pipeline.mjs`, `src/analytics.mjs`, exportação.

Sondas executadas: script como órgão, coluna extra, data inexistente
(30/02), fórmula de planilha com prefixos `=`, `+`, `-` e `@` no CSV
exportado, marcação e metacaracteres na busca, CSV no teto de 2.000
linhas e acima dos tetos de linhas e de bytes.

Resultado: linha hostil é rejeitada com motivo, nunca vira item;
fórmula sai neutralizada com apóstrofo; busca hostil retorna vazio sem
exceção; teto recusa sem processar. Testes: blocos pentest, estresse
e caos de `tests/matriz-camadas.test.js`.

## Charter 2: recorte que não pode mentir

Missão: tentar fazer o painel somar grandezas incompatíveis, exibir
zero no lugar de não publicado ou aceitar registro sem fonte. Áreas:
`src/data.mjs`, `src/analytics.mjs`, resumo e CSV de saída.

Sondas executadas: soma de chaves com pessoas, valor nulo formatado,
registro corrompido (valor zero, fonte vazia, aviso antes do acesso),
contagem por grandeza, dias até o aviso do caso MP-PR, determinismo
do CSV e do resumo contra snapshot versionado.

Resultado: soma incompatível é recusada por exceção nomeada; não
publicado aparece como texto, nunca zero; validação aponta o registro
corrompido; resumo idêntico ao snapshot aprovado em
`tests/snapshots/resumo-recorte.txt`. Testes: blocos aceitação,
snapshot e caos.

## Charter 3: casca offline e leitura em tela pequena

Missão: conferir se a casca PWA se comporta sem rede e se a leitura
em celular mantém alvo de toque, rótulo e ordem. Áreas: `sw.js`,
`manifest.webmanifest`, `index.html`, `styles.css`,
`elevacao-a11y.css`, baselines visuais.

Sondas executadas: service worker rodado em ambiente simulado
(install com precache, activate apagando cache velho, fetch ignorando
não-GET, cross-origin e rota de API), manifesto e ícones em disco,
alvo de 44px, breakpoint móvel, movimento reduzido, um único `h1`,
link de pular, botão sem texto e controle sem rótulo.

Resultado: casca faz precache e limpa versão velha; requisição fora
do escopo não é interceptada; controles têm nome acessível. Testes:
blocos offline/PWA, dispositivo emulado, componente e usabilidade
heurística.

## Achados

Nenhum defeito novo encontrado nas sondas acima: o comportamento
observado já era o comportamento correto, e agora está travado por
teste permanente no CI de push. Achado de documentação corrigido na
mesma passada: a matriz de testes carregava números do nascimento
anteriores ao HEAD final (testes, coverage, mutação e performance
divergiam do medido); os valores foram atualizados para os medidos.
