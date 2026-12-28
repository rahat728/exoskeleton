# Exoskeleton — Agent Index (Front Context)

Short context for coding agents. Read this first. For details, open only the needed section in `docs/CONTEXT_BACK.md`.

## One-liner
Active flex-sensor-based assistive hand exoskeleton for post-stroke rehabilitation (KUET, MTE 4108, Group 05). 5-finger 3D-printed linkage driven by MG90S servos; ESP32 control + ROS 2 (Humble) URDF/RViz model.

## Repo map
- `urdf/exoskeleton.urdf` — hand URDF (base/wrist/fingers, revolute joints).
- `meshes/` — STL parts (palm, finger bridges, phalanx_tip, stand, screw).
- `launch/` — `exoskeleton.launch.py` (RViz + robot_state_publisher + joint_state_publisher_gui), `exoskeleton_with_hand.launch.py` (+ ESP32 bridge, real hardware).
- `scripts/esp32_hand_bridge.py` — ROS 2 node: `/joint_states` -> ESP32 HTTP commands.
- `sketch_sep14a_copy_20261004192038/sketch_sep14a_copy_20261004192038.ino` — ESP32 firmware (Web UI + servo control).
- `rviz/` — RViz config.
- `website/` — Next.js 14 static site (project pages/assets). See `website/README.md`.
- `Report/`, `Presentation/` — report/presentation source artifacts.
- `docs/CONTEXT_BACK.md` — detailed reference context (read on demand).

## Run / build
```bash
# ROS 2 (Humble) visualization (no hardware)
ros2 launch exoskeleton exoskeleton.launch.py gui:=true

# With real ESP32 hand
ros2 launch exoskeleton exoskeleton_with_hand.launch.py use_real_hardware:=true esp32_ip:=<ESP32-IP> rate:=10.0

# Website (from website/)
bun install && bun run dev
NEXT_PUBLIC_BASE_PATH=/exoskeleton bun run build   # GitHub Pages static export
```

## Critical facts (keep in sync with code)
- Joint -> servo map (bridge): `thumb_joint1->S1`, `index_joint1->S2`, `finger2_joint1->S3`, `finger3_joint1->S4`, `finger4_joint1->S5`.
- Joint range used by bridge: `[-1.2, 1.6]` rad, linear map to servo deg (per-servo clamp). Only joint1 of each finger is driven.
- Servo limits (deg, firmware/bridge): `S1 80-180, S2 0-100, S3 80-180, S4 30-130, S5 80-180`.
- ESP32 HTTP API: `GET /command?cmd=CENTER|AUTO|STOP|S1:90` (S1-S5), `GET /position` (JSON angles + auto state). Web UI at `http://<ESP32-IP>/`.
- Hardware (from project docs): ESP32 + PCA9685 (I2C GPIO21/22) + 5x MG90S + flex sensors, 5V servo rail, common GND.

## Conventions / guardrails
- If you change URDF joint names/ranges or mesh paths: update `scripts/esp32_hand_bridge.py`, launch assumptions, and docs/website content that references them.
- If you change servo mapping/limits/pins/API: update firmware `.ino`, `scripts/esp32_hand_bridge.py`, README, and `docs/CONTEXT_BACK.md` together.
- Treat `website/` as human-facing presentation; keep canonical technical facts in code + `docs/CONTEXT_BACK.md` (avoid duplicating facts in many places).
- `launch/*.py` currently contain hardcoded absolute paths (`/home/rahat/exoskeleton/...`); preserve/fix carefully when porting.

## Where to read next (on demand)
- Overview/goals/status: `docs/CONTEXT_BACK.md#overview--goals`
- Mechanical/CAD: `docs/CONTEXT_BACK.md#mechanical`
- Electronics/wiring/BOM: `docs/CONTEXT_BACK.md#electronics`
- Firmware/control modes: `docs/CONTEXT_BACK.md#firmware`
- ROS2/URDF/bridge: `docs/CONTEXT_BACK.md#ros2--urdf`
- Results/metrics: `docs/CONTEXT_BACK.md#results`
- Website/deploy: `docs/CONTEXT_BACK.md#website`
- Known issues/TODO: `docs/CONTEXT_BACK.md#known-issues--todo`
