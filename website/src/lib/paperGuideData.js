// Section-by-section data for the paper guide.
// "project" examples are generated from conferencePaper.js (single source of truth
// for the complete conference paper draft shown at /paper).
// "paper" examples are real verbatim excerpts from published papers with IEEE-format
// citations and DOI/URL links; no invented citations or fabricated quotes.

import {
  PAPER_CONTENT,
  PAPER_META,
  SECTION_COMPANIONS,
} from "./conferencePaper";

const paperSection = (key) => PAPER_CONTENT.filter((el) => el.section === key);

function projectExample({ sectionKey, venue, evidenceNote, extraElements = [] }) {
  return {
    kicker: "Example 1 - This project (exact excerpt from the conference paper)",
    paperTitle: PAPER_META.title,
    venue,
    elements: [...paperSection(sectionKey), ...extraElements],
    evidenceNote,
  };
}

const fig2 = PAPER_CONTENT.find((el) => el.type === "figure" && el.key === "fig2");

export const sections = [
  {
    id: "title",
    label: "Title & Authors",
    what:
      "A concise title that names the system, its actuation/sensing principle, and the application. Author block: full names, department, university, city/country, and emails.",
    how: [
      "Formula: [System / technology] + [what it does] + [target application]. Aim for 10-15 words.",
      "Avoid vague titles ('A Study on Robotics') and unproven adjectives ('revolutionary', 'novel') unless defensible.",
      "Each author name must match the submission PDF and the conference template exactly.",
      "Pair the title with one representative figure on page 1 so the reader sees the artifact immediately.",
    ],
    evidence: [
      "Final author list, affiliations, and emails.",
      "One strong prototype/assembly figure with a standalone caption that shows the title's claims visually.",
      "Title-to-requirements check: every noun in the title (e.g., 'flex sensor', 'five-finger', 'low-cost') must be justified in the paper.",
    ],
    evidenceHow:
      "Export a clean prototype photo or CAD render at >= 300 dpi; write a standalone caption (Fig. n) that states what is shown and its key parameters.",
    project: projectExample({
      sectionKey: "title",
      venue: "Title, authors and affiliation - paper page 1",
      extraElements: [fig2],
      evidenceNote:
        "The title names the system (active five-finger hand exoskeleton), sensing (flex sensor), and application (stroke rehabilitation); Fig. 2 shows the assembled artifact on paper page 1.",
    }),
    paper: {
      kicker: "Example 2 - Published paper (real excerpt, with evidence)",
      paperTitle: "Low-Cost 3D Printed Exoskeleton for Post-Stroke Hand Rehabilitation",
      authors:
        "Aron Grandi, Arun Prakash Karthikeyan, Elimar Vieira Vaz Junior, and Mario Covarrubias Rodriguez",
      affiliation: "Polytechnic University of Milan, Milan, Italy",
      venue: "Computer-Aided Design & Applications, vol. 19, no. 6, pp. 1207-1215, 2022",
      isTitlePage: true,
      blocks: [
        {
          heading: "Abstract (verbatim)",
          paragraphs: [
            "Strokes can lead to the paralysis of one or more parts of the human body and so stroke survivors more than often require rehabilitation to regain muscle coordination, for instance when trying to perform finger movements. For such an objective, an external device like an exoskeleton can be used. This paper presents a low-cost 3D printed hand exoskeleton with high flexibility degree to fit different hand, wrist, and finger sizes.",
          ],
        },
      ],
      evidence: {
        type: "table",
        tableCaption:
          "TABLE I. Design requirements stated in Section 1.1 of Grandi et al. (evidence behind the title's 'low-cost' and 'fit different sizes').",
        headers: ["Requirement", "Stated criterion in the paper"],
        rows: [
          ["Wearability", "Fit the patient's hand and forearm; maintain the desired position during exercises"],
          ["Adjustability", "Fit different patients and support a variety of rehabilitation exercises"],
          ["Price", "3D-print most parts on a domestic printer to enable home rehabilitation"],
          ["Compatibility", "Control software compatible with most computer brands and operating systems"],
        ],
      },
      citation:
        "A. Grandi, A. P. Karthikeyan, E. V. Vaz Junior, and M. Covarrubias Rodriguez, \"Low-Cost 3D Printed Exoskeleton for Post-Stroke Hand Rehabilitation,\" Computer-Aided Design & Applications, vol. 19, no. 6, pp. 1207-1215, 2022, doi: 10.14733/cadaps.2022.1207-1215.",
      url: "https://doi.org/10.14733/cadaps.2022.1207-1215",
      whyGood:
        "Every key term in the title ('low-cost', '3D printed', 'fit different sizes') is immediately defined as a testable requirement in Section 1.1 and later supported by cost and user-study tables.",
    },
  },
  {
    id: "abstract",
    label: "Abstract & Keywords",
    what:
      "One paragraph (150-250 words) summarizing problem, gap, system, evaluation, key quantitative result, and limitation; followed by 4-6 Index Terms.",
    how: [
      "Write it last, after every result is fixed. Use the 5-part chain: problem -> gap -> what was built -> how it was evaluated -> measured result + honest limitation.",
      "Include 1-2 concrete numbers with test conditions (e.g., 'mean ~176 ms over 12 trials on the index finger').",
      "No citations, no undefined acronyms, no claims stronger than the evidence (say 'feasibility test on one healthy volunteer', not 'clinical validation').",
      "IEEE format uses 'Abstract—' and 'Index Terms—' inline, not a bold 'Abstract' heading.",
    ],
    evidence: [
      "One verified result number + N trials + test condition.",
      "System cost or component count if cost is a contribution.",
      "A claim-to-evidence map: which figure/table/section proves each sentence of the abstract.",
    ],
    evidenceHow:
      "Make a 2-column table (abstract claim -> figure/table/section) before shipping. If a sentence has no evidence pointer, delete or soften it.",
    project: projectExample({
      sectionKey: "abstract",
      venue: "Abstract and Index Terms - paper page 1",
      evidenceNote:
        "Every number here (~176 ms, 12 trials, ~250 ADC counts, 4,812 taka) is repeated from Section V, and the final sentences state the exact limits of the evidence.",
      companion: SECTION_COMPANIONS.abstract,
    }),
    paper: {
      kicker: "Example 2 - Published paper (real excerpt, with evidence)",
      paperTitle: "Design Requirements of Generic Hand Exoskeletons and Survey of Hand Exoskeletons for Rehabilitation, Assistive or Haptic Use",
      authors: "Mine Sarac, Massimiliano Solazzi, and Antonio Frisoli",
      affiliation: "Stanford University; Scuola Superiore Sant'Anna, Pisa",
      venue: "IEEE Trans. Haptics, vol. 12, no. 4, pp. 400-413, Oct. 2019 (arXiv:1911.06408)",
      blocks: [
        {
          paragraphs: [
            "Abstract—Most current hand exoskeletons have been designed specifically for rehabilitation, assistive or haptic applications to simplify the design requirements. Clinical studies on post-stroke rehabilitation have shown that adapting assistive or haptic applications into physical therapy sessions significantly improves the motor learning and treatment process. The recent technology can lead to the creation of generic hand exoskeletons that are application-agnostic. In this paper, our motivation is to create guidelines and best practices for generic exoskeletons by reviewing the literature of current devices. First, we describe each application and briefly explain their design requirements, and then list the design selections to achieve these requirements. Then, we detail each selection by investigating the existing exoskeletons based on their design choices, and by highlighting their impact on application types. With the motivation of creating efficient generic exoskeletons in the future, we finally summarize the best practices in the literature.",
            "Index Terms—hand exoskeletons, rehabilitation hand exoskeletons, assistive hand exoskeletons, haptic hand exoskeletons",
          ],
        },
      ],
      evidence: {
        type: "table",
        tableCaption: "TABLE III. Rhetorical map of the published abstract above.",
        headers: ["Role", "Exact move in the abstract"],
        rows: [
          ["Context", "Most current hand exoskeletons have been designed specifically for ... applications"],
          ["Motivation", "Clinical studies ... significantly improves the motor learning and treatment process"],
          ["Contribution", "Our motivation is to create guidelines and best practices ... by reviewing the literature"],
          ["Method / structure", "First ... then ... Then ... finally summarize the best practices"],
        ],
      },
      citation:
        "M. Sarac, M. Solazzi, and A. Frisoli, \"Design Requirements of Generic Hand Exoskeletons and Survey of Hand Exoskeletons for Rehabilitation, Assistive, or Haptic Use,\" IEEE Trans. Haptics, vol. 12, no. 4, pp. 400-413, Oct. 2019, doi: 10.1109/TOH.2019.2924881; arXiv:1911.06408.",
      url: "https://arxiv.org/abs/1911.06408",
      whyGood:
        "Each sentence has one job; the abstract tells the reader the exact roadmap of the paper without a single citation or unverified number.",
    },
  },
  {
    id: "intro",
    label: "I. Introduction",
    what:
      "Motivates the problem, establishes why existing solutions leave a gap, states what this paper delivers, and lists concrete contributions.",
    how: [
      "Funnel structure: broad clinical/engineering problem -> why it matters -> current approaches + their limitation -> our system -> contribution list.",
      "Support every claim about the problem or prior systems with a citation [n]; do not cite to pad the list.",
      "Contributions must match what the Results section actually proves (3-4 short items).",
      "Cite the specific gap your design targets (cost, weight, home use, missing characterization), not a generic 'robotics is important'.",
    ],
    evidence: [
      "Authoritative problem citation (WHO / stroke rehabilitation review).",
      "2-4 cited prior systems with an explicit limitation (cost, weight, force, control).",
      "One system-level architecture figure (Fig. 1) showing your approach.",
      "Contribution list cross-checked against Results/Figures.",
    ],
    evidenceHow:
      "Build a 'claim -> citation' sheet while reading: for each sentence in Paragraph 1-2, record the source DOI. Insert the architecture diagram before finalizing the contribution list.",
    project: projectExample({
      sectionKey: "intro",
      venue: "Section I - paper page 1",
      evidenceNote:
        "Fig. 1 and Fig. 2 support the system and architecture claims, while [1]-[3], [6], [7] support the clinical problem and cost/complexity gap; the contribution list matches Section V.",
    }),
    paper: {
      kicker: "Example 2 - Published paper (real excerpt, with evidence)",
      paperTitle: "A Soft High Force Hand Exoskeleton for Rehabilitation and Assistance of Spinal Cord Injury and Stroke Individuals",
      authors: "Shuangyue Yu, Hadia Perez, James Barkas, Mohamed Mohamed, Mohamed Eldaly, Tzu-Hao Huang, Xiaolong Yang, Hao Su, Maria del Mar Cortes, and Dylan J. Edwards",
      affiliation: "City College of New York; Icahn School of Medicine at Mount Sinai; Moss Rehabilitation Research Institute",
      venue: "Proc. Design of Medical Devices Conference (DMD2019-3268), Minneapolis, MN, 2019",
      blocks: [
        {
          heading: "I. Introduction (gap statement, verbatim)",
          paragraphs: [
            "Existing soft exoskeletons provide limited grip and pinch strength, with the highest-performing devices achieving around 10 N for each finger, less than is required for several ADLs. This lack of strength is not sufficient to generate a firm grip on objects [3-5]. The design objective is to provide assistance to individuals with SCI and stroke who lose hand function by restoring flexion and extension to the fingers.",
          ],
        },
      ],
      evidence: {
        type: "table",
        tableCaption: "TABLE IV. Functional requirements derived before design, Yu et al., Table 1 (real).",
        headers: ["Requirement", "Target value / specification in the paper"],
        rows: [
          ["Motion", "1. Passive adduction/abduction; 2. Active flexion/extension: Finger Ranges of Motion [7]; Thumb Range of Motion [8]"],
          ["Force Transmission", "25 N of Fingertip Force (derived from a 1 kg object force-balance with safety factor 2)"],
          ["Comfort", "Lightweight (< 500 g); minimal skin coverage"],
          ["Portability", "Actuation unit mountable on a wheelchair"],
        ],
      },
      citation:
        "S. Yu et al., \"A Soft High Force Hand Exoskeleton for Rehabilitation and Assistance of Spinal Cord Injury and Stroke Individuals,\" in Proc. Design of Medical Devices Conference, DMD2019-3268, 2019; arXiv:1902.07112.",
      url: "https://arxiv.org/abs/1902.07112",
      whyGood:
        "Instead of saying 'existing devices are weak', the authors cite a measured benchmark (~10 N) and immediately derive a quantitative design target (25 N) in Table 1. That is how a gap becomes an engineering requirement.",
    },
  },
  {
    id: "related",
    label: "II. Related Work",
    what:
      "A thematic comparison of prior systems that proves you know the field and positions your design against it.",
    how: [
      "Group by design philosophy or technology (rigid linkage, soft/pneumatic, cable-driven, flex-sensor glove), not paper-by-paper summaries.",
      "For each group, state what it achieves and the limitation that remains; end with how your system differs.",
      "Use a comparison table once you have 3-4 comparable systems (columns: approach, sensing, actuation, evaluation, cost/limitation).",
      "Only put numbers in the comparison table that you can trace to a cited paper; write 'NR' (not reported) otherwise.",
    ],
    evidence: [
      "6-10 primary references, grouped into 2-4 themes.",
      "One comparison table with verified numbers + 'NR' for missing data.",
      "A positioning paragraph naming your exact differentiator (cost, open design, response characterization).",
    ],
    evidenceHow:
      "Build a spreadsheet while reading: paper, category, sensing, actuation, fingers/DOF, reported metric, cost, limitation. Export the clean rows into the paper's comparison table.",
    project: projectExample({
      sectionKey: "related",
      venue: "Section II - paper page 2",
      evidenceNote:
        "TABLE I positions this work against three cited systems using only reported metrics; different metrics are explicitly not ranked against each other.",
    }),
    paper: {
      kicker: "Example 2 - Published paper (real excerpt, with evidence)",
      paperTitle: "A survey on robotic devices for upper limb rehabilitation",
      authors: "Pawel Maciejasz, Jorg Eschweiler, Kurt Gerlach-Hahn, Arne Jansen-Troy, and Steffen Leonhardt",
      affiliation: "Chair of Medical Engineering (mediTEC), RWTH Aachen University",
      venue: "Journal of NeuroEngineering and Rehabilitation, vol. 11, art. 3, 2014 (open access)",
      blocks: [
        {
          heading: "Abstract (verbatim, thematic framing)",
          paragraphs: [
            "The purpose of this paper is to document a review of robotic devices for upper limb rehabilitation including those in developing phase in order to provide a comprehensive reference about existing solutions and facilitate the development of new and improved devices. In particular the following issues are discussed: application field, target group, type of assistance, mechanical design, control strategy and clinical evaluation. This paper also includes a comprehensive, tabulated comparison of technical solutions implemented in various systems.",
          ],
        },
      ],
      evidence: {
        type: "table",
        tableCaption: "TABLE VI. Comparison axes defined in Maciejasz et al.'s survey (instead of paper-by-paper summaries).",
        headers: ["Axis", "Why it enables thematic comparison"],
        rows: [
          ["Application field / target group", "Separates acute hospital rehab from home and assistive use"],
          ["Type of assistance", "Compares passive, active-assisted, and resistive paradigms"],
          ["Mechanical design / control strategy", "Groups devices by actuation and control architecture"],
          ["Clinical evaluation", "Reveals where quantitative evidence is still missing"],
        ],
      },
      citation:
        "P. Maciejasz, J. Eschweiler, K. Gerlach-Hahn, A. Jansen-Troy, and S. Leonhardt, \"A survey on robotic devices for upper limb rehabilitation,\" J. NeuroEng. Rehabil., vol. 11, art. no. 3, Jan. 2014, doi: 10.1186/1743-0003-11-3.",
      url: "https://doi.org/10.1186/1743-0003-11-3",
      whyGood:
        "The survey defines explicit comparison axes up front, so 'related work' becomes an evidence table rather than a list of abstracts.",
    },
  },
  {
    id: "method",
    label: "III. Methodology / System Design",
    what:
      "The technical core: mechanical design, electronics, firmware/control, and (where used) the kinematic model. A skilled reader should be able to reproduce the build.",
    how: [
      "Split into labeled subsections: A. System Overview, B. Mechanical Design, C. Electronics, D. Control and Kinematic Model.",
      "State concrete parameters: materials, actuator model/torque, supply voltage, I2C pins, PWM frequency, ADC resolution, sampling rate, filter, joint angle limits.",
      "Justify each key design decision (why MG90S over MG996R, why one servo per finger, why RViz before hardware).",
      "Place a block diagram, a CAD/linkage figure, a wiring diagram, and at least one parameter table; reference each as 'Fig. n' / 'Table n'.",
    ],
    evidence: [
      "System architecture block diagram, CAD/linkage figure, circuit/wiring diagram.",
      "Component table (BOM) + pin/channel mapping table + servo angle-limit table.",
      "Exact firmware parameters (PWM Hz, pulse counts, ADC bits, filter, sample rate).",
    ],
    evidenceHow:
      "Reuse verified diagrams from website/public/images/; derive parameter tables directly from code (firmware + bridge) so documentation cannot drift from hardware.",
    project: projectExample({
      sectionKey: "method",
      venue: "Section III (A-D) - paper pages 2-3",
      evidenceNote:
        "TABLE II (BOM), TABLE III (servo trade-off), TABLE IV (angle limits), Fig. 3 (linkage), and Fig. 4 (RViz) give the exact parameters needed to reproduce the build; RMSE/MAE are defined but honestly not reported.",
    }),
    paper: {
      kicker: "Example 2 - Published paper (real excerpt, with evidence)",
      paperTitle: "Low-Cost 3D Printed Exoskeleton for Post-Stroke Hand Rehabilitation",
      authors: "Aron Grandi, Arun Prakash Karthikeyan, Elimar Vieira Vaz Junior, and Mario Covarrubias Rodriguez",
      venue: "Section 2 / Section 6 - CAD&A 19(6), 2022 (verbatim excerpts + real Table 2)",
      blocks: [
        {
          heading: "2. Device Design Description (verbatim)",
          paragraphs: [
            "The exoskeleton is placed on the limb from above and is then secured using Velcro stripes running through specific slots on the sides of the gauntlet (Figure 1). Velcro shall be tight enough to secure the device while making sure to avoid the risk of limiting the blood flow. This part is made of two modules that are connected utilizing bolts and nuts. This allows replacing one of the two parts if the patient's anatomy requires it.",
            "Despite this, aiming at having an adaptable (flexible) device, the surface of the device in contact with the skin is covered in foam (Figure 2): with this solution, the prototype can fit different hand, wrist and forearm anatomical dimensions. This solution turned out to be successful during the testing phase since the very same exoskeleton was tested on thirteen volunteers without changing any part.",
          ],
        },
      ],
      evidence: {
        type: "table",
        tableCaption: "TABLE VIII. Cost of the device parts, Grandi et al., Table 2 (real, abridged to key rows).",
        headers: ["Part", "Qty", "Unit Cost [$]", "Total Cost [$]"],
        rows: [
          ["Actuators", "5", "96.80", "484.00"],
          ["Printed Parts (Device)", "26", "-", "11.01"],
          ["Printed Parts (Electrical Components)", "2", "-", "2.75"],
          ["Electrical Components (Arduino board, connectors)", "3", "-", "24.16"],
          ["Total", "106", "-", "528.70"],
        ],
      },
      citation:
        "A. Grandi et al., \"Low-Cost 3D Printed Exoskeleton for Post-Stroke Hand Rehabilitation,\" Computer-Aided Design & Applications, vol. 19, no. 6, pp. 1207-1215, 2022, doi: 10.14733/cadaps.2022.1207-1215.",
      url: "https://doi.org/10.14733/cadaps.2022.1207-1215",
      whyGood:
        "Design choices (bolted modular gauntlet, foam lining) are tied directly to a quantitative outcome (13 volunteers without changing parts) and a full cost table - not just 'comfortable and cheap'.",
    },
  },
  {
    id: "implementation",
    label: "IV. Implementation",
    what:
      "How the designed system was actually assembled, wired, programmed, and operated, including modes and safety measures. Merge with Methodology for 4-page papers.",
    how: [
      "Describe the physical build (prototype photo), wiring/common ground/power separation, and software workflow (startup -> command -> feedback).",
      "List operating modes precisely, including which modes were validated and which remain untested.",
      "Report safety measures honestly: angle limits, gradual homing, interpolated motion, and explicitly what is NOT implemented (timeout, e-stop).",
      "Keep implementation separate from design rationale: here you explain 'how it was built', not 'why this architecture'.",
    ],
    evidence: [
      "Assembled hardware/prototype photo or GUI screenshot.",
      "Operating-mode table (mode, input, validated?).",
      "Safety-limit and calibration table; interface/API listing if relevant.",
    ],
    evidenceHow:
      "Photograph the real setup in good light; capture GUI/Web/RViz screenshots; export the exact mode/limit tables from the firmware and report so they stay consistent.",
    project: projectExample({
      sectionKey: "implementation",
      venue: "Section IV - paper page 3",
      evidenceNote:
        "Fig. 5 and TABLE V show the wiring and the validated-versus-unvalidated operating modes; the safety paragraph states plainly which protections are still missing.",
    }),
    paper: {
      kicker: "Example 2 - Published paper (real excerpt, with evidence)",
      paperTitle: "A Soft High Force Hand Exoskeleton for Rehabilitation and Assistance of Spinal Cord Injury and Stroke Individuals",
      authors: "Shuangyue Yu et al.",
      venue: "Methods - DMD2019-3268 (verbatim excerpt + real Table 1)",
      blocks: [
        {
          heading: "Methods - Prototype fabrication (verbatim)",
          paragraphs: [
            "The phalange segments were made from polylactic acid (PLA) plastic and printed using a MakerBot Replicator FDM 3D printer. Individual segments were printed separately and then assembled. The whole wearable structure doesn't include any electronics components and has very good waterproof ability to be washed repeatedly. A standard 1.28 mm 14-gauge AWG wire with rubber insulation outer layer was used to assemble the segments into phalanges. These wires were run through the two cable passages on the sides of the segments and tied at the ends, creating connections similar in operation to pinned joints.",
          ],
        },
      ],
      evidence: {
        type: "table",
        tableCaption: "TABLE X. Functional requirements the implementation was built to satisfy (Yu et al., Table 1, real).",
        headers: ["Design constraint", "Implementation target"],
        rows: [
          ["Force Transmission", "25 N of fingertip force (force-balance calculation for a 1 kg object with safety factor 2)"],
          ["Comfort / safety", "Discrete moments along finger segments; no fingertip-only compression"],
          ["Weight", "Lightweight (< 500 g); glove reported as 300 g"],
          ["Fabrication", "Separately printed PLA phalange segments on a MakerBot Replicator; 1.28 mm wire routed through side passages"],
        ],
      },
      citation:
        "S. Yu et al., \"A Soft High Force Hand Exoskeleton for Rehabilitation and Assistance of Spinal Cord Injury and Stroke Individuals,\" in Proc. Design of Medical Devices Conference, DMD2019-3268, 2019; arXiv:1902.07112.",
      url: "https://arxiv.org/abs/1902.07112",
      whyGood:
        "The implementation paragraph names the actual printer, material, and cable diameter, and the table maps those choices back to quantified requirements.",
    },
  },
  {
    id: "results",
    label: "V. Results and Discussion",
    what:
      "Quantitative evidence that the system works, followed by interpretation, anomalies, and explicit limitations. Never claim more than the test supports.",
    how: [
      "Start with the test protocol: subject(s), finger(s), trials, equipment, sampling, and definition of each metric.",
      "Report mean, median, and range with N and units; show at least one plot and one table of raw or summarized measurements.",
      "Interpret the numbers (e.g., why measured response exceeds datasheet servo speed) and explain noise/saturation instead of hiding it.",
      "End with a limitations paragraph: what was NOT measured (tracking accuracy, fingertip force, patient outcomes) and what must be added before clinical use.",
    ],
    evidence: [
      "Calibration plot/table (ADC, voltage, resistance, bend %) with sample count.",
      "Response-time plot + trial table (N, mean, median, range, tested finger).",
      "Step-response plot and/or force/cost measurement table.",
      "Test-condition block + raw CSV log for defensibility in Q&A.",
    ],
    evidenceHow:
      "Log every trial to CSV during the experiment; compute mean/median/range in a script; plot with axis labels and units; caption each figure with N and test conditions so it stands alone.",
    project: projectExample({
      sectionKey: "results",
      venue: "Section V (A-C) - paper pages 4-5",
      evidenceNote:
        "TABLE VI (15 calibration samples), Fig. 6, Fig. 7 (12 trials), Fig. 8 (step response), and TABLE VII (itemized cost) make every number in the paper auditable.",
    }),
    paper: {
      kicker: "Example 2 - Published paper (real excerpt, with evidence)",
      paperTitle: "Low-Cost 3D Printed Exoskeleton for Post-Stroke Hand Rehabilitation",
      authors: "Aron Grandi et al.",
      venue: "Section 5 User Study - CAD&A 19(6), 2022 (verbatim excerpts + real Table 1)",
      blocks: [
        {
          heading: "5. User Study (verbatim)",
          paragraphs: [
            "Due to the ongoing Covid-19 pandemic, it was not possible to test the device on hospitalized patients who are recovering from strokes. In order to have anyway a reliable feedback, 13 users tested the right-limb as well as the left-limb version of the exoskeleton. All but one subject did not suffer from any stroke.",
            "The tests do not aim at quantitatively measuring the improvements patients can obtain with a repeated and constant use of the system because having statistically significant data require long test runs as well as structured protocol. On the other hand, the goal of the tests is to evaluate the comfort and the user's willingness to use the device as part of their rehabilitation program.",
            "As can be seen in Table 1, the outcome of the SUS questionnaires is 71.88 +/- 13.78 points out of 100, giving a \"good\" usability result on the adjective-based rating of the SUS procedure.",
          ],
        },
      ],
      evidence: {
        type: "table",
        tableCaption: "TABLE XI. System Usability Scale (SUS) results, Grandi et al., Table 1 (real, mean +/- SD).",
        headers: ["Statement (abridged)", "Average [0-4]", "Std. Dev."],
        rows: [
          ["I think that I would like to use this system frequently", "2.83", "1.19"],
          ["I thought the system was easy to use", "2.50", "0.90"],
          ["The functions in this system were well integrated", "3.58", "0.67"],
          ["Most people would learn to use this system very quickly", "3.17", "1.03"],
          ["Total (sum x 2.5)", "71.88", "13.78"],
        ],
      },
      citation:
        "A. Grandi et al., \"Low-Cost 3D Printed Exoskeleton for Post-Stroke Hand Rehabilitation,\" Computer-Aided Design & Applications, vol. 19, no. 6, pp. 1207-1215, 2022, doi: 10.14733/cadaps.2022.1207-1215.",
      url: "https://doi.org/10.14733/cadaps.2022.1207-1215",
      whyGood:
        "A small-sample limitation is stated before the result, a validated instrument (SUS) is used, and the exact table is shown so the 71.88 score is auditable - an excellent model for honest prototype evaluation.",
    },
  },
  {
    id: "conclusion",
    label: "VI. Conclusion & Future Work",
    what:
      "Restates what was achieved and its measured evidence, then gives specific, realistic next steps that directly address the stated limitations.",
    how: [
      "Mirror the Introduction and Abstract: same problem, same numbers, same scope of claims. No new results here.",
      "Summarize 2-3 achievements with their evidence pointers, then 1 short paragraph of honest limitations.",
      "Future work must be actionable and tied to limitations: e.g., 'one sensor per finger', 'signal conditioning (100 nF capacitor)', 'speed limit and emergency stop', 'ethics-approved stroke-patient study'.",
      "Keep the whole section short (typically one page column or less).",
    ],
    evidence: [
      "Verified numbers copied from Results (never from memory).",
      "A claim-to-evidence table mapping each conclusion sentence back to its figure/table/section.",
      "Future-work items that map 1-to-1 to the Limitations paragraph.",
    ],
    evidenceHow:
      "Run a consistency check: every number in the Conclusion must appear identically in Abstract and Results; every future-work bullet must answer a limitation stated earlier.",
    project: projectExample({
      sectionKey: "conclusion",
      venue: "Section VI - paper page 5",
      evidenceNote:
        "No new results appear here: every number mirrors Section V, and every future-work item answers a limitation stated in Section V-C.",
      companion: SECTION_COMPANIONS.conclusion,
    }),
    paper: {
      kicker: "Example 2 - Published paper (real excerpt, with evidence)",
      paperTitle: "Design Requirements of Generic Hand Exoskeletons and Survey of Hand Exoskeletons for Rehabilitation, Assistive or Haptic Use",
      authors: "Mine Sarac, Massimiliano Solazzi, and Antonio Frisoli",
      venue: "Section 5 Conclusion - IEEE Trans. Haptics / arXiv:1911.06408 (excerpts)",
      blocks: [
        {
          heading: "5. Conclusion (verbatim excerpts)",
          paragraphs: [
            "In this paper, we investigated a wide range of hand exoskeletons existing in the literature based on different design aspects, from the perspective of target applications. This investigation showed that most of the exoskeletons are specifically designed for a single application, and cannot be extended for others. In particular, each application requires hand exoskeletons to satisfy certain requirements and a generic exoskeleton must satisfy all of them.",
            "We would like to make a note about the data gathering for this paper. We noted a lack of quantitative data across many of the publications surveyed here. This lack of data prevented us from performing a quantitative analysis, and thus offering strong statements for related design selections. Instead, we were only able to make less precise generalizations based on qualitative inferences (see Section 2.3).",
          ],
        },
      ],
      evidence: {
        type: "table",
        tableCaption: "TABLE XIII. How the conclusion is supported by the paper's own evidence base.",
        headers: ["Conclusion claim", "Supporting part of the paper"],
        rows: [
          ["Most exoskeletons target a single application", "Sec. 2 design requirements; Sec. 3 literature classification"],
          ["Applications impose different requirements", "Sec. 2.1 general properties; Sec. 2.2 application-specific properties"],
          ["Quantitative comparison was not possible", "Explicit methodological limitation stated in Sec. 5"],
        ],
      },
      citation:
        "M. Sarac, M. Solazzi, and A. Frisoli, \"Design Requirements of Generic Hand Exoskeletons and Survey of Hand Exoskeletons for Rehabilitation, Assistive, or Haptic Use,\" IEEE Trans. Haptics, vol. 12, no. 4, pp. 400-413, Oct. 2019, doi: 10.1109/TOH.2019.2924881; arXiv:1911.06408.",
      url: "https://arxiv.org/abs/1911.06408",
      whyGood:
        "The authors state a methodological limitation of their own survey right in the conclusion. That transparency is a model for honest engineering writing.",
    },
  },
  {
    id: "references",
    label: "References",
    what:
      "A complete, consistently formatted IEEE-style list of every source cited in the text.",
    how: [
      "Use IEEE style for journal articles, conference papers, standards, and web sources: Author, \"Title,\" Venue, vol., no., pp., Year, doi.",
      "Every [n] in text must appear in the list, and every list entry must be cited at least once.",
      "Cite primary sources (original papers, WHO factsheets) rather than blogs or unverified summaries.",
      "Verify metadata (authors, pages, year, DOI) from Crossref/DOI or a reference manager; do not trust auto-import blindly.",
    ],
    evidence: [
      "BibTeX/Zotero library with DOI for each item.",
      "An in-text citation map ([n] -> section/claim) to detect uncited or missing references.",
      "The target conference's IEEE template to confirm exact punctuation and capitalization.",
    ],
    evidenceHow:
      "While drafting, insert citation keys immediately; before submission, search all '[n]' in the text and cross-check against the numbered list.",
    project: projectExample({
      sectionKey: "references",
      venue: "References - paper page 5",
      evidenceNote:
        "Ten IEEE-formatted entries, all cited in the text; [1]-[5] have verified DOIs/official URLs.",
      companion: SECTION_COMPANIONS.references,
    }),
    paper: {
      kicker: "Example 2 - Published paper (real reference list)",
      paperTitle: "Design Requirements of Generic Hand Exoskeletons and Survey of Hand Exoskeletons for Rehabilitation, Assistive or Haptic Use",
      authors: "Mine Sarac, Massimiliano Solazzi, and Antonio Frisoli",
      venue: "References [1]-[3] - verbatim from arXiv:1911.06408",
      blocks: [
        {
          heading: "References (verbatim excerpts)",
          paragraphs: [
            "[1] G. Kwakkel, R. van Peppen, R. C. Wagenaar, S. Wood Dauphinee, C. Richards, A. Ashburn, K. Miller, N. Lincoln, C. Partridge, I. Wellwood et al., \"Effects of augmented exercise therapy time after stroke: A meta-analysis,\" stroke, vol. 35, no. 11, pp. 2529-2539, 2004.",
            "[2] G. B. Prange, M. J. A. Jannink, C. G. M. Groothuis-Oudshoorn, H. Hermens, and M. J. IJzerman, \"Systematic review of the effect of robot-aided therapy on recovery of the hemiparetic arm after stroke,\" Journal of rehabilitation research and development, vol. 43 2, pp. 171-184, 2006.",
            "[3] L. Dovat, O. Lambercy, R. Gassert, T. Maeder, T. Milner, T. C. Leong, and E. Burdet, \"HandCARE: a cable-actuated rehabilitation system to train hand function after stroke,\" IEEE Transactions on Neural Systems and Rehabilitation Engineering, vol. 16, no. 6, pp. 582-591, 2008.",
          ],
        },
      ],
      evidence: {
        type: "table",
        tableCaption: "TABLE XV. Reference quality check (applied to the entries above).",
        headers: ["Check", "Result"],
        rows: [
          ["Primary source?", "Yes - meta-analysis, systematic review, and original IEEE journal paper"],
          ["Complete IEEE fields?", "Authors, title, venue, vol./no., pages, year"],
          ["Citation traceable?", "Each entry appears as [1]-[3] in the text; DOI/URL added where available"],
        ],
      },
      citation:
        "M. Sarac, M. Solazzi, and A. Frisoli, arXiv:1911.06408 (accepted, IEEE Trans. Haptics), doi: 10.1109/TOH.2019.2924881.",
      url: "https://arxiv.org/pdf/1911.06408",
      whyGood:
        "The cited works are not decoration: [1]-[3] establish rehab intensity, robot-aided therapy evidence, and a concrete cable-actuated hand exoskeleton benchmark.",
    },
  },
];

