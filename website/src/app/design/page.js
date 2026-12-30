import { withBasePath } from "@/lib/basePath";

export const metadata = { title: "Mechanical Design | Hand Exoskeleton" };

export default function Design() {
  return (
    <>
      <section className="page-hero">
        <div className="container">
          <span className="eyebrow">Mechanical design</span>
          <h1>CAD, Linkage & 3D Printing</h1>
          <p className="lead">A modular, 3D-printed five-finger mechanism where one MG90S servo per finger drives a four-bridge linkage aligned with the MCP, PIP, and DIP joints.</p>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="grid-2">
            <div>
              <h2>Finger structure</h2>
              <p className="muted">The complete model was created in SolidWorks 2022. Each finger consists of four bridges — input, proximal, middle, and distal — connected by revolute joints aligned with the MCP, PIP, and DIP joints of the human finger so the frame follows the natural bending path.</p>
              <p className="muted mt-16">A linkage converts servo rotation into coordinated flexion and extension of the three joints with a single actuator per finger. It was designed for smooth force transmission, low backlash, and accurate pivot alignment. All five fingers mount on a common palm base fixed with a wrist strap.</p>
              <ul className="pill-list">
                <li>SolidWorks 2022</li><li>4 bridges per finger</li><li>MCP / PIP / DIP aligned</li><li>1 servo per finger</li>
              </ul>
            </div>
            <figure className="figure">
              <img src={withBasePath("/images/cad-finger-bridges.jpg")} alt="Finger bridges CAD model" />
              <figcaption><strong>Finger bridges.</strong> Proximal, middle, distal, and input bridges for the index finger.</figcaption>
            </figure>
          </div>

          <div className="figure-grid mt-32">
            <figure className="figure">
              <img src={withBasePath("/images/cad-index-finger.jpg")} alt="Complete index finger CAD" />
              <figcaption><strong>Index finger assembly.</strong> Complete CAD model of one finger module.</figcaption>
            </figure>
            <figure className="figure">
              <img src={withBasePath("/images/cad-linkage-mechanism.png")} alt="Linkage mechanism" />
              <figcaption><strong>Linkage mechanism.</strong> One servo drives the input bridge to produce coordinated MCP–PIP–DIP motion.</figcaption>
            </figure>
          </div>
        </div>
      </section>

      <section className="section alt">
        <div className="container">
          <span className="eyebrow">Full assembly</span>
          <h2>Complete hand exoskeleton</h2>
          <p className="lead">Five finger modules on a common base with a wrist strap. The CAD was reviewed from multiple views before printing.</p>
          <div className="figure-grid three mt-32">
            <figure className="figure">
              <img src={withBasePath("/images/cad-all-five-fingers.jpg")} alt="All five fingers CAD" />
              <figcaption><strong>All five fingers.</strong> Modular per-finger assemblies.</figcaption>
            </figure>
            <figure className="figure">
              <img src={withBasePath("/images/cad-wrist-strap-base.jpg")} alt="Wrist strap and base" />
              <figcaption><strong>Base & wrist strap.</strong> Palm base with wrist strap attachment.</figcaption>
            </figure>
            <figure className="figure">
              <img src={withBasePath("/images/cad-complete-design.jpg")} alt="Complete CAD design" />
              <figcaption><strong>Complete design.</strong> Final hand exoskeleton CAD assembly.</figcaption>
            </figure>
          </div>
          <div className="figure-grid mt-24">
            <figure className="figure">
              <img src={withBasePath("/images/cad-complete-view-1.jpg")} alt="CAD view 1" />
              <figcaption><strong>View A.</strong> Complete assembly view.</figcaption>
            </figure>
            <figure className="figure">
              <img src={withBasePath("/images/cad-complete-view-2.jpg")} alt="CAD view 2" />
              <figcaption><strong>View B.</strong> Complete assembly view.</figcaption>
            </figure>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <span className="eyebrow">Fabrication</span>
          <h2>3D-printed prototype</h2>
          <p className="lead">Printed in PLA (FDM, 0.2 mm layers, 20–30% infill, 210 °C nozzle, 60 °C bed). Two variants were printed (with/without base) so each finger could be characterized before final assembly.</p>
          <div className="figure-grid three mt-32">
            <figure className="figure">
              <img src={withBasePath("/images/printed-skeleton-base.jpg")} alt="Printed skeleton with base" />
              <figcaption><strong>With base.</strong> 3D-printed hand skeleton assembled on the palm base.</figcaption>
            </figure>
            <figure className="figure">
              <img src={withBasePath("/images/printed-skeleton-nobase.jpg")} alt="Printed skeleton without base" />
              <figcaption><strong>Without base.</strong> Variant used for per-finger characterization.</figcaption>
            </figure>
            <figure className="figure">
              <img src={withBasePath("/images/hand-skeleton.jpg")} alt="Final fabricated prototype" />
              <figcaption><strong>Fabricated prototype.</strong> Final assembled 3D-printed hand exoskeleton.</figcaption>
            </figure>
          </div>
          <div className="note"><strong>Fabrication note:</strong> Some printed PLA parts bent and some screws loosened under servo vibration during testing. Planned fixes include thicker/ribbed sections, PETG, higher infill in loaded regions, and lock nuts or thread-locking compound.</div>
          <div className="hero-actions mt-24">
            <a className="btn btn-primary" href={withBasePath("/downloads/exoskeleton-stl-all.zip")} download>
              Download all STL files (.zip)
            </a>
            <a className="btn btn-outline" href={withBasePath("/stl")}>
              Browse the STL catalog
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
