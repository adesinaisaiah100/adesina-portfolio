import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { Navbar } from "@/components/Navbar";
import { ArchitectureDiagram } from "@/components/ArchitectureDiagram";
import { HardwareCopyButton } from "@/components/HardwareCopyButton";
import { HARDWARE_LAB_ARCHIVE, HARDWARE_TESTS } from "@/data/projects";

export const metadata: Metadata = {
  title: "Embedded & Hardware Projects",
  description:
    "ESP32 sensor-fusion obstacle-avoiding robot firmware with 1D Kalman filtering, ZUPT velocity drift reset, closed-loop yaw correction, and 6 host-side C++ hardware-mock unit tests.",
  alternates: {
    canonical: "/hardware",
  },
  openGraph: {
    title: "Embedded & Hardware Projects | Adesina Oluwatimileyin",
    description:
      "ESP32 sensor-fusion obstacle-avoiding robot firmware with 1D Kalman filtering, ZUPT velocity drift reset, and host-side C++ unit tests.",
    url: "/hardware",
    type: "website",
    images: [
      {
        url: "/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "Adesina Oluwatimileyin — Embedded & Hardware Projects",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Embedded & Hardware Projects | Adesina Oluwatimileyin",
    description:
      "ESP32 sensor-fusion obstacle-avoiding robot firmware with 1D Kalman filtering, ZUPT velocity drift reset, and host-side C++ unit tests.",
    images: ["/og-image.jpg"],
  },
};

const TEST_COMMAND =
  "g++ -std=c++17 -Itests/arduino_mocks tests/test_fusion_math.cpp -o test_fusion && ./test_fusion";

export default function HardwarePage() {
  return (
    <>
      <Navbar mode="subpage" backHref="/#capabilities" backLabel="← Back to Portfolio" />

      <main className="detail-container">
        <section className="hw-hero">
          <span className="kicker-tall">Embedded &amp; Hardware Engineering</span>
          <h1 className="hw-title">
            ESP32 Sensor-Fusion
            <br />
            Obstacle-Avoiding Robot
          </h1>
          <p className="hw-sub">
            Real-time C++ firmware combining two sensors (an MPU6050 6-axis IMU and a servo-mounted HC-SR04
            ultrasonic rangefinder) through a 3-zone 1D Kalman filter, ZUPT velocity drift reset, closed-loop yaw
            correction, and a host-side C++ hardware-mock test suite.
          </p>
          <div style={{ display: "flex", gap: "12px", flexWrap: "wrap", marginTop: "24px" }}>
            <Link
              href={`/?demo=${encodeURIComponent("ESP32 Obstacle-Avoiding Robot")}#contact`}
              className="btn btn-accent"
            >
              Discuss Embedded / Hardware Work →
            </Link>
            <Link href="/#projects" className="btn btn-outline">
              View Software &amp; AI Projects
            </Link>
          </div>
        </section>

        <section className="detail-section">
          <span className="kicker-tall">01 / Control Loop &amp; Fusion Architecture</span>
          <h2 className="sec-heading">Non-Blocking Kalman Sensor Fusion Pipeline</h2>
          <div className="arch-card">
            <ArchitectureDiagram projectId="hardware" />
          </div>

          <div className="grid-2" style={{ marginTop: "20px" }}>
            <div className="detail-card">
              <h3>3-Zone 1D Kalman Filter (R = 9.0, Q_TIME = 35.0)</h3>
              <p>
                Tracks fused obstacle distances and error covariances across Right (0°), Straight (45°), and Left
                (90°) zones while predicting distance reduction from IMU velocity between ultrasonic pings.
              </p>
            </div>
            <div className="detail-card">
              <h3>Zero-Velocity Update (ZUPT)</h3>
              <p>
                Resets integrated forward velocity to zero whenever motors halt inside stopMotors(), preventing
                cumulative accelerometer drift from corrupting distance predictions.
              </p>
            </div>
            <div className="detail-card">
              <h3>Glitch Rejection &amp; Close-Range Safety Snap</h3>
              <p>
                Drops 3-microsecond electrical noise spikes without halting the servo sweep, while bypassing filter
                lag with an immediate safety snap whenever an obstacle appears inside 35cm.
              </p>
            </div>
            <div className="detail-card">
              <h3>Closed-Loop Yaw Heading Correction</h3>
              <p>
                Calibrates gyro Z bias over 200 startup samples and modulates left/right L298N PWM speeds
                dynamically to hold straight-line headings without wheel encoders.
              </p>
            </div>
          </div>
        </section>

        <section className="detail-section">
          <span className="kicker-tall">02 / Software-Grade Hardware Verification</span>
          <h2 className="sec-heading">Host-Side C++ Mock Unit Test Suite (6/6 Passing)</h2>
          <p style={{ color: "var(--muted)", fontSize: "14.5px", marginBottom: "20px", maxWidth: "760px" }}>
            Instead of debugging control math blindly on a moving chassis,{" "}
            <span className="code-inline">tests/test_fusion_math.cpp</span> directly includes the production{" "}
            <span className="code-inline">carproject.ino</span> sketch against custom mock headers (
            <span className="code-inline">Arduino.h</span>, <span className="code-inline">Wire.h</span>,{" "}
            <span className="code-inline">Adafruit_MPU6050.h</span>,{" "}
            <span className="code-inline">ESP32Servo.h</span>) and verifies all 6 core behaviors natively on a
            laptop.
          </p>

          <div className="test-grid">
            {HARDWARE_TESTS.map((t) => (
              <div key={t.num} className="test-item">
                <span className="test-pass">[PASS] {t.num}</span>
                <strong>{t.name}</strong>
                <p>{t.desc}</p>
              </div>
            ))}
          </div>

          <div className="code-box">
            <HardwareCopyButton text={TEST_COMMAND} />
            {`# Compile and run the 6-test C++ sensor-fusion suite natively against carproject.ino\n${TEST_COMMAND}\n# Output: ALL 6 FINAL ROBOT TESTS PASSED!`}
          </div>
        </section>

        <section className="detail-section">
          <span className="kicker-tall">03 / Hardware Wiring</span>
          <h2 className="sec-heading">ESP32 GPIO Pinout Map</h2>
          <div className="pin-table-wrap">
            <table className="pin-table">
              <thead>
                <tr>
                  <th>Subsystem</th>
                  <th>Component</th>
                  <th>ESP32 GPIO Pins</th>
                  <th>Engineering Note</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>IMU</td>
                  <td>MPU6050 (I2C)</td>
                  <td className="code-inline">SDA = 16, SCL = 17</td>
                  <td>200-sample stationary bias calibration on boot</td>
                </tr>
                <tr>
                  <td>Ultrasonic</td>
                  <td>HC-SR04</td>
                  <td className="code-inline">TRIG = 18, ECHO = 34</td>
                  <td>Moved TRIG off GPIO 35 (input-only pin on ESP32)</td>
                </tr>
                <tr>
                  <td>Scanner</td>
                  <td>Micro Servo</td>
                  <td className="code-inline">SERVO = 32</td>
                  <td>Non-blocking millis() ping-pong sweep (0°, 45°, 90°)</td>
                </tr>
                <tr>
                  <td>Drive Train</td>
                  <td>L298N Dual H-Bridge</td>
                  <td className="code-inline">IN1-4 = 33,25,26,27 | ENA=22, ENB=23</td>
                  <td>Differential LEDC PWM for yaw heading hold</td>
                </tr>
              </tbody>
            </table>
          </div>
        </section>

        <section className="detail-section" style={{ paddingBottom: "84px" }}>
          <span className="kicker-tall">04 / Foundational Archive</span>
          <h2 className="sec-heading" style={{ fontSize: "clamp(1.25rem, 2.2vw, 1.75rem)", marginBottom: "10px" }}>
            Earlier Embedded &amp; Circuit Lab Sketches
          </h2>
          <p style={{ color: "var(--muted)", fontSize: "13.5px", marginBottom: "18px", maxWidth: "680px" }}>
            Compact archive of earlier Velxio / Wokwi simulations, MicroPython scripts, and standalone ESP32 sensor
            sketches built along the way.
          </p>
          <div className="pin-table-wrap">
            <table className="pin-table">
              <thead>
                <tr>
                  <th>#</th>
                  <th>Sketch / Simulation</th>
                  <th>Board &amp; Language</th>
                  <th>Key Hardware &amp; Purpose</th>
                </tr>
              </thead>
              <tbody>
                {HARDWARE_LAB_ARCHIVE.map((item) => (
                  <tr key={item.num}>
                    <td className="code-inline">{item.num}</td>
                    <td>{item.name}</td>
                    <td>{item.board}</td>
                    <td>{item.detail}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
      </main>
    </>
  );
}
