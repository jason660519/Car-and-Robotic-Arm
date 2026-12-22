# CarBot — Raspberry Pi 5 Autonomous Mobile Robot

[![CI](https://github.com/jason660519/Car-and-Robotic-Arm/actions/workflows/ci.yml/badge.svg)](https://github.com/jason660519/Car-and-Robotic-Arm/actions/workflows/ci.yml)
[![Deploy Pages](https://github.com/jason660519/Car-and-Robotic-Arm/actions/workflows/deploy-pages.yml/badge.svg)](https://github.com/jason660519/Car-and-Robotic-Arm/actions/workflows/deploy-pages.yml)
![Python 3.11+](https://img.shields.io/badge/python-3.11%2B-3776ab?logo=python&logoColor=white)
![Unit Tests](https://img.shields.io/badge/unit%20tests-551%20passed-10b981)
![Site](https://img.shields.io/badge/portfolio-Astro%20i18n-6366f1)
[![License: MIT](https://img.shields.io/badge/license-MIT-blue.svg)](LICENSE)

Full-stack robotics engineering platform running on **Raspberry Pi 5** — featuring a reverse-engineered **Python hardware-I2C driver ported from Arduino/STM32/C51 vendor SDKs**, **IMX500 AI Camera perception**, **AprilTag 6-DOF localization**, **COLMAP Structure-from-Motion mapping**, and **autonomous track navigation without wheel encoders or IMU**.

**[Live Portfolio (English)](https://jason660519.github.io/Car-and-Robotic-Arm/)** · **[Engineering Deep-Dives](https://jason660519.github.io/Car-and-Robotic-Arm/engineering/)** · **[My Inventory](https://jason660519.github.io/Car-and-Robotic-Arm/inventory/)** · **[Assembly Guide](https://jason660519.github.io/Car-and-Robotic-Arm/assembly-guide/)** · **[Docs Hub](docs/README.md)** · **[Resume](https://jason-resume-brown.vercel.app/)**

Languages: [English](https://jason660519.github.io/Car-and-Robotic-Arm/) · [繁體中文](https://jason660519.github.io/Car-and-Robotic-Arm/zh/) · [简体中文](https://jason660519.github.io/Car-and-Robotic-Arm/zh-cn/) · [日本語](https://jason660519.github.io/Car-and-Robotic-Arm/ja/) · [Deutsch](https://jason660519.github.io/Car-and-Robotic-Arm/de/)

> **Open to Work:** I am currently looking for robotics engineering roles — interested founders and hiring managers are welcome to reach out via [GitHub](https://github.com/jason660519) or view my [Resume](https://jason-resume-brown.vercel.app/).

![CarBot autonomous mobile robot and robotic arm hardware build](assets/assembly/021_RobotCar_With_RoboticArm_Combined.jpg)

---

## Engineering Highlights

### 1. Arduino / STM32 / C51 -> Raspberry Pi 5 Python Driver Port
The **Yourfun NeZha bus driver board** ships only with undocumented microcontroller C/C++ libraries (`Arduino`, `STM32`, `C51`) using software bit-bang I2C and no wire-protocol specification.
- Cross-read all three vendor SDKs under [`vendor/yourfun-nezha/`](vendor/yourfun-nezha/) to reconstruct the full I2C command protocol in [`docs/hardware/nezha-i2c-protocol.md`](docs/hardware/nezha-i2c-protocol.md).
- Replaced MCU bit-bang routines with Linux hardware I2C (`smbus2`) on Raspberry Pi 5 (`/dev/i2c-1`, 7-bit address `0x40`, converted from 8-bit `0x80`).
- Collapsed repetitive per-channel vendor C functions into a clean, signed-speed Python driver ([`src/carbot/nezha.py`](src/carbot/nezha.py)) where invalid dual-PWM states are unrepresentable.
- Authored [`src/carbot/car.py`](src/carbot/car.py) from scratch — `NeZha_Forward`/`TurnLeft`/etc. were declared in vendor headers but never implemented.
- Added hardware-hardened reliability: `Errno 121` I2C write retries, `finally`-block stop guarantees, context managers, and `best_effort` multi-motor shutdown.
- Verified with **byte-exact `FakeBus` tests** ([`tests/test_nezha.py`](tests/test_nezha.py)) asserting exact I2C transfer sequences plus live Raspberry Pi 5 hardware tests ([ADR 0004](docs/adr/0004-nezha-python-driver-port.md), [first-drive log](docs/progress/2026-07-30-first-drive.md)).

### 2. Perception, AprilTag 6-DOF Localization & COLMAP SfM Mapping
- Integrated the **Raspberry Pi AI Camera (IMX500)** for undistorted frame capture, ChArUco calibration, and on-sensor object detection fused with **HC-SR04** ultrasonic range sensing ([`src/carbot/vision_avoid.py`](src/carbot/vision_avoid.py)).
- Built a deterministic **AprilTag 36h11** localization layer ([`src/carbot/landmarks.py`](src/carbot/landmarks.py), [ADR 0003](docs/adr/0003-landmark-localization-task1.md)) using 20 mm ground tags for sub-centimetre map-frame `(x, y, heading)` pose estimation.
- Adopted **COLMAP Structure-from-Motion (`pycolmap`)** with 70 mm tag-based metric scale anchoring ([`src/carbot/scale.py`](src/carbot/scale.py), [`scripts/run_colmap_sfm.py`](scripts/run_colmap_sfm.py), [ADR 0002](docs/adr/0002-visual-sfm-mapping-route.md)).

### 3. Autonomous Navigation Without Wheel Encoders or IMU
- **Camera BEV pipeline**: Bird's-eye-view homography projection ([`src/carbot/ground_view.py`](src/carbot/ground_view.py)), width-filtered black-line detection ([`src/carbot/line_follow.py`](src/carbot/line_follow.py)), and AprilTag-supervised state machine ([`src/carbot/tag_nav.py`](src/carbot/tag_nav.py)).
- **16-state IR pipeline**: Normalized 4-channel Yahboom tracing driver ([`src/carbot/ir_tracing.py`](src/carbot/ir_tracing.py)), physical geometry table ([`src/carbot/ir_geometry.py`](src/carbot/ir_geometry.py)), distance-gated & phase-tracked junction sequencer ([`src/carbot/ir_route.py`](src/carbot/ir_route.py)), and **command-history reverse-replay recovery** when leaving the track ([`src/carbot/ir_line_nav.py`](src/carbot/ir_line_nav.py)).

### 4. Hardware-First Safety & Automated Verification
- **27 Python modules (~7,900 LOC)** and **551 passing unit tests across 25 test files** running fully offline via injected I2C, GPIO, and clock fakes.
- Mandatory no-motion preflight ([`examples/14_all_sensors_preflight_check.py`](examples/14_all_sensors_preflight_check.py)), PMIC `get_throttled` live-vs-sticky bit decoding ([`src/carbot/power.py`](src/carbot/power.py)), `--dry-run` modes on motion scripts, and **22 dated hardware verification logs** in [`docs/progress/`](docs/progress/).

---

## System Architecture

```mermaid
flowchart TD
    subgraph HW["Hardware Layer (Raspberry Pi 5)"]
        PI["Raspberry Pi 5 (Linux /dev/i2c-1)"]
        NZ["NeZha Bus Board (I2C 0x40)"]
        MOT["4x N20 DC Motors + 3x Arm Servos"]
        CAM["IMX500 AI Camera (CSI)"]
        SON["HC-SR04 Ultrasonic"]
        IR["Yahboom 4-Ch IR Bar"]
    end

    subgraph DRV["Driver & Safety Layer (src/carbot)"]
        NEZHA["nezha.py + car.py + servo.py"]
        POWER["power.py + config.py + motion.py"]
        SENS["sonar.py + ir_tracing.py"]
    end

    subgraph PERC["Perception & Localization"]
        VIS["vision.py + landmarks.py (AprilTag 6-DOF)"]
        BEV["ground_view.py + line_follow.py + frame_quality.py"]
        MAP["mapping.py + scale.py + frames.py + visual_yaw.py"]
        FUS["vision_avoid.py (Vision + Sonar Fusion)"]
    end

    subgraph NAV["Navigation & Planning"]
        IRNAV["ir_geometry.py + ir_route.py + ir_line_nav.py"]
        CAMNAV["line_nav.py + route_nav.py + tag_nav.py"]
    end

    subgraph VER["Verification & Showcase"]
        TESTS["551 Offline pytest Unit Tests"]
        EX["40 Hardware Scripts (examples/)"]
        SITE["Astro Bilingual Portfolio (site/)"]
    end

    PI --> NZ --> MOT
    PI --> CAM
    PI --> SON
    PI --> IR

    NZ <--> NEZHA
    SON --> SENS
    IR --> SENS
    PI --> POWER

    CAM --> VIS
    CAM --> BEV
    VIS --> MAP
    BEV --> CAMNAV
    VIS --> CAMNAV
    FUS --> MAP
    SENS --> FUS
    SENS --> IRNAV

    NEZHA --> IRNAV
    NEZHA --> CAMNAV
    POWER --> EX
    IRNAV --> EX
    CAMNAV --> EX
    TESTS -.mocks.-> DRV
    TESTS -.mocks.-> PERC
    TESTS -.mocks.-> NAV
```

---

## Architecture Decision Records (ADRs)

| ADR | Decision | Status |
|---|---|---|
| [ADR 0001](docs/adr/0001-static-site-architecture.md) | Astro static site with bilingual routing (EN default `/`, ZH `/zh/`) | Adopted |
| [ADR 0002](docs/adr/0002-visual-sfm-mapping-route.md) | Visual SfM indoor mapping via `pycolmap` + 70 mm tag scale anchor | Adopted |
| [ADR 0003](docs/adr/0003-landmark-localization-task1.md) | Flat AprilTag 36h11 20 mm landmarks for deterministic Task-1 localization | Adopted |
| [ADR 0004](docs/adr/0004-nezha-python-driver-port.md) | Porting vendor Arduino/STM32/C51 NeZha SDKs to Raspberry Pi 5 Python | Adopted, verified |

---

## Hardware & Verified Wiring

| Component | Model |
|---|---|
| Main controller | Raspberry Pi 5 |
| Motor driver board | Yourfun NeZha bus driver board (`0x40` over I2C) |
| Chassis | Dasheng multi-form robot car chassis, 4× N20 DC motors |
| Robotic arm | Desktop-class 3-DOF arm (`S2`-`S4` servos; evolving due to damaged parts) |
| Vision | Raspberry Pi AI Camera (IMX500) — dual mounts documented in [`assets/reference/chassis/`](assets/reference/chassis/README.md) |
| Distance / Tracking | HC-SR04 ultrasonic sensor + Yahboom 4-channel IR tracing sensor |
| Power | HXS 18650 11.1V 1200mAh battery pack |

### NeZha to Raspberry Pi 5 (Verified)

| Raspberry Pi Pin | BCM GPIO | NeZha Signal | Purpose |
|---|---|---|---|
| Pin 3 | GPIO 2 | SDA | I2C data |
| Pin 4 | Power | 5V | Optional Pi power (never combine with USB-C) |
| Pin 5 | GPIO 3 | SCL | I2C clock (`<= 200 kHz`; Pi default `100 kHz`) |
| Pin 6 | Ground | GND | Common ground |

Full integration notes: [`docs/hardware/nezha-integration-notes.md`](docs/hardware/nezha-integration-notes.md) · [`docs/hardware/raspberry-pi-5-pinout.md`](docs/hardware/raspberry-pi-5-pinout.md).

### Safety Hazards

- Supply **12V** to the NeZha board; reversed polarity will destroy the board.
- Never power the Raspberry Pi from both NeZha `5V` (`Pin 2`/`Pin 4`) and USB-C simultaneously.
- Keep the I2C bus at or below **200 kHz**.
- Address `0x40` conflicts with the default PCA9685 PWM HAT address.
- Never plug a 2-pin motor lead into a 4-pin encoder header.
- Lift all wheels off the ground and keep an operator beside the power switch before motor/servo tests.

---

## Project Status

| Subsystem | Status | Reference |
|---|---|---|
| NeZha I2C driver port | Verified on Pi 5 hardware (`0x40`, reset, LEDs, `Errno 121` retry) | [ADR 0004](docs/adr/0004-nezha-python-driver-port.md) |
| Motor mapping & drive | Verified (`M1`-`M4`, `INVERTED_MOTORS={2, 3}`, floor drive passed) | [`2026-07-30-first-drive.md`](docs/progress/2026-07-30-first-drive.md) |
| IMX500 AI Camera | Intrinsics, undistortion, detection, and wall-tag pose verified | [`2026-08-14-vision-room-anchor.md`](docs/progress/2026-08-14-vision-room-anchor.md) |
| HC-SR04 Ultrasonic | Wiring, timing, and dry-run vision fusion verified | [`hc-sr04-ultrasonic-sensor.md`](docs/hardware/hc-sr04-ultrasonic-sensor.md) |
| IR 4-ch tracking | Channel order, polarity, 16-state table & route sequencer implemented; reverse recovery pending live test | [`tasks/ir-sensor-tracking/`](tasks/ir-sensor-tracking/README.md) |
| AprilTag localization | Tag map generator, self-calibration, and pose validator ready | [ADR 0003](docs/adr/0003-landmark-localization-task1.md) |
| COLMAP SfM mapping | Pipeline & scale anchoring implemented; textured room run next | [ADR 0002](docs/adr/0002-visual-sfm-mapping-route.md) |
| Robotic arm | Ongoing mechanical rework due to damaged brackets/parts | `src/carbot/servo.py` |

---

## Quick Start

### 1. Offline Development & Verification (No Hardware Required)

```bash
git clone https://github.com/jason660519/Car-and-Robotic-Arm.git
cd Car-and-Robotic-Arm

# Python tests & lint (managed with uv)
uv sync --extra vision
uv run ruff check src tests
uv run pytest -q

# Bilingual portfolio site (managed with npm)
npm ci
python3 scripts/check_inventory_data.py
npm run build
npm run dev   # http://localhost:4321/Car-and-Robotic-Arm/
```

### 2. Raspberry Pi 5 Hardware Bring-Up

Follow [`docs/setup/raspberry-pi-first-run.md`](docs/setup/raspberry-pi-first-run.md) and [`docs/setup/mac-to-raspberry-pi-access.md`](docs/setup/mac-to-raspberry-pi-access.md), then run the categorized scripts in [`examples/README.md`](examples/README.md):

```bash
uv run python examples/01_i2c_probe.py                               # Safe: I2C probe (no motion)
PYTHONPATH=src python3 examples/14_all_sensors_preflight_check.py    # Safe: unified preflight (no motion)
uv run python examples/02_motor_check.py                             # Lift wheels; operator beside robot
PYTHONPATH=src python3 examples/39_map1_ir_line_follow.py --dry-run  # Safe: IR route dry-run
```

---

## Repository Structure

| Path | Purpose |
|---|---|
| [`src/carbot/`](src/carbot/) | Core Python package (27 modules: drivers, perception, mapping, navigation) |
| [`tests/`](tests/) | 25 pytest suites (551 offline unit tests with hardware fakes) |
| [`examples/`](examples/README.md) | 40 hardware verification & demo scripts (`NN_<tool>_<function>.py`) |
| [`scripts/`](scripts/README.md) | Calibration, AprilTag sheet, SfM runner, and dataset validation tools |
| [`docs/`](docs/README.md) | Architecture decisions, protocol specs, setup guides, and 22 progress logs |
| [`tasks/`](tasks/) | Active task specs and run books (IR tracking, 3D mapping, camera inference) |
| [`site/`](site/) | Astro source for the multilingual (5-language) GitHub Pages engineering portfolio |
| [`assets/`](assets/) | Curated build/inventory photos and mechanical reference diagrams |
| [`vendor/`](vendor/) | Read-only vendor SDKs (`Arduino`, `STM32`, `C51`) and hardware manuals |
| [`CONVENTIONS.md`](CONVENTIONS.md) | Repository archiving, naming, and safety conventions |

---

## Future R&D & Collaboration

- **Exploration (Micro Duck / GTC 2026 -> Construction Robotics)**: While Hugging Face's open-source bipedal robot Micro Duck (demonstrated during NVIDIA CEO Jensen Huang's GTC 2026 keynote) is a companion/demo platform, I evaluated adapting that learned-motion workflow toward **field-deployable 4-wheel construction robots** combining a rugged mobile base with a robotic arm.
- **Due Diligence Outcome (Paused)**: Achieving construction-grade reliability requires large-scale real-world actuator data collection, sim-to-real iteration, and substantial GPU compute beyond a self-funded prototype budget. The policy-training branch is intentionally paused so development stays grounded in the verified driver, perception, localization, and safety foundation.
- **Open to Compute-Backed Productization & Roles**: With the hardware-to-software stack, driver port, and 551 offline tests already proven, I am confident in taking a customized **4-wheel + robotic-arm AI construction robot product line** from prototype to field deployment given dedicated GPU compute and R&D funding. I am currently looking for robotics engineering roles — interested founders and hiring managers are welcome to reach out via [GitHub](https://github.com/jason660519) or view my [Resume](https://jason-resume-brown.vercel.app/).

### A Quick Note to the Yourfun (NeZha Board) Team

Hey Yourfun team — if you ever stumble across this repo: I had a great time porting your NeZha board to Raspberry Pi 5, and I'd love to help you open up the Raspberry Pi market with an official Python SDK and examples. If you're interested, I'd also be happy to write a dedicated Buying Guide right on this site — just remember to give my readers and clients a nice discount! Feel free to say hi on [GitHub](https://github.com/jason660519)!

給有方機器人（哪吒主板）團隊的老闆：如果剛好看到這個專案，我已經幫哪吒主板寫好 Raspberry Pi 5 的 Python 驅動，很樂意一起幫你們開拓 Raspberry Pi 市場。如果您願意的話，我也可以在網站頁面上專門寫一份購買指南幫忙導流——記得給從這邊過去的客戶優惠喔！歡迎隨時透過 [GitHub](https://github.com/jason660519) 打聲招呼！

---

## License

MIT — see [`LICENSE`](LICENSE). Third-party files under `vendor/` remain under their original vendor terms and are kept read-only for traceability.
