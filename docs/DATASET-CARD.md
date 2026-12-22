# Dataset card

Conjunto: 16 registros de 12 incidentes com dados ligados a chaves
Pix, de 2021 a dezembro de 2026, com órgão, sistema, natureza,
métrica (chaves, pessoas ou cadastros), valor, período de acesso,
campos expostos, aviso público, nota, fonte e data.

Fontes: Banco Central do Brasil (comunicados de ocorrência e
registro público de incidentes, incluindo o total de cerca de 47,9
milhões de chaves desde 2020 divulgado em março de 2026), CNJ
(23/07/2025), MP-GO (março de 2026), Secretaria do Tesouro Nacional
(13/11/2026) e Banco Central e MPPR (16/12/2026). Coleta manual
versionada em `src/data.mjs` em 22/12/2026, com validade de revisão
de 30 dias.

Limites: recorte declarado, não a lista completa do registro.
Chaves, pessoas e cadastros são grandezas diferentes e nunca são
somadas. Valor aproximado na fonte é marcado e não entra em soma
exata. Período, campos ou aviso não publicados entram como `null`
ou lista vazia declarada, nunca como zero. O total de 47,9 milhões
conta casos, não chaves únicas.

Licença dos dados derivados: MIT, com citação das fontes acima.
Nenhum dado pessoal de vítima faz parte do conjunto.
