"use client";
import { useEffect, useRef, useState } from "react";
import { withBasePath } from "@/lib/basePath";

export default function PdfViewer({ pdfPath }) {
  const hostRef = useRef(null);
  const [error, setError] = useState("");

  useEffect(() => {
    let cancelled = false;
    const tasks = [];

    (async () => {
      const pdfjs = await import("pdfjs-dist");
      pdfjs.GlobalWorkerOptions.workerSrc = withBasePath("/docs/pdf.worker.min.mjs");
      const doc = await pdfjs.getDocument({ url: pdfPath }).promise;
      if (cancelled) return;

      const host = hostRef.current;
      for (let n = 1; n <= doc.numPages; n++) {
        if (cancelled) return;
        const page = await doc.getPage(n);
        const viewport = page.getViewport({ scale: 1.35 });
        const canvas = document.createElement("canvas");
        canvas.width = Math.floor(viewport.width);
        canvas.height = Math.floor(viewport.height);
        canvas.className = "pdf-page-canvas";
        const item = document.createElement("div");
        item.className = "pdf-page-item";
        item.appendChild(canvas);
        host.appendChild(item);
        const task = page.render({ canvasContext: canvas.getContext("2d"), viewport });
        tasks.push(task);
        await task.promise;
      }
    })().catch((e) => {
      if (!cancelled) setError(String(e));
    });

    return () => {
      cancelled = true;
      tasks.forEach((t) => t.cancel());
    };
  }, [pdfPath]);

  return (
    <div className="pdf-viewer-wrap">
      <div className="pdf-pages" ref={hostRef} />
      {error ? <p className="pdf-error">Unable to render the paper PDF: {error}</p> : null}
      <a className="pdf-download" href={pdfPath} download="conference-paper.pdf">
        Download PDF
      </a>
    </div>
  );
}
