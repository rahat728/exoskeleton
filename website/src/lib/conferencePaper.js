// Single source of truth for the conference paper draft.
// Both /paper (full multi-page PDF-like render) and /paper-guide ("Example 1 - This project")
// are generated from PAPER_CONTENT, FIGURES, and TABLES below so numbering, captions,
// measurements, and claims can never drift apart.
//
// Source material: Report/Group-05.pdf and IEEE_Report_Hand_Exoskeleton_Group5.pdf,
// cross-checked against website/src/app/{design,electronics,simulation,results}/page.js,
// scripts/esp32_hand_bridge.py, and the ESP32 firmware.
// Honest scope: bench feasibility on one healthy volunteer with a relaxed hand.

export const PAPER_META = {
  title: "Design and Preliminary Evaluation of a Five-Finger Assistive Hand Exoskeleton with Flex Sensor Characterization",
  authors: "Asifuzzaman Rahat, Kazi Ayatullah, Bishwajit Paul, Nafis Fuad, and Arnob Roy, Group 05",
  affiliation:
    "Department of Mechatronics Engineering, Khulna University of Engineering and Technology (KUET), Khulna, Bangladesh",
  venue:
    "Conference Paper Draft - MTE 4108 Sessional on Design of Mechatronics System, KUET, 2026",
  shortHead: "A. Rahat et al.: Five-Finger Assistive Hand Exoskeleton",
};

// layout.span ("full" | "column") and layout.width (fraction of the available
// full/column text width) are presentation hints shared by the CSS PDF builder
// and a future IEEEtran LaTeX export; they do not alter research content.
export const FIGURES = {
  fig1: {
    n: 1,
    src: "/images/system-architecture.png",
    layout: { span: "full", width: 0.52 },
    caption:
      "Fig. 1. Sense-process-actuate-communicate architecture: flex-sensor voltage divider, ESP32 ADC and filtering, PCA9685 12-bit PWM driver over I2C, five MG90S servos, and USB-serial GUI monitoring.",
  },
  fig2: {
    n: 2,
    src: "/images/hand-skeleton.jpg",
    layout: { span: "full", width: 0.34 },
    caption:
      "Fig. 2. Assembled 3D-printed PLA five-finger hand exoskeleton mounted on a common base with a wrist strap; one MG90S servo drives each finger through a linkage.",
  },
  fig3: {
    n: 3,
    src: "/images/cad-linkage-mechanism.png",
    layout: { span: "full", width: 0.27 },
    caption:
      "Fig. 3. CAD linkage mechanism that converts the rotation of one servo per finger into coordinated flexion and extension across the MCP, PIP, and DIP joints.",
  },
  fig4: {
    n: 4,
    src: "/images/rviz-simulation.png",
    layout: { span: "full", width: 0.53 },
    caption:
      "Fig. 4. ROS 2 / RViz visualization of the URDF kinematic model used to verify finger trajectories and joint limits before physical testing.",
  },
  fig5: {
    n: 5,
    src: "/images/circuit-diagram.png",
    layout: { span: "full", width: 0.38 },
    caption:
      "Fig. 5. Wiring topology: ESP32 GPIO21/22 (I2C) to PCA9685 channels 0-4, separate 5 V servo rail at PCA9685 V+, and common ground with the ESP32.",
  },
  fig6: {
    n: 6,
    src: "/images/fig10-bend-vs-resistance.png",
    layout: { span: "full", width: 0.32 },
    caption:
      "Fig. 6. Flex-sensor bend percentage versus calculated resistance for the 15 recorded samples, with the linear consistency fit Bend (%) = 0.169 * R + 0.41.",
  },
  fig7: {
    n: 7,
    src: "/images/fig15-response-time.png",
    layout: { span: "full", width: 0.70 },
    caption:
      "Fig. 7. Per-trial response time and distribution (index finger, 12 trials; range 121-208 ms, mean about 176 ms, median about 182 ms).",
  },
  fig8: {
    n: 8,
    src: "/images/fig16-step-response.png",
    layout: { span: "full", width: 0.55 },
    caption:
      "Fig. 8. Step response to a 100-degree command: ADC falls from about 4000 counts, begins to change about 0.15 s after the command, and settles near 2500 counts after about 1 s.",
  },
};

