# Exoskeleton — Back Context (Reference)

Detailed reference for agents. Read only the section you need. Front index: `../AGENTS.md`.

> Note: This file mixes code-verified facts and project-reported facts (website/report/presentation). Where a fact comes from project docs (not directly verified in code), it is marked `[reported]`.

## Overview & goals
- Project: active flex-sensor-based assistive hand exoskeleton for post-stroke hand rehabilitation. [reported]
- Course/team: KUET, MTE 4108, Group 05. [reported]
- Problem: post-stroke hand impairment needs high-repetition, task-oriented finger training; therapy is labor-intensive/costly; commercial robotic exoskeletons are often expensive/complex for home/low-resource use. [reported]
- Goal: low-cost, reproducible 5-finger active exoskeleton assisting grasp-and-release, with ESP32 controller, Python/serial/web control, and ROS 2/RViz kinematic model for safe validation before closed-loop control. [reported]
- Current status: active prototype, documented with demo videos/results on the project website (`website/`). [reported]

## Mechanical
- 3D-printed hand exoskeleton (PLA) with finger linkage mechanism. [reported]
- CAD designed in SolidWorks (finger bridges, four-bar/linkage parts, full hand assembly). [reported]
- Repo assets:
  - `meshes/` contains STL parts: `palm.STL`, `hand stand.STL`, `Finger_bridge_1.STL`..`Finger_bridge_4.STL`, `phalanx_tip.STL`, `M2x10-self-tapping-screw.STL`, plus `Backup/`.
  - `urdf/exoskeleton.urdf` defines base/wrist + 5 fingers (thumb/index/finger2/finger3/finger4) with `wrist_to_*` fixed joints and per-finger revolute joints.
- Joint structure (per finger, from URDF): `*_joint1` (revolute), `*_joint2` (revolute), `*_joint3` (revolute). Thumb also has `thumb_joint3`. Only `*_joint1` is used by the ROS2->ESP32 bridge.

## Electronics
- Controller: ESP32 (Wi-Fi + web UI). [code/reported]
- Servo driver: PCA9685 over I2C (GPIO21/22 per project docs). [reported]
- Actuators: 5x MG90S micro servos (one per finger). [reported]
- Sensors: flex sensors for finger bend input (voltage divider -> ESP32 ADC). [reported]
- Power: 5V servo rail, common ground with ESP32/PCA9685. [reported]
- Prototype component cost: ~৳4,812. [reported, website/report]
- Wiring/diagram reference: see project website electronics page and `website/public/images/` (e.g. `circuit-diagram.png`, `system-architecture.png`).

## Firmware
- Source: `sketch_sep14a_copy_20261004192038/sketch_sep14a_copy_20261004192038.ino` (ESP32 Arduino sketch).
- Libraries: Adafruit PWMServoDriver (PCA9685) + ESP32 Wi-Fi/web server (per README).
- Configure Wi-Fi SSID/PASSWORD in the sketch before upload. IP printed to serial monitor; Web UI at `http://<ESP32-IP>/`. [README/code intent]
- Control modes (per README): sliders for 5 fingers, Center / Auto / Stop.
- HTTP API:
  - `GET /command?cmd=CENTER` -> center all
  - `GET /command?cmd=AUTO` -> start auto cycle
  - `GET /command?cmd=STOP` -> stop auto cycle
  - `GET /command?cmd=S1:90` -> set servo 1 to 90 deg (S1-S5; clamped to per-servo limits)
  - `GET /position` -> JSON angles + auto state
- Servo mapping/limits in firmware (per README): S1 thumb-like (80-180), S2 index/MCP (0-100), S3 (80-180), S4 (30-130), S5 (80-180). Tune to hardware.

