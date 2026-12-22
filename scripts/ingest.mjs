// ingest.mjs: valida CSV de consultas do usuário (orgao;data),
// cruza com o recorte de incidentes e grava JSON local.
// Uso: node scripts/ingest.mjs caminho/consultas.csv [saida.json]
import { closeSync, fstatSync, openSync, readFileSync, writeFileSync } from "node:fs";
import { MAX_BYTES_CSV, analisarCsvConsultas } from "../src/pipeline.mjs";

const [entrada, saida = "data/consultas-importadas.json"] = process.argv.slice(2);
if (!entrada) {
  console.error("Uso: node scripts/ingest.mjs caminho/consultas.csv [saida.json]");
  process.exit(2);
}
const fd = openSync(entrada, "r");
let conteudo;
try {
  if (fstatSync(fd).size > MAX_BYTES_CSV) {
    console.error("Ingestão recusada: arquivo acima do teto de 1 MB.");
    process.exit(1);
  }
  conteudo = readFileSync(fd, "utf8");
} finally {
  closeSync(fd);
}
const { linhas, rejeitadas, erro, comPeriodo } = analisarCsvConsultas(conteudo);
if (erro) {
  console.error(`Ingestão recusada: ${erro}`);
  process.exit(1);
}
writeFileSync(saida, JSON.stringify(linhas, null, 2) + "\n", "utf8");
console.log(`${linhas.length} consultas cruzadas gravadas em ${saida} (${comPeriodo} dentro de período ou dia de aviso publicado); ${rejeitadas.length} linhas rejeitadas.`);
for (const r of rejeitadas.slice(0, 20)) console.log(`  linha ${r.numero}: ${r.motivo}`);
