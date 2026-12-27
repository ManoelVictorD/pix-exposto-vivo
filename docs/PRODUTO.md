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

## ESP-01 Produto: práticas vigentes (passada de 27/12/2026)

Registro de produto sem número inventado: hipótese aparece como hipótese, sem amostra, usuário ou métrica afirmada. Medição é local quando existir, sem telemetria de terceiros.

### Feature toggles com ciclo de vida

Fonte: Hodgson e Fowler, Feature Toggles. Todo toggle admitido tem tipo, dono, prazo ou condição de remoção e teste nos dois estados; experimento só liga com hipótese e métrica de guarda registradas antes.

N/A nomeado: feature toggles de experimento ou lançamento não se aplicam porque a superfície é painel público de leitura sobre recorte versionado, sem servidor de conta e sem variação por usuário. Variação legítima aqui é o filtro por métrica, natureza e situação do aviso, escolhido pela pessoa à vista, nunca experimento escondido sobre número de incidente. Se um dia houver servidor ou experimento, o toggle nasce com tipo, dono, remoção e teste nos dois estados, e nunca sobre a regra de não somar grandezas incompatíveis.

### Árvore de oportunidade e solução (OST)

North Star (definição registrada, sem telemetria afirmada): incidentes de dados ligados a chaves Pix lidos de forma comparável, com órgão, período, campos, pessoas e dias até o aviso, sem somar grandezas incompatíveis e com fonte e data em cada número. Definição registrada sem telemetria coletada hoje; medição local quando existir, como hipótese de instrumentação futura, sem inventar dado.

Oportunidades a partir da dor real:
- cada incidente vira nota isolada e ninguém compara órgão, período e prazo de aviso
- chaves somadas com pessoas inflam o total e enganam quem cita
- campo não publicado vira zero na leitura apressada
- aviso público meses depois do corte passa sem ninguém medir o atraso

Soluções comparadas:

| Solução | Decisão | Motivo |
|---|---|---|
| painel comparável com métrica separada e soma que se recusa a enganar | adotada | comparação honesta com recusa em código, não em texto de aviso |
| total único somando chaves, pessoas e cadastros | descartada | grandeza incompatível somada é número inventado |
| estimar campo não publicado para completar a tabela | descartada | não publicado nunca vira zero nem estimativa disfarçada |
| consultar chave individual para saber se foi exposta | descartada | o painel compara incidentes, não expõe dado de pessoa |

Hipótese e teste de suposição com limiar antes de construir: dias até o aviso calculados por código fazem o atraso de comunicação virar o centro da leitura. Teste: filtrar os incidentes do recorte e nomear o maior atraso com órgão e datas; limiar hipotético de responder sem abrir nota externa. Sem amostra coletada.

### Kano (hipótese, sem amostra)

Classificação hipotética nas classes obrigatória, desempenho, atrativa, indiferente e reversa, sem questionário aplicado e sem coeficiente inventado. Regra de decisão: obrigatória incompleta reprova lançamento; indiferente e reversa só permanecem ou são recusadas com a justificativa registrada.

| Funcionalidade | Classe Kano | Justificativa |
|---|---|---|
| soma só dentro da mesma métrica e com valores exatos | obrigatória | é a recusa testada que sustenta o painel |
| não publicado aparece como não publicado, nunca como zero | obrigatória | zero inventado apaga o que a fonte não divulgou |
| dias até o aviso calculados das duas datas publicadas | desempenho | quanto mais visível o atraso, mais comparável o incidente |
| filtros por métrica, natureza e situação do aviso | desempenho | recorte certo sem misturar grandeza |
| escala logarítmica no detalhe com número exato escrito | atrativa | incidente pequeno continua visível ao lado do gigante |
| consulta local por órgão e data colada em CSV | atrativa | leitura da própria data sem sair da página |
| tema visual do painel | indiferente | não muda número nem prazo; justificativa registrada |
| exportar o gráfico em imagem | indiferente | CSV e resumo copiável resolvem; mantida só se custo baixo |
| somar chaves com pessoas num total único | reversa | infla o total e engana a citação; recusada |
| afirmar que o recorte é a lista completa do registro oficial | reversa | recorte declarado não é lista completa; recusada |

### CD3: custo de atraso dividido pela duração

Custo de atraso por semana em ordem de grandeza declarada como estimativa de produto deste repo, unidade relativa própria, sem dado financeiro medido e sem padrão numérico reaproveitado de outro repo. Duração até resultado utilizável em semanas, também estimada. Fila ordenada da maior para a menor razão; dependência obrigatória e item de data fixa não são substituídos pela razão.

| Item candidato | Custo de atraso por semana (estimativa) | Duração até utilizável (semanas, estimativa) | CD3 |
|---|---:|---:|---:|
| entrada de incidente novo com conferência de fonte guiada | 12 | 1 | 12,00 |
| leitura de atraso de aviso agrupada por órgão | 9 | 1,5 | 6,00 |
| resumo copiável com fonte e data de cada número | 5,5 | 1 | 5,50 |
| comparação lado a lado do mesmo incidente em duas grandezas | 7 | 1,5 | 4,67 |
| linha do tempo com marco novo do recorte | 4 | 2 | 2,00 |

### Pré-mortem

