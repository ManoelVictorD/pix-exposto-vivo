// axe-check.mjs: acessibilidade real (axe-core) no navegador, sobre a
// página servida localmente, nos TRÊS viewports (desktop, tablet,
// celular). Falha com violação critical/serious; violações menores são
// listadas, nunca escondidas. Os três tamanhos são obrigatórios:
// região rolável sem foco de teclado (scrollable-region-focusable,
// serious) só aparece onde a tabela não cabe: gate só em desktop
// aprovou o defeito que a auditoria cética de 18/12/2026 achou no
// celular.
// Uso: node scripts/axe-check.mjs [--url http://127.0.0.1:4173/]
import { readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { abrirNavegador } from "./navegador.mjs";

const url = process.argv.includes("--url")
  ? process.argv[process.argv.indexOf("--url") + 1]
  : "http://127.0.0.1:4173/";
const raiz = join(dirname(fileURLToPath(import.meta.url)), "..");
const axeFonte = readFileSync(join(raiz, "node_modules", "axe-core", "axe.min.js"), "utf8");

const VIEWPORTS = [
  { nome: "desktop", width: 1440, height: 900 },
  { nome: "tablet", width: 768, height: 1024 },
  { nome: "celular", width: 390, height: 844 },
];

const browser = await abrirNavegador();
let totalGraves = 0;
let totalMenores = 0;
try {
  for (const vp of VIEWPORTS) {
    const page = await browser.newPage({
      viewport: { width: vp.width, height: vp.height },
    });
    await page.goto(url, { waitUntil: "networkidle", timeout: 30000 });
    await page.waitForSelector("#kpis .kpi", { timeout: 30000 });
    // Via CDP (evaluate), não <script> inline: a CSP script-src 'self'
    // da página bloquearia a injeção: e deve continuar bloqueando.
    await page.evaluate(axeFonte);
    const resultado = await page.evaluate(async () => window.axe.run(document));
    const graves = resultado.violations.filter(
      (v) => ["critical", "serious"].includes(v.impact));
    totalGraves += graves.length;
    totalMenores += resultado.violations.length - graves.length;
    for (const v of resultado.violations) {
      console.log(
        `axe ${vp.nome} [${v.impact}] ${v.id}: ${v.help} (${v.nodes.length} nó(s))`);
      for (const no of v.nodes.slice(0, 5)) {
        console.log(`  nó: ${no.target.join(" ")} :: ${String(no.html).slice(0, 160)}`);
      }
    }
    console.log(
      `axe ${vp.nome}: ${graves.length} critical/serious, ` +
      `${resultado.violations.length - graves.length} menor(es).`);
    await page.close();
  }
  if (totalGraves) {
    console.error(`FALHA axe: ${totalGraves} violação(ões) critical/serious.`);
    process.exit(1);
  }
  console.log(
    `OK axe: 0 violações critical/serious nos 3 viewports ` +
    `(${totalMenores} menor(es) registrada(s)).`);
} finally {
  await browser.close();
}
