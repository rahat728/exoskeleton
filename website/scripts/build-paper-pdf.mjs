// Generates public/docs/conference-paper.pdf from src/lib/conferencePaper.js.
// Run with: bun scripts/build-paper-pdf.mjs [--profile=a4|ieee-letter]
// The PDF is rendered by headless Chrome with print-ready IEEE two-column CSS,
// so the downloadable PDF and /paper-guide Example 1 always stay identical.
// Layout profiles keep page geometry/typography configurable without duplicating
// paper content; a future IEEEtran LaTeX exporter can read the same source data.
import { readFileSync, writeFileSync, mkdirSync } from "node:fs";
import { resolve, dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { PAPER_CONTENT, PAPER_META, FIGURES, TABLES } from "../src/lib/conferencePaper.js";

const root = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const publicDir = join(root, "public");
const outPdf = join(publicDir, "docs", "conference-paper.pdf");
const htmlPath = "/tmp/opencode/conference-paper-print.html";

// IEEEtran conference defaults (US Letter, 10pt, \textwidth 43pc,
// \columnsep 1pc, \textheight 9.25in, top margin 0.75in) are expressed
// here in CSS units; A4 remains the default until course/conference
// author guidelines confirm the required paper size.
const PROFILES = {
  a4: {
    label: "A4 course draft (210 x 297 mm)",
    page: "A4",
    width: "210mm",
    height: "297mm",
    padding: "7.5mm 11.5mm 6.5mm",
    vars: {
      "--body-size": "8.6pt",
      "--body-leading": "1.21",
      "--title-size": "12pt",
      "--author-size": "8.2pt",
      "--affil-size": "7.2pt",
      "--venue-size": "7pt",
      "--abstract-size": "8.4pt",
      "--head-size": "9pt",
      "--subh-size": "8.8pt",
      "--caption-size": "7.2pt",
      "--table-size": "7pt",
      "--ref-size": "7.4pt",
      "--col-gap": "4.8mm",
      "--p-gap": "3.5px",
      "--fig-scale": "1",
    },
  },
  "ieee-letter": {
    label: "IEEEtran conference US Letter (8.5 x 11 in, 10pt)",
    page: "letter",
    width: "215.9mm",
    height: "279.4mm",
    padding: "19.05mm 16.93mm 25.4mm",
    vars: {
      "--body-size": "10pt",
      "--body-leading": "11.05pt",
      "--title-size": "16pt",
      "--author-size": "9.5pt",
      "--affil-size": "8.5pt",
      "--venue-size": "8pt",
      "--abstract-size": "9pt",
      "--head-size": "10pt",
      "--subh-size": "10pt",
      "--caption-size": "8pt",
      "--table-size": "7.8pt",
      "--ref-size": "8pt",
      "--col-gap": "4.23mm",
      "--p-gap": "3.5px",
      "--fig-scale": "0.92",
    },
    // IEEEtran 10pt on US Letter needs 7 balanced pages for the same content.
    // Element indices refer to PAPER_CONTENT; no prose is duplicated or altered.
    breaks: [0, 8, 14, 21, 29, 36, 43, 48],
  },
};

const profileArg =
  process.argv.find((a) => a.startsWith("--profile="))?.split("=")[1] ||
  process.env.PAPER_LAYOUT ||
  "a4";
const baseProfile = PROFILES[profileArg];
if (!baseProfile) {
  console.error(`Unknown profile "${profileArg}". Available: ${Object.keys(PROFILES).join(", ")}`);
  process.exit(1);
}
const breaksOverride = process.argv
  .find((a) => a.startsWith("--breaks="))
  ?.split("=")[1]
  .split(",")
  .map(Number);
const profile = breaksOverride ? { ...baseProfile, breaks: breaksOverride } : baseProfile;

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

const labelPrefix = (p) =>
  p.startsWith("Abstract—")
    ? `<strong>Abstract—</strong>${esc(p.slice("Abstract—".length))}`
    : p.startsWith("Index Terms—")
      ? `<strong>Index Terms—</strong>${esc(p.slice("Index Terms—".length))}`
      : esc(p);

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
        .map((p, i) => `<p${i > 0 ? ' class="paper-index-terms"' : ""}>${labelPrefix(p)}</p>`)
        .join("")}</div>`;
    case "heading":
      return `<h3 class="paper-h">${el.roman ? `${esc(el.roman)}. ${esc(el.text)}` : esc(el.text)}</h3>`;
    case "subheading":
      return `<h4 class="paper-subh">${esc(el.text)}</h4>`;
    case "para":
      return `<p class="paper-p">${esc(el.text)}</p>`;
    case "figure": {
      const fig = FIGURES[el.key];
      const span = fig.layout?.span ?? "full";
      const width = span === "column" ? "100%" : "calc(var(--fig-w) * var(--fig-scale) * 100%)";
      return `<figure class="paper-figure${span === "column" ? " paper-figure-col" : ""}" style="--fig-w:${fig.layout?.width ?? 0.6};width:${width}">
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

const isFullWidth = (el) =>
  el.type === "header" ||
  el.type === "abstract" ||
  el.type === "table" ||
  (el.type === "figure" && (FIGURES[el.key]?.layout?.span ?? "full") === "full");

function renderFlow(elements) {
  const parts = [];
  let buffer = [];
  const flush = () => {
    if (!buffer.length) return;
    parts.push(`<div class="paper-columns">${buffer.map(renderElement).join("")}</div>`);
    buffer = [];
  };
  elements.forEach((el) => {
    if (isFullWidth(el)) {
      flush();
      parts.push(renderElement(el));
    } else {
      buffer.push(el);
    }
  });
  flush();
  return parts.join("\n");
}