export const evidencePack = [
  {
    label: "Fig. 1",
    src: "/images/system-architecture.png",
    caption: "Fig. 1. Sense-process-actuate-communicate architecture (Section III-A).",
  },
  {
    label: "Fig. 2",
    src: "/images/hand-skeleton.jpg",
    caption: "Fig. 2. Assembled 3D-printed PLA five-finger hand exoskeleton (Section I).",
  },
  {
    label: "Fig. 3",
    src: "/images/cad-linkage-mechanism.png",
    caption: "Fig. 3. Single-servo four-bridge linkage aligned with MCP/PIP/DIP (Section III-B).",
  },
  {
    label: "Fig. 4",
    src: "/images/rviz-simulation.png",
    caption: "Fig. 4. ROS 2 / RViz URDF kinematic validation (Section III-D).",
  },
  {
    label: "Fig. 5",
    src: "/images/circuit-diagram.png",
    caption: "Fig. 5. ESP32 I2C to PCA9685, 5 V servo rail, common ground (Section IV).",
  },
  {
    label: "Fig. 6",
    src: "/images/fig10-bend-vs-resistance.png",
    caption: "Fig. 6. Bend percentage versus flex resistance, 15 samples (Section V-A).",
  },
  {
    label: "Fig. 7",
    src: "/images/fig15-response-time.png",
    caption: "Fig. 7. Index-finger response time, 12 trials; mean ~176 ms (Section V-B).",
  },
  {
    label: "Fig. 8",
    src: "/images/fig16-step-response.png",
    caption: "Fig. 8. Step response to a 100-degree command (Section V-B).",
  },
];
