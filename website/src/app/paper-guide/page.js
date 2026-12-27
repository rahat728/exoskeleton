import Link from "next/link";

export const metadata = {
  title: "Conference Paper Guide | Hand Exoskeleton",
  description:
    "A practical guide to writing an IEEE-style conference paper, with examples from this flex-sensor hand exoskeleton project.",
};

const sections = [
  {
    id: "title",
    label: "Title & Authors",
    what: "A short, specific title that states what you built and why. List authors, affiliations, and emails.",
    tips: [
      "Name the system and the application: e.g., “Flex-Sensor-Driven Hand Exoskeleton for Post-Stroke Rehabilitation”.",
      "Avoid vague titles like “A Study on Robotics”.",
      "Keep it under ~15 words when possible.",
    ],
    example:
      "Flex-Sensor-Driven Low-Cost Hand Exoskeleton for Post-Stroke Rehabilitation — with author names, Department of Mechatronics Engineering, KUET.",
  },
  {
    id: "abstract",
    label: "Abstract",
    what: "A single paragraph (usually 150–250 words) summarizing the whole paper.",
    tips: [
      "Follow this 5-part formula: problem → gap → what you built → how you evaluated → key result.",
      "Include 1–2 concrete numbers (cost, response time, number of trials/fingers).",
      "Do not add citations or undefined acronyms; write it last.",
    ],
    example:
      "State the stroke/rehab problem, mention costly commercial devices as the gap, describe the 5-finger ESP32 + flex-sensor + MG90S prototype, then report the measured result (e.g., ~176 ms mean response, 12 trials, ৳4,812 cost) and the main limitation.",
  },
  {
    id: "keywords",
    label: "Keywords",
    what: "4–6 searchable terms that help indexing.",
    tips: ["Use terms readers would search for.", "Mix system and application terms."],
    example:
      "Hand exoskeleton, stroke rehabilitation, flex sensor, ESP32, servo actuation, assistive robotics.",
  },
  {
    id: "intro",
    label: "I. Introduction",
    what: "Explains why the problem matters, what existing solutions miss, and what your paper contributes.",
    tips: [
      "Start broad (stroke impairs hand function) and narrow to the specific gap (low-cost, home-use).",
      "Cite recent related work to show the gap (not just to list papers).",
      "End with a clear contribution list: “This paper presents…” (3–4 bullet-style contributions).",
      "Keep it honest — do not claim clinical validation if you only did a feasibility test.",
    ],
    example:
      "Motivate repetitive hand therapy → note commercial exoskeletons are expensive/complex → contribute: (1) low-cost 5-finger design, (2) ESP32/PCA9685 control with flex-sensor input, (3) ROS 2/RViz kinematic validation, (4) prototype characterization.",
  },
  {
    id: "related",
    label: "II. Related Work",
    what: "A focused comparison with previous work, organized by theme (not paper-by-paper summaries).",
    tips: [
      "Group by theme: rigid linkage exoskeletons, soft/glove systems, sensor strategies, low-cost prototypes.",
      "For each group, say what works and what limitation remains.",
      "End by positioning your work: how it differs (cost, simplicity, open design, local availability).",
      "Use a small comparison table if you have 4+ comparable systems.",
    ],
    example:
      "Compare glove-based vs. linkage-based designs, tendon vs. direct servo actuation, and high-cost commercial systems vs. low-cost academic prototypes; position this project as a reproducible ৳4,812 PLA linkage prototype.",
  },
  {
    id: "method",
    label: "III. Methodology / System Design",
    what: "The core technical section: how the system is designed. A reader should be able to understand and reproduce it.",
    tips: [
      "Break into subsections: Mechanical Design, Electronics, Control/Software, Kinematic Model.",
      "Include the key design decisions and why (e.g., MG90S for cost/weight, one servo per finger).",
      "Add a system block diagram and a circuit/CAD figure — figures carry a lot of weight in conferences.",
      "Give real parameters: dimensions, materials, voltage, PWM frequency, ADC resolution, sampling rate.",
    ],
    example:
      "Describe the 4-bridge MCP/PIP/DIP-aligned linkage, PLA printing settings, ESP32 + PCA9685 wiring, flex-sensor voltage divider (9.4 kΩ, 3.3 V, 12-bit ADC, 200 Hz, Kalman filter), and the ROS 2 URDF joint mapping.",
  },
  {
    id: "implementation",
    label: "IV. Implementation",
    what: "How you actually built and integrated it. Can be merged with Methodology for short papers.",
    tips: [
      "Show the prototype (photo) and explain the operating modes (Manual/Auto).",
      "Mention practical integration details: common ground, external 5 V rail, servo calibration.",
      "If space is tight, merge with Methodology as “Design and Implementation”.",
    ],
    example:
      "Assembled 5-finger PLA prototype, calibrated servo ranges, implemented GUI/Auto modes over USB-serial, and displayed real-time sensor data.",
  },
  {
    id: "results",
    label: "V. Results and Discussion",
    what: "Evidence that the system works, plus honest analysis of what the results mean.",
    tips: [
      "Report measurements, not opinions: tables and plots (ADC vs resistance, response time, step response).",
      "State the test conditions: how many trials, which finger, who was the subject (healthy volunteer).",
      "Include a discussion/limitations paragraph — reviewers trust honest papers more.",
      "Never overclaim: ‘feasibility test on one healthy volunteer’ is not ‘clinical validation’.",
      "Explain anomalies (e.g., ADC saturation at rest, narrow usable span).",
    ],
    example:
      "Report 15-sample calibration (Bend% = 0.169·R + 0.41), 12-trial response time (mean ~176 ms), step response plot, and a limitations note (no force measurement, 1 volunteer, loose fasteners).",
  },
  {
    id: "conclusion",
    label: "VI. Conclusion & Future Work",
    what: "A short wrap-up of what was achieved and the concrete next steps.",
    tips: [
      "Mirror the introduction: restate the problem and what you delivered.",
      "Do not introduce new results here.",
      "Future work should be specific and realistic (closed-loop PID, stronger fasteners, safety layer, ethics-approved patient study).",
    ],
    example:
      "Built and characterized a low-cost 5-finger exoskeleton prototype; next steps are sensor-driven closed-loop control, mechanical reinforcement, and supervised clinical evaluation.",
  },
  {
    id: "references",
    label: "References",
    what: "Cited sources in IEEE format.",
    tips: [
      "Cite primary sources (original papers), not random blogs.",
      "Use a reference manager (Zotero/Mendeley) and IEEE style.",
      "Make sure every citation in text appears in the reference list, and vice versa.",
      "Include recent work (last 3–5 years) alongside foundational papers.",
    ],
    example:
      "[1] A. Author, “Title,” IEEE Trans. ..., vol. x, no. y, pp. z, Year.  Use IEEE citation style consistently.",
  },
];

