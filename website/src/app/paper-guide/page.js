import Link from "next/link";

export const metadata = {
  title: "Conference Paper Guide | Hand Exoskeleton",
  description:
    "Section-by-section guide for writing an IEEE-style conference paper from this flex-sensor hand exoskeleton project.",
};

const sections = [
  {
    id: "title",
    label: "Title & Authors",
    what: "A short, specific title that states what you built and for what purpose. Author block with names, department, university, and email.",
    how: [
      "Use this formula: [System/Method] + [what it is] + [application]. Keep it ~10-15 words.",
      "Avoid vague words like 'study', 'analysis', 'novel' unless you truly justify them.",
      "Author line: Full Name, Dept. of Mechatronics Engineering, KUET, Khulna, Bangladesh, email.",
      "Confirm author order and spelling with your team before submission.",
    ],
    exampleMine:
      "Flex-Sensor-Driven Low-Cost Hand Exoskeleton for Post-Stroke Finger Rehabilitation",
    exampleOther:
      "Illustrative pattern (adapt, do not copy): \"A Low-Cost EMG-Controlled Hand Exoskeleton for Rehabilitation Assistance\" / \"Design and Validation of a 3D-Printed Soft Hand Exoskeleton for Stroke Patients\". Notice: system + control/material cue + application.",
    findReal:
      "Search Google Scholar / IEEE Xplore: \"hand exoskeleton stroke rehabilitation low cost conference\". Open 3 recent IEEE papers and compare how they name the system and application.",
    evidence: ["Final author list + affiliations", "One-line project scope (5-finger, flex sensor, ESP32, rehab)"],
    evidenceHow:
      "Confirm names/emails from the team. Keep one canonical project name and reuse it in title, abstract, and conclusion.",
  },
  {
    id: "abstract",
    label: "Abstract",
    what: "One paragraph (about 150-250 words) that summarizes the whole paper: problem, gap, what you built, how you tested, key numbers, and the main limitation.",
    how: [
      "Write it LAST. Use a 5-part formula: Problem -> Gap -> What we built -> How we evaluated -> Key result + limitation.",
      "Include 1-2 concrete numbers (cost, response time, trials, fingers). No citations, no undefined acronyms.",
      "Keep claims proportional: say 'feasibility test on a healthy volunteer', not 'clinically validated'.",
      "End with one forward-looking sentence (future work) only if space allows.",
    ],
    exampleMine:
      "Hand impairment after stroke limits independent daily activities and requires repetitive finger rehabilitation, while many robotic exoskeletons remain costly for low-resource settings. This paper presents a low-cost, five-finger assistive hand exoskeleton driven by flex-sensor input and MG90S micro servos controlled through an ESP32 and PCA9685. A 3D-printed linkage mechanism supports finger flexion-extension, and a ROS 2 URDF model was used for kinematic validation in RViz before hardware actuation. In a bench feasibility test on a healthy volunteer, the index finger achieved a mean response time of about 176 ms over 12 trials, and the prototype component cost was approximately BDT 4,812. The results indicate feasibility for low-cost assisted motion, while closed-loop control and supervised clinical evaluation remain future work.",
    exampleOther:
      "Illustrative pattern: \"[Problem] affects ... [Gap] Existing devices are ... [Build] We present a ... using ... [Test] The prototype was evaluated by ... [Result] achieving ... [Limit] Future work will ...\". Real papers follow this exact flow in 5-7 sentences.",
    findReal:
      "Pick 2 IEEE rehab-robotics abstracts and highlight each sentence's role (problem/gap/method/result/limit). Match your sentence count to the target conference style.",
    evidence: ["1 key metric (e.g., ~176 ms, 12 trials)", "Prototype cost (BDT 4,812)", "System summary (5 fingers, ESP32, PCA9685, MG90S, ROS 2/RViz)", "Test condition (bench, healthy volunteer)"],
    evidenceHow:
      "Pull numbers from your measured results table/plot. Do not guess numbers; if a number is not measured, write the claim qualitatively.",
  },
  {
    id: "keywords",
    label: "Keywords",
    what: "4-6 searchable terms that help indexing and discovery.",
    how: [
      "Mix system terms + application terms + method terms.",
      "Use terms a reader would actually search (not overly broad like 'engineering').",
      "Keep formatting consistent with the template (comma/semicolon separated).",
    ],
    exampleMine:
      "Hand exoskeleton, stroke rehabilitation, flex sensor, ESP32, servo actuation, assistive robotics",
    exampleOther:
      "Illustrative pattern: \"wearable hand exoskeleton, post-stroke rehabilitation, flex sensor, embedded control, ROS 2\".",
    findReal:
      "Look at keywords in 3 similar IEEE papers and reuse common standard terms (e.g., 'assistive robotics', 'rehabilitation robot').",
    evidence: ["Final list of system components and application terms"],
    evidenceHow:
      "Derive directly from your title/abstract. Avoid adding a keyword for something not discussed in the paper.",
  },
  {
    id: "intro",
    label: "I. Introduction",
    what: "Explains why the problem matters, what existing solutions miss, and what this paper contributes.",
    how: [
      "Structure: broad problem (stroke/hand impairment) -> why repetitive rehab matters -> existing solutions and their gap (cost/complexity/home use) -> your approach -> 3-4 bullet contributions -> paper organization (optional).",
      "Cite recent related work to support the gap, not just to list papers.",
      "Be honest: do not claim clinical validation if you only did feasibility testing.",
      "End with a clear contribution list starting with: 'The main contributions of this work are:'",
    ],
    exampleMine:
      "Stroke is a major cause of long-term disability, and impaired hand function directly reduces independence in daily activities. Recovery often depends on repetitive, task-oriented finger training, but one-to-one physiotherapy is labor-intensive and difficult to sustain after discharge, especially in low-resource settings. Existing robotic hand exoskeletons can deliver consistent motion assistance, yet many systems remain expensive or complex for home use. This work presents a low-cost, five-finger hand exoskeleton prototype that uses flex-sensor input, an ESP32 controller, and MG90S servos to assist grasp-and-release motion. The main contributions are: (1) a low-cost 3D-printed five-finger linkage design, (2) an ESP32/PCA9685 control architecture with flex-sensor-based actuation modes, (3) a ROS 2 URDF/RViz kinematic model for safe motion validation, and (4) bench characterization of response time and feasibility on a healthy volunteer.",
    exampleOther:
      "Illustrative pattern: paragraph 1 = global problem + impact; paragraph 2 = what others did + limitation; paragraph 3 = 'In this paper, we propose...' + contribution bullets.",
    findReal:
      "In IEEE Xplore, read Introductions of 2 hand-exoskeleton papers. Mark where they state the gap and where they list contributions; mirror that structure.",
    evidence: ["1-2 rehab/stat citations (stroke impact) [reported/cited]", "2-4 related-work citations showing cost/complexity gap", "Your contribution list (must match what you actually built/tested)"],
    evidenceHow:
      "Use WHO/stroke rehab sources for the problem statement. For the gap, collect papers on commercial/academic hand exoskeletons and note their cost/complexity/DOF. Only list contributions you can prove in Results.",
  },
  {
    id: "related",
    label: "II. Related Work",
    what: "A focused comparison of prior work, organized by theme, that positions your work.",
    how: [
      "Group by theme, not paper-by-paper: e.g., rigid linkage exoskeletons, soft/glove systems, sensor/actuation strategies, low-cost prototypes.",
      "For each theme: what works + what limitation remains.",
      "End with a positioning paragraph/table: how your work differs (cost, simplicity, local availability, open design, 5-finger actuation).",
      "A small comparison table (system, actuation, sensing, DOF/fingers, cost, limitation) is very effective.",
    ],
    exampleMine:
      "Prior hand exoskeletons can be broadly grouped into rigid linkage devices and soft glove-based systems. Rigid linkage designs provide structured finger guidance and predictable joint motion, but many reported systems require multiple actuators, complex mechanisms, or high-cost components. Soft wearable systems improve comfort and wearability, yet they can be harder to model kinematically and may offer limited force transmission. Low-cost prototypes demonstrate feasibility, but often report limited sensing, incomplete integration, or minimal quantitative characterization. Compared with these works, the proposed system focuses on a reproducible, locally available, five-finger PLA linkage prototype with flex-sensor input, ESP32/PCA9685 control, ROS 2/RViz kinematic validation, and basic response-time characterization at a component cost of about BDT 4,812.",
    exampleOther:
      "Illustrative pattern: \"Author et al. [x] developed... however...\" is weak when repeated. Better: \"Rigid-linkage systems [x]-[y] offer..., but... Soft-glove systems [z] improve..., yet... In contrast, our work...\"",
    findReal:
      "Collect 6-10 related papers. Make a spreadsheet (paper, type, actuator, sensor, fingers, cost, test, limitation). Turn rows into 2-3 theme paragraphs + 1 comparison table.",
    evidence: ["6-10 references", "Comparison table (at least 4 systems)", "Your own specs for the comparison row"],
    evidenceHow:
      "Export BibTeX from Google Scholar/Zotero. Build the table in Markdown/LaTeX first; verify every compared number from the source paper (mark unknown as 'NR').",
  },
  {
    id: "method",
    label: "III. Methodology / System Design",
    what: "The core technical section: how the system is designed. A reader should understand and roughly reproduce it.",
    how: [
      "Split into subsections: A. Mechanical Design, B. Electronics, C. Control/Firmware, D. Kinematic Model (ROS 2/URDF).",
      "Give real parameters: materials, finger count, actuator model, supply voltage, I2C pins, ADC, sampling/filtering, PWM driver, joint mapping.",
      "Justify key decisions (e.g., one MG90S per finger for cost/weight; PLA for rapid prototyping; ROS 2 RViz for safe validation before hardware).",
      "Put a system block diagram and circuit/CAD figure here; reference them as Fig. 1, Fig. 2.",
    ],
    exampleMine:
      "A. Mechanical Design: The prototype uses a 3D-printed PLA five-finger linkage, with one servo-driven mechanism per finger to support flexion and extension. The CAD model was developed in SolidWorks and exported as STL meshes for fabrication and URDF visualization. B. Electronics: An ESP32 reads flex-sensor inputs and commands five MG90S servos through a PCA9685 PWM driver over I2C (GPIO21/22). The servo rail uses a 5 V supply with common ground. C. Control: Firmware supports manual slider control, center, and automatic cycling, and exposes HTTP commands (/command, /position) for external control. D. Kinematic Model: A ROS 2 URDF model represents the wrist and finger joints; joint1 of each finger is mapped from [-1.2, 1.6] rad to servo angles with per-servo safety limits.",
    exampleOther:
      "Illustrative pattern: start with a system overview figure, then one subsection per subsystem. Each subsection ends with a design choice: \"...was selected because...\".",
    findReal:
      "Check Method sections of similar exoskeleton papers for how they report parameters (tables for component specs are common). Reuse the structure, not the text.",
    evidence: ["System block diagram (Fig.)", "Circuit diagram (Fig.)", "CAD/exploded/prototype photo (Fig.)", "Component spec table", "Control flow / mapping table (joint->servo, limits)"],
    evidenceHow:
      "Export diagrams from your existing website/images (`system-architecture.png`, `circuit-diagram.png`, CAD renders). Make a table for components (ESP32, PCA9685, MG90S x5, flex sensors, 5V supply) and a table for servo limits/mapping from code.",
  },
  {
    id: "implementation",
    label: "IV. Implementation",
    what: "How you actually built, integrated, and operated the prototype. Can be merged into Methodology for short papers.",
    how: [
      "Show the real prototype (photo) and the operating modes (Manual/Center/Auto).",
      "Mention practical integration details: calibration, servo range limits, common ground, external 5 V rail, web UI/serial monitoring.",
      "Keep it factual: what was built, how it runs, what interfaces exist (web UI, ROS 2 bridge).",
      "If page limit is tight, merge as 'III. System Design and Implementation'.",
    ],
    exampleMine:
      "The prototype was assembled using 3D-printed PLA parts, five MG90S servos, and an ESP32-PCA9685 control stack. Each servo was calibrated to a safe angle range (S1 80-180, S2 0-100, S3 80-180, S4 30-130, S5 80-180) before full-hand operation. The firmware provides a web interface for manual slider control and Auto/Center/Stop commands. For ROS 2 operation, a bridge node subscribes to /joint_states and sends mapped HTTP servo commands to the ESP32, enabling RViz-driven motion on the physical hand.",
    exampleOther:
      "Illustrative pattern: \"The system was implemented using... The prototype operates in two modes: ... Safety limits were applied by...\"",
    findReal:
      "Look for 'Implementation' or 'Prototype Development' subsections in conference papers; note how they separate design (why) from implementation (how built).",
    evidence: ["Assembled prototype photo", "Mode description (Manual/Auto/Center)", "Calibration/range table", "Interface screenshot (web UI or RViz)"],
    evidenceHow:
      "Take clear photos with neutral background. Capture web UI and RViz screenshots. Record the exact servo limits from firmware/bridge code (do not round differently across sections).",
  },
  {
    id: "results",
    label: "V. Results and Discussion",
    what: "Evidence that the system works, plus honest analysis of what the results mean and where they fall short.",
    how: [
      "Report measurements, not opinions. Use tables/plots: calibration, response time, step response, demo observation.",
      "State test conditions clearly: which finger, how many trials, sampling/setup, subject type (healthy volunteer), bench test.",
      "Include at least: one result table/plot + one discussion paragraph + one limitations paragraph.",
      "Never overclaim. 'Feasibility test on one healthy volunteer' is not 'clinical validation'. Explain anomalies (saturation, narrow span, loose fasteners).",
    ],
    exampleMine:
      "The prototype was evaluated in a bench feasibility test on a healthy volunteer. For index-finger actuation, the measured mean response time was approximately 176 ms over 12 trials. Flex-sensor calibration data was used to map sensor readings to bend percentage, and a step-response plot was recorded to observe actuation behavior. The results show that the system can produce repeatable assisted finger motion at low cost. However, the evaluation is limited to a single healthy volunteer, no force/torque sensing was included, and mechanical fasteners require reinforcement for durable long-term use. Therefore, the prototype demonstrates feasibility but not clinical effectiveness.",
    exampleOther:
      "Illustrative pattern: \"Table II summarizes... Fig. 5 shows... The mean ... was ... over N trials. These results indicate..., however...\" (result -> number -> interpretation -> limitation).",
    findReal:
      "Find a paper with a small prototype test and observe how they report N, mean/range, setup, and limitations. Use the same level of precision.",
    evidence: ["Calibration plot/table (ADC/resistance vs bend)", "Response-time table/plot (mean ~176 ms, 12 trials, index finger)", "Step-response plot", "Demo video/photos (pick-place/flex-sensor)", "Limitations list"],
    evidenceHow:
      "Log trials in CSV (trial, finger, command_time, response_time_ms). Compute mean/median/min/max. Plot with labeled axes and units (ms, %, V). For videos, keep a stable camera and note test conditions in caption.",
  },
  {
    id: "conclusion",
    label: "VI. Conclusion & Future Work",
    what: "A short wrap-up of what was achieved and concrete next steps.",
    how: [
      "Mirror the introduction: problem + what you delivered + key result.",
      "Do not introduce new results or new citations unless necessary.",
      "Future work must be specific and realistic: closed-loop PID with feedback, stronger fasteners/material, safety layer (current/force limit), ethics-approved multi-subject study.",
      "Keep it to one short paragraph (or 2 max).",
    ],
    exampleMine:
      "This paper presented a low-cost, five-finger flex-sensor-driven hand exoskeleton for post-stroke rehabilitation assistance using an ESP32, PCA9685, and MG90S actuators. The 3D-printed prototype and ROS 2/RViz kinematic model demonstrated feasible assisted finger motion, with an index-finger mean response time of about 176 ms over 12 trials. Future work will add closed-loop sensing and control, improve mechanical durability, and evaluate the device in a supervised, ethics-approved study with stroke participants.",
    exampleOther:
      "Illustrative pattern: \"This work demonstrated... achieved... Future work includes (1)... (2)... (3)...\"",
    findReal:
      "Compare your conclusion with your abstract: they should agree on numbers and claims. Check 2 IEEE papers for how specific their future-work items are.",
    evidence: ["Same key numbers as abstract/results", "3 concrete future-work items"],
    evidenceHow:
      "Copy the verified numbers from Results (not memory). Pick future work that directly fixes your stated limitations.",
  },
  {
    id: "references",
    label: "References",
    what: "All cited sources in IEEE format, complete and consistent.",
    how: [
      "Cite primary sources (original papers, standards, WHO reports), not random blogs.",
      "Use a reference manager (Zotero/Mendeley) with IEEE style.",
      "Every in-text citation [n] must appear in the list, and every list item must be cited.",
      "Include a mix: foundational + recent (last 3-5 years) + directly relevant hand-exoskeleton works.",
    ],
    exampleMine:
      "[1] A. Author, \"Title of paper,\" in Proc. IEEE Conf. Name, City, Country, Year, pp. xx-xx.  [2] World Health Organization, \"Stroke, Cerebrovascular accident,\" 2024. [Online]. Available: ... (use real sources you actually cite).",
    exampleOther:
      "Illustrative IEEE patterns: conference paper, journal article, website/report. Follow the exact punctuation/capitalization of the IEEE template.",
    findReal:
      "Use Zotero + IEEE style, then manually verify author names, year, pages, and DOI. Do not trust auto-metadata blindly.",
    evidence: ["BibTeX/library of all cited works", "DOI/URL for each source", "Conference template (IEEE)"],
    evidenceHow:
      "While writing, add citation keys immediately. Before submission, run a citation check: search for '[' in text and match to reference list count.",
  },
];
const checklist = [
  "Title clearly states the system and application.",
  "Abstract includes problem, method, key number(s), and a limitation.",
  "Every figure/table is referenced in text (e.g., 'Fig. 2 shows...').",
  "Figures have readable labels, units, and captions that stand alone.",
  "Claims match evidence (no clinical claims from a bench/healthy-volunteer test).",
  "Limitations and future work are stated honestly and specifically.",
  "All acronyms defined on first use (ESP32, PCA9685, ADC, PID, DOF, ROS 2).",
  "References are in IEEE format and all cited in text.",
  "Numbers are consistent everywhere (ms, BDT, degrees, joint limits).",
  "Page limit, margin, font, and template match the conference CFP.",
];

