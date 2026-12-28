import { FIGURES, TABLES } from "@/lib/conferencePaper";
import { withBasePath } from "@/lib/basePath";

export function PaperFigure({ figureKey }) {
  const fig = FIGURES[figureKey];
  if (!fig) return null;
  return (
    <figure className="paper-evidence paper-figure">
      <img
        src={withBasePath(fig.src)}
        alt={fig.caption}
        loading="lazy"
      />
      <figcaption>{fig.caption}</figcaption>
    </figure>
  );
}

export function PaperTable({ tableKey }) {
  const table = TABLES[tableKey];
  if (!table) return null;
  return (
    <figure className="paper-evidence paper-table">
      <figcaption>{table.caption}</figcaption>
      <table>
        <thead>
          <tr>
            {table.headers.map((h) => (
              <th key={h}>{h}</th>
            ))}
          </tr>
        </thead>
        <tbody>
          {table.rows.map((row, i) => (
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

export function PaperElement({ el }) {
  switch (el.type) {
    case "header":
      return (
        <header className="paper-head">
          <div className="paper-title">{el.title}</div>
          <div className="paper-authors">{el.authors}</div>
          <div className="paper-affiliation">{el.affiliation}</div>
          {el.venue ? <div className="paper-venue">{el.venue}</div> : null}
        </header>
      );
    case "abstract":
      return (
        <div className="paper-columns paper-one-col paper-abstract">
          {el.paragraphs.map((p, i) => (
            <p key={i}>{p}</p>
          ))}
        </div>
      );
    case "heading":
      return (
        <h3 className="paper-h">
          {el.roman ? `${el.roman}. ${el.text}` : el.text}
        </h3>
      );
    case "subheading":
      return <h4 className="paper-subh">{el.text}</h4>;
    case "para":
      return <p className="paper-p">{el.text}</p>;
    case "figure":
      return <PaperFigure figureKey={el.key} />;
    case "table":
      return <PaperTable tableKey={el.key} />;
    case "reference":
      return <p className="paper-ref">{el.text}</p>;
    default:
      return null;
  }
}

const FULL_WIDTH_TYPES = new Set(["header", "abstract", "figure", "table"]);

export function PaperFlow({ elements }) {
  const out = [];
  let buffer = [];

  const flush = (keyPrefix) => {
    if (!buffer.length) return;
    const textLength = buffer.reduce((sum, el) => {
      if (el.type === "para" || el.type === "reference") return sum + el.text.length;
      if (el.type === "abstract") return sum + el.paragraphs.join("").length;
      return sum;
    }, 0);
    const cls =
      buffer.length <= 2 && textLength < 620
        ? "paper-columns paper-one-col"
        : "paper-columns";
    out.push(
      <div className={cls} key={`${keyPrefix}-cols`}>
        {buffer.map((el, i) => (
          <PaperElement el={el} key={`${keyPrefix}-${i}`} />
        ))}
      </div>
    );
    buffer = [];
  };

  elements.forEach((el, i) => {
    if (FULL_WIDTH_TYPES.has(el.type)) {
      flush(`g${i}`);
      out.push(<PaperElement el={el} key={`g${i}-full`} />);
    } else {
      buffer.push(el);
    }
  });
  flush("end");
  return <>{out}</>;
}

export function PaperSheet({
  runningHead,
  pageNumber,
  totalPages,
  children,
  className = "",
}) {
  return (
    <article className={`paper-sheet ${className}`.trim()}>
      <div className="paper-running">
        <span>{runningHead}</span>
        <span>
          {pageNumber}
          {totalPages ? ` / ${totalPages}` : ""}
        </span>
      </div>
      {children}
    </article>
  );
}
