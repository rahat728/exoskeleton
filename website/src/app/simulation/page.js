import { withBasePath } from "@/lib/basePath";

export const metadata = { title: "ROS 2 & RViz Simulation | Hand Exoskeleton" };

export default function Simulation() {
  return (
    <>
      <section className="page-hero">
        <div className="container">
          <span className="eyebrow">ROS 2 / RViz</span>
          <h1>URDF Kinematic Model & Simulation</h1>
          <p className="lead">Before closed-loop hardware control, the exoskeleton was validated in ROS 2 + RViz to confirm anatomically realistic finger motion and to catch kinematic issues early.</p>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="grid-2">
            <div>
              <h2>What was simulated</h2>
              <p className="muted">A URDF model was created to match the SolidWorks/CAD geometry. Each finger is represented as a serial chain of three revolute joints — MCP, PIP, and DIP — connected by rigid links sized to the printed parts.</p>
              <p className="muted mt-16">ROS 2 <code>joint_state_publisher</code> and <code>robot_state_publisher</code> broadcast joint angles and compute forward kinematics. RViz visualizes the model in real time, driven by GUI sliders or an external trajectory source.</p>
              <ul className="check-list">
                <li>Validated coordinated 5-finger flexion/extension cycle</li>
                <li>Confirmed joint limits and link geometry match CAD intent</li>
                <li>Exposed a PIP singularity when MCP angle exceeded 75° (addressed in next CAD iteration)</li>
                <li>Provides a safe testbed before physical closed-loop tuning</li>
              </ul>
            </div>
            <figure className="figure">
              <img src={withBasePath("/images/rviz-simulation.png")} alt="RViz visualization of the exoskeleton kinematic model" />
              <figcaption><strong>RViz visualization.</strong> The five-finger URDF model executing a coordinated flexion trajectory.</figcaption>
            </figure>
          </div>
        </div>
      </section>

      <section className="section alt">
        <div className="container">
          <span className="eyebrow">ROS 2 integration</span>
          <h2>From simulation to real hardware</h2>
          <p className="lead">The repository includes a Python bridge that maps ROS 2 <code>/joint_states</code> to ESP32 servo commands, so the same joint interface can drive the physical hand.</p>
          <div className="grid-2 mt-24">
            <div className="card">
              <div className="tag">Run visualization</div>
              <h3>RViz only (no hardware)</h3>
              <pre style={{whiteSpace:'pre-wrap', fontSize:'0.85rem', color:'var(--muted)', marginTop:12, fontFamily:'ui-monospace, SFMono-Regular, monospace'}}>{`ros2 launch exoskeleton exoskeleton.launch.py gui:=true`}</pre>
            </div>
            <div className="card">
              <div className="tag">Run with ESP32</div>
              <h3>Real hand control</h3>
              <pre style={{whiteSpace:'pre-wrap', fontSize:'0.85rem', color:'var(--muted)', marginTop:12, fontFamily:'ui-monospace, SFMono-Regular, monospace'}}>{`ros2 launch exoskeleton exoskeleton_with_hand.launch.py \\
  use_real_hardware:=true esp32_ip:=<ESP32-IP> rate:=10.0`}</pre>
            </div>
          </div>

          <div className="table-wrap mt-24">
            <table>
              <thead><tr><th>ROS 2 joint</th><th>ESP32 channel</th><th>Note</th></tr></thead>
              <tbody>
                <tr><td><code>thumb_joint1</code></td><td>S1</td><td>Thumb (80–180° limit)</td></tr>
                <tr><td><code>index_joint1</code></td><td>S2</td><td>Index (0–100° limit)</td></tr>
                <tr><td><code>finger2_joint1</code></td><td>S3</td><td>Middle (80–180° limit)</td></tr>
                <tr><td><code>finger3_joint1</code></td><td>S4</td><td>Ring (30–130° limit)</td></tr>
                <tr><td><code>finger4_joint1</code></td><td>S5</td><td>Little (80–180° limit)</td></tr>
              </tbody>
            </table>
          </div>
          <p className="muted mt-16">URDF joint ranges (~-1.2 to 1.6 rad) are mapped linearly to servo degrees with per-servo clamps. The bridge is in <code>scripts/esp32_hand_bridge.py</code>.</p>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <span className="eyebrow">Actuator decision</span>
          <h2>MG996R → MG90S</h2>
          <div className="grid-2 mt-24">
            <figure className="figure">
              <img src={withBasePath("/images/servo-comparison.jpg")} alt="MG996R vs MG90S comparison" />
              <figcaption><strong>Servo comparison.</strong> MG996R (left) was replaced by the lighter MG90S (right).</figcaption>
            </figure>
            <div>
              <p className="muted">The original MG996R was too bulky and heavy for a wearable hand (~55 g each, ~275 g total). The MG90S reduced actuator mass to ~67 g total and fit inside the palm base, at the cost of lower torque (1.8–2.2 kg·cm vs 9.4–11 kg·cm).</p>
              <p className="muted mt-16">The lower torque is still acceptable for relaxed/lightly impaired hands given the linkage mechanical advantage, but fingertip force was not measured and may be insufficient for spastic or high-tone hands.</p>
              <figure className="figure mt-24">
                <img src={withBasePath("/images/servo-assembly.jpg")} alt="MG90S servo assembly in palm base" />
                <figcaption><strong>Servo assembly.</strong> Five MG90S servos mounted in the palm base with a JST harness.</figcaption>
              </figure>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