## ROS2 / URDF
- ROS 2 package: `exoskeleton` (`package.xml`, ament_python). Build/run in a ROS 2 Humble workspace (standard colcon). 
- URDF: `urdf/exoskeleton.urdf`. RViz config: `rviz/exoskeleton.rviz`.
- Launch files:
  - `launch/exoskeleton.launch.py`: args `gui` (default true), `model` (default `/home/rahat/exoskeleton/urdf/exoskeleton.urdf`), `rvizconfig` (default `/home/rahat/exoskeleton/rviz/exoskeleton.rviz`). Starts `robot_state_publisher`, `joint_state_publisher_gui` (if gui), `rviz2`.
  - `launch/exoskeleton_with_hand.launch.py`: same + `use_real_hardware` (default false), `esp32_ip` (default `192.168.0.100`), `rate` (default 10.0). Conditionally starts `esp32_hand_bridge.py` with params.
- Bridge: `scripts/esp32_hand_bridge.py` (rclpy node `esp32_hand_bridge`).
  - Subscribes: `/joint_states` (`sensor_msgs/JointState`).
  - Params: `esp32_ip` (string), `rate` (Hz, timer), `timeout` (sec, HTTP).
  - Mapping (code): `thumb_joint1->S1`, `index_joint1->S2`, `finger2_joint1->S3`, `finger3_joint1->S4`, `finger4_joint1->S5`.
  - Conversion: rad clamped to `[-1.2, 1.6]` -> linear to `[0,180]` deg (invert supported per mapping, all false now) -> clamped to per-servo limits -> sent as `S{n}:{deg_int}` via HTTP GET.
  - Servo limits (code): S1 (80,180), S2 (0,100), S3 (80,180), S4 (30,130), S5 (80,180).
  - Behavior: keeps latest targets; timer sends all mapped targets at configured rate; logs failures as warnings.
- Notes: bridge drives only joint1 per finger; extend mapping in `scripts/esp32_hand_bridge.py` to drive more phalanges.

## Results
- Reported evaluation highlights (project website/report):
  - Mean response time ~176 ms (index finger, 12 trials). [reported]
  - Real-time flex-sensor-driven control demo and feasibility test completed on prototype. [reported]
  - Flex-sensor calibration and response-time plots included on website/results. [reported]
- Demo media: `website/public/videos/` (e.g. `demo-flex-sensor.mp4`, `demo-pick-place.mp4`) and images in `website/public/images/`.
- Report PDFs: `website/public/docs/` (e.g. `exoskeleton-final-report.pdf`, `exoskeleton-report.pdf`), plus root `IEEE_Report_Hand_Exoskeleton_Group5.pdf`.

## Website
- Location: `website/` (Next.js 14, static export for GitHub Pages).
- Dev/build:
  - `cd website && bun install && bun run dev`
  - `NEXT_PUBLIC_BASE_PATH=/exoskeleton bun run build` (output `website/out`)
  - GH Actions: `.github/workflows/deploy-pages.yml` deploys on push to `main` (paths: `website/**`, workflow file); `concurrency: pages` so rapid pushes queue serially and may wait 10-45 min for a runner.
- Page map (source in `website/src/app/`):
  - `/` (`page.js`) — overview/hero/architecture/status
  - `/design` — CAD + 3D print gallery
  - `/electronics` — components/wiring/control/cost
  - `/simulation` — ROS2/URDF/RViz/bridge
  - `/results` — demo videos, calibration, response/feasibility
  - `/paper` — PDF viewer below the site Nav for `public/docs/conference-paper.pdf` (5-page IEEE paper with unified Fig. 1-8, TABLE I-VII, [1]-[10]; floating "Download PDF" button)
  - `/paper-guide` — section-by-section IEEE-style paper writing guide (Example 1 = exact paper excerpts; Example 2 = verbatim published excerpts + IEEE citations)
  - `/stl` — searchable catalog of all 107 STL parts with 5 ZIP downloads + portable URDF
  - `/team` — course/supervisors/members/downloads
- Shared: `components/Nav.js`, `components/Footer.js`, `lib/basePath.js`, assets under `website/public/`.
- Use website as human-facing reference; for agent context prefer this file's distilled facts over raw JSX.

