// Generates public/docs/conference-paper.pdf from src/lib/conferencePaper.js.
// Run with: bun scripts/build-paper-pdf.mjs
// The PDF is rendered by headless Chrome with print-ready IEEE two-column CSS,
// so the downloadable PDF and /paper-guide Example 1 always stay identical.
import { readFileSync, writeFileSync, mkdirSync } from "node:fs";
import { resolve, dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { PAPER_CONTENT, PAPER_META, FIGURES, TABLES } from "../src/lib/conferencePaper.js";

const root = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const publicDir = join(root, "public");
const outPdf = join(publicDir, "docs", "conference-paper.pdf");
const htmlPath = "/tmp/opencode/conference-paper-print.html";

const esc = (s) =>
  String(s)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");

const mime = (src) =>
  src.endsWith(".jpg") || src.endsWith(".jpeg")
    ? "image/jpeg"
    : src.endsWith(".png")
      ? "image/png"
      : "application/octet-stream";

const dataUri = (src) => {
  const file = join(publicDir, src.replace(/^\//, ""));
  return `data:${mime(src)};base64,${readFileSync(file).toString("base64")}`;
};

function renderElement(el) {
  switch (el.type) {
    case "header":
      return `<header class="paper-head">
        <div class="paper-title">${esc(el.title)}</div>
        <div class="paper-authors">${esc(el.authors)}</div>
        <div class="paper-affiliation">${esc(el.affiliation)}</div>
        ${el.venue ? `<div class="paper-venue">${esc(el.venue)}</div>` : ""}
      </header>`;
    case "abstract":
      return `<div class="paper-abstract">${el.paragraphs
        .map((p) => `<p>${esc(p)}</p>`)
        .join("")}</div>`;
    case "heading":
      return `<h3 class="paper-h">${el.roman ? `${esc(el.roman)}. ${esc(el.text)}` : esc(el.text)}</h3>`;
    case "subheading":
      return `<h4 class="paper-subh">${esc(el.text)}</h4>`;
    case "para":
      return `<p class="paper-p">${esc(el.text)}</p>`;
    case "figure": {
      const fig = FIGURES[el.key];
      return `<figure class="paper-figure">
        <img src="${dataUri(fig.src)}" alt="${esc(fig.caption)}" />
        <figcaption>${esc(fig.caption)}</figcaption>
      </figure>`;
    }
    case "table": {
      const table = TABLES[el.key];
      return `<figure class="paper-table">
        <figcaption>${esc(table.caption)}</figcaption>
        <table>
          <thead><tr>${table.headers.map((h) => `<th>${esc(h)}</th>`).join("")}</tr></thead>
          <tbody>${table.rows
            .map((row) => `<tr>${row.map((cell) => `<td>${esc(cell)}</td>`).join("")}</tr>`)
            .join("")}</tbody>
        </table>
      </figure>`;
    }
    case "reference":
      return `<p class="paper-ref">${esc(el.text)}</p>`;
    default:
      return "";
  }
}

const FULL_WIDTH = new Set(["header", "abstract", "figure", "table"]);

function renderFlow(elements) {
  const parts = [];
  let buffer = [];
  const flush = () => {
    if (!buffer.length) return;
    parts.push(`<div class="paper-columns">${buffer.map(renderElement).join("")}</div>`);
    buffer = [];
  };
  elements.forEach((el) => {
    if (FULL_WIDTH.has(el.type)) {
      flush();
      parts.push(renderElement(el));
    } else {
      buffer.push(el);
    }
  });
  flush();
  return parts.join("\n");
}

const pages = [];
let current = [];
PAPER_CONTENT.forEach((el) => {
  if (el.pageBreakBefore && current.length) {
    pages.push(current);
    current = [];
  }
  current.push(el);
});
if (current.length) pages.push(current);

const html = `<!doctype html>
<html><head><meta charset="utf-8" />
<title>${esc(PAPER_META.title)}</title>
<style>
@page { size: A4; margin: 0; }
* { box-sizing: border-box; }
html, body { margin: 0; padding: 0; background: #fff; }
body { font-family: "Times New Roman", Times, "Liberation Serif", Georgia, serif; color: #111; font-size: 8.6pt; line-height: 1.25; }
.pdf-page {
  width: 210mm; height: 297mm; padding: 8mm 12mm 7mm;
  break-after: page; page-break-after: always; overflow: hidden;
  text-align: justify; hyphens: auto; background: #fff;
}
.pdf-page:last-child { break-after: auto; page-break-after: auto; }
.running { display: flex; justify-content: space-between; gap: 10px; font-size: 7pt;
  letter-spacing: .04em; color: #555; text-transform: uppercase;
  border-bottom: .5px solid #999; padding-bottom: 3px; margin-bottom: 7px; }
.paper-head { margin-bottom: 7px; text-align: center; }
.paper-title { font-size: 12pt; font-weight: 700; line-height: 1.14; letter-spacing: .01em;
  text-transform: uppercase; margin-bottom: 5px; color: #000; }
.paper-authors { font-size: 8.2pt; color: #1b1b1b; margin-bottom: 2px; line-height: 1.25; }
.paper-affiliation { font-size: 7.2pt; color: #333; font-style: italic; margin-bottom: 2px; }
.paper-venue { font-size: 7pt; color: #555; }
.paper-columns { columns: 2; column-gap: 5mm; column-rule: .5px solid #c4c4c4; }
.paper-columns p { margin: 0 0 4px; orphans: 3; widows: 3; }
.paper-abstract { margin-bottom: 7px; font-size: 8.5pt; line-height: 1.26; }
.paper-abstract p { margin: 0 0 4px; }
.paper-h { font-size: 9pt; font-weight: 700; text-align: center; letter-spacing: .05em;
  text-transform: uppercase; margin: 7px 0 4px; break-after: avoid; color: #000; }
.paper-subh { display: block; font-size: 8.8pt; font-weight: 700; color: #000;
  margin: 5px 0 2px; break-after: avoid; }
.paper-p { margin: 0 0 5px; }
.paper-ref { margin: 0 0 2.5px; font-size: 7.4pt; line-height: 1.24;
  text-indent: -1.4em; padding-left: 1.4em; text-align: left; }
.paper-evidence { break-inside: avoid; margin: 3px 0 2px; text-align: left; }
.paper-figure { border: .5px solid #d7d7d7; padding: 3px; background: #fff; }
.paper-figure img { width: 100%; max-height: 27mm; object-fit: contain; display: block; margin: 0 auto; }
.paper-figure figcaption { font-size: 7.2pt; line-height: 1.26; color: #222; margin-top: 3px; text-align: left; }
.paper-table figcaption { font-size: 7.2pt; font-weight: 700; letter-spacing: .03em;
  text-transform: uppercase; color: #000; margin-bottom: 2px; text-align: left; }
.paper-table table { width: 100%; border-collapse: collapse; font-size: 7pt; line-height: 1.2; margin: 0; text-align: left; }
.paper-table th, .paper-table td { padding: 1px 4px; border-bottom: .5px solid #d7d7d7;
  color: #111; text-align: left; white-space: normal; }
.paper-table thead tr { border-top: 1px solid #111; border-bottom: .8px solid #111; }
.paper-table th { font-weight: 700; color: #000; }
.paper-table tbody tr:last-child td { border-bottom: 1px solid #111; }
</style></head><body>
${pages
  .map(
    (els, i) => `<section class="pdf-page">
      <div class="running"><span>${esc(PAPER_META.shortHead)}</span><span>${i + 1} / ${pages.length}</span></div>
      ${renderFlow(els)}
    </section>`
  )
  .join("\n")}
</body></html>`;

writeFileSync(htmlPath, html);
mkdirSync(dirname(outPdf), { recursive: true });

const proc = Bun.spawnSync(
  [
    "google-chrome",
    "--headless",
    "--no-sandbox",
    "--disable-gpu",
    "--no-pdf-header-footer",
    `--print-to-pdf=${outPdf}`,
    `file://${htmlPath}`,
  ],
  { stdout: "inherit", stderr: "pipe" }
);
if (proc.exitCode !== 0) {
  console.error(proc.stderr.toString());
  process.exit(proc.exitCode || 1);
}
console.log(`Generated ${outPdf} with ${pages.length} source page blocks.`);