const breakSet = profile.breaks ? new Set(profile.breaks) : null;
const pages = [];
let current = [];
PAPER_CONTENT.forEach((el, i) => {
  if ((breakSet ? breakSet.has(i) : el.pageBreakBefore) && current.length) {
    pages.push(current);
    current = [];
  }
  current.push(el);
});
if (current.length) pages.push(current);

const cssVars = Object.entries(profile.vars)
  .map(([k, v]) => `  ${k}: ${v};`)
  .join("\n");

const html = `<!doctype html>
<html><head><meta charset="utf-8" />
<title>${esc(PAPER_META.title)}</title>
<style>
@page { size: ${profile.page}; margin: 0; }
:root {
${cssVars}
}
* { box-sizing: border-box; }
html, body { margin: 0; padding: 0; background: #fff; }
body { font-family: "Times New Roman", Times, "Liberation Serif", Georgia, serif; color: #111;
  font-size: var(--body-size); line-height: var(--body-leading); }
.pdf-page {
  width: ${profile.width}; height: ${profile.height}; padding: ${profile.padding};
  break-after: page; page-break-after: always; overflow: hidden;
  text-align: justify; hyphens: auto; background: #fff;
}
.pdf-page:last-child { break-after: auto; page-break-after: auto; }
.running { display: flex; justify-content: space-between; gap: 10px; font-size: 7pt;
  letter-spacing: .03em; color: #555; text-transform: uppercase;
  border-bottom: .4px solid #aaa; padding-bottom: 2px; margin-bottom: 5px; }
.paper-head { margin-bottom: 6px; text-align: center; }
.paper-title { font-size: var(--title-size); font-weight: 700; line-height: 1.14; letter-spacing: .01em;
  text-transform: uppercase; margin-bottom: 4px; color: #000; }
.paper-authors { font-size: var(--author-size); color: #1b1b1b; margin-bottom: 2px; line-height: 1.25; }
.paper-affiliation { font-size: var(--affil-size); color: #333; font-style: italic; margin-bottom: 2px; }
.paper-venue { font-size: var(--venue-size); color: #555; }
.paper-columns { columns: 2; column-gap: var(--col-gap); }
.paper-columns p { margin: 0 0 var(--p-gap); orphans: 3; widows: 3; }
.paper-abstract { margin-bottom: 6px; font-size: var(--abstract-size); line-height: 1.24; }
.paper-abstract p { margin: 0 0 3px; }
.paper-index-terms { margin-top: 4px !important; }
.paper-h { font-size: var(--head-size); font-weight: 700; text-align: center; letter-spacing: .05em;
  text-transform: uppercase; margin: 6px 0 3px; break-after: avoid; color: #000; }
.paper-subh { display: block; font-size: var(--subh-size); font-weight: 700; color: #000;
  margin: 4px 0 2px; break-after: avoid; }
.paper-p { margin: 0 0 var(--p-gap); }
.paper-ref { margin: 0 0 2px; font-size: var(--ref-size); line-height: 1.22;
  text-indent: -1.4em; padding-left: 1.4em; text-align: left; }
.paper-figure { max-width: 100%; margin: 3px auto 5px; break-inside: avoid; text-align: left; }
.paper-figure img { width: 100%; height: auto; display: block; }
.paper-figure figcaption { font-size: var(--caption-size); line-height: 1.24; color: #222;
  margin-top: 2px; text-align: left; }
.paper-table { margin: 3px 0 5px; break-inside: avoid; }
.paper-table figcaption { font-size: var(--caption-size); font-weight: 700; letter-spacing: .03em;
  text-transform: uppercase; color: #000; margin-bottom: 2px; text-align: left; }
.paper-table table { width: 100%; border-collapse: collapse; font-size: var(--table-size); line-height: 1.18; margin: 0; text-align: left; }
.paper-table th, .paper-table td { padding: .5px 3px; border-bottom: .5px solid #d7d7d7;
  color: #111; text-align: left; white-space: normal; }
.paper-table thead tr { border-top: 1px solid #111; border-bottom: .8px solid #111; }
.paper-table th { font-weight: 700; color: #000; }
.paper-table tbody tr:last-child td { border-bottom: 1px solid #111; }
</style></head><body>
${pages
  .map(
    (els, i) => `<section class="pdf-page">
      ${i > 0 ? `<div class="running"><span>${esc(PAPER_META.shortHead)}</span><span>${i + 1} / ${pages.length}</span></div>` : ""}
      ${renderFlow(els)}
    </section>`
  )
  .join("\n")}
</body></html>`;

writeFileSync(htmlPath, html);

// Optional layout QA helper: one element per page block so element heights can
// be measured in headless Chrome when tuning profile page breaks.
if (process.argv.includes("--measure-elements")) {
  const measureHtml = html.replace(
    /<body>[\s\S]*<\/body>/,
    `<body>\n${PAPER_CONTENT.map((el, i) =>
      `<section class="pdf-page" data-index="${i}">${isFullWidth(el) ? renderElement(el) : `<div class="paper-columns">${renderElement(el)}</div>`}</section>`
    ).join("\n")}\n</body>`
  );
  writeFileSync("/tmp/opencode/conference-paper-elements.html", measureHtml);
}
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
console.log(`Generated ${outPdf} (${profile.label}) with ${pages.length} source page blocks.`);