export const TABLES = {
  comparison: {
    n: "I",
    caption:
      "TABLE I. Positioning against selected prior work. Reported metrics follow their respective evaluation protocols and are not directly comparable; cost scopes also differ; NR = not reported.",
    headers: ["Work", "Sensing / actuation", "Reported evaluation", "Cost"],
    rows: [
      ["Grandi et al. [3]", "Cable-driven, 3D printed", "SUS 71.88 +/- 13.78 (13 users)", "USD 528.70"],
      ["Saldajeno et al. [4]", "Flex-sensor soft glove / micro linear actuators", "RMSE < 9.03 deg", "NR"],
      ["Durairajah et al. [5]", "Flex-sensor glove / Arduino + servo", "Testing efficiency 92.75%", "NR"],
      ["This work", "Flex-sensor characterization / ESP32 + PCA9685 + 5x MG90S", "Mean command-to-sensor-response latency about 176 ms (12 index-finger trials)", "BDT 4,812 (parts)"],
    ],
  },
  bom: {
    n: "II",
    caption: "TABLE II. Hardware components of the final prototype.",
    headers: ["Category", "Component", "Functional role"],
    rows: [
      ["Main controller", "ESP32 development board", "Central processing; drives the PCA9685 over I2C; USB-serial link to the host PC"],
      ["Servo driver", "PCA9685 16-channel PWM driver", "12-bit PWM on channels 0-4 for independent control of five servos"],
      ["Finger actuators", "MG90S metal-gear micro servos (x5)", "Rotary motion driving the input bridge of each finger"],
      ["Sensing", "Flex sensor (x1, characterization)", "Measures finger bending through the ESP32 12-bit ADC"],
      ["Structural frame", "3D-printed PLA hand skeleton", "Rigid base and four bridges per finger aligned with MCP, PIP, and DIP joints"],
      ["Transmission", "Linkage rods and servo horns", "Convert servo rotation into finger flexion and extension"],
      ["Power / host", "5 V supply; PC with Python Tkinter GUI", "5 V servo rail with common ground; command and monitoring interface"],
    ],
  },
  servoCompare: {
    n: "III",
    caption: "TABLE III. Comparison of the initially specified MG996R and the selected MG90S servo [reported from datasheets].",
    headers: ["Parameter", "MG996R", "MG90S"],
    rows: [
      ["Type / gear", "High-torque, metal gear", "Micro, metal gear"],
      ["Operating voltage", "4.8-6.6 V", "4.8-6.0 V"],
      ["Stall torque", "~9.4-11 kg-cm", "~1.8-2.2 kg-cm"],
      ["No-load speed", "~0.15-0.19 s/60 deg", "~0.08-0.10 s/60 deg"],
      ["Mass / size", "~55 g; large/bulky", "~13.4 g; small/compact"],
    ],
  },
  limits: {
    n: "IV",
    caption: "TABLE IV. Firmware servo angle limits and center positions.",
    headers: ["Finger", "Min (deg)", "Max (deg)", "Center (deg)"],
    rows: [
      ["Thumb", "80", "180", "180"],
      ["Index", "0", "100", "90"],
      ["Middle", "80", "180", "180"],
      ["Ring", "30", "130", "90"],
      ["Little", "80", "180", "180"],
    ],
  },
  modes: {
    n: "V",
    caption: "TABLE V. Operating modes implemented in firmware and their validation status.",
    headers: ["Mode", "Command path", "Validation status"],
    rows: [
      ["Manual", "Per-finger angle from Python Tkinter GUI / Web UI / HTTP", "Validated on assembled hand"],
      ["Auto Cycle", "Repeated grasp-and-release; 1.0 s movement, 0.3 s pause", "Validated on all five fingers"],
      ["Sensor-driven", "Servo target computed from calibrated flex-sensor reading", "Defined; not quantitatively evaluated"],
    ],
  },
  calibration: {
    n: "VI",
    caption: "TABLE VI. Flex-sensor calibration samples (15 samples, one finger; 0 Ohm at ADC 4095 and 600 Ohm at ADC 3849 define the calibration endpoints).",
    headers: ["Raw ADC", "Voltage (V)", "Flex R (Ohm)", "Bend (%)", "State"],
    rows: [
      ["4095", "3.30", "0", "0.0", "No bend"],
      ["4093", "3.30", "5", "0.8", "Very slight"],
      ["4084", "3.29", "25", "4.5", "Slight"],
      ["4073", "3.28", "51", "8.9", "Slight"],
      ["4064", "3.28", "72", "12.6", "Slight"],
      ["4055", "3.27", "93", "16.3", "Light"],
      ["4049", "3.26", "107", "18.7", "Light"],
      ["4023", "3.24", "168", "29.3", "Light"],
      ["4008", "3.23", "204", "35.4", "Medium"],
      ["4000", "3.22", "223", "38.6", "Medium"],
      ["3964", "3.19", "311", "53.3", "Medium"],
      ["3958", "3.19", "325", "55.7", "Medium"],
      ["3937", "3.17", "377", "64.2", "Strong"],
      ["3932", "3.17", "390", "66.3", "Strong"],
      ["3898", "3.14", "475", "80.1", "Strong"],
    ],
  },
  cost: {
    n: "VII",
    caption: "TABLE VII. Cost of the prototype parts (BDT; power supply and wiring excluded).",
    headers: ["No.", "Item", "Quantity", "Cost (BDT)"],
    rows: [
      ["1", "Screws", "100 pcs", "280"],
      ["2", "3D printing (PLA)", "250 g", "850"],
      ["3", "Double-sided tape", "1 pc", "80"],
      ["4", "MG90S servo motors", "5 pcs", "1,150"],
      ["5", "Flex sensor", "1 pc", "1,150"],
      ["6", "Screw cutting", "As required", "70"],
      ["7", "Glue", "2 pcs", "40"],
      ["8", "Fabric glove", "1 pair", "260"],
      ["9", "ESP32 Dev Kit", "1 pc", "480"],
      ["10", "PCA9685 16-channel, 12-bit PWM driver", "1 pc", "452"],
      ["", "Total", "", "4,812"],
    ],
  },
};

