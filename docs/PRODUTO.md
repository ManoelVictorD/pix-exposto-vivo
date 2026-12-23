# Produto: Pix Exposto Vivo

Painel comparável dos incidentes com dados ligados a chaves Pix.
Cerca de 47,9 milhões de chaves foram expostas desde 2020 e 97,9%
saíram de um único sistema do Estado, o Sisbajud do CNJ. Em
dezembro de 2026, o MP do Paraná comunicou 530 pessoas atingidas,
acesso de 25 dias com credencial legítima e aviso público 110 dias
após o corte. Cada caso vira nota isolada do Banco Central ou do
órgão, sem comparação de órgão, campo exposto e tempo até o aviso.

## Dor

Jornalista, DPO, gestor público e quem precisa entender se o
vazamento de chave Pix é exceção ou padrão decide onde apertar o
controle de consulta sem saber onde ele se repete. A busca por
"vazamentos chaves Pix órgão público histórico" devolve manchete do
caso da semana e registro oficial sem visualização, misturando
chaves com pessoas e cadastro com identificador.

## O que entrega

- 16 registros de 12 incidentes por órgão, sistema, natureza,
  período de acesso, campos expostos, aviso público e dias até o
  aviso calculados, com fonte e data em cada número (11 em chaves,
  3 em pessoas, 2 em cadastros).
- O mesmo incidente em grandezas diferentes lado a lado, sem fundir.
- Soma do filtro só na mesma métrica e com valor exato; aproximado
  e mistura de grandezas recusados por código testado.
- Não publicado nunca vira zero: período, campos ou aviso sem data
  aparecem como não publicado no recorte.
- Linha do tempo com oito marcos, filtros, busca sem acento,
  detalhe com escala logarítmica, registros por natureza em gráfico
  e lista acessível, exportação CSV, copiar resumo, CSV local
  `orgao;data` defensivo (tetos de 1 MB e 2.000 linhas) e checklist
  de proteção contra golpe com dado cadastral vazado.

## Para quem

Quem responde "é exceção ou padrão, onde se repete e quanto tempo
levou para avisar" com número conferível, em vez de repetir a
manchete do caso da semana.

## Limites honestos

Recorte declarado de 22/12/2026 com 16 registros de número
publicado, não a lista completa do registro do Banco Central.
Valores com "cerca de" na fonte entram marcados como aproximados.
Dado cadastral exposto não movimenta dinheiro nem abre a conta,
segundo o Banco Central; o risco é o golpe convincente. Consulta de
exposição só pelo canal oficial do órgão atingido.

## Jobs, métricas, árvore e Kano

Jobs-to-be-done (JTBD): quando sai a manchete de mais um vazamento ligado a chave Pix, quero comparar órgão, sistema, campo exposto e dias até o aviso com fonte e data, para decidir se é exceção ou padrão e onde apertar o controle.

Métrica North Star: consultas em que a pessoa compara incidentes na mesma grandeza e sai com a repetição por órgão e o tempo até o aviso conferidos na fonte.

Métrica de guarda: nenhum número sem fonte e data, grandezas diferentes nunca somadas e não publicado nunca vira zero.

Árvore de oportunidade e solução (OST): resultado desejado é decidir com número conferível onde o controle de consulta falha de forma repetida. Oportunidades: casos isolados sem comparação, grandezas misturadas na manchete e aviso público tardio sem medida. Soluções entregues: 16 registros comparáveis por órgão e natureza, soma só na mesma métrica exata, linha do tempo e exportação CSV. Experimento de validação: responder com o painel, em minutos, qual órgão se repete e quanto levou para avisar, conferindo cada número na fonte citada.

Classificação de Kano (hipótese, sem amostra): hipótese sem amostra coletada, a validar com quem usa: básico, fonte e data em cada número; desempenho, filtro e soma sem misturar grandezas; encantamento, copiar resumo pronto para a matéria ou o relatório. Nenhuma telemetria é coletada, então a classificação não é medição.

### Tabela de Kano nas cinco classes

O parágrafo acima resume três itens; a tabela abaixo completa a
classificação nas cinco classes da baseline A158. A segunda classe
é chamada aqui de Unidimensional, sinônimo de Desempenho, nome usado
na A158 e no grupo A desta passada. Origem declarada: hipótese a
partir das funcionalidades reais documentadas no README e neste
arquivo, sem amostra de leitores, sem telemetria e sem nenhum
coeficiente de satisfação ou de insatisfação inventado. Regra de
lançamento: funcionalidade Obrigatória incompleta reprova o
lançamento. Item Indiferente ou Reversa não entra no produto sem
justificativa registrada.

| Funcionalidade | Classe | Justificativa |
|---|---|---|
| Fonte e data em cada número, com recorte declarado e valor aproximado marcado como aproximado | Obrigatória | Sem procedência por número, o painel vira outra manchete sem conferência, justamente a dor que ele existe para resolver. |
| Soma do filtro só na mesma métrica e com valor exato, com recusa testada de mistura de grandezas | Obrigatória | Somar chaves com pessoas ou cadastro com identificador produziria o total enganoso que a métrica de guarda proíbe. |
| Não publicado nunca vira zero em período, campos expostos ou data de aviso | Obrigatória | Transformar silêncio da fonte em zero esconderia lacuna de divulgação e falsearia a comparação entre órgãos. |
| Filtros por métrica, natureza e situação do aviso, com busca tolerante a acento | Unidimensional | Quanto mais preciso o recorte, mais direta a resposta sobre onde o caso se repete; filtro fraco devolve a lista inteira para garimpar. |
| Dias até o aviso público calculados por código quando as duas datas foram publicadas | Unidimensional | O valor cresce com a cobertura de datas publicadas; sem as duas datas, o painel não calcula prazo em vez de estimar. |
| Copiar resumo pronto para a matéria ou para o relatório | Atrativa | Quem compara espera ler a tela; sair com texto conferível colável economiza a transcrição manual dos números. |
| CSV local no formato orgao;data lido só no navegador, com tetos defensivos de tamanho e de linhas | Atrativa | Permite cruzar a própria lista de datas com os períodos publicados sem enviar arquivo a servidor nenhum. |
| Gráfico de registros por natureza ao lado da lista acessível com os mesmos registros | Indiferente | Quem lê a lista acessível já tem o dado completo; o gráfico é outra leitura do mesmo conjunto, não informação nova. |
| Checklist de proteção contra golpe com dado cadastral vazado | Indiferente | É orientação adjacente útil, mas não muda a comparação de incidentes, que é o trabalho central do painel. |
| Consulta individual por chave Pix ou CPF para saber se a pessoa foi atingida | Reversa | Coletaria justamente o dado sensível que vazou e usurparia o canal oficial do órgão atingido; a consulta de exposição é só pelo canal oficial. |
