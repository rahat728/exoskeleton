import { withBasePath } from "@/lib/basePath";

export const metadata = { title: "Electronics & Control | Hand Exoskeleton" };

export default function Electronics() {
  return (
    <>
      <section className="page-hero">
        <div className="container">
          <span className="eyebrow">Electronics & control</span>
          <h1>Hardware, Wiring & Firmware</h1>
          <p className="lead">An ESP32 reads flex-sensor input and commands five MG90S servos through a PCA9685 PWM driver. A Python Tkinter GUI and an ESP32 Web UI provide real-time control.</p>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="grid-2">
            <div>
              <h2>Core components</h2>
              <p className="muted">Components were selected for low cost, local availability, and simple integration. The ESP32 handles ADC sampling and control; the PCA9685 offloads 16-channel PWM generation over I2C.</p>
              <div className="table-wrap">
                <table>
                  <thead><tr><th>Component</th><th>Role</th></tr></thead>
                  <tbody>
                    <tr><td>ESP32 Dev Board</td><td>Main controller, ADC, Wi-Fi/BLE, USB-serial</td></tr>
                    <tr><td>PCA9685</td><td>16-channel 12-bit PWM driver (I2C)</td></tr>
                    <tr><td>MG90S ×5</td><td>Metal-gear micro servos, one per finger</td></tr>
                    <tr><td>Flex sensors ×5</td><td>Bend sensing via voltage divider (9.4 kΩ)</td></tr>
                    <tr><td>5 V supply</td><td>Servo rail via PCA9685 V+ (common GND)</td></tr>
                    <tr><td>3D-printed PLA frame</td><td>Finger linkage and palm base</td></tr>
                  </tbody>
                </table>
              </div>
            </div>
            <figure className="figure">
              <img src={withBasePath("/images/breadboard-setup.png")} alt="Breadboard hardware setup" />
              <figcaption><strong>Breadboard prototype.</strong> ESP32, PCA9685, MG90S servos, and flex-sensor wiring during integration.</figcaption>
            </figure>
          </div>
        </div>
      </section>

      <section className="section alt">
        <div className="container">
          <span className="eyebrow">Wiring</span>
          <h2>Pin mapping</h2>
          <div className="grid-2 mt-24">
            <div className="table-wrap" style={{marginTop:0}}>
              <table>
                <thead><tr><th>Signal</th><th>Connection</th></tr></thead>
                <tbody>
                  <tr><td>I2C SDA</td><td>ESP32 GPIO21 → PCA9685 SDA</td></tr>
                  <tr><td>I2C SCL</td><td>ESP32 GPIO22 → PCA9685 SCL</td></tr>
                  <tr><td>Servo channels</td><td>PCA9685 CH0–CH4 → MG90S (thumb→little)</td></tr>
                  <tr><td>Servo power</td><td>5 V supply → PCA9685 V+</td></tr>
                  <tr><td>Flex sensor</td><td>Voltage divider (3.3 V, 9.4 kΩ) → ESP32 ADC</td></tr>
                  <tr><td>Ground</td><td>Common GND (ESP32, PCA9685, supply)</td></tr>
                </tbody>
              </table>
            </div>
            <div>
              <h3>Control software</h3>
              <p className="muted">The ESP32 firmware (Adafruit PWM Servo Driver) runs PCA9685 at 50 Hz. Servo pulse counts 150–600 map to 0–180°, with per-finger safety limits. A Python Tkinter GUI sends per-finger angle commands over USB-serial and shows live position feedback.</p>
              <div className="card mt-16">
                <div className="tag">Operating modes</div>
                <p><strong style={{color:'var(--ink)'}}>Manual:</strong> set each finger angle from the GUI.</p>
                <p className="mt-8"><strong style={{color:'var(--ink)'}}>Auto Cycle:</strong> repeated grasp-and-release (1.0 s movement, 0.3 s pause, linear interpolation).</p>
                <p className="mt-8"><strong style={{color:'var(--ink)'}}>Sensor-driven:</strong> servo targets computed from flex-sensor readings (calibrated; closed-loop validation pending).</p>
              </div>
              <div className="card mt-16">
                <div className="tag">ESP32 Web UI / API</div>
                <p><code>GET /command?cmd=CENTER|AUTO|STOP</code></p>
                <p className="mt-8"><code>GET /command?cmd=S1:90</code> (S1–S5)</p>
                <p className="mt-8"><code>GET /position</code> → JSON angles + state</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <span className="eyebrow">Cost</span>
          <h2>Prototype cost</h2>
          <p className="lead">The prototype component cost was ৳4,812 (excluding power supply/wiring), supporting the low-cost goal.</p>
          <div className="table-wrap">
            <table>
              <thead><tr><th>Item</th><th>Qty</th><th>Cost (BDT)</th></tr></thead>
              <tbody>
                <tr><td>Screws</td><td>100 pcs</td><td>280</td></tr>
                <tr><td>3D printing (PLA)</td><td>250 g</td><td>850</td></tr>
                <tr><td>Double-sided tape</td><td>1</td><td>80</td></tr>
                <tr><td>MG90S servo motors</td><td>5</td><td>1,150</td></tr>
                <tr><td>Flex sensors</td><td>1</td><td>1,150</td></tr>
                <tr><td>Screw cutting</td><td>—</td><td>70</td></tr>
                <tr><td>Glue</td><td>2</td><td>40</td></tr>
                <tr><td>Fabric glove</td><td>1 pair</td><td>260</td></tr>
                <tr><td>ESP32 Dev Kit</td><td>1</td><td>480</td></tr>
                <tr><td>PCA9685 16-channel PWM driver</td><td>1</td><td>452</td></tr>
                <tr><td><strong>Total</strong></td><td></td><td><strong>৳4,812</strong></td></tr>
              </tbody>
            </table>
          </div>
        </div>
      </section>
    </>
  );
}