// Ordered paper elements. `section` tags select the exact same content for
// /paper-guide Example 1; `pageBreakBefore` splits the /paper PDF-like pages.
export const PAPER_CONTENT = [
  {
    section: "title",
    type: "header",
    title: PAPER_META.title,
    authors: PAPER_META.authors,
    affiliation: PAPER_META.affiliation,
    venue: PAPER_META.venue,
  },
  {
    section: "abstract",
    type: "abstract",
    paragraphs: [
      "Abstract—Stroke is a leading cause of long-term disability, and impaired hand function often limits activities of daily living and requires prolonged, repetitive therapy. Robotic hand exoskeletons can deliver such therapy with consistent repetition, but many existing systems are expensive and complex for low-resource and home settings. This paper presents the design and preliminary bench evaluation of a low-cost five-finger assistive hand exoskeleton built from an ESP32, a PCA9685 servo driver, five MG90S servos, and a 3D-printed PLA linkage mechanism, with one servo driving each finger. A flex-sensor circuit was characterized for finger-bending measurement, and a Python graphical interface provided manual per-finger control, an automatic grasp-and-release cycle, and commanded servo-position monitoring. In a bench test on one healthy volunteer with a relaxed left hand, manual commands and the automatic cycle drove all five fingers through repeated grasp-and-release motion within the commanded servo limits. The command-to-sensor-response latency averaged about 176 ms over 12 index-finger trials (range 121–208 ms), while the usable flex-sensor span was narrow (about 250 ADC counts over the tested range) and noisy. The servos moved the relaxed hand, but fingertip force was not measured and the observed output force was low. The prototype electronics and mechanical parts cost BDT 4,812, excluding the power supply and wiring. Tracking accuracy, fingertip force, and clinical performance were not evaluated, and sensor-driven leader-follower control remains future work. These results indicate bench-level feasibility of a low-cost prototype platform for assisted repetitive hand-motion exercises, pending sensor-driven control validation and clinical testing.",
      "Index Terms—Assistive hand exoskeleton, flex sensor characterization, low-cost prototype, servo actuation, stroke rehabilitation.",
    ],
  },
  {
    section: "intro",
    type: "heading",
    roman: "I",
    text: "INTRODUCTION",
    pageBreakBefore: false,
  },
  {
    section: "intro",
    type: "para",
    text: "Stroke is a major cause of long-term disability worldwide, and many survivors experience persistent functional impairments [1]. Among these impairments, hand dysfunction is particularly disabling because the hand plays an essential role in grasping, object manipulation, self-care, and daily activities. Recovery of hand function often requires prolonged and repetitive rehabilitation. Evidence from motor-rehabilitation research suggests that high-repetition, task-oriented training can support motor relearning and neuroplasticity, making repetitive practice an important component of rehabilitation [2].",
  },
  {
    section: "intro",
    type: "para",
    text: "Conventional hand rehabilitation typically involves one-to-one sessions with trained therapists. Although this approach remains essential, it is labor-intensive and can be limited by therapist availability, session duration, and treatment cost. Maintaining intensive rehabilitation after hospital discharge can be particularly challenging for patients living far from rehabilitation centers or in areas with limited access to specialized care. Robot-assisted rehabilitation has therefore attracted increasing attention as a means of providing repetitive and consistent movement assistance. Wearable hand exoskeletons, in particular, can guide finger movements and support repetitive hand-motion exercises.",
  },
  {
    section: "intro",
    type: "para",
    text: "However, many commercial and research-grade systems rely on specialized actuators, custom mechanical structures, and sophisticated sensing and control methods, which can increase acquisition, maintenance, and fabrication costs [3]. These limitations motivate the development of low-cost and reproducible platforms using readily available components [6], [7].",
  },
  {
    section: "intro",
    type: "para",
    text: "This paper presents the design and preliminary bench evaluation of a five-finger assistive hand exoskeleton based on an ESP32 controller, a PCA9685 PWM driver, five MG90S servos, and a 3D-printed PLA linkage mechanism. The system incorporates flex-sensor circuit characterization for finger-bending measurement and a ROS 2/RViz model for kinematic visualization. The main contributions of this work are: (i) the design and fabrication of a low-cost, five-finger linkage mechanism with individual servo-angle limits; (ii) an ESP32-based control architecture with graphical and software interfaces for commanded servo actuation and monitoring; (iii) a ROS 2/RViz model for visualizing the exoskeleton's joint motion; and (iv) preliminary bench characterization of command-to-sensor-response latency and prototype component cost. Sensor-driven leader-follower control and clinical evaluation remain future work.",
  },
  {
    section: "intro",
    type: "para",
    text: "The remainder of this paper is organized as follows: Section II reviews related work, Section III describes the methodology, Section IV presents the implementation, Section V reports the results and discussion, and Section VI concludes the paper.",
  },
  {
    section: "intro",
    type: "figure",
    key: "fig1",
  },
  {
    section: "intro",
    type: "figure",
    key: "fig2",
  },
  {
    section: "related",
    type: "heading",
    roman: "II",
    text: "RELATED WORK",
    pageBreakBefore: true,
  },
  {
    section: "related",
    type: "para",
    text: "Research on hand exoskeletons for stroke rehabilitation includes rigid motorized structures, cable-driven mechanisms, and compliant soft actuators. Rigid and cable-driven designs can provide structured guidance for finger movement, although their mechanical structures and actuation mechanisms may increase system complexity and fabrication requirements. For example, Grandi et al. [3] developed a low-cost, three-dimensional-printed cable-driven exoskeleton with modular gauntlet components. Their evaluation reported a System Usability Scale (SUS) score of 71.88 +/- 13.78 from 13 users, with a component cost of USD 528.70. Other approaches, including soft pneumatic and tendon-driven devices, have also been investigated to improve conformity and comfort, although their implementation may involve additional actuation or routing complexity.",
  },
  {
    section: "related",
    type: "para",
    text: "Flex-sensor-based systems have also been explored for hand rehabilitation. Saldajeno et al. [4] developed a hand exoskeleton using a sensorized soft glove, in which flex sensors measured finger bending and provided input to the actuation system. They reported a root-mean-square error (RMSE) below 9.03 deg. Durairajah et al. [5] developed a low-cost hand exoskeleton using an Arduino Nano and Bluetooth communication, where a flex-sensor glove worn on the unaffected hand controlled servo motors on the affected hand. Their study reported a testing efficiency of 92.75%. Other studies have investigated the integration of flex sensors with finger and wrist exoskeletons for stroke rehabilitation [6], [7].",
  },
  {
    section: "related",
    type: "para",
    text: "Alternative approaches to hand-motion assistance include sensor gloves combined with artificial muscles [8], EMG-based intention detection with force sensing [9], and bilateral robotic gloves for individuals with hemiparesis [10]. These studies demonstrate different approaches to sensing, actuation, and movement assistance. However, their reported evaluation metrics and system configurations vary, making direct performance comparisons difficult. Across the selected studies, differences in mechanical design, sensing arrangements, actuation methods, and evaluation protocols highlight the need to consider fabrication cost, implementation complexity, and quantitative response characterization when developing assistive hand-exoskeleton prototypes.",
  },
  {
    section: "related",
    type: "para",
    text: "In contrast, this work presents a five-finger, 3D-printed linkage prototype using an ESP32/PCA9685 control architecture and five MG90S servos. Its scope includes finger-specific servo-angle limits, a ROS 2/RViz model for kinematic visualization, flex-sensor characterization, and preliminary measurement of command-to-sensor-response latency and prototype component cost. The reported evaluation is limited to bench-level testing on one healthy volunteer. Closed-loop sensor-driven control, tracking accuracy, fingertip-force measurement, and clinical evaluation are not claimed as validated outcomes. Since the selected prior studies report different metrics, including usability, RMSE, and testing efficiency, the values presented in Table I are retained under their respective evaluation protocols and are not used as direct performance rankings.",
  },
  {
    section: "related",
    type: "table",
    key: "comparison",
  },
  {
    section: "method",
    type: "heading",
    roman: "III",
    text: "METHODOLOGY",
  },
  {
    section: "method",
    type: "subheading",
    text: "A. System Overview and Hardware",
  },
  {
    section: "method",
    type: "para",
    text: "The proposed system follows a sense-process-actuate-communicate architecture (Fig. 1). An ESP32 development board communicates over I2C (GPIO21 SDA, GPIO22 SCL) with a PCA9685 16-channel 12-bit PWM driver, which drives five MG90S micro servos on channels 0-4. Each servo is coupled through a linkage to one finger of a 3D-printed PLA frame. A flex sensor forms a voltage divider with a 9.4 kOhm fixed resistor powered from 3.3 V and is read through the ESP32 12-bit ADC to measure finger bending. A host PC runs a Python Tkinter graphical user interface (GUI) over a 115200-baud USB-serial link for commanding and monitoring servo positions. The five servos are powered from a separate 5 V supply connected to the PCA9685 V+ terminal, with a common ground shared with the ESP32. During development, a MyoWare EMG sensor was evaluated as the original sensing method but was abandoned because of noise and low signal strength; flex sensors were adopted instead. Table II lists the final hardware components.",
  },
  {
    section: "method",
    type: "table",
    key: "bom",
  },
  {
    section: "method",
    type: "subheading",
    text: "B. Mechanical Design and Actuator Selection",
  },
  {
    section: "method",
    type: "para",
    text: "The complete mechanical model was created in SolidWorks 2022. Each finger consists of four printed bridges (input, proximal, middle, and distal) connected by revolute joints aligned with the MCP, PIP, and DIP joints of the human finger. A single servo-driven linkage produces coordinated flexion and extension of the three finger joints (Fig. 3), and all five fingers are mounted on a common base fixed to the hand with a wrist strap. The parts were printed in PLA; printing parameters were not recorded. MG996R servos were used in the early prototype but were replaced with MG90S units to reduce the mass carried by the wearer from about 55 g to 13.4 g per actuator, at the cost of roughly five times lower stall torque (Table III). Whether the reduced torque is sufficient under linkage loading is evaluated in Section V-C.",
  },
  {
    section: "method",
    type: "figure",
    key: "fig3",
  },
  {
    section: "method",
    type: "table",
    key: "servoCompare",
  },
  {
    section: "method",
    type: "subheading",
    text: "C. Control and Sensing",
    pageBreakBefore: true,
  },
  {
    section: "method",
    type: "para",
    text: "The ESP32 firmware uses the Adafruit PWM Servo Driver library. The PCA9685 is configured with a 27 MHz oscillator and a 50 Hz PWM frequency. Pulse counts of 150 to 600 out of 4096 correspond to pulse widths of about 0.73 to 2.93 ms and are mapped linearly to 0-180 degrees. To protect the mechanism, the commanded angle of each servo is constrained to the finger-specific range in Table IV. Flex-sensor readings from the 12-bit ADC are smoothed with a one-dimensional Kalman filter at a sampling rate of 200 Hz (5 ms interval). The sensor is calibrated by recording the ADC value with the finger fully extended and fully flexed, mapping 0 Ohm (ADC 4095, saturated flat-finger reading) to 0% bend and 600 Ohm (ADC 3849) to 100% bend.",
  },
  {
    section: "method",
    type: "table",
    key: "limits",
  },
  {
    section: "method",
    type: "para",
    text: "For tracking-accuracy evaluation, the commanded servo angle theta_cmd,i is compared with the flex-sensor-derived finger flexion theta_meas,i over n samples using RMSE = sqrt((1/n) * sum((theta_cmd,i - theta_meas,i)^2)) and MAE = (1/n) * sum(|theta_cmd,i - theta_meas,i|). These metrics are defined here for protocol completeness; no RMSE or MAE values are reported because quantitative tracking accuracy was not evaluated in this prototype stage.",
  },
  {
    section: "method",
    type: "subheading",
    text: "D. Kinematic Model",
  },
  {
    section: "method",
    type: "para",
    text: "A URDF model was generated from the SolidWorks CAD geometry. It defines the link geometry, the wrist and three revolute joints per finger (MCP, PIP, and DIP), and the joint limits. The model was loaded in RViz with robot_state_publisher and joint_state_publisher_gui, and joint-state commands were used to verify coordinated finger trajectories and joint limits before physical testing (Fig. 4). A ROS 2 bridge node maps /joint_states to HTTP servo commands on the ESP32 for hardware operation; only the first revolute joint of each finger is mapped in the current bridge.",
  },
  {
    section: "method",
    type: "figure",
    key: "fig4",
  },
  {
    section: "implementation",
    type: "heading",
    roman: "IV",
    text: "IMPLEMENTATION AND OPERATING MODES",
  },
  {
    section: "implementation",
    type: "para",
    text: "After power-up, the ESP32 initializes the PCA9685 at 50 Hz, moves all servos gradually to their center positions (Table IV), and reports a ready status to the GUI. A USB-serial link at 115200 baud carries per-finger angle commands to the ESP32 and returns the current servo angles after each update for live display. The ESP32 also exposes an HTTP interface (/command and /position) with a Web UI for manual sliders, centering, and automatic cycling. Fig. 5 shows the wiring topology with the separate 5 V servo rail and common ground. Three operating modes are implemented (Table V); only Manual and Auto Cycle were validated on the assembled prototype.",
  },
  {
    section: "implementation",
    type: "para",
    text: "Three measures limit exoskeleton motion: finger-specific firmware angle limits (Table IV), gradual homing at startup, and linear angle interpolation over 1.0 s per movement in Auto Cycle mode, which bounds servo speed in that mode. A speed limit for GUI and sensor-driven commands, a return-to-safe-position response on signal timeout, and an emergency stop were not implemented and are required before any patient use.",
  },
  {
    section: "implementation",
    type: "figure",
    key: "fig5",
  },
  {
    section: "implementation",
    type: "table",
    key: "modes",
  },
  {
    section: "results",
    type: "heading",
    roman: "V",
    text: "RESULTS AND DISCUSSION",
    pageBreakBefore: true,
  },
  {
    section: "results",
    type: "subheading",
    text: "A. Prototype Operation and Flex-Sensor Calibration",
  },
  {
    section: "results",
    type: "para",
    text: "The five-finger PLA exoskeleton was assembled on a common base with a wrist strap, with each finger driven through a linkage by one MG90S servo and all five servos controlled independently through the PCA9685. From GUI and serial commands, the servos reached the commanded angles within the limits in Table IV, the ESP32 returned the current angles after every command, and Auto Cycle produced repeated grasp-and-release motion of all five fingers.",
  },
  {
    section: "results",
    type: "para",
    text: "As the finger bent, the ADC value fell and the calculated resistance rose. Over the 15 recorded calibration samples (Table VI), the ADC value fell from 4095 to 3898 counts and the output voltage from 3.30 V to 3.14 V. The highest recorded resistance was 475 Ohm (3898 counts), corresponding to 80.1% bend; no sample reached the 600 Ohm endpoint, so the 100% point is a calibration endpoint rather than a measured value. The linear fit Bend (%) = 0.169 * R + 0.41 is shown in Fig. 6. Because bend percentage and resistance both derive from the same ADC reading, this fit checks internal calibration consistency and is not an accuracy result. With the finger flat, the ADC saturated at 4095, so the first degrees of bending may go undetected. Within the 0-600 Ohm characterization range, the usable span is only about 250 ADC counts (roughly 6% of full scale) against noise of about +/-50 counts (roughly +/-20% of the calibrated span), which limits bend resolution.",
  },
  {
    section: "results",
    type: "table",
    key: "calibration",
  },
  {
    section: "results",
    type: "figure",
    key: "fig6",
  },
  {
    section: "results",
    type: "subheading",
    text: "B. Response Time and Step Response",
  },
  {
    section: "results",
    type: "para",
    text: "Response time was defined as the delay between receipt of a command by the ESP32 (logged at 115200 baud) and the onset of the flex-sensor signal change. Measured on the index finger over 12 trials, response time ranged from about 121 to 208 ms, with a mean of about 176 ms and a median of about 182 ms (Fig. 7). In a step response to a commanded angle of 100 degrees, a bend larger than the 0-600 Ohm characterization range, the ADC value started from a resting level of about 4000 counts, began to fall about 0.15 s after the command, and settled near 2500 counts after about 1 s (Fig. 8).",
  },
  {
    section: "results",
    type: "para",
    text: "For reference, the MG90S datasheet gives a no-load speed of about 0.08-0.10 s per 60 degrees; the measured system response is longer, as expected, because it includes the linkage and the finger. Only one finger was tested, so the other fingers were not characterized, and tracking accuracy was not measured; therefore these results cannot be compared directly with the RMSE below 9.03 degrees in [4] or the 92.75% testing efficiency in [5], which use different metrics.",
  },
  {
    section: "results",
    type: "figure",
    key: "fig7",
  },
  {
    section: "results",
    type: "figure",
    key: "fig8",
    pageBreakBefore: true,
  },
  {
    section: "results",
    type: "subheading",
    text: "C. Torque Sufficiency, Cost, and Limitations",
  },
  {
    section: "results",
    type: "para",
    text: "To check torque sufficiency, the exoskeleton was worn on the relaxed left hand of one healthy volunteer resting on a table with the forearm supported, and each finger was commanded through its full flexion and extension range within Table IV. Worn on a relaxed hand, the MG90S servos moved the fingers through the linkage, but fingertip force was observed to be low and was not measured. The test was not performed on hands with spasticity or high muscle tone, so the actuators may be insufficient for stiff or spastic hands. A smaller fixed resistor, a 100 nF capacitor at the ADC pin, and soldered connections should reduce sensor noise, but these changes were not tested.",
  },
  {
    section: "results",
    type: "para",
    text: "The mechanical, actuation, and sensing parts cost 4,812 taka in total (Table VII), led by the servos and the flex sensor at 1,150 taka each and the 3D-printed frame at 850 taka. This total includes the ESP32 and PCA9685 but excludes the power supply and wiring; because costs of other systems were not collected under the same scope, the prototype cannot be claimed to be cheaper than existing designs. Two mechanical problems appeared during testing: some screws loosened, adding play in the linkage, and some printed PLA parts bent under load; neither cause was investigated quantitatively. Finally, sensor-driven servo control was not evaluated, a speed limit and emergency stop are absent, and the prototype was tested on one healthy volunteer rather than stroke patients, so rehabilitation benefit is not demonstrated.",
  },
  {
    section: "results",
    type: "table",
    key: "cost",
  },
  {
    section: "conclusion",
    type: "heading",
    roman: "VI",
    text: "CONCLUSION AND FUTURE WORK",
  },
  {
    section: "conclusion",
    type: "para",
    text: "This paper presented a low-cost, flex-sensor-based assistive hand exoskeleton for stroke rehabilitation. Five MG90S servos, driven by an ESP32 through a PCA9685, move a 3D-printed PLA exoskeleton through linkages, and a flex-sensor signal, filtered by a one-dimensional Kalman filter and calibrated for open and closed hand, was used to characterize finger bending. The servos reached the commanded angles and produced repeated grasp-and-release motion, with a mean response time of about 176 ms on the index finger over 12 trials. The prototype cost 4,812 taka, excluding the power supply and wiring. Sensor-driven control was not evaluated, so the leader-follower concept is not yet validated. Tracking accuracy and fingertip force were not measured, response time was measured on one finger only, the flex signal was noisy with a usable span of about 250 ADC counts over 0-600 Ohm, loose screws and bending printed parts reduced mechanical stability, and the prototype was tested only on one healthy volunteer, not on stroke patients.",
  },
  {
    section: "conclusion",
    type: "para",
    text: "Future work will address each limitation directly: one flex sensor per finger and leader-follower control; improved signal conditioning with a smaller fixed resistor, a 100 nF capacitor, and soldered connections; stronger fastening and stiffer printed parts or higher-torque actuation; quantitative evaluation of tracking accuracy, fingertip force, and response time on all fingers; safety features including a speed limit, signal-timeout response, and emergency stop; and supervised clinical evaluation with stroke patients. With these improvements, the system could become a basis for affordable, home-based stroke rehabilitation devices.",
  },
  {
    section: "references",
    type: "heading",
    roman: "",
    text: "REFERENCES",
  },
  {
    section: "references",
    type: "reference",
    text: "[1] World Health Organization, \"Stroke,\" WHO Fact Sheet, 19 Dec. 2025. [Online]. Available: https://www.who.int/news-room/fact-sheets/detail/stroke",
  },
  {
    section: "references",
    type: "reference",
    text: "[2] J. A. Kleim and T. A. Jones, \"Principles of experience-dependent neural plasticity: Implications for rehabilitation after brain damage,\" J. Speech, Lang., Hear. Res., vol. 51, no. 1, pp. S225-S239, 2008, doi: 10.1044/1092-4388(2008/018).",
  },
  {
    section: "references",
    type: "reference",
    text: "[3] A. Grandi, A. P. Karthikeyan, E. V. Vaz Junior, and M. Covarrubias Rodriguez, \"Low-cost 3D printed exoskeleton for post-stroke hand rehabilitation,\" Computer-Aided Design & Applications, vol. 19, no. 6, pp. 1207-1215, 2022, doi: 10.14733/cadaps.2022.1207-1215.",
  },
  {
    section: "references",
    type: "reference",
    text: "[4] E. J. Saldajeno, P. Portillo, M. Sharifi, Q. Zhang, and S. Hamedi-Hagh, \"Mechatronics and control system design of a hand exoskeleton with a sensorized soft glove,\" in Proc. IEEE/ASME Int. Conf. Adv. Intell. Mechatronics (AIM), 2024, pp. 447-452, doi: 10.1109/AIM55361.2024.10637154.",
  },
  {
    section: "references",
    type: "reference",
    text: "[5] V. Durairajah, S. Gobee, W. Rauf, K. S. Ngie, and J. H. A. Lim, \"Design and development of low cost hand exoskeleton for rehabilitation,\" in 2nd Int. Conf. Innov. Biomed. Eng. Life Sci. (ICIBEL 2017), IFMBE Proc., vol. 67, Singapore: Springer, 2018, pp. 107-110, doi: 10.1007/978-981-10-7554-4_18.",
  },
  {
    section: "references",
    type: "reference",
    text: "[6] A. D. Othman and N. A. Che Zakaria, \"Integration of flex sensor with finger exoskeleton for stroke patient rehabilitation,\" Basic Eng. Proc., vol. 1, no. 1, pp. 58-66, 2020.",
  },
  {
    section: "references",
    type: "reference",
    text: "[7] \"Integration of flex sensor into wrist exoskeleton for rehabilitation of stroke patient,\" Universiti Teknologi MARA (UiTM). [Online]. Available: https://bep.uitm.edu.my/fkm/images/pdf/bep9.pdf",
  },
  {
    section: "references",
    type: "reference",
    text: "[8] B. Wang, N. Takahashi, and H. Koike, \"Sensor glove implemented with artificial muscle set for hand rehabilitation,\" in Proc. Augmented Humans Int. Conf. (AHs '20), Kaiserslautern, Germany, 2020, pp. 1-4, doi: 10.1145/3384657.3384791.",
  },
  {
    section: "references",
    type: "reference",
    text: "[9] L. T. Cheon, \"Development of intention driven rehabilitation and assistive hand exoskeleton control system,\" UNIMAS, 2019. [Online]. Available: https://ir.unimas.my/id/eprint/34422/",
  },
  {
    section: "references",
    type: "reference",
    text: "[10] N. D. Fatma, \"Pengembangan sistem rehabilitasi gerakan tangan bilateral menggunakan robotic glove untuk penderita hemiparesis,\" Undergraduate thesis, Institut Teknologi Sepuluh Nopember (ITS), Surabaya, Indonesia, 2023, 55 pp. [Online]. Available: https://repository.its.ac.id/103560",
  },
];