## Conference paper — single source of truth
- Canonical file: `website/src/lib/conferencePaper.js` exports `PAPER_META`, `FIGURES`, `TABLES`, `PAPER_CONTENT`, `SECTION_COMPANIONS`. Do not put paper prose/numbers in JSX.
- Consumers: `website/scripts/build-paper-pdf.mjs` (`bun scripts/build-paper-pdf.mjs [--profile=a4|ieee-letter]`) chunks `PAPER_CONTENT` into print-ready two-column PDF at `website/public/docs/conference-paper.pdf` using headless Chrome with embedded images; default `a4` profile = 5-page course draft (210×297 mm, 8.6pt), `ieee-letter` profile = IEEEtran-style US Letter 8.5×11 in, 10pt, 43pc textwidth, 1pc columnsep, 8 balanced pages (`breaks` in build script, no duplicated prose). `FIGURES[*].layout` (`span`, `width`) sizes each figure to its own box (55–130 mm wide) instead of capping all at 27 mm. `website/scripts/qa-paper-pdf.mjs` checks DOM overflow, PDF geometry/images/captions/refs, and guide sync for both profiles. `website/src/app/paper/page.js` renders the PDF as pdf.js canvases (`components/PdfViewer.js`, worker `public/docs/pdf.worker.min.mjs`) below the site Nav with a floating Download PDF link (no hero/page-by-page labels; native iframe PDF embed was blank on some browsers/static export); `website/src/lib/paperGuideData.js` slices `PAPER_CONTENT` by `section` for `/paper-guide` Example 1. Shared guide renderer: `website/src/components/PaperRenderer.js`. Re-run the PDF build (and QA) after every `conferencePaper.js` edit; keep `a4` build as the final `public/docs/conference-paper.pdf` until course/conference guidelines confirm US Letter. Reference verification status: `docs/REFERENCE_VERIFICATION.md` ([6], [7], [9] unresolved — original hosts unreachable, no invented metadata).
- Unified numbering: `Fig. 1-8` (1 `system-architecture.png`, 2 `hand-skeleton.jpg`, 3 `cad-linkage-mechanism.png`, 4 `rviz-simulation.png`, 5 `circuit-diagram.png`, 6 `fig10-bend-vs-resistance.png`, 7 `fig15-response-time.png`, 8 `fig16-step-response.png`); `TABLE I-VII` (I prior-work comparison, II BOM, III MG996R/MG90S, IV servo limits, V modes, VI 15 calibration samples, VII itemized cost); `[1]-[10]` IEEE references.
- Exact verified numbers (from `Report/Group-05.pdf`): 12 trials index finger response `121-208 ms`, mean `~176 ms`, median `~182 ms`; calibration 15 samples `ADC 4095 -> 3898`, `3.30 -> 3.14 V`, `0 -> 475 Ohm`, `0 -> 80.1%`; fit `Bend (%) = 0.169 * R + 0.41`; usable span `~250 ADC counts` vs `+/-50` noise; step to `100 deg` starts `~0.15 s`, settles `~2500` counts after `~1 s`; parts cost `BDT 4,812` (includes ESP32 480 + PCA9685 452; excludes power supply and wiring).
- Honest scope: one healthy volunteer, relaxed left hand; no patient/clinical validation, no RMSE/MAE values (metrics defined in III-C but not measured), fingertip force not measured, sensor-driven mode defined but not evaluated, no GUI speed limit / signal-timeout / emergency stop. Cannot claim cheaper than Grandi et al. (USD 528.70) because costing scopes differ.
- Resolved report inconsistencies: final BOM has **1 flex sensor** (report Table V item 5: 1,150 BDT), not 5; conclusion's "sensor input did not provide individual finger control" and "one flex sensor per finger" future work are consistent with BOM, while report Table I's "Flex sensors (x5)" and abstract's leader-follower framing are revised as future work. Report discussion's "excludes ESP32 and PCA9685" contradicts its own cost table; use "excludes power supply and wiring". Report typo "timestamps at 115200Hz" corrected to "115200 baud".
- Published examples in `paperGuideData.js` are verbatim excerpts with IEEE-formatted citations + DOI/URL: Grandi et al. 2022 (`10.14733/cadaps.2022.1207-1215`), Sarac et al. 2019 (`10.1109/TOH.2019.2924881`), Yu et al. DMD2019 (arXiv:1902.07112), Maciejasz et al. 2014 (`10.1186/1743-0003-11-3`).
- Live site: `https://rahat728.github.io/exoskeleton/`, `/paper/` (pdf.js canvas PDF viewer + Download PDF), `/paper-guide/`, `/stl/` (STL ZIP catalog); deploy via `.github/workflows/deploy-pages.yml` on push to `main`.

