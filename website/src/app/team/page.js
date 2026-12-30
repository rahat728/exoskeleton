import { withBasePath } from "@/lib/basePath";

export const metadata = { title: "Team | Hand Exoskeleton" };

const members = [
  { name: "Asifuzzaman Rahat", roll: "2131026" },
  { name: "Kazi Ayatullah", roll: "2131027" },
  { name: "Bishwajit Paul", roll: "2131028" },
  { name: "Nafis Fuad", roll: "2131029" },
  { name: "Arnob Roy", roll: "2131030" },
];

export default function Team() {
  return (
    <>
      <section className="page-hero">
        <div className="container">
          <span className="eyebrow">Team & course</span>
          <h1>Group 05, MTE 4108</h1>
          <p className="lead">This project was developed as part of Sessional on Design of Mechatronics System in the Department of Mechatronics Engineering, Khulna University of Engineering &amp; Technology (KUET).</p>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="grid-2">
            <div>
              <span className="eyebrow">Course</span>
              <h2>Course details</h2>
              <div className="table-wrap">
                <table>
                  <tbody>
                    <tr><th>Course</th><td>Sessional on Design of Mechatronics System</td></tr>
                    <tr><th>Course No.</th><td>MTE 4108</td></tr>
                    <tr><th>Department</th><td>Mechatronics Engineering, KUET</td></tr>
                    <tr><th>Group</th><td>Group 05</td></tr>
                    <tr><th>Submission</th><td>08 October 2026 (final report)</td></tr>
                  </tbody>
                </table>
              </div>
            </div>
            <div>
              <span className="eyebrow">Supervisors</span>
              <h2>Submitted to</h2>
              <div className="card mt-16">
                <h3>Dr. Asief Javed</h3>
                <p>Assistant Professor, Department of Mechatronics Engineering, KUET</p>
              </div>
              <div className="card mt-16">
                <h3>Mahib Tanvir</h3>
                <p>Assistant Professor, Department of Mechatronics Engineering, KUET</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="section alt">
        <div className="container">
          <span className="eyebrow">Members</span>
          <h2>Team members</h2>
          <div className="grid-3 mt-24">
            {members.map((m) => (
              <div className="card" key={m.roll}>
                <div className="tag">Roll {m.roll}</div>
                <h3>{m.name}</h3>
                <p>Group 05 member</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <span className="eyebrow">Downloads</span>
          <h2>Reports & resources</h2>
          <div className="grid-3 mt-24">
            <a className="card card-link" href={withBasePath("/docs/exoskeleton-final-report.pdf")} target="_blank" rel="noreferrer">
              <div className="tag">PDF</div>
              <h3>Final Project Report</h3>
              <p>21-page course report with methodology, calibration, results, cost, and references.</p>
            </a>
            <a className="card card-link" href={withBasePath("/docs/exoskeleton-report.pdf")} target="_blank" rel="noreferrer">
              <div className="tag">PDF</div>
              <h3>IEEE-format Paper</h3>
              <p>6-page IEEE-style paper focused on design, actuator tradeoff, and RViz simulation.</p>
            </a>
            <a className="card card-link" href={withBasePath("/stl")}>
              <div className="tag">STL · ZIP</div>
              <h3>3D-Printable STL Files</h3>
              <p>107 STL parts in ZIP archives with a searchable file index and a portable URDF.</p>
            </a>
            <a className="card card-link" href="https://github.com/rahat728/exoskeleton" target="_blank" rel="noreferrer">
              <div className="tag">GitHub</div>
              <h3>Source Repository</h3>
              <p>URDF, meshes, ROS 2 launch files, ESP32 firmware, and bridge scripts.</p>
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
