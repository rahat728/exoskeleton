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
  - GH Actions: `.github/workflows/deploy.yml` deploys on push to `main`.
- Page map (source in `website/src/app/`):
  - `/` (`page.js`) — overview/hero/architecture/status
  - `/design` — CAD + 3D print gallery
  - `/electronics` — components/wiring/control/cost
  - `/simulation` — ROS2/URDF/RViz/bridge
  - `/results` — demo videos, calibration, response/feasibility
  - `/paper-guide` — IEEE-style paper writing guide
  - `/team` — course/supervisors/members/downloads
- Shared: `components/Nav.js`, `components/Footer.js`, `lib/basePath.js`, assets under `website/public/`.
- Use website as human-facing reference; for agent context prefer this file's distilled facts over raw JSX.

## Known issues / TODO
- Launch files use hardcoded absolute paths (`/home/rahat/exoskeleton/...`); makes portability/workspace install brittle (consider `get_package_share_directory` / relative resolution).
- Bridge maps only 1 joint per finger (`*_joint1`); other phalanx joints are not actuated.
- Bridge sends HTTP requests per servo per timer tick (5 requests/tick at 10 Hz) with no batching/rate backoff beyond timer; may be sensitive to Wi-Fi latency.
- No closed-loop position/force feedback from servo to ROS 2 (open-loop command path).
- Firmware source is a single Arduino sketch; Wi-Fi credentials must be set manually before flash.
- Keep firmware, bridge, URDF joint names/ranges, and docs in sync when changing the control interface.