const checklist = [
  "Title clearly states the system and application.",
  "Abstract includes problem, method, a number, and a limitation.",
  "Every figure/table is referenced in text (e.g., “Fig. 2 shows…”).",
  "Figures have readable labels, units, and captions.",
  "Claims match the evidence (no clinical claims from a bench test).",
  "Limitations and future work are stated honestly.",
  "All acronyms are defined on first use (ESP32, ADC, PID, DOF).",
  "References are in IEEE format and all cited in text.",
  "Page limit, margin, font, and template match the conference call for papers.",
  "Proofread for grammar, consistent units (ms, V, Ω, °), and spelling of author names.",
];

const mistakes = [
  { bad: "“This will revolutionize stroke rehabilitation.”", good: "“This prototype demonstrates a low-cost feasibility platform for assisted finger motion.”" },
  { bad: "No numbers in results.", good: "Report mean/median/range, number of trials, and test conditions." },
  { bad: "One giant Methods section with no structure.", good: "Split into Mechanical, Electronics, Control, and Validation subsections." },
  { bad: "Blurry screenshots, unlabeled axes.", good: "Export clean figures; label axes with units; write a descriptive caption." },
  { bad: "Listing related papers one by one.", good: "Group by theme and end with how your work differs." },
];

export default function PaperGuide() {
  return (
    <>
      <section className="page-hero">
        <div className="container">
          <span className="eyebrow">Writing guide</span>
          <h1>How to Write a Conference Paper</h1>
          <p className="lead">
            A practical, step-by-step guide for writing an IEEE-style conference paper — with
            examples drawn from this flex-sensor hand exoskeleton project. Use it as a template when
            turning your project work into a paper.
          </p>
          <div className="hero-actions">
            <a className="btn btn-primary" href="#outline">See the paper outline</a>
            <a className="btn btn-outline" href="#checklist">Submission checklist</a>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <span className="eyebrow">Before you start</span>
          <h2>Know your paper in one sentence</h2>
          <div className="grid-2 mt-24">
            <div>
              <p className="muted">
                Before writing, write one sentence that captures your paper. If you cannot say it
                clearly, the paper will not be clear. Use this formula:
              </p>
              <div className="card mt-16" style={{ borderLeft: "4px solid var(--accent)" }}>
                <p style={{ color: "var(--ink)", fontWeight: 600 }}>
                  “We built <em>[system]</em> to solve <em>[problem]</em> for <em>[who]</em>, using{" "}
                  <em>[method]</em>, and showed <em>[key result]</em>.”
                </p>
              </div>
              <p className="muted mt-16">
                <strong>Example (this project):</strong> We built a low-cost, 5-finger flex-sensor
                hand exoskeleton to support post-stroke hand rehabilitation using an ESP32, MG90S
                servos, and a 3D-printed linkage, and characterized its response (mean ~176 ms) in a
                healthy-volunteer feasibility test.
              </p>
            </div>
            <div className="card">
              <div className="tag">Quick rules</div>
              <ul className="check-list">
                <li>One paper = one clear contribution. Don’t try to include everything.</li>
                <li>Write for a reader who is smart but not in your lab.</li>
                <li>Back every claim with a figure, table, measurement, or citation.</li>
                <li>Be honest about limits — it builds credibility.</li>
                <li>Start with figures and tables, then write the text around them.</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      <section className="section alt" id="outline">
        <div className="container">
          <span className="eyebrow">Paper structure</span>
          <h2>Section-by-section guide (IEEE style)</h2>
          <p className="lead">
            Most engineering conference papers follow this structure. Adjust section names to your
            conference template, but keep the same flow.
          </p>
          <div className="grid-2 mt-32">
            {sections.map((s) => (
              <div className="card" key={s.id} id={s.id}>
                <div className="tag">{s.label}</div>
                <h3>What to write</h3>
                <p>{s.what}</p>
                <h3 className="mt-16">Tips</h3>
                <ul style={{ color: "var(--muted)", paddingLeft: "1.2rem" }}>
                  {s.tips.map((t, i) => (
                    <li key={i} style={{ marginBottom: 8 }}>{t}</li>
                  ))}
                </ul>
                <div className="note" style={{ marginTop: 16 }}>
                  <strong>Example:</strong> {s.example}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <span className="eyebrow">Writing quality</span>
          <h2>Common mistakes (and better versions)</h2>
          <div className="table-wrap">
            <table>
              <thead>
                <tr>
                  <th>Weak</th>
                  <th>Stronger</th>
                </tr>
              </thead>
              <tbody>
                {mistakes.map((m, i) => (
                  <tr key={i}>
                    <td style={{ color: "#8a3b3b" }}>{m.bad}</td>
                    <td style={{ color: "#1f6a5a" }}>{m.good}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      <section className="section alt">
        <div className="container">
          <span className="eyebrow">Figures &amp; tables</span>
          <h2>Make your evidence easy to see</h2>
          <div className="grid-3 mt-24">
            <div className="card">
              <div className="tag">Figures</div>
              <h3>What to include</h3>
              <p>
                System block diagram, circuit/CAD, prototype photo, and 2–3 key result plots. Each
                figure should answer one question.
              </p>
            </div>
            <div className="card">
              <div className="tag">Tables</div>
              <h3>What to include</h3>
              <p>
                Component specs/cost, comparison with prior work, and measured results. Tables are
                great for dense numbers readers need to compare.
              </p>
            </div>
            <div className="card">
              <div className="tag">Captions</div>
              <h3>Write real captions</h3>
              <p>
                A caption should let the reader understand the figure without hunting in the text.
                Include conditions/units (e.g., “index finger, 12 trials, mean ~176 ms”).
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="section" id="checklist">
        <div className="container">
          <span className="eyebrow">Before submission</span>
          <h2>Submission checklist</h2>
          <div className="grid-2 mt-24">
            <div className="card">
              <ul className="check-list">
                {checklist.map((c, i) => (
                  <li key={i}>{c}</li>
                ))}
              </ul>
            </div>
            <div>
              <div className="card">
                <div className="tag">A simple writing order</div>
                <h3>Don’t write from top to bottom</h3>
                <ol style={{ color: "var(--muted)", paddingLeft: "1.2rem" }}>
                  <li style={{ marginBottom: 8 }}>Collect results (figures, tables, numbers).</li>
                  <li style={{ marginBottom: 8 }}>Write Methodology / System Design (you know it best).</li>
                  <li style={{ marginBottom: 8 }}>Write Results and Discussion.</li>
                  <li style={{ marginBottom: 8 }}>Write Introduction (now you know what you contributed).</li>
                  <li style={{ marginBottom: 8 }}>Write Conclusion and Related Work.</li>
                  <li style={{ marginBottom: 8 }}>Write the Abstract last.</li>
                  <li style={{ marginBottom: 8 }}>Format references and proofread.</li>
                </ol>
              </div>
              <div className="note">
                <strong>Tip for this project:</strong> You already have the building blocks — CAD
                figures, circuit diagram, calibration plots, response-time data, cost table, and an
                IEEE draft in the repo. Start by picking the 6–8 strongest figures/tables, then
                build the paper around them.
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="section dark">
        <div className="container">
          <span className="eyebrow">Project resources</span>
          <h2>Use what you already have</h2>
          <p className="lead">
            This repo already contains material you can turn into a conference paper. Reuse the
            verified figures and measurements, and keep the claims honest.
          </p>
          <div className="grid-3 mt-32">
            <Link className="card card-link" href="/results" style={{ background: "#162231", borderColor: "#2a3a4a" }}>
              <div className="tag">Results</div>
              <h3 style={{ color: "#f3f7fb" }}>Plots &amp; measurements</h3>
              <p style={{ color: "#c8d6e2" }}>Calibration, response time, step response, and demo videos.</p>
            </Link>
            <Link className="card card-link" href="/design" style={{ background: "#162231", borderColor: "#2a3a4a" }}>
              <div className="tag">Design</div>
              <h3 style={{ color: "#f3f7fb" }}>CAD &amp; prototype figures</h3>
              <p style={{ color: "#c8d6e2" }}>SolidWorks models, linkage, and fabricated prototype photos.</p>
            </Link>
            <Link className="card card-link" href="/team" style={{ background: "#162231", borderColor: "#2a3a4a" }}>
              <div className="tag">Downloads</div>
              <h3 style={{ color: "#f3f7fb" }}>Existing IEEE draft</h3>
              <p style={{ color: "#c8d6e2" }}>See the IEEE-format paper and final report on the Team page.</p>
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
