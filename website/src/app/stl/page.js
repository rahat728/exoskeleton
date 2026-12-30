import Link from "next/link";
import { STL_GROUPS, STL_FILES } from "@/lib/stlCatalog";
import { withBasePath } from "@/lib/basePath";
import StlBrowser from "@/components/StlBrowser";

export const metadata = {
  title: "3D-Printable STL Files | Hand Exoskeleton",
  description:
    "Download all 107 STL parts of the flex-sensor hand exoskeleton as ZIP archives, with a searchable file index and portable URDF.",
};

const mb = (bytes) => `${(bytes / 1024 / 1024).toFixed(1)} MB`;

export default function StlPage() {
  const all = STL_GROUPS.find((g) => g.id === "all");
  const urdfReady = STL_GROUPS.find((g) => g.id === "urdf-ready");

  return (
    <>
      <section className="page-hero">
        <div className="container">
          <span className="eyebrow">Open-source hardware · 3D printing</span>
          <h1>3D-Printable STL Files</h1>
          <p className="lead">
            All {STL_FILES.length} STL parts of the five-finger hand exoskeleton, organized in the
            original <code>meshes/</code> folder structure. Download the complete collection or
            a smaller group ZIP, and browse the file index below.
          </p>
          <div className="hero-actions">
            <a className="btn btn-primary" href={withBasePath(all.zip)} download>
              Download all STL ({mb(all.sizeBytes)})
            </a>
            <a className="btn btn-outline" href={withBasePath(urdfReady.zip)} download>
              URDF-ready mesh set ({mb(urdfReady.sizeBytes)})
            </a>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <span className="eyebrow">Download options</span>
          <h2>ZIP archives</h2>
          <p className="muted">
            Every archive includes a <code>README.txt</code> with print settings and folder notes.
            The full and URDF-ready archives also include <code>urdf/exoskeleton-portable.urdf</code>,
            a copy of the URDF with relative <code>../meshes/...</code> paths.
          </p>
          <div className="grid-3 mt-24">
            {STL_GROUPS.map((g) => (
              <div className="card" key={g.id}>
                <div className="tag">ZIP · {g.fileCount} STL</div>
                <h3>{g.title}</h3>
                <p className="muted">{g.description}</p>
                <p className="muted" style={{ fontSize: "0.85rem" }}>{mb(g.sizeBytes)} compressed</p>
                <a className="btn btn-outline" href={withBasePath(g.zip)} download>
                  Download {g.zip.split("/").pop()}
                </a>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section alt">
        <div className="container">
          <span className="eyebrow">File index</span>
          <h2>Browse all {STL_FILES.length} STL parts</h2>
          <p className="muted">
            Search by file or folder (for example <code>thumb</code>, <code>phalanx</code>,{" "}
            <code>BASE</code>), or filter by group. Files are downloaded inside their group ZIP so
            the folder layout stays intact.
          </p>
          <div className="mt-24">
            <StlBrowser groups={STL_GROUPS} files={STL_FILES} />
          </div>
          <div className="note">
            <strong>Printing & naming notes:</strong> Prototype parts were printed in PLA (FDM,
            0.2 mm layers, 20-30% infill, 210 &deg;C nozzle, 60 &deg;C bed). Some PLA parts bent and
            screws loosened under servo vibration; thicker/ribbed sections, higher infill in loaded
            regions, and lock nuts are recommended. The original filename{" "}
            <code>WRIST STARP.STL</code> is preserved to match the URDF. See the{" "}
            <Link href="/design">mechanical design page</Link> for CAD views and fabrication photos.
          </div>
        </div>
      </section>
    </>
  );
}