## STL downloads
- `meshes/` has 107 STL files (~16.25 MB): 7 root assembly STLs, 80 `meshes/fingers/**`, 20 `meshes/urdf_sliced/**`; 82 are referenced by `urdf/exoskeleton.urdf` (absolute `file:///home/rahat/exoskeleton/meshes/...` paths). All 107 are **binary STL** (Three.js `STLLoader`-compatible); largest is `BASE.STL` 3.2 MB / 65,594 triangles, `WRIST STARP.STL` 1.5 MB / 29,748 triangles, `urdf_sliced` ~2,800-7,000 triangles each. File bytes total ~16.25 MB uncompressed / ~6.1 MB in `exoskeleton-stl-all.zip`.
- Regenerate with `cd website && bun scripts/build-stl-downloads.mjs`: creates 5 ZIPs in `public/downloads/` (`exoskeleton-stl-all.zip` 107, `stl-urdf-ready.zip` 82, `stl-assembly.zip` 7, `stl-finger-cad.zip` 80, `stl-urdf-sliced.zip` 20) + `src/lib/stlCatalog.js`. Every ZIP keeps the `meshes/` layout and includes `README.txt`; all/urdf-ready also include `urdf/exoskeleton-portable.urdf` (URDF copy with relative `../meshes/...` paths; repo URDF unchanged).
- `/stl` renders group cards and a client-side searchable/filterable file index (`components/StlBrowser.js`); `/design` and `/team` link to the ZIP and catalog. Plain `<a>` hrefs use `withBasePath()` for `/exoskeleton` GitHub Pages.
- Interactive 3D viewer (`components/StlViewer.js`, `three@0.188.0` + `fflate@0.8.4`, lazy-loaded): per-row "Preview 3D" loads 1 STL, group cards / hero load curated `previewPaths` from `stlCatalog.js` (7 root assemblies for `all`/`assembly`; base+wrist+17 `fingers/Index/` for `urdf-ready`; 17 `fingers/finger 3/` parts for `finger-cad`; all 20 `urdf_sliced` phalanxes). `getZip()` fetches the existing group ZIP and unzips in memory (`meshes/<path>`), with fallback to `exoskeleton-stl-all.zip` if a path is missing; no individual STLs are copied to `public/`. Uses `STLLoader` + `OrbitControls`, `geometry.computeVertexNormals()` (all 20 `urdf_sliced/*.STL` have zero facet normals → otherwise dark/broken shading), Z-up → Y-up pivot rotation, bounding-sphere auto-fit camera, solid/wireframe toggle, reset view, Escape to close, triangle count + bounding box. `/stl/page.js` is `"use client"` so metadata lives in `src/app/stl/layout.js`. Verified via headless Chrome (SwiftShader WebGL): previously failing `fingers/Index/INDEX 1.STL`, `urdf_sliced/finger2_phalanx1.STL`, `fingers/finger 3/c1.1.STL`, and 17-part `finger-cad` group all render with no error and bright shaded pixels.

## Known issues / TODO
- Launch files use hardcoded absolute paths (`/home/rahat/exoskeleton/...`); makes portability/workspace install brittle (consider `get_package_share_directory` / relative resolution).
- Bridge maps only 1 joint per finger (`*_joint1`); other phalanx joints are not actuated.
- Bridge sends HTTP requests per servo per timer tick (5 requests/tick at 10 Hz) with no batching/rate backoff beyond timer; may be sensitive to Wi-Fi latency.
- No closed-loop position/force feedback from servo to ROS 2 (open-loop command path).
- Firmware source is a single Arduino sketch; Wi-Fi credentials must be set manually before flash.
- Keep firmware, bridge, URDF joint names/ranges, and docs in sync when changing the control interface.
