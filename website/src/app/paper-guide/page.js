import Link from "next/link";
import { sections, evidencePack } from "@/lib/paperGuideData";
import { withBasePath } from "@/lib/basePath";

export const metadata = {
  title: "Conference Paper Guide | Hand Exoskeleton",
  description:
    "Section-by-section IEEE-style paper guide for the flex-sensor hand exoskeleton project, with PDF-like page renders and real evidence alongside every example.",
};

function PaperEvidence({ evidence }) {
  if (!evidence) return null;

  if (evidence.type === "figure") {
    return (
      <figure className="paper-evidence paper-figure">
        <img
          src={withBasePath(evidence.src)}
          alt={evidence.caption}
          loading="lazy"
        />
        <figcaption>{evidence.caption}</figcaption>
      </figure>
    );
  }

  if (evidence.type === "table") {
    return (
      <figure className="paper-evidence paper-table">
        <figcaption>{evidence.tableCaption}</figcaption>
        <table>
          <thead>
            <tr>
              {evidence.headers.map((h) => (
                <th key={h}>{h}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {evidence.rows.map((row, i) => (
              <tr key={i}>
                {row.map((cell, j) => (
                  <td key={j}>{cell}</td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </figure>
    );
  }

  return null;
}

function PaperSheet({ example, pageNumber }) {
  const textLength = example.blocks.reduce(
    (total, block) =>
      total + block.paragraphs.reduce((sum, p) => sum + p.length, 0),
    0
  );
  const columnClass =
    textLength < 620 ? "paper-columns paper-one-col" : "paper-columns";

  return (
    <article className="paper-sheet" aria-label={example.paperTitle}>
      <div className="paper-running">
        <span>{example.paperTitle}</span>
        <span>{pageNumber}</span>
      </div>

      <header className="paper-head">
        <div className="paper-title">{example.paperTitle}</div>
        {example.authors ? (
          <div className="paper-authors">{example.authors}</div>
        ) : null}
        {example.affiliation ? (
          <div className="paper-affiliation">{example.affiliation}</div>
        ) : null}
        {example.isTitlePage && example.venue ? (
          <div className="paper-venue">{example.venue}</div>
        ) : null}
      </header>

      <div className={columnClass}>
        {example.blocks.map((block, i) => (
          <div key={i}>
            {block.heading ? (
              <h3 className={block.heading.startsWith("I.") || block.heading.startsWith("II.") || block.heading.startsWith("III.") || block.heading.startsWith("IV.") || block.heading.startsWith("V.") || block.heading.startsWith("VI.") || /^\d/.test(block.heading) ? "paper-h" : "paper-subh"}>
                {block.heading}
              </h3>
            ) : null}
            {block.paragraphs.map((p, j) => (
              <p key={j}>{p}</p>
            ))}
          </div>
        ))}
      </div>

      <PaperEvidence evidence={example.evidence} />

      <footer className="paper-sheet-foot">
        {example.citation ? (
          <>
            <div>{example.citation}</div>
            {example.url ? (
              <div>
                <a href={example.url} target="_blank" rel="noopener noreferrer">
                  {example.url}
                </a>
              </div>
            ) : null}
          </>
        ) : (
          <div>Source: Report/Group-05.pdf and verified project artifacts (website/public/images, ROS 2 URDF and ESP32 firmware).</div>
        )}
      </footer>
    </article>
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

      <PaperSheet example={example} pageNumber={isPublished ? "1" : "1"} />

      <div className="pg-note-bar">
        <strong>{isPublished ? "Why this published example works: " : "Evidence note: "}</strong>
        {isPublished ? example.whyGood : example.evidenceNote}
        {example.url ? (
          <span className="pg-src">
            Full paper / DOI:{" "}
            <a href={example.url} target="_blank" rel="noopener noreferrer">
              {example.url}
            </a>
          </span>
        ) : null}
      </div>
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
            figure or table printed inside the page itself. Example 1 uses this
            project&apos;s verified report and artifacts; Example 2 uses a real excerpt
            from a published paper with its full citation and DOI/URL.
          </p>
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
                The real figures placed in the paper renders above, collected in one
                place. Each one comes from this repository&apos;s CAD, firmware,
                ROS 2 model, or measured flex-sensor logs.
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
            <strong>Source material used for the project examples:</strong>{" "}
            <code>Report/Group-05.pdf</code>,{" "}
            <code>IEEE_Report_Hand_Exoskeleton_Group5.pdf</code>,{" "}
            <code>website/public/images/</code>,{" "}
            <code>scripts/esp32_hand_bridge.py</code>, and the ESP32 firmware.
            Published excerpts are quoted from the open-access papers cited under
            each Example 2 render; no other-paper quotes were invented.
          </div>
        </section>
      </div>
    </main>
  );
}
