import Link from "next/link";
import { withBasePath } from "@/lib/basePath";

export const metadata = { title: "Flex-Sensor Hand Exoskeleton | Stroke Rehabilitation" };

export default function Home() {
  return (
    <>
      <section className="hero">
        <div className="container hero-grid">
          <div>
            <span className="eyebrow">MTE 4108 · Group 05 · KUET</span>
            <h1>Flex-Sensor Hand Exoskeleton for Stroke Rehabilitation</h1>
            <p className="lead">
              A low-cost, wearable assistive hand exoskeleton that reads finger motion with flex
              sensors and drives each finger with a micro-servo linkage — built for affordable,
              repetitive post-stroke hand therapy.
            </p>
            <div className="hero-actions">
              <a className="btn btn-primary" href={withBasePath("/docs/exoskeleton-final-report.pdf")} target="_blank" rel="noreferrer">Final Report (PDF)</a>
              <a className="btn btn-outline" href={withBasePath("/docs/exoskeleton-report.pdf")} target="_blank" rel="noreferrer">IEEE Paper</a>
              <a className="btn btn-outline" href="https://github.com/rahat728/exoskeleton" target="_blank" rel="noreferrer">GitHub Repo</a>
            </div>
            <div className="hero-stats">
              <div className="stat"><div className="stat-value">5</div><div className="stat-label">Fingers, each driven by one MG90S servo</div></div>
              <div className="stat"><div className="stat-value">~176 ms</div><div className="stat-label">Mean response time (index finger, 12 trials)</div></div>
              <div className="stat"><div className="stat-value">৳4,812</div><div className="stat-label">Prototype component cost</div></div>
              <div className="stat"><div className="stat-value">ROS 2</div><div className="stat-label">URDF kinematic model validated in RViz</div></div>
            </div>
          </div>
          <div className="hero-media">
            <img src={withBasePath("/images/hand-skeleton.jpg")} alt="3D-printed hand exoskeleton prototype" />
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <span className="eyebrow">The problem</span>
          <h2>Why a low-cost hand exoskeleton?</h2>
          <div className="grid-2 mt-24">
            <div>
              <p className="muted">Stroke is a leading cause of long-term disability, and impaired hand function limits independence in daily activities. Recovery depends on high-repetition, task-oriented finger training — but conventional one-to-one physiotherapy is labor-intensive, costly, and hard to sustain after discharge, especially in low-resource settings.</p>
              <p className="muted mt-16">Commercial robotic hand exoskeletons can deliver consistent therapy, yet they are often too expensive and complex for home use. This project targets that gap with a low-cost, reproducible prototype built from widely available components and 3D-printed parts.</p>
            </div>
            <div className="card">
              <div className="tag">Project goal</div>
              <h3>Affordable, repetitive hand rehabilitation</h3>
              <p>Build and evaluate a flex-sensor-driven, five-finger active exoskeleton that assists grasp-and-release motion, with an ESP32 controller, a Python GUI, and a ROS 2 / RViz kinematic model for safe validation before closed-loop control.</p>
            </div>
          </div>
        </div>
      </section>

      <section className="section alt">
        <div className="container">
          <span className="eyebrow">System overview</span>
          <h2>Sense → Process → Actuate</h2>
          <p className="lead">Flex sensors measure finger bending. An ESP32 filters and maps the signal to servo angles. A PCA9685 drives five MG90S servos through a 3D-printed linkage for coordinated flexion and extension.</p>
          <div className="figure-grid mt-32">
            <figure className="figure">
              <img src={withBasePath("/images/system-architecture.png")} alt="System architecture diagram" />
              <figcaption><strong>System architecture.</strong> Flex sensor input → ESP32 processing → PCA9685 PWM → MG90S actuators → finger linkage, with USB-serial monitoring.</figcaption>
            </figure>
            <figure className="figure">
              <img src={withBasePath("/images/circuit-diagram.png")} alt="Circuit diagram" />
              <figcaption><strong>Circuit diagram.</strong> ESP32 (I2C GPIO21/22) to PCA9685, 5 V servo rail, and five MG90S channels with a common ground.</figcaption>
            </figure>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <span className="eyebrow">Explore the project</span>
          <h2>Design, electronics, simulation, and results</h2>
          <div className="grid-3 mt-24">
            <Link className="card card-link" href="/design">
              <div className="tag">Mechanical</div>
              <h3>CAD & 3D Printing</h3>
              <p>SolidWorks finger bridges, four-bar linkage, full hand assembly, and PLA printed prototype.</p>
            </Link>
            <Link className="card card-link" href="/electronics">
              <div className="tag">Electronics</div>
              <h3>Hardware & Control</h3>
              <p>ESP32 + PCA9685 + flex sensors, wiring, GUI/manual/auto modes, and component cost.</p>
            </Link>
            <Link className="card card-link" href="/simulation">
              <div className="tag">ROS 2</div>
              <h3>URDF & RViz Simulation</h3>
              <p>Kinematic model validation, joint mapping, and the ROS 2 → ESP32 bridge.</p>
            </Link>
            <Link className="card card-link" href="/results">
              <div className="tag">Evaluation</div>
              <h3>Demo & Results</h3>
              <p>Real-time control videos, flex-sensor calibration, response time, and feasibility test.</p>
            </Link>
            <Link className="card card-link" href="/paper-guide">
              <div className="tag">Writing</div>
              <h3>Conference Paper Guide</h3>
              <p>Step-by-step guide for writing an IEEE-style conference paper from this project.</p>
            </Link>
            <Link className="card card-link" href="/team">
              <div className="tag">People</div>
              <h3>Team & Course</h3>
              <p>Group 05 members, supervisors, course details, and contribution notes.</p>
            </Link>
            <a className="card card-link" href="https://github.com/rahat728/exoskeleton" target="_blank" rel="noreferrer">
              <div className="tag">Open source</div>
              <h3>Source Code</h3>
              <p>URDF, meshes, launch files, ESP32 firmware, and the ROS 2 Python bridge on GitHub.</p>
            </a>
          </div>
        </div>
      </section>

      <section className="section dark">
        <div className="container">
          <span className="eyebrow">Current status</span>
          <h2>An active prototype, honestly documented</h2>
          <p className="lead">The assembled prototype performs commanded grasp-and-release motion and has been characterized in a healthy-volunteer feasibility test. Closed-loop, sensor-driven rehabilitation control and clinical testing are the next phase.</p>
          <div className="grid-2 mt-32">
            <div className="card" style={{background:'#162231', borderColor:'#2a3a4a'}}>
              <h3 style={{color:'#f3f7fb'}}>Completed</h3>
              <ul className="check-list">
                <li style={{color:'#c8d6e2'}}>3D-printed 5-finger PLA assembly and hardware integration</li>
                <li style={{color:'#c8d6e2'}}>ESP32 + PCA9685 + 5× MG90S actuation (GUI/Auto modes)</li>
                <li style={{color:'#c8d6e2'}}>Flex-sensor characterization and response-time measurement</li>
                <li style={{color:'#c8d6e2'}}>ROS 2 URDF model and RViz kinematic validation</li>
              </ul>
            </div>
            <div className="card" style={{background:'#162231', borderColor:'#2a3a4a'}}>
              <h3 style={{color:'#f3f7fb'}}>Next</h3>
              <ul className="check-list">
                <li style={{color:'#c8d6e2'}}>Sensor-driven leader-follower / closed-loop PID control</li>
                <li style={{color:'#c8d6e2'}}>Perfboard integration, stronger fasteners, stiffer links</li>
                <li style={{color:'#c8d6e2'}}>Safety: speed limit, timeout response, emergency stop</li>
                <li style={{color:'#c8d6e2'}}>Clinical evaluation with stroke patients (after ethics approval)</li>
              </ul>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
