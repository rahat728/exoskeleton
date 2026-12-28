import Link from "next/link";
import { PAPER_CONTENT, PAPER_META } from "@/lib/conferencePaper";
import { PaperFlow, PaperSheet } from "@/components/PaperRenderer";

export const metadata = {
  title: "Conference Paper Draft | Hand Exoskeleton",
  description:
    "Complete IEEE-style conference paper draft of the active flex-sensor hand exoskeleton, rendered as multi-page PDF-like sheets with unified figures, tables, and references.",
};

function chunkIntoPages(elements) {
  const pages = [];
  let current = [];
  elements.forEach((el) => {
    if (el.pageBreakBefore && current.length) {
      pages.push(current);
      current = [];
    }
    current.push(el);
  });
  if (current.length) pages.push(current);
  return pages;
}

export default function PaperPage() {
  const pages = chunkIntoPages(PAPER_CONTENT);

  return (
    <main>
      <section className="page-hero">
        <div className="container">
          <span className="eyebrow">Conference paper draft · IEEE style</span>
          <h1>Full Conference Paper</h1>
          <p className="lead">
            This is the complete paper assembled from the &ldquo;This project&rdquo;
            examples in the{" "}
            <Link href="/paper-guide">Paper Guide</Link>. Section numbering,{" "}
            <em>Fig. 1-8</em>, <em>TABLE I-VII</em>, and <em>[1]-[10]</em> are
            continuous across all {pages.length} rendered pages.
          </p>
          <div className="hero-actions">
            <Link className="btn btn-primary" href="/paper-guide">
              Section-by-section guide
            </Link>
            <Link className="btn btn-outline" href="/results">
              Measured results &amp; demo videos
            </Link>
          </div>
          <div className="note" style={{ maxWidth: 820 }}>
            <strong>Scope of evidence:</strong> bench feasibility on one healthy
            volunteer with a relaxed hand. Tracking accuracy, fingertip force,
            sensor-driven closed-loop control, and clinical outcomes were not
            evaluated; the paper states these limits explicitly.
          </div>
        </div>
      </section>

      <section className="section" style={{ paddingTop: 40 }}>
        <div className="container">
          <div className="pg-paper-stack">
            {pages.map((pageElements, i) => (
              <div className="pg-slot" key={i}>
                <div className="pg-slot-head">
                  <span className="pg-slot-tag">
                    {i === 0 ? "Title page" : "Paper page"}
                  </span>
                  <span className="pg-slot-title">
                    Page {i + 1} of {pages.length} · PDF-like IEEE render
                  </span>
                </div>
                <PaperSheet
                  runningHead={PAPER_META.shortHead}
                  pageNumber={String(i + 1)}
                  totalPages={pages.length}
                >
                  <PaperFlow elements={pageElements} />
                </PaperSheet>
              </div>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
