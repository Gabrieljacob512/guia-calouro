import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, "..");

const HTML_FILES = [
  "index.html",
  "campus-ii.html",
  "vida-academica.html",
  "aulas-online.html",
  "nupe.html",
  "nais-inclusao.html",
  "beneficios.html",
  "assistencia-estudantil.html",
  "pos-graduacao.html",
  "portais-e-contatos.html",
  "404.html",
];

const JSON_FILES = [
  "assets/data/calendario-editais.json",
  "assets/data/departamentos.json",
  "assets/data/beneficios.json",
  "assets/data/pos-graduacao.json",
  "assets/data/assistencia-estudantil.json",
  "assets/data/portais-oficiais.json",
];

const BUDGET_MAX_BYTES = 265 * 1024;
let errors = 0;

function fail(msg) {
  console.error("ERRO:", msg);
  errors += 1;
}

function walkFiles(dir) {
  if (!fs.existsSync(dir)) return [];
  const out = [];
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) out.push(...walkFiles(full));
    else out.push(full);
  }
  return out;
}

// 1. Verificar 100% .webp em assets/img/
const imgFiles = walkFiles(path.join(ROOT, "assets/img"));
if (!imgFiles.length) fail("Nenhuma imagem encontrada em assets/img/");
for (const file of imgFiles) {
  if (!file.endsWith(".webp")) {
    fail(`Arquivo não-WebP encontrado em assets/img/: ${path.relative(ROOT, file)}`);
  }
}

// 2. Validar schema mínimo dos JSONs SSOT
for (const rel of JSON_FILES) {
  const abs = path.join(ROOT, rel);
  if (!fs.existsSync(abs)) {
    fail(`JSON ausente: ${rel}`);
    continue;
  }
  try {
    const obj = JSON.parse(fs.readFileSync(abs, "utf8"));
    for (const k of ["reference_period", "verified_at", "source_url", "source_title"]) {
      if (!obj[k] || typeof obj[k] !== "string") {
        fail(`${rel} sem campo obrigatório de proveniência: ${k}`);
      }
    }
  } catch (err) {
    fail(`${rel} inválido: ${err.message}`);
  }
}

// 3. Tamanho das 3 fontes .woff2
const fontFiles = walkFiles(path.join(ROOT, "assets/fonts")).filter((f) => f.endsWith(".woff2"));
const fontsBytes = fontFiles.reduce((sum, f) => sum + fs.statSync(f).size, 0);
if (fontFiles.length !== 3) {
  fail(`Esperados 3 arquivos .woff2 em assets/fonts/, encontrados ${fontFiles.length}`);
}
if (fontsBytes > 65 * 1024) {
  fail(`Fontes .woff2 somam ${(fontsBytes / 1024).toFixed(1)} KB (teto: 65.0 KB)`);
}

