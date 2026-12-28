// Section-by-section data for the paper guide.
// "project" examples are adapted from Report/Group-05.pdf, IEEE_Report_Hand_Exoskeleton_Group5.pdf,
// and verified project pages/code. "paper" examples are real excerpts from published papers,
// quoted with source links; no invented citations or fabricated quotes.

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
      "One strong prototype/assembly figure (Fig. 1) that shows the title's claims visually.",
      "Title-to-requirements check: every noun in the title (e.g., 'flex sensor', 'five-finger', 'low-cost') must be justified in the paper.",
    ],
    evidenceHow:
      "Export a clean prototype photo or CAD render at >= 300 dpi; write a standalone caption (Fig. 1) that states what is shown and its key parameters.",
    project: {
      kicker: "Example 1 - This project (paper-style render)",
      paperTitle: "Active Flex Sensor-Based Assistive Hand Exoskeleton for Stroke Rehabilitation",
      authors:
        "Asifuzzaman Rahat, Kazi Ayatullah, Bishwajit Paul, Nafis Fuad, and Arnob Roy, Group 05",
      affiliation:
        "Department of Mechatronics Engineering, Khulna University of Engineering and Technology (KUET), Khulna, Bangladesh",
      venue: "MTE 4108 Sessional on Design of Mechatronics System - Project Report, 2026",
      isTitlePage: true,
      blocks: [
        {
          heading: "Author note",
          paragraphs: [
            "Supervised by Dr. Asief Javed and Mahib Tanvir, Assistant Professors, Department of Mechatronics Engineering, KUET. Source: Report/Group-05.pdf (cover page).",
          ],
        },
      ],
      evidence: {
        type: "figure",
        src: "/images/hand-skeleton.jpg",
        caption:
          "Fig. 1. Assembled 3D-printed PLA five-finger hand exoskeleton with wrist-strap base and one MG90S servo per finger driving the linkage.",
      },
      evidenceNote:
        "Why it works: the title states system (active hand exoskeleton), sensing (flex sensor), and application (stroke rehabilitation); Fig. 1 proves the artifact exists and matches the title.",
    },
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
    project: {
      kicker: "Example 1 - This project (paper-style render)",
      paperTitle: "Active Flex Sensor-Based Assistive Hand Exoskeleton for Stroke Rehabilitation",
      venue: "Abstract (verbatim) and Index Terms (IEEE form of report keywords) - Report/Group-05.pdf, Abstract page",
      blocks: [
        {
          paragraphs: [
            "Abstract—Stroke is a leading cause of long-term disability and impaired hand function limits independence in daily activities and requires prolonged, repetitive therapy. Robotic hand exoskeletons can deliver such therapy at consistent intensity, but most commercial systems are expensive and complex, which puts them out of reach for patients in low-resource and home settings. This paper presents a low-cost, active hand exoskeleton for stroke rehabilitation, built from an ESP32, a PCA9685 servo driver, five MG90S servos and a 3D-printed PLA frame, with one servo driving each finger through a linkage. A flex sensor measures finger bending and a Python graphical interface provides independent finger control, an automatic grasp-and-release cycle, and position monitoring. In a feasibility test on one healthy volunteer, the servos reached the commanded angles within the set limits and produced repeated grasp-and-release motion of all five fingers. The delay between a command and the flex-sensor response averaged about 176 ms over 12 trials on the index finger, although the usable sensor range was narrow (about 250 ADC counts) and noisy. The servos moved a relaxed hand but delivered low fingertip force. The prototype cost 4,812 taka. Tracking accuracy, fingertip force and clinical performance were not evaluated, and sensor-driven leader-follower control remains future work. The results show the feasibility of an accessible platform for repetitive hand rehabilitation.",
            "Index Terms—Assistive device, flex sensor, hand exoskeleton, low-cost, servo actuation, stroke rehabilitation.",
          ],
        },
      ],
      evidence: {
        type: "table",
        tableCaption: "TABLE II. Evidence map behind the abstract claims (this project).",
        headers: ["Abstract claim", "Evidence in the paper"],
        rows: [
          ["Five MG90S servos, ESP32 + PCA9685, PLA linkage", "Sec. 3.3, Table I, Fig. 1-Fig. 3"],
          ["Reached commanded angles; repeated grasp-and-release", "Sec. 4, Fig. 9, demo videos on website/results"],
          ["Mean ~176 ms over 12 trials, index finger", "Sec. 4.3, Fig. 15 (range 121-208 ms)"],
          ["Narrow/noisy sensor span (~250 ADC counts)", "Sec. 4.1, Table VI, Fig. 10-Fig. 14"],
          ["Cost 4,812 taka", "Sec. 3.7.5, Table V"],
          ["Tracking accuracy / clinical performance not evaluated", "Sec. 5 Discussion; Sec. 6 Conclusion"],
        ],
      },
      evidenceNote:
        "Notice the honest final sentences: they prevent a reviewer from accusing the authors of overclaiming.",
    },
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
    project: {
      kicker: "Example 1 - This project (paper-style render)",
      paperTitle: "Active Flex Sensor-Based Assistive Hand Exoskeleton for Stroke Rehabilitation",
      venue: "Section 1 - adapted from Report/Group-05.pdf (first two paragraphs + contributions)",
      blocks: [
        {
          heading: "I. Introduction",
          paragraphs: [
            "Stroke is one of the leading causes of death and long-term disability worldwide and the number of survivors living with persistent impairments continues to grow [1]. Among these impairments, hand dysfunction is particularly disabling because the hand is central to grasping, manipulation, self-care, and work. Many survivors do not fully recover hand function without intensive rehabilitation. Evidence from motor-rehabilitation research shows that high-repetition, task-oriented training promotes motor relearning and neuroplasticity, making repetitive practice a key component of recovery [2].",
            "Conventional hand rehabilitation relies on one-to-one sessions with trained therapists. Although this approach remains essential, it is labor-intensive and limited by therapist availability, session length, and cost. Sustaining intensive therapy after hospital discharge is especially difficult for patients who live far from rehabilitation centers or in regions with few specialists. Robot-assisted rehabilitation has therefore attracted growing attention as a way to provide repetitive, consistent assistance. However, many commercial and research-grade hand exoskeletons use specialized actuators, custom mechanical structures, and sophisticated sensing and control, which raises acquisition, maintenance, and fabrication costs [3]. As a result, there is a need for a low-cost, reproducible platform built from readily available components.",
            "This paper presents a five-finger active hand exoskeleton built around an ESP32, a PCA9685 PWM driver, and five MG90S servos on a 3D-printed PLA linkage, with flex-sensor-based finger-bend measurement and a ROS 2/RViz kinematic model. The main contributions are: (i) a low-cost five-finger linkage design with per-finger servo limits, (ii) an ESP32 control stack with GUI, Auto Cycle, Web UI, and ROS 2 bridge interfaces, (iii) kinematic validation in RViz prior to hardware operation, and (iv) a preliminary bench characterization of flex-sensor response time and total cost on one healthy volunteer.",
          ],
        },
      ],
      evidence: {
        type: "figure",
        src: "/images/system-architecture.png",
        caption:
          "Fig. 2. Sense-process-actuate-communicate architecture: flex sensors -> ESP32 -> PCA9685 -> five MG90S servos -> linkage, with GUI/serial monitoring.",
      },
      evidenceNote:
        "The claims 'five-finger', 'ESP32/PCA9685', and 'ROS 2/RViz' are all visible in Fig. 2; [1]-[3] support the problem and cost gap.",
    },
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
    project: {
      kicker: "Example 1 - This project (paper-style render)",
      paperTitle: "Active Flex Sensor-Based Assistive Hand Exoskeleton for Stroke Rehabilitation",
      venue: "Section 2 / discussion - adapted from Report/Group-05.pdf",
      blocks: [
        {
          heading: "II. Related Work",
          paragraphs: [
            "Several researchers have explored flex-sensor-based rehabilitation systems. Saldajeno et al. [4] developed a hand exoskeleton in which flex sensors in a soft glove drive the exoskeleton actuators through a microcontroller, reproducing individual finger flexion and extension with a reported root-mean-square error below 9.03 degrees. A low-cost exoskeleton using an Arduino Nano and Bluetooth communication employed a flex-sensor glove on the unaffected hand to control servo motors on the affected hand, reporting a testing efficiency of 92.75% [5]. Other Arduino-based systems have applied flex-sensor-driven control to finger and wrist rehabilitation [6], [7]. Related work has combined sensorized gloves with soft exoskeletons and artificial muscles [8], and has used EMG-based intention detection together with force sensing to improve safety [9].",
            "These studies demonstrate that flex-sensor control is feasible for assistive hand rehabilitation, but limitations remain. Existing systems often cover only a few joints or movement patterns, use simple control strategies, or report limited quantitative evaluation of tracking accuracy and response time. Cost, mechanical simplicity, ease of fabrication, and reproducibility are also rarely addressed together. In contrast, this work builds and characterizes a five-finger 3D-printed linkage prototype with an ESP32/PCA9685 control stack, finger-specific angle limits, a ROS 2 kinematic model, and a measured response-time and cost baseline, while explicitly stating that closed-loop sensor-driven control and clinical testing remain future work.",
          ],
        },
      ],
      evidence: {
        type: "table",
        tableCaption: "TABLE V. Positioning against selected prior work (numbers verified from cited sources; NR = not reported).",
        headers: ["Work", "Sensing / actuation", "Reported evaluation", "Cost"],
        rows: [
          ["Grandi et al. [3]", "Cable-driven, 3D-printed", "SUS usability 71.88 +/- 13.78 (13 users)", "USD 528.70"],
          ["Saldajeno et al. [4]", "Flex-sensor soft glove / micro linear actuators", "RMSE < 9.03 deg", "NR"],
          ["Durairajah et al. [5]", "Flex-sensor glove / Arduino + servo", "Testing efficiency 92.75%", "NR"],
          ["This work", "Flex sensor / ESP32 + PCA9685 + 5x MG90S", "Mean response ~176 ms (12 trials, index finger)", "BDT 4,812 (parts)"],
        ],
      },
      evidenceNote:
        "Different metrics are never compared directly as 'better': RMSE, efficiency, and response time measure different things. The table states each metric with its own condition.",
    },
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
    project: {
      kicker: "Example 1 - This project (paper-style render)",
      paperTitle: "Active Flex Sensor-Based Assistive Hand Exoskeleton for Stroke Rehabilitation",
      venue: "Sections 3.1, 3.4, 3.5, 3.6 - condensed from Report/Group-05.pdf",
      blocks: [
        {
          heading: "III. Methodology",
          paragraphs: [
            "A. System Overview. The system follows a sense-process-act-communicate architecture. An ESP32 development board communicates over I2C (GPIO21 SDA, GPIO22 SCL) with a PCA9685 16-channel 12-bit PWM driver, which drives five MG90S micro servos on channels 0-4. Each servo is coupled through a linkage to one finger of a 3D-printed PLA frame. Flex sensors read through the ESP32 12-bit ADC provide a continuous bending signal; a host PC runs a Python Tkinter GUI over USB-serial for commanding and monitoring servo positions.",
            "B. Mechanical Design. Each finger consists of four bridges (input, proximal, middle, distal) modeled in SolidWorks 2022 and connected by revolute joints aligned with the MCP, PIP, and DIP joints. A single servo-driven linkage produces coordinated flexion and extension of the three finger joints. MG996R servos used in the early prototype were replaced by MG90S units to reduce wearable mass from about 55 g to 13.4 g per actuator, at the cost of lower stall torque (~1.8-2.2 kg-cm versus ~9.4-11 kg-cm).",
            "C. Control and Sensing. The PCA9685 runs at 50 Hz with pulse counts of 150-600 mapped linearly to 0-180 degrees. Each flex sensor forms a voltage divider with a 9.4 kOhm fixed resistor at 3.3 V, sampled at 200 Hz and smoothed by a one-dimensional Kalman filter. Firmware constrains every servo to a finger-specific range (Table VII) and provides Manual, Auto Cycle (1.0 s motion, 0.3 s pause), and sensor-driven modes; only the first two were validated on hardware.",
            "D. Kinematic Model. A URDF description generated from the CAD geometry represents the wrist and three revolute joints per finger with joint limits. robot_state_publisher, joint_state_publisher, and RViz were used to verify coordinated finger trajectories before physical testing; a ROS 2 bridge node maps /joint_states to HTTP servo commands for hardware operation.",
          ],
        },
      ],
      evidence: {
        type: "table",
        tableCaption: "TABLE VII. Servo angle limits and center positions, Report/Group-05.pdf Table IV (real).",
        headers: ["Finger", "Min (deg)", "Max (deg)", "Center (deg)"],
        rows: [
          ["Thumb", "80", "180", "180"],
          ["Index", "0", "100", "90"],
          ["Middle", "80", "180", "180"],
          ["Ring", "30", "130", "90"],
          ["Little", "80", "180", "180"],
        ],
      },
      evidenceNote:
        "Companion figures on the project site: Fig. 1 (system-architecture.png), Fig. 3 (circuit-diagram.png), and CAD/linkage figure (cad-linkage-mechanism.png).",
    },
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
    project: {
      kicker: "Example 1 - This project (paper-style render)",
      paperTitle: "Active Flex Sensor-Based Assistive Hand Exoskeleton for Stroke Rehabilitation",
      venue: "Sections 3.2, 3.5.2, 3.5.4 - Report/Group-05.pdf",
      blocks: [
        {
          heading: "IV. Implementation and Operating Modes",
          paragraphs: [
            "After power-up, the ESP32 initializes the PCA9685 at 50 Hz, moves all servos gradually to their center positions (Table VII), and reports ready status to the GUI. A USB-serial link at 115200 baud carries per-finger angle commands to the ESP32 and returns current servo angles after each update. The five servos are powered from a separate 5 V supply connected to the PCA9685 V+ terminal with a common ground shared with the ESP32; each flex sensor is connected as a 9.4 kOhm voltage divider to an ADC1 pin.",
            "Three safety measures limit motion: finger-specific servo angle limits (Table VII), gradual homing at startup, and linear interpolation over 1.0 s per movement in Auto Cycle mode. A speed limit for GUI and sensor-driven commands, a return-to-safe-position response on signal timeout, and an emergency stop were not implemented. The sensor-driven mode was defined in firmware but was not quantitatively evaluated in this work.",
          ],
        },
      ],
      evidence: {
        type: "table",
        tableCaption: "TABLE IX. Operating modes implemented in the prototype (Report/Group-05.pdf, Sec. 3.2).",
        headers: ["Mode", "Command path", "Validation status"],
        rows: [
          ["Manual", "Per-finger angle from Python Tkinter GUI / Web UI", "Validated on assembled hand"],
          ["Auto Cycle", "Repeated grasp-release; 1.0 s movement, 0.3 s pause", "Validated on all five fingers"],
          ["Sensor-driven", "Servo target computed from calibrated flex-sensor reading", "Defined; not evaluated"],
        ],
      },
      evidenceNote:
        "Companion figure: breadboard-setup.png (ESP32, PCA9685, MG90S servos and wiring) and website/results demo videos.",
    },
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
    project: {
      kicker: "Example 1 - This project (paper-style render)",
      paperTitle: "Active Flex Sensor-Based Assistive Hand Exoskeleton for Stroke Rehabilitation",
      venue: "Sections 4-5 - Report/Group-05.pdf (verbatim results excerpts)",
      blocks: [
        {
          heading: "V. Results and Discussion",
          paragraphs: [
            "The five-finger PLA exoskeleton was assembled on a common base with a wrist strap, with each finger driven through a linkage by one MG90S servo and all five servos controlled independently through the PCA9685. From the GUI and serial commands, the servos reached the commanded angles within the limits in Table VII, the ESP32 returned the current angles after every command, and the Auto Cycle produced repeated grasp-and-release motion of all five fingers.",
            "As the finger bent, the ADC value fell and the calculated resistance rose: over the 15 recorded samples, the ADC value fell from 4095 to 3898 counts and the output voltage from 3.30 V to 3.14 V. The highest recorded resistance was 475 Ohm (3898 counts), corresponding to about 80% bend; no sample reached 600 Ohm, so the 100% point is the calibration endpoint rather than a measured value. Within this 0-600 Ohm characterization range the usable span is narrow, only about 250 ADC counts against noise of about +/-50 counts, which limits bend resolution. Because both quantities derive from the same ADC reading, the linear fit checks internal consistency and is not an accuracy result.",
            "Response time, taken as the delay between the command and the flex-sensor response, was measured on the index finger over 12 trials and ranged from about 121 to 208 ms, with a mean of about 176 ms and a median of about 182 ms (Fig. 3). In a step response to a commanded angle of 100 degrees, the ADC value began to fall about 0.15 s after the command and settled near 2500 counts after about 1 s. This exceeds the datasheet servo speed of 0.08-0.10 s per 60 degrees, as expected, since the measurement includes the linkage and the finger.",
            "The prototype was tested on one healthy volunteer with a relaxed hand only; fingertip force was low and was not measured, tracking accuracy was not evaluated, and some screws loosened and printed parts bent under load. Therefore the results demonstrate a low-cost feasibility platform for assisted finger motion, not clinical effectiveness or spastic-hand assistance.",
          ],
        },
      ],
      evidence: {
        type: "figure",
        src: "/images/fig15-response-time.png",
        caption:
          "Fig. 3. Per-trial response time and distribution (index finger, 12 trials; range 121-208 ms, mean ~176 ms, median ~182 ms). Source: Report/Group-05.pdf Fig. 15.",
      },
      evidenceNote:
        "Companion evidence: Table VI (15 flex-sensor samples), Fig. 10 (Bend % vs resistance), Fig. 16 (step response), Table V (cost 4,812 taka).",
    },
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
    project: {
      kicker: "Example 1 - This project (paper-style render)",
      paperTitle: "Active Flex Sensor-Based Assistive Hand Exoskeleton for Stroke Rehabilitation",
      venue: "Sections 6-7 - Report/Group-05.pdf (verbatim conclusion, abridged future works)",
      blocks: [
        {
          heading: "VI. Conclusion and Future Work",
          paragraphs: [
            "This project developed a low-cost, flex-sensor-based assistive hand exoskeleton for stroke rehabilitation. Five MG90S servos, driven by an ESP32 through a PCA9685, move a 3D-printed PLA exoskeleton through linkages, and a flex sensor signal, filtered by a one-dimensional Kalman filter and calibrated for open and closed hand, is mapped to servo angles. The servos reached the commanded angles and produced repeated grasp-and-release motion, with a mean response time of about 176 ms on the index finger. The prototype cost 4,812 taka, excluding the power supply and wiring. Sensor-driven control was not evaluated, so the leader-follower concept is not yet validated.",
            "The prototype has clear limitations. Tracking accuracy and fingertip force were not measured, response time was measured on one finger only, and the sensor input did not provide individual finger control. The flex signal was noisy, with a usable span of only about 250 ADC counts over 0-600 Ohm. Loose screws and bending printed parts reduced mechanical stability, and the prototype was tested only on one healthy volunteer, not on stroke patients. Future work should include one flex sensor per finger and leader-follower control, improved signal conditioning (a smaller fixed resistor, a 100 nF capacitor, and soldered connections), quantitative evaluation of tracking accuracy and fingertip force, stronger fastening and stiffer printed parts, safety features such as a speed limit, signal timeout, and emergency stop, and supervised clinical evaluation.",
          ],
        },
      ],
      evidence: {
        type: "table",
        tableCaption: "TABLE XII. Conclusion claim-to-evidence check (this project).",
        headers: ["Conclusion statement", "Backed by"],
        rows: [
          ["Grasp-and-release on all five fingers", "Sec. 4; demo videos (website/results)"],
          ["Mean response ~176 ms on index finger", "Sec. 4.3; Fig. 15 (12 trials, 121-208 ms)"],
          ["Cost 4,812 taka (parts)", "Sec. 3.7.5; Table V"],
          ["Noise / narrow usable span", "Sec. 4.1; Table VI; Figs. 10-14"],
          ["Limitations: 1 healthy volunteer, no force/accuracy", "Sec. 3.7.1, Sec. 5 Discussion"],
        ],
      },
      evidenceNote:
        "Every future-work item answers a specific limitation named in the preceding paragraph - no vague 'more optimization is needed'.",
    },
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
    project: {
      kicker: "Example 1 - This project (paper-style render)",
      paperTitle: "Active Flex Sensor-Based Assistive Hand Exoskeleton for Stroke Rehabilitation",
      venue: "Section 8 References - Report/Group-05.pdf (verbatim IEEE-style entries [1]-[5])",
      blocks: [
        {
          heading: "References",
          paragraphs: [
            "[1] World Health Organization, \"Stroke,\" WHO Fact Sheet, 19 December 2025. [Online]. Available: https://www.who.int/news-room/fact-sheets/detail/stroke",
            "[2] J. A. Kleim and T. A. Jones, \"Principles of experience-dependent neural plasticity: implications for rehabilitation after brain damage,\" Journal of Speech, Language, and Hearing Research, vol. 51, no. 1, pp. S225-S239, 2008.",
            "[3] A. Grandi, A. P. Karthikeyan, E. V. Vaz Junior, and M. Covarrubias Rodriguez, \"Low-cost 3D printed exoskeleton for post-stroke hand rehabilitation,\" Computer-Aided Design & Applications, vol. 19, no. 6, pp. 1207-1215, 2022, doi: 10.14733/cadaps.2022.1207-1215.",
            "[4] E. J. Saldajeno, P. Portillo, M. Sharifi, Q. Zhang, and S. Hamedi-Hagh, \"Mechatronics and control system design of a hand exoskeleton with a sensorized soft glove,\" in Proc. IEEE/ASME Int. Conf. Adv. Intell. Mechatronics (AIM), 2024, pp. 447-452, doi: 10.1109/AIM55361.2024.10637154.",
            "[5] V. Durairajah, S. Gobee, W. Rauf, K. S. Ngie, and J. H. A. Lim, \"Design and development of low cost hand exoskeleton for rehabilitation,\" in 2nd Int. Conf. Innov. Biomed. Eng. Life Sci. (ICIBEL 2017), IFMBE Proc., vol. 67, Singapore: Springer, 2018, pp. 107-110, doi: 10.1007/978-981-10-7554-4_18.",
          ],
        },
      ],
      evidence: {
        type: "table",
        tableCaption: "TABLE XIV. In-text citation map used to verify the reference list.",
        headers: ["Reference", "Where cited / what it supports"],
        rows: [
          ["[1] WHO", "Introduction paragraph 1 - stroke burden"],
          ["[2] Kleim & Jones", "Introduction paragraph 1 - high-repetition neuroplasticity"],
          ["[3] Grandi et al.", "Introduction gap + Discussion cost + Related Work table"],
          ["[4] Saldajeno et al.", "Related Work - RMSE below 9.03 deg"],
          ["[5] Durairajah et al.", "Related Work - 92.75% testing efficiency"],
        ],
      },
      evidenceNote:
        "The project report contains 10 verified references total; this excerpt shows the IEEE format used throughout.",
    },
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
    label: "Architecture & CAD",
    src: "/images/system-architecture.png",
    caption: "Fig. A1. Sense-process-actuate-communicate architecture (Intro / Methodology).",
  },
  {
    label: "Linkage mechanism",
    src: "/images/cad-linkage-mechanism.png",
    caption: "Fig. A2. Single-servo four-bridge linkage aligned with MCP/PIP/DIP joints.",
  },
  {
    label: "Wiring",
    src: "/images/circuit-diagram.png",
    caption: "Fig. A3. ESP32 I2C to PCA9685, 5 V servo rail, common ground.",
  },
  {
    label: "Calibration",
    src: "/images/fig10-bend-vs-resistance.png",
    caption: "Fig. A4. Bend percentage versus flex resistance (15 samples, consistency fit).",
  },
  {
    label: "Response time",
    src: "/images/fig15-response-time.png",
    caption: "Fig. A5. Index-finger response time (12 trials; mean ~176 ms, 121-208 ms).",
  },
  {
    label: "RViz model",
    src: "/images/rviz-simulation.png",
    caption: "Fig. A6. ROS 2 / RViz URDF kinematic validation before hardware testing.",
  },
];
