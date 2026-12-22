# Dicionário de dados

Fonte única em `src/data.mjs`, gerando `data/` por
`scripts/export-data.mjs`. Fontes: Banco Central e órgãos atingidos,
comunicados de 2021 a 16/12/2026, recorte coletado em 22/12/2026.

| Campo | Tipo | Significado |
|---|---|---|
| `id` | texto | Identificador único do registro, ex.: `mppr-pessoas` |
| `codigo` | texto | Código curto do órgão, ex.: `CNJ`, `MP-PR`, `TESOURO` |
| `orgao` | texto | Nome do órgão ou instituição atingida |
| `sistema` | texto | Sistema onde o acesso aconteceu |
| `natureza` | enum | `judiciario`, `ministerio-publico`, `executivo`, `seguranca-publica`, `banco` ou `pagamento` |
| `metrica` | enum | `chaves`, `pessoas` ou `cadastros`; as três nunca se somam |
| `valor` | número ou `null` | Valor publicado; `null` é não publicado, nunca zero |
| `aproximado` | booleano | Verdadeiro quando a fonte diz "cerca de" ou "no mínimo" |
| `acessoInicio`/`acessoFim` | data ISO ou `null` | Janela de acesso publicada |
| `periodoRotulo` | texto | Período como a fonte divulga |
| `avisoISO`/`avisoRotulo` | data ISO ou `null`/texto | Aviso público; sem data, prazo não é calculado |
| `campos` | lista | Campos expostos publicados; vazia é não publicado no recorte |
| `nota` | texto | Leitura do caso sem inventar causa nem número |
| `fonte`/`dataFonte` | texto | Fonte e data de cada número |
