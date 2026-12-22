# Documentation Hub

Canonical engineering documentation for **CarBot** (`Car-and-Robotic-Arm`), a Raspberry Pi 5 autonomous mobile robot platform built around a reverse-engineered Python driver for the Yourfun NeZha motor board.

For file placement and naming rules, see [`../CONVENTIONS.md`](../CONVENTIONS.md).

## Start Here

- [Architecture Decision Records (`adr/`)](#architecture-decision-records)
- [Hardware & Protocol Specs (`hardware/`)](#hardware--protocol-specs)
- [Setup & Bring-Up (`setup/`)](#setup--bring-up)
- [Task-1 Track Specification](task1-single-source-of-truth.md)
- [Engineering Reflections & Roadmap (`reflections/`)](#engineering-reflections)
- [Hardware Verification Progress Logs (`progress/`)](#progress-logs)
- [Historical Handoffs (`handoffs/`)](#handoffs--archive)

## Architecture Decision Records

| ADR | Topic | Status |
|---|---|---|
| [ADR 0001](adr/0001-static-site-architecture.md) | Astro static site architecture (EN default, ZH under `/zh/`) | Adopted |
| [ADR 0002](adr/0002-visual-sfm-mapping-route.md) | Visual SfM indoor mapping route with COLMAP (`pycolmap`) | Adopted |
| [ADR 0003](adr/0003-landmark-localization-task1.md) | Flat AprilTag 36h11 landmarks for Task-1 localization | Adopted |
| [ADR 0004](adr/0004-nezha-python-driver-port.md) | Porting the vendor Arduino/STM32/C51 NeZha SDK to Python on Raspberry Pi 5 | Adopted, hardware-verified |

## Hardware & Protocol Specs

- [NeZha I2C Protocol Reference](hardware/nezha-i2c-protocol.md) — reconstructed wire format cross-checked against all three vendor SDKs
- [NeZha Integration Notes](hardware/nezha-integration-notes.md) — power rails, wiring, and safety hazards
- [Raspberry Pi 5 GPIO Pinout](hardware/raspberry-pi-5-pinout.md) — verified header mapping
- [AI Camera (IMX500)](hardware/ai-camera.md) — capture modes, intrinsics, on-sensor inference
- [HC-SR04 Ultrasonic Sensor](hardware/hc-sr04-ultrasonic-sensor.md) — wiring, blind zone, timing
- [Yahboom 4-Channel IR Tracing Sensor](hardware/ir-tracing-sensor.md) — physical channel order, polarity, ride height
- [IR Obstacle Sensor](hardware/ir-obstacle-sensor.md) — auxiliary obstacle module notes

## Setup & Bring-Up

- [Raspberry Pi First Run](setup/raspberry-pi-first-run.md) — verified hardware bring-up sequence
- [Mac to Raspberry Pi Access](setup/mac-to-raspberry-pi-access.md) — bilingual remote-access guide (SSH, Connect, VNC, Deskflow)
- [Deskflow on macOS + Pi (Wayland/labwc)](setup/deskflow-macos-raspberrypi.md) — real-world portal routing fix
- [Gate B Manual Pose Measurement](setup/gate-b-manual-pose-measurement.md) — optional extrinsics repeatability protocol

## Engineering Reflections

- [Engineering Roles in the Project](reflections/engineering-roles-in-the-project.md) — separation of software, LLM tooling, and physical AI responsibilities
- [Physical AI Engineering Moat & Roadmap](reflections/physical-ai-engineering-moat-and-project-roadmap.md) — evidence-driven validation flywheel

## Reference & Glossary

- [Task-1 Single Source of Truth](task1-single-source-of-truth.md) — track geometry, continuous loop spec, and AprilTag frame (English summary + Chinese spec)
- [Project Terminology](project-terminology.md) — English glossary
- [Robot Base Platform Research](robot-base-platform-research.md) — modular base platform background

## Progress Logs

22 dated engineering logs from real hardware sessions live under [`progress/`](progress/), spanning:

- **2026-07-30**: [First drive & I2C driver verification](progress/2026-07-30-first-drive.md)
- **2026-08-14**: Sensors, IMX500 camera calibration, AprilTag room anchor, fused patrol, and SfM overlap findings
- **2026-08-15 to 2026-08-17**: BEV line following, AprilTag navigation, and IR tracing sensor bring-up
- **2026-08-18 to 2026-08-20**: Map1 turn/travel calibration, vendor boundary cleanup, IR 16-state table, phase tracking, and reverse-replay recovery

## Handoffs & Archive

- [`handoffs/`](handoffs/) — 8 historical session handoff snapshots (superseded snapshots preserved for traceability)
- [`archive/mechatronics-folio/`](archive/mechatronics-folio/) — archived early assessment materials (source filenames preserved)
