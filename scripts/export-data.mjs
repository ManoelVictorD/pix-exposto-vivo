// export-data.mjs: gera data/ a partir de src/ (fonte única):
// contexto oficial do recorte, CSV dos incidentes, resumo e modelo CSV.
import { writeFileSync, mkdirSync } from "node:fs";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";
import {
  gerarCsvIncidentes, gerarResumoTexto, validarIncidentes, validarKpis,
  validarMarcos,
} from "../src/analytics.mjs";
import { AVISO, FRESCOR, INCIDENTES, KPIS, MARCOS } from "../src/data.mjs";

const problemas = [
  ...validarKpis(KPIS), ...validarIncidentes(INCIDENTES),
  ...validarMarcos(MARCOS),
];
if (problemas.length) {
  console.error("Dados inválidos:\n" + problemas.join("\n"));
  process.exit(1);
}
const raiz = join(dirname(fileURLToPath(import.meta.url)), "..");
mkdirSync(join(raiz, "data"), { recursive: true });
const contexto = { frescor: FRESCOR, kpis: KPIS, incidentes: INCIDENTES, marcos: MARCOS };
writeFileSync(join(raiz, "data", "contexto-oficial.json"),
  JSON.stringify(contexto, null, 2) + "\n", "utf8");
writeFileSync(join(raiz, "data", "incidentes.csv"),
  gerarCsvIncidentes(INCIDENTES, "chaves"), "utf8");
writeFileSync(join(raiz, "data", "incidentes-pessoas.csv"),
  gerarCsvIncidentes(INCIDENTES.filter((d) => d.metrica === "pessoas"), "pessoas"), "utf8");
writeFileSync(join(raiz, "data", "resumo-recorte.txt"),
  gerarResumoTexto(INCIDENTES, AVISO, "chaves") + "\n", "utf8");
const modelo = [
  "orgao;data",
  "MP-PR;2026-08-10",
  "CNJ;21/07/2025",
  "TESOURO;2026-11-12",
].join("\n") + "\n";
writeFileSync(join(raiz, "data", "modelo-consultas.csv"), modelo, "utf8");
console.log("data/contexto-oficial.json, data/incidentes.csv, data/incidentes-pessoas.csv, data/resumo-recorte.txt e data/modelo-consultas.csv gerados.");
