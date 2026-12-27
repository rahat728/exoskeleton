import { withBasePath } from "@/lib/basePath";

export const metadata = { title: "Results & Demo | Hand Exoskeleton" };

export default function Results() {
  return (
    <>
      <section className="page-hero">
        <div className="container">
          <span className="eyebrow">Evaluation</span>
          <h1>Demo Videos & Results</h1>
          <p className="lead">The prototype was tested for commanded motion, flex-sensor response, and basic feasibility on one healthy volunteer. The results show a working low-cost platform, with clear limits to address next.</p>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <span className="eyebrow">Demo</span>
          <h2>Real-time control videos</h2>
          <p className="lead">Recorded during hardware testing (extracted from final progress presentations).</p>
          <div className="grid-3 mt-32">
            <div className="video-card">
              <video controls preload="none" poster={withBasePath("/videos/web-app-control.jpg")}>
                <source src={withBasePath("/videos/web-app-control.mp4")} type="video/mp4" />
              </video>
              <div className="video-body">
                <h3>ESP32 Web App control</h3>
                <p>Real-time finger control through the ESP32 web interface.</p>
              </div>
            </div>
            <div className="video-card">
              <video controls preload="none" poster={withBasePath("/videos/gui-actuation.jpg")}>
                <source src={withBasePath("/videos/gui-actuation.mp4")} type="video/mp4" />
              </video>
              <div className="video-body">
                <h3>GUI control & actuation</h3>
                <p>Python Tkinter GUI commanding the assembled exoskeleton.</p>
              </div>
            </div>
            <div className="video-card">
              <video controls preload="none" poster={withBasePath("/videos/flex-sensor-detection.jpg")}>
                <source src={withBasePath("/videos/flex-sensor-detection.mp4")} type="video/mp4" />
              </video>
              <div className="video-body">
                <h3>Flex-sensor detection</h3>
                <p>Flex-sensor-based finger motion detection test.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="section alt">
        <div className="container">
          <span className="eyebrow">Measurements</span>
          <h2>Flex-sensor calibration & response</h2>
          <p className="lead">Flex sensor read through ESP32 12-bit ADC (voltage divider, 9.4 kΩ, 3.3 V), sampled at 200 Hz with a 1D Kalman filter. Bend percentage was computed linearly from ADC value (0 Ω / 4095 = 0%, 600 Ω / 3849 = 100%).</p>

          <div className="table-wrap">
            <table>
              <thead><tr><th>Measurement</th><th>Result</th></tr></thead>
              <tbody>
                <tr><td>Characterization samples</td><td>15 samples: ADC 4095 → 3898, 3.30 V → 3.14 V, 0 → 475 Ω, 0 → 80.1% bend</td></tr>
                <tr><td>Linear fit</td><td><code>Bend (%) = 0.169 · R + 0.41</code> (internal consistency check)</td></tr>
                <tr><td>Usable span</td><td>~250 ADC counts over 0–600 Ω range vs ~±50 counts noise; flat finger saturates at 4095</td></tr>
                <tr><td>Response time</td><td>121–208 ms over 12 trials (index finger); mean ~176 ms, median ~182 ms</td></tr>
                <tr><td>Step response (100°)</td><td>ADC fell from ~4000 after ~0.15 s and settled near ~2500 after ~1 s</td></tr>
                <tr><td>Actuation</td><td>MG90S moved a relaxed hand through full flexion/extension; fingertip force not measured</td></tr>
              </tbody>
            </table>
          </div>

          <div className="figure-grid mt-32">
            <figure className="figure">
              <img src={withBasePath("/images/fig10-bend-vs-resistance.png")} alt="Bend percentage versus flex resistance" />
              <figcaption><strong>Bend vs resistance.</strong> Linear fit used for calibration.</figcaption>
            </figure>
            <figure className="figure">
              <img src={withBasePath("/images/fig15-response-time.png")} alt="Response time per trial and distribution" />
              <figcaption><strong>Response time.</strong> Per-trial and distribution (index finger, 12 trials, mean ~176 ms).</figcaption>
            </figure>
          </div>
          <div className="figure-grid mt-24">
            <figure className="figure">
              <img src={withBasePath("/images/fig11-adc-vs-resistance.png")} alt="ADC value vs flex resistance" />
              <figcaption><strong>ADC vs resistance.</strong> Raw ADC reading across samples.</figcaption>
            </figure>
            <figure className="figure">
              <img src={withBasePath("/images/fig12-sensor-voltage.png")} alt="Sensor output voltage" />
              <figcaption><strong>Output voltage.</strong> Sensor voltage across recorded samples.</figcaption>
            </figure>
          </div>
          <div className="figure-grid mt-24">
            <figure className="figure">
              <img src={withBasePath("/images/fig13-bend-samples.png")} alt="Bend level per sample" />
              <figcaption><strong>Bend samples.</strong> Bend level per recorded sample.</figcaption>
            </figure>
            <figure className="figure">
              <img src={withBasePath("/images/fig14-resistance-bend.png")} alt="Resistance and bend percentage per sample" />
              <figcaption><strong>Resistance & bend.</strong> Per-sample flex resistance and bend percentage.</figcaption>
            </figure>
          </div>
          <div className="figure-grid mt-24">
            <figure className="figure" style={{maxWidth: 760}}>
              <img src={withBasePath("/images/fig16-step-response.png")} alt="Step response to 100 degree command" />
              <figcaption><strong>Step response.</strong> Response to a commanded 100° angle (beyond 0–600 Ω characterization range).</figcaption>
            </figure>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <span className="eyebrow">Honest status</span>
          <h2>What works and what is pending</h2>
          <div className="grid-2 mt-24">
            <div className="card">
              <div className="tag">Completed</div>
              <ul className="check-list">
                <li>5-finger 3D-printed PLA exoskeleton assembled and actuated</li>
                <li>ESP32 + PCA9685 + MG90S control (Manual + Auto Cycle)</li>
                <li>Flex-sensor characterization (15 samples) and response-time test (12 trials)</li>
                <li>Healthy-volunteer feasibility test (relaxed hand)</li>
                <li>ROS 2 URDF model and RViz kinematic validation</li>
                <li>Real-time GUI/Web demo videos recorded</li>
              </ul>
            </div>
            <div className="card">
              <div className="tag">Pending / limitations</div>
              <ul className="check-list">
                <li>Closed-loop PID / sensor-driven leader-follower not validated</li>
                <li>Tracking accuracy (RMSE/MAE) and fingertip force not measured</li>
                <li>Only 1 healthy volunteer; no stroke-patient or Fugl-Meyer evaluation</li>
                <li>Narrow/noisy sensor span (~250 ADC counts, ±50 noise); ADC saturation at rest</li>
                <li>Loose screws and bent PLA parts under load</li>
                <li>No speed-limit/timeout/emergency-stop safety layer yet</li>
              </ul>
            </div>
          </div>
          <div className="note"><strong>Note:</strong> The linear fit and response measurements characterize the prototype signal behavior. They are not clinical accuracy or rehabilitation-outcome claims.</div>
        </div>
      </section>
    </>
  );
}
