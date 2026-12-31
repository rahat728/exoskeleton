// Validates the generated conference paper PDF and its single-source guide sync.
// Run with: bun scripts/qa-paper-pdf.mjs [--profile=a4|ieee-letter]
import { readFileSync, writeFileSync } from "node:fs";
import { resolve, dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { PAPER_CONTENT, FIGURES, TABLES } from "../src/lib/conferencePaper.js";

const root = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const profile = process.argv.find((a) => a.startsWith("--profile="))?.split("=")[1] || "a4";
const pdfPath = join(root, "public/docs/conference-paper.pdf");
const htmlPath = "/tmp/opencode/conference-paper-print.html";
const qaHtmlPath = "/tmp/opencode/conference-paper-qa.html";
const measureJs = "/tmp/opencode/measure.js";

let failures = 0;
const check = (ok, msg) => {
  console.log(`${ok ? "PASS" : "FAIL"}  ${msg}`);
  if (!ok) failures++;
};

const build = Bun.spawnSync(["bun", "scripts/build-paper-pdf.mjs", `--profile=${profile}`], {
  cwd: root,
  stdout: "inherit",
  stderr: "inherit",
});
if (build.exitCode !== 0) process.exit(build.exitCode || 1);

// 1. DOM overflow / column balance measurement in headless Chrome.
writeFileSync(
  measureJs,
  `const pages=[...document.querySelectorAll('.pdf-page')];
const out=pages.map((p,i)=>{
  const cs=getComputedStyle(p);
  const padT=parseFloat(cs.paddingTop), padB=parseFloat(cs.paddingBottom);
  const blocks=[...p.children].filter(c=>!c.classList.contains('running'));
  const pBox=p.getBoundingClientRect();
  const contentBottom=pBox.top+p.clientHeight-padB;
  const last=blocks[blocks.length-1];
  return {page:i+1, availH:Math.round((p.clientHeight-padT-padB)*10)/10,
    total:Math.round(blocks.reduce((a,b)=>a+b.getBoundingClientRect().height,0)*10)/10,
    overflow:Math.round(((last?last.getBoundingClientRect().bottom:0)-contentBottom)*10)/10};
});
const pre=document.createElement('pre'); pre.id='QA_REPORT'; pre.textContent=JSON.stringify(out); document.body.appendChild(pre);`
);
writeFileSync(qaHtmlPath, readFileSync(htmlPath, "utf8").replace("</body>", `<script src="file://${measureJs}"></script></body>`));
const dom = Bun.spawnSync([
  "google-chrome",
  "--headless",
  "--no-sandbox",
  "--disable-gpu",
  "--virtual-time-budget=4000",
  "--dump-dom",
  `file://${qaHtmlPath}`,
]);
const domOut = dom.stdout.toString();
const domMatch = domOut.match(/<pre id="QA_REPORT">(.*?)<\/pre>/s);
check(!!domMatch, "Chrome DOM measurement completed");
const domPages = domMatch ? JSON.parse(domMatch[1].replace(/&quot;/g, '"')) : [];
domPages.forEach((p) => {
  check(p.overflow <= 0, `DOM page ${p.page} fits content (overflow ${p.overflow}px, fill ${(100 * p.total / p.availH).toFixed(1)}%)`);
});

// 2. PDF geometry, images, text clipping, required tokens and typography via PyMuPDF.
const py = `
import fitz, json, sys
d = fitz.open(sys.argv[1])
pages = []
for p in d:
    imgs = [[round((i['bbox'][2]-i['bbox'][0])/72*25.4,1), round((i['bbox'][3]-i['bbox'][1])/72*25.4,1)] for i in p.get_image_info()]
    blocks = p.get_text('blocks')
    sizes = sorted({round(s['size'],1) for b in p.get_text('dict')['blocks'] if 'lines' in b for l in b['lines'] for s in l['spans']})
    pages.append(dict(w=round(p.rect.width/72*25.4,1), h=round(p.rect.height/72*25.4,1),
        imgs=imgs, ymax=round(max((b[3] for b in blocks), default=0)/72*25.4,1), sizes=sizes, text=p.get_text()))
print(json.dumps(pages))
`;
const pdfCheck = Bun.spawnSync(["python3", "-c", py, pdfPath]);
check(pdfCheck.exitCode === 0, "PyMuPDF PDF inspection completed");
if (pdfCheck.exitCode === 0) {
  const pdfPages = JSON.parse(pdfCheck.stdout.toString());
  const allText = pdfPages.map((p) => p.text).join("\n");
  check(pdfPages.length === domPages.length, `PDF page count ${pdfPages.length} matches DOM page blocks`);
  if (profile === "ieee-letter") {
    check(Math.abs(pdfPages[0].w - 215.9) < 0.5 && Math.abs(pdfPages[0].h - 279.4) < 0.5, "US Letter page size (215.9 x 279.4 mm)");
    check(pdfPages[0].sizes.includes(10.0), "10pt body font present");
  } else {
    check(Math.abs(pdfPages[0].w - 210) < 0.5 && Math.abs(pdfPages[0].h - 297) < 0.5, "A4 page size (210 x 297 mm)");
  }
  const allImgs = pdfPages.flatMap((p) => p.imgs);
  check(allImgs.length === Object.keys(FIGURES).length, `All ${Object.keys(FIGURES).length} figures rendered`);
  check(allImgs.every(([w]) => w >= 45), `No undersized figures (min width ${Math.min(...allImgs.map((i) => i[0]))} mm)`);
  pdfPages.forEach((p, i) => check(p.ymax < p.h - 3, `PDF page ${i + 1} text within printable height (${p.ymax} / ${p.h} mm)`));
  const figs = Array.from({ length: 8 }, (_, i) => `Fig. ${i + 1}.`);
  const tabs = ["TABLE I.", "TABLE II.", "TABLE III.", "TABLE IV.", "TABLE V.", "TABLE VI.", "TABLE VII."];
  const refs = Array.from({ length: 10 }, (_, i) => `[${i + 1}]`);
  figs.forEach((t) => check(allText.includes(t), `Caption ${t} present`));
  tabs.forEach((t) => check(allText.includes(t), `Caption ${t} present`));
  refs.forEach((t) => check(allText.includes(t), `Reference ${t} present`));
  check(allText.includes("Abstract—") && allText.includes("Index Terms—"), "Abstract and Index Terms labels present");
  check(allText.includes("4,812") && allText.includes("176 ms"), "Verified key results preserved");
  check(!allText.includes("IEEE-published") && !allText.includes("IEEE approved"), "No IEEE acceptance/publication claim");
}

// 3. Single-source-of-truth check: guide Example 1 slices equal PAPER_CONTENT sections.
const guide = await import("../src/lib/paperGuideData.js");
const paperSections = new Set(PAPER_CONTENT.map((el) => el.section));
check(guide.sections.length >= 8, `Paper guide has ${guide.sections.length} sections`);
const projectExamples = guide.sections.map((s) => s.project).filter(Boolean);
check(projectExamples.length > 0, "Paper guide Example 1 slices exist");
check(
  projectExamples.every((e) => e.elements.length > 0 && e.elements.every((el) => paperSections.has(el.section))),
  "Guide Example 1 elements all derive from PAPER_CONTENT"
);
const tableKeys = PAPER_CONTENT.filter((e) => e.type === "table").map((e) => e.key);
check(tableKeys.every((k) => !!TABLES[k]), "All table keys resolve in TABLES");

console.log(failures ? `\n${failures} check(s) FAILED.` : "\nAll QA checks passed.");
process.exit(failures ? 1 : 0);
