# Testes adversariais

- Soma enganosa: `somarCompativeis` recusa chaves com pessoas ou
  cadastros, valor aproximado, lista vazia e valor não publicado;
  fuzz de soma nunca mistura grandezas em silêncio.
- Prazo inventado: sem as duas datas publicadas, `diasAteAviso`
  devolve `null` e a interface declara que não calcula.
- CSV hostil: fórmula em célula exportada é neutralizada; CSV do
  visitante acima dos tetos, com data inexistente, órgão fora do
  recorte ou linha repetida é rejeitado por linha com motivo.
- Busca e filtro com entrada estranha: fuzz de filtro só devolve
  subconjunto válido ou `RangeError` nomeado.
- XSS: interface só com `textContent` e `createElement`, CSP com
  `connect-src 'none'` e console zero no carregamento e na
  interação.
- Servidor local: host externo, origem externa, symlink para fora e
  irmão com mesmo prefixo de caminho são recusados.