// Evidence companion for guide sections whose IEEE paper section has no figure/table
// (Abstract, Conclusion, References) so the guide still renders real evidence alongside.
export const SECTION_COMPANIONS = {
  abstract: {
    label: "Quantitative evidence behind this abstract (from Section V)",
    figureKey: "fig7",
    note: "Mean ~176 ms over 12 trials (index finger, 121-208 ms) and cost BDT 4,812 (Table VII) are the concrete numbers in this abstract; both appear in Section V.",
  },
  conclusion: {
    label: "Evidence cited by this conclusion (from Section V)",
    figureKey: "fig7",
    note: "Every number in the conclusion (~176 ms, 12 trials, 250 ADC counts, BDT 4,812) is repeated from Section V; no new results are introduced here.",
  },
  references: {
    label: "Citation-use check",
    table: {
      caption: "Citation placement of [1]-[10] in the paper.",
      headers: ["Reference", "Cited in"],
      rows: [
        ["[1] WHO; [2] Kleim & Jones", "Section I (stroke burden, repetitive training)"],
        ["[3] Grandi et al.", "Sections I, II, Table I, V-C"],
        ["[4] Saldajeno; [5] Durairajah", "Section II, Table I, V-B"],
        ["[6] Othman; [7] UiTM", "Sections I, II"],
        ["[8]-[10]", "Section II (alternative sensing/actuation and bilateral training)"],
      ],
    },
    note: "Every bracketed number in the text appears once in the reference list, and every reference is cited at least once.",
  },
};