Premissa: daqui a um ano o produto fracassou de forma espetacular e pública. Causas plausíveis específicas, cada uma convertida em mitigação, sinal de alerta precoce ou decisão registrada, com dono:

- Causa: incidente novo sai e o recorte envelhece em silêncio. Resposta: sinal precoce: data do recorte declarada na tela; decisão: entrada nova entra antes de qualquer feature; dono: mantenedor.
- Causa: leitor cita o total do filtro sem a métrica. Resposta: mitigação: métrica nomeada junto de todo total exibido; dono: mantenedor.
- Causa: valor aproximado entra em soma exata numa atualização. Resposta: sinal precoce: validação que reprova soma com aproximado; decisão: aproximado nunca soma; dono: mantenedor.
- Causa: órgão corrige o número e o painel mantém o antigo. Resposta: mitigação: fonte e data por registro, correção entra versionada; dono: mantenedor.
- Causa: consulta local é lida como confirmação de exposição pessoal. Resposta: mitigação: leitura declarada como período publicado, sem dado de pessoa; dono: mantenedor.

### Mapeamento de suposições

Cada crença classificada em desejabilidade, viabilidade ou factibilidade e posicionada por importância e evidência observável. O quadrante importante e sem evidência é testado primeiro pelo teste mais barato nomeado; opinião sem observação conta como ausência de evidência.

| Suposição | Tipo | Importância | Evidência | Teste mais barato do quadrante importante sem evidência | Decisão registrada |
|---|---|---|---|---|---|
| quem lê quer comparar atraso e grandeza, não só o maior número | desejabilidade | alta | baixa | filtrar o recorte e nomear o maior atraso sem nota externa | perseverar se o atraso for nomeado; pivotar a abertura se só o total importar |
| dezesseis registros de doze incidentes sustentam a comparação declarada | viabilidade | alta | média | perguntas fictícias de comparação contra o recorte | ampliar o recorte onde a pergunta ficar sem resposta |
| entrada de incidente novo cabe em passada curta e conferida | factibilidade | média | média | cadastrar incidente fictício guiado e registrar o atrito | pivotar o guia se a conferência travar |
| recusa de soma incompatível é entendida como proteção, não defeito | desejabilidade | alta | baixa | tentar somar chaves com pessoas e ler a recusa | reescrever a recusa se ela parecer erro |
| escala logarítmica com número exato não confunde a leitura | viabilidade | média | baixa | comparar incidente pequeno e gigante no detalhe | ajustar o detalhe onde a leitura travar |
| CSV local basta para a consulta por órgão e data | factibilidade | baixa | média | colar órgão e data de exemplo e ler o resultado | perseverar se a leitura fechar sem sair da página |

### Mapa de impacto

Objetivo mensurável no centro, atores que podem ajudar ou bloquear, impacto como mudança de comportamento observável, entregável ligado a impacto nomeado e suposição testável, sem entrega órfã. Fonte: Gojko Adzic, Impact Mapping. Replanejamento registrado quando o impacto for atingido ou a entrega não mover o comportamento.

Objetivo: incidentes de dados ligados a chaves Pix lidos de forma comparável, com órgão, período, campos, pessoas e dias até o aviso, sem somar grandezas incompatíveis e com fonte e data em cada número.

| Ator | Impacto (comportamento observável) | Entregável | Suposição testável |
|---|---|---|---|
| jornalista e pesquisador | citam incidente com métrica, fonte e data nomeadas | resumo copiável com fonte por número | a citação carrega métrica e fonte juntas |
| pessoa atingida | entende período de acesso e prazo do aviso sem expor dado próprio | consulta local por órgão e data | a leitura do exemplo fecha sem dado pessoal |
| órgão que comunica incidente | vê o próprio atraso comparado ao dos demais | dias até o aviso por incidente | o atraso nomeado muda a conversa no exemplo |
| mantenedor | cadastra incidente só com fonte, data e grandeza separada | entrada guiada com conferência | registro novo entra testado e datado |

### Teste de porta falsa

Fonte: Testing Business Ideas, seção Fake Door. Protocolo registrado antes de qualquer exposição, sem resultado inventado: a porta ainda não foi exposta, nenhum clique, pedido ou amostra é afirmado aqui.

- Funcionalidade candidata: aviso de incidente novo no recorte, ainda não construído.
- Ponto de entrada e aviso honesto: ponto de entrada honesto no painel dizendo que o aviso está em estudo, com pedido de aviso opcional e sem prometer cobertura completa do registro oficial. O clique leva a aviso de que ainda não existe, sem cobrar por algo inexistente.
- Hipótese registrada antes: hipótese: quem acompanha o tema quer saber quando o recorte ganhar incidente novo.
- Limiar de decisão definido antes da exposição: limiar definido antes da exposição: construir só se pelo menos 1 em cada 7 visitas expostas pedir aviso na janela registrada, hipótese declarada sem tráfego medido hoje.
- Registro do resultado: campo a preencher ao fim da janela com expostos, cliques e pedidos de aviso contados localmente, decisão de construir ou não construir e data da decisão; enquanto a janela não rodar, o resultado é declarado como não executado.
- Retirada do artefato: a porta é retirada ao fim da janela registrada, qualquer que seja o resultado, e só volta como funcionalidade construída se o limiar prévio for atingido; dono da retirada: mantenedor.