const mistakes = [
  { bad: "\"This will revolutionize stroke rehabilitation.\"", good: "\"This prototype demonstrates a low-cost feasibility platform for assisted finger motion.\"" },
  { bad: "No numbers in results.", good: "Report mean/median/range, number of trials, and test conditions (e.g., ~176 ms, 12 trials, index finger)." },
  { bad: "One giant Methods section with no structure.", good: "Split into Mechanical, Electronics, Control/Firmware, and Validation subsections." },
  { bad: "Blurry screenshots, unlabeled axes.", good: "Export clean figures; label axes with units; write a descriptive caption." },
  { bad: "Listing related papers one by one.", good: "Group by theme and end with how your work differs (add a comparison table)." },
  { bad: "Claiming clinical validation from one healthy-volunteer test.", good: "State it as a bench feasibility test and define the next evaluation step." },
];

export default function PaperGuide() {
  return (
    <>
      <section className="page-hero">
        <div className="container">
          <span className="eyebrow">Writing guide</span>
          <h1>How to Write a Conference Paper</h1>
          <p className="lead">
            A practical, section-by-section guide for writing an IEEE-style conference paper from
            this flex-sensor hand exoskeleton project. For every section: what to write, how to
            write, an example you can adapt, how to learn from other papers, and what evidence to
            collect.
          </p>
          <div className="hero-actions">
            <a className="btn btn-primary" href="#outline">See the section guide</a>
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
                Before writing, write one sentence that captures the whole paper. If you cannot say it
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
                hand exoskeleton to support post-stroke finger rehabilitation using an ESP32,
                PCA9685, and MG90S servos on a 3D-printed linkage, and characterized feasibility
                (mean ~176 ms index-finger response, 12 trials, ~BDT 4,812 component cost) on a
                healthy volunteer.
              </p>
            </div>
            <div className="card">
              <div className="tag">Quick rules</div>
              <ul className="check-list">
                <li>One paper = one clear contribution. Don’t include everything.</li>
                <li>Write for a smart reader who is not in your lab.</li>
                <li>Back every claim with a figure, table, measurement, or citation.</li>
                <li>Be honest about limits — reviewers trust honest papers.</li>
                <li>Start with figures and tables, then write text around them.</li>
              </ul>
            </div>
          </div>

          <div className="note mt-24">
            <strong>How to use the "other paper" examples below:</strong> They are shown as{" "}
            <em>illustrative patterns</em> (so you can see the structure) — not copied text from a
            specific paper. For real examples, search IEEE Xplore/Google Scholar (keywords given in
            each section), open 2-3 recent papers, and study how they write that section. Never
            copy sentences; adapt the structure and cite sources.
          </div>
        </div>
      </section>

      <section className="section alt" id="outline">
        <div className="container">
          <span className="eyebrow">Paper structure</span>
          <h2>Section-by-section guide (IEEE style)</h2>
          <p className="lead">
            Most engineering conference papers follow this flow. Adjust names to your conference
            template, but keep the same logic.
          </p>

          <div className="mt-32" style={{ display: "grid", gap: 20 }}>
            {sections.map((s) => (
              <div className="card" key={s.id} id={s.id}>
                <div style={{ display: "flex", gap: 12, alignItems: "center", flexWrap: "wrap" }}>
                  <div className="tag">{s.label}</div>
                </div>

                <div className="grid-2 mt-16" style={{ alignItems: "start" }}>
                  <div>
                    <h3>What to write</h3>
                    <p>{s.what}</p>
                    <h3 className="mt-16">How to write</h3>
                    <ul style={{ color: "var(--muted)", paddingLeft: "1.2rem" }}>
                      {s.how.map((t, i) => (
                        <li key={i} style={{ marginBottom: 8 }}>{t}</li>
                      ))}
                    </ul>
                  </div>

                  <div>
                    <h3>Evidence you need</h3>
                    <ul style={{ color: "var(--muted)", paddingLeft: "1.2rem" }}>
                      {s.evidence.map((e, i) => (
                        <li key={i} style={{ marginBottom: 8 }}>{e}</li>
                      ))}
                    </ul>
                    <div className="note" style={{ marginTop: 12 }}>
                      <strong>How to make it:</strong> {s.evidenceHow}
                    </div>
                  </div>
                </div>

                <div className="note mt-16" style={{ borderLeft: "4px solid var(--accent)" }}>
                  <strong>Example (this project, by me):</strong>
                  <p style={{ marginTop: 8, marginBottom: 0 }}>{s.exampleMine}</p>
                </div>

                <div className="note mt-16" style={{ borderLeft: "4px solid #7a8fa3" }}>
                  <strong>Example (from other papers, how to use):</strong>
                  <p style={{ marginTop: 8, marginBottom: 0 }}>{s.exampleOther}</p>
                  <p style={{ marginTop: 8, marginBottom: 0, fontSize: "0.92rem" }}>
                    <strong>Find real examples:</strong> {s.findReal}
                  </p>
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
                System block diagram, circuit/CAD, prototype photo, and 2-3 key result plots. Each
                figure should answer one question.
              </p>
            </div>
            <div className="card">
              <div className="tag">Tables</div>
              <h3>What to include</h3>
              <p>
                Component specs/cost, comparison with prior work, and measured results. Tables are
                best for dense numbers readers need to compare.
              </p>
            </div>
            <div className="card">
              <div className="tag">Captions</div>
              <h3>Write real captions</h3>
              <p>
                A caption should let the reader understand the figure without hunting in the text.
                Include conditions/units (e.g., "index finger, 12 trials, mean ~176 ms").
              </p>
            </div>
          </div>

          <div className="card mt-24">
            <div className="tag">Evidence builder (quick)</div>
            <h3>Minimum evidence pack for this project</h3>
            <div className="grid-2 mt-16" style={{ alignItems: "start" }}>
              <ul className="check-list">
                <li>Fig: system architecture (sensor -&gt; ESP32 -&gt; PCA9685 -&gt; servos).</li>
                <li>Fig: circuit/wiring + prototype photo.</li>
                <li>Fig: CAD or linkage view.</li>
                <li>Fig: ROS 2/RViz model (joint validation).</li>
                <li>Plot: flex-sensor calibration (axis units, sample count).</li>
                <li>Plot/table: response time (mean, N, finger, condition).</li>
              </ul>
              <ul className="check-list">
                <li>Table: component specs + cost (total ~BDT 4,812).</li>
                <li>Table: servo/joint mapping + safe angle limits.</li>
                <li>Table: comparison with 3-4 prior works (type, sensing, actuation, cost, limit).</li>
                <li>Demo evidence: short video + 1-frame still image for the paper.</li>
                <li>Test log: CSV of trials (raw data you can defend in Q&amp;A).</li>
                <li>Limitation note: healthy volunteer, bench test, no force feedback.</li>
              </ul>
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
                figures, circuit diagram, calibration plots, response-time data, cost table, demo
                videos, and an IEEE draft in the repo. Start by picking the 6-8 strongest
                figures/tables, then build the paper around them.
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
