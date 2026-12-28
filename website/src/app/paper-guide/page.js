import Link from "next/link";
import { sections, evidencePack } from "@/lib/paperGuideData";
import { withBasePath } from "@/lib/basePath";
import {
  PaperFlow,
  PaperSheet,
  PaperFigure,
  PaperTable,
} from "@/components/PaperRenderer";

export const metadata = {
  title: "Conference Paper Guide | Hand Exoskeleton",
  description:
    "Section-by-section IEEE-style paper guide for the flex-sensor hand exoskeleton project, with PDF-like page renders and real evidence alongside every example.",
};

function LegacyPaperBody({ example }) {
  return (
    <>
      <div className="paper-columns">
        {example.blocks.map((block, i) => (
          <div key={i}>
            {block.heading ? (
              <h3 className="paper-h">{block.heading}</h3>
            ) : null}
            {block.paragraphs.map((p, j) => (
              <p key={j}>{p}</p>
            ))}
          </div>
        ))}
      </div>
      {example.evidence ? (
        example.evidence.type === "figure" ? (
          <figure className="paper-evidence paper-figure">
            <img
              src={withBasePath(example.evidence.src)}
              alt={example.evidence.caption}
              loading="lazy"
            />
            <figcaption>{example.evidence.caption}</figcaption>
          </figure>
        ) : (
          <figure className="paper-evidence paper-table">
            <figcaption>{example.evidence.tableCaption}</figcaption>
            <table>
              <thead>
                <tr>
                  {example.evidence.headers.map((h) => (
                    <th key={h}>{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {example.evidence.rows.map((row, i) => (
                  <tr key={i}>
                    {row.map((cell, j) => (
                      <td key={j}>{cell}</td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </figure>
        )
      ) : null}
    </>
  );
}

function CompanionEvidence({ companion }) {
  if (!companion) return null;
  return (
    <div className="pg-companion">
      <h4>{companion.label}</h4>
      <div className="pg-companion-grid">
        {companion.figureKey ? (
          <figure style={{ margin: 0 }}>
            <PaperFigure figureKey={companion.figureKey} />
          </figure>
        ) : null}
        <div>
          {companion.table ? (
            <figure className="paper-evidence paper-table" style={{ margin: "0 0 8px" }}>
              <figcaption>{companion.table.caption}</figcaption>
              <table>
                <thead>
                  <tr>
                    {companion.table.headers.map((h) => (
                      <th key={h}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {companion.table.rows.map((row, i) => (
                    <tr key={i}>
                      {row.map((cell, j) => (
                        <td key={j}>{cell}</td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </figure>
          ) : null}
          <p>{companion.note}</p>
        </div>
      </div>
    </div>
  );
}

function PaperSlot({ example, index, isPublished }) {
  return (
    <div className="pg-slot">
      <div className="pg-slot-head">
        <span className={`pg-slot-tag${isPublished ? " other" : ""}`}>
          Example {index}
        </span>
        <span className="pg-slot-title">{example.kicker}</span>
        <span className="pg-slot-badge">PDF page render</span>
      </div>
      <p className="pg-what" style={{ marginBottom: 10, fontSize: "0.84rem" }}>
        {example.venue}
      </p>

      <PaperSheet
        runningHead={example.paperTitle}
        pageNumber={isPublished ? "1" : "1"}
      >
        {example.elements ? (
          <PaperFlow elements={example.elements} />
        ) : (
          <LegacyPaperBody example={example} />
        )}
      </PaperSheet>

      <div className="pg-note-bar">
        <strong>{isPublished ? "Why this published example works: " : "Evidence note: "}</strong>
        {isPublished ? example.whyGood : example.evidenceNote}
        {!isPublished ? (
          <span className="pg-src">
            This is an exact excerpt of the full draft:{" "}
            <Link href="/paper">Open the complete conference paper</Link>.
          </span>
        ) : null}
        {example.citation ? (
          <span className="pg-src">
            {example.citation}{" "}
            {example.url ? (
              <a href={example.url} target="_blank" rel="noopener noreferrer">
                {example.url}
              </a>
            ) : null}
          </span>
        ) : null}
      </div>

      {!isPublished ? <CompanionEvidence companion={example.companion} /> : null}
    </div>
  );
}

export default function PaperGuidePage() {
  return (
    <main>
      <section className="page-hero">
        <div className="container">
          <span className="eyebrow">Writing guide · IEEE paper format</span>
          <h1>Conference Paper Guide</h1>
          <p className="lead">
            Every section below is shown as a rendered IEEE-style paper page, with its
            figure or table printed inside the page itself. <strong>Example 1 (This
            project) sections together form the complete conference paper</strong>{" "}
            — open the <Link href="/paper">full paper draft</Link> to read them as one
            continuous document with unified <em>Fig. 1-8</em>,{" "}
            <em>TABLE I-VII</em>, and <em>[1]-[10]</em>. Example 2 uses real excerpts
            from published papers with full IEEE citations and DOI/URL links.
          </p>
          <div className="hero-actions">
            <Link className="btn btn-primary" href="/paper">
              Open full conference paper
            </Link>
            <Link className="btn btn-outline" href="/results">
              Measured results &amp; figures
            </Link>
          </div>
          <div className="note" style={{ maxWidth: 820 }}>
            <strong>Honest scope:</strong> the project measurements come from bench
            testing on one healthy volunteer with a relaxed hand. This is a low-cost
            feasibility prototype, not a clinically validated stroke rehabilitation
            device. Keep that scope visible in the Abstract, Results, and Conclusion.
          </div>
        </div>
      </section>

      <nav className="pg-jump" aria-label="Paper sections">
        <div className="pg-jump-inner">
          <Link href="/paper" style={{ color: "#0b5f58", fontWeight: 700 }}>
            Full paper →
          </Link>
          {sections.map((s, i) => (
            <Link key={s.id} href={`#${s.id}`}>
              {String(i + 1).padStart(2, "0")} · {s.label}
            </Link>
          ))}
          <Link href="#evidence-pack">Evidence pack</Link>
        </div>
      </nav>

      <div className="container">
        {sections.map((s, i) => (
          <section className="pg-section" id={s.id} key={s.id}>
            <div className="pg-section-head">
              <span className="pg-index">{String(i + 1).padStart(2, "0")}</span>
              <div>
                <h2>{s.label}</h2>
                <p className="pg-what">{s.what}</p>
              </div>
            </div>

            <div className="pg-guide-grid">
              <div className="pg-guide-card">
                <h3>How to write it</h3>
                <ul>
                  {s.how.map((item, j) => (
                    <li key={j}>{item}</li>
                  ))}
                </ul>
              </div>
              <div className="pg-guide-card">
                <h3>Evidence to render with it</h3>
                <ul>
                  {s.evidence.map((item, j) => (
                    <li key={j}>{item}</li>
                  ))}
                </ul>
                <p>{s.evidenceHow}</p>
              </div>
            </div>

            <PaperSlot example={s.project} index={1} isPublished={false} />
            <PaperSlot example={s.paper} index={2} isPublished={true} />
          </section>
        ))}

        <section className="pg-section" id="evidence-pack">
          <div className="pg-section-head">
            <span className="pg-index">+</span>
            <div>
              <h2>Project Evidence Pack</h2>
              <p className="pg-what">
                The eight figures numbered <em>Fig. 1-8</em> in the conference paper,
                collected in one place. Each one comes from this repository&apos;s CAD,
                firmware, ROS 2 model, or measured flex-sensor logs.
              </p>
            </div>
          </div>
          <div className="pg-evidence-grid">
            {evidencePack.map((item, i) => (
              <figure className="pg-evidence-card" key={i}>
                <img
                  src={withBasePath(item.src)}
                  alt={item.caption}
                  loading="lazy"
                />
                <figcaption>
                  <strong>{item.label}</strong>
                  <br />
                  {item.caption}
                </figcaption>
              </figure>
            ))}
          </div>
          <div className="pg-note-bar" style={{ marginTop: 20 }}>
            <strong>Single source of truth:</strong>{" "}
            <code>website/src/lib/conferencePaper.js</code> holds the complete paper
            text, <code>Fig. 1-8</code>, <code>TABLE I-VII</code>, and{" "}
            <code>[1]-[10]</code>. Both <code>/paper</code> and the &ldquo;This
            project&rdquo; examples here are rendered from it, so section examples and
            the full paper stay identical. Source material:{" "}
            <code>Report/Group-05.pdf</code>,{" "}
            <code>IEEE_Report_Hand_Exoskeleton_Group5.pdf</code>, and verified
            project artifacts.
          </div>
        </section>
      </div>
    </main>
  );
}
