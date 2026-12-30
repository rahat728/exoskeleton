"use client";
import { useMemo, useState } from "react";
import { withBasePath } from "@/lib/basePath";

const GROUP_LABELS = {
  all: "All",
  assembly: "Root assembly",
  "finger-cad": "Finger CAD",
  "urdf-sliced": "URDF phalanx",
};

const kb = (bytes) => `${Math.max(1, Math.round(bytes / 1024))} KB`;

export default function StlBrowser({ groups, files, onPreview }) {
  const [query, setQuery] = useState("");
  const [filter, setFilter] = useState("all");

  const rows = useMemo(() => {
    const q = query.trim().toLowerCase();
    return files.filter((f) => {
      if (filter === "urdf" && !f.inUrdf) return false;
      if (filter !== "all" && filter !== "urdf" && f.group !== filter) return false;
      return !q || f.path.toLowerCase().includes(q);
    });
  }, [files, filter, query]);

  const groupZip = (groupId) => groups.find((g) => g.id === groupId);
  const zipFor = (groupId) => withBasePath(groupZip(groupId)?.zip || "");

  return (
    <div className="stl-browser">
      <div className="stl-controls">
        <input
          type="search"
          className="stl-search"
          placeholder="Search STL file or folder…"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          aria-label="Search STL files"
        />
        <div className="pill-list" style={{ marginTop: 0 }}>
          {[
            ["all", "All files"],
            ["assembly", "Root assembly"],
            ["finger-cad", "Finger CAD"],
            ["urdf-sliced", "URDF phalanx"],
            ["urdf", "URDF-referenced"],
          ].map(([key, label]) => (
            <button
              type="button"
              key={key}
              className={`stl-chip${filter === key ? " active" : ""}`}
              onClick={() => setFilter(key)}
            >
              {label}
            </button>
          ))}
        </div>
      </div>

      <p className="muted stl-count">
        Showing {rows.length} of {files.length} STL parts. Preview any part in 3D or download the ZIP that contains it.
      </p>

      <div className="stl-table-wrap">
        <table className="stl-table">
          <thead>
            <tr>
              <th>File (relative to meshes/)</th>
              <th>Group</th>
              <th>Size</th>
              <th>URDF</th>
              <th>3D view</th>
              <th>Download</th>
            </tr>
          </thead>
          <tbody>
            {rows.map((f) => (
              <tr key={f.path}>
                <td><code>{f.path}</code></td>
                <td>{GROUP_LABELS[f.group]}</td>
                <td>{kb(f.sizeBytes)}</td>
                <td>{f.inUrdf ? "yes" : "—"}</td>
                <td>
                  <button
                    type="button"
                    className="stl-preview-btn"
                    onClick={() =>
                      onPreview({
                        title: f.path,
                        zip: zipFor(f.group),
                        paths: [f.path],
                        note: "",
                      })
                    }
                  >
                    Preview 3D
                  </button>
                </td>
                <td>
                  <a href={zipFor(f.group)} download>
                    {groupZip(f.group)?.zip.split("/").pop()}
                  </a>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        {!rows.length ? <p className="muted stl-empty">No STL files match that search.</p> : null}
      </div>
    </div>
  );
}