// 4. Auditar cada um dos 11 HTMLs + Orçamento de Performance
console.log("\n=== Auditoria por Página (Orçamento Máximo <= 265 KB na 1ª Carga Fria) ===");
for (const file of HTML_FILES) {
  const abs = path.join(ROOT, file);
  if (!fs.existsSync(abs)) {
    fail(`Página ausente: ${file}`);
    continue;
  }
  const html = fs.readFileSync(abs, "utf8");
  const htmlBytes = fs.statSync(abs).size;

  if (!/<html[^>]*lang="pt-BR"/i.test(html)) fail(`${file}: falta lang="pt-BR" em <html>`);
  const h1Matches = html.match(/<h1[\s>]/gi) || [];
  if (h1Matches.length !== 1) fail(`${file}: esperava exatamente 1 <h1>, encontrados ${h1Matches.length}`);
  if (/type="module"/i.test(html)) fail(`${file}: proibido <script type="module"> por compatibilidade file://`);

  // Proibir vídeos e iframes de streaming
  if (/<video[\s>]/i.test(html) || /<source[^>]*video/i.test(html) || /<iframe[^>]*(youtube|youtu\.be|vimeo)/i.test(html)) {
    fail(`${file}: vídeo ou embed de streaming detectado (proibido)`);
  }

  // Termos proibidos e marcadores inacabados
  for (const rx of [/\bTBD\b/, /\bPLACEHOLDER\b/, /example\.com/i, /\bSGTI\b/, /\bSISAE\b/, /\bSECE\b/, /mapas\.uneb\.br/i]) {
    if (rx.test(html)) fail(`${file}: padrão proibido encontrado (${rx})`);
  }

  // Links genéricos e target="_blank" sem rel="noopener noreferrer"
  const anchorRegex = /<a\b([^>]*)>([\s\S]*?)<\/a>/gi;
  let am;
  while ((am = anchorRegex.exec(html)) !== null) {
    const attrs = am[1];
    const inner = am[2].replace(/<[^>]+>/g, "").trim().toLowerCase();
    if (inner === "clique aqui" || inner === "saiba mais") {
      fail(`${file}: texto genérico de link proibido ("${inner}")`);
    }
    if (/target\s*=\s*"_blank"/i.test(attrs)) {
      const relOk = /rel\s*=\s*"[^"]*noopener[^"]*noreferrer[^"]*"/i.test(attrs) ||
        /rel\s*=\s*"[^"]*noreferrer[^"]*noopener[^"]*"/i.test(attrs);
      if (!relOk) fail(`${file}: link target="_blank" sem rel="noopener noreferrer"`);
    }
  }

  // Imagens (WebP, width, height, alt e orçamento)
  const imgRegex = /<img\b([^>]*)>/gi;
  let im;
  let imgBytes = 0;
  while ((im = imgRegex.exec(html)) !== null) {
    const attrs = im[1];
    const srcM = attrs.match(/\bsrc\s*=\s*"([^"]+)"/i);
    if (!srcM) {
      fail(`${file}: <img> sem src`);
      continue;
    }
    const src = srcM[1];
    if (!src.endsWith(".webp")) fail(`${file}: <img> não-WebP (${src})`);
    const imgAbs = path.join(ROOT, src);
    if (!fs.existsSync(imgAbs)) fail(`${file}: imagem inexistente (${src})`);
    else imgBytes += fs.statSync(imgAbs).size;

    if (!/\bwidth\s*=\s*"\d+"/i.test(attrs)) fail(`${file}: <img> sem width explícito (${src})`);
    if (!/\bheight\s*=\s*"\d+"/i.test(attrs)) fail(`${file}: <img> sem height explícito (${src})`);
    if (!/\balt\s*=\s*"/i.test(attrs)) fail(`${file}: <img> sem atributo alt (${src})`);

    const srcsetM = attrs.match(/\bsrcset\s*=\s*"([^"]+)"/i);
    if (srcsetM) {
      for (const candidate of srcsetM[1].split(",")) {
        const part = candidate.trim().split(/\s+/)[0];
        if (!part.endsWith(".webp") || !fs.existsSync(path.join(ROOT, part))) {
          fail(`${file}: candidato srcset inválido ou ausente (${part})`);
        }
      }
    }
  }

  // Somar CSS e JS referenciados na página
  let cssBytes = 0;
  for (const cm of html.matchAll(/<link[^>]+rel="stylesheet"[^>]+href="([^"]+)"/gi)) {
    const cAbs = path.join(ROOT, cm[1]);
    if (!fs.existsSync(cAbs)) fail(`${file}: CSS inexistente (${cm[1]})`);
    else cssBytes += fs.statSync(cAbs).size;
  }

  let jsBytes = 0;
  for (const jm of html.matchAll(/<script[^>]+src="([^"]+)"/gi)) {
    const jAbs = path.join(ROOT, jm[1]);
    if (!fs.existsSync(jAbs)) fail(`${file}: JS inexistente (${jm[1]})`);
    else jsBytes += fs.statSync(jAbs).size;
  }

  const pageFontsBytes = file === "404.html" ? 0 : fontsBytes;
  const totalBytes = htmlBytes + cssBytes + jsBytes + pageFontsBytes + imgBytes;

  if (cssBytes > 25 * 1024) fail(`${file}: CSS ${(cssBytes / 1024).toFixed(1)} KB > 25 KB`);
  if (imgBytes > 130 * 1024) fail(`${file}: Imagens ${(imgBytes / 1024).toFixed(1)} KB > 130 KB`);
  if (totalBytes > BUDGET_MAX_BYTES) fail(`${file}: Carga fria total ${(totalBytes / 1024).toFixed(1)} KB > 265 KB`);

  console.log(
    `  ${file.padEnd(28)} Total: ${(totalBytes / 1024).toFixed(1).padStart(5)} KB ` +
      `(HTML ${(htmlBytes / 1024).toFixed(1)} | CSS ${(cssBytes / 1024).toFixed(1)} | JS ${(jsBytes / 1024).toFixed(1)} | Fontes ${(pageFontsBytes / 1024).toFixed(1)} | WebP ${(imgBytes / 1024).toFixed(1)})`
  );
}

if (errors > 0) {
  console.error(`\nAUDITORIA FALHOU com ${errors} erro(s).`);
  process.exit(1);
}
console.log("\nAUDITORIA APROVADA: 100% WebP, zero vídeos, SSOT válido e todas as páginas <= 265 KB.");
