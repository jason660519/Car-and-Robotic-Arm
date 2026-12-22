# Runnable Hardware & Verification Scripts

Scripts in `examples/` follow `NN_<tool>_<function>[_<mode>].py` so the filename identifies which hardware subsystem runs before you open the file. See [`CONVENTIONS.md §3.6`](../CONVENTIONS.md#36-runnable-scripts-in-examples-nn_tool_function_modepy) for the closed `<tool>` vocabulary (`i2c`, `motor`, `servo`, `cam`, `sonar`, `ir`, `power`, `all_sensors`). Gaps (`19`, `28`) mark retired scripts; numbers are never reused.

## Safety Rules

- **No motion**: safe to run over SSH without moving actuators.
- **Operator beside robot**: someone must stand within reach of the main power switch; lift wheels off the ground for initial motor checks.
- Always run `14_all_sensors_preflight_check.py` before any motion test.
- Scripts using `picamera2` / IMX500 run with the Raspberry Pi system `python3` (`PYTHONPATH=src python3 ...`).

---

## 1. Bring-Up, Preflight & Power Health

| # | Script | Purpose | Command | Safety |
|---|---|---|---|---|
| 01 | `01_i2c_probe.py` | Probe NeZha board at I2C `0x40`, reset command, LED path | `uv run python examples/01_i2c_probe.py` | No motion |
| 08 | `08_battery_check.py` | Decode `EXT5V_V` and live vs sticky `get_throttled` bits | `PYTHONPATH=src python3 examples/08_battery_check.py` | No motion |
| 14 | `14_all_sensors_preflight_check.py` | Unified no-motion preflight: camera, I2C, sonar, power, encoders | `PYTHONPATH=src python3 examples/14_all_sensors_preflight_check.py` | No motion |

## 2. NeZha Motors, Servos & Open-Loop Calibration

| # | Script | Purpose | Command | Safety |
|---|---|---|---|---|
| 02 | `02_motor_check.py` | Verify wheel-to-port mapping (`M1`-`M4`) and direction | `uv run python examples/02_motor_check.py` | Operator beside robot (wheels lifted) |
| 03 | `03_motor_drive.py` | Minimal low-speed differential-drive floor run | `uv run python examples/03_motor_drive.py` | Operator beside robot |
| 04 | `04_servo_check.py` | Sweep arm servos `S2`-`S4` one channel at a time | `uv run python examples/04_servo_check.py` | Operator beside robot |
| 37 | `37_map1_motor_test.py` | Map1 low-speed motor verification (`--dry-run` supported) | `PYTHONPATH=src python3 examples/37_map1_motor_test.py --dry-run` | Operator beside robot (wheels lifted) |
| 40 | `40_motor_spin_duration_check.py` | Measure real spin duration for one target turn angle | `PYTHONPATH=src python3 examples/40_motor_spin_duration_check.py --speed 150 --duration-s 2.24 --direction right` | Operator beside robot |
| 41 | `41_motor_spin_angle_sweep.py` | Sweep spin durations vs observed angle to fit spin rate/dead time | `PYTHONPATH=src python3 examples/41_motor_spin_angle_sweep.py --speed 150` | Operator beside robot |

## 3. Ultrasonic Sensing & Sonar Mapping

| # | Script | Purpose | Command | Safety |
|---|---|---|---|---|
| 06 | `06_ultrasonic_avoidance.py` | HC-SR04 distance readings and threshold warning | `python3 examples/06_ultrasonic_avoidance.py` | No motion |
| 07 | `07_sonar_avoidance_drive.py` | Closed-loop sonar avoidance (`--dry-run` / `--ground`) | `PYTHONPATH=src python3 examples/07_sonar_avoidance_drive.py --dry-run` | Operator beside robot (`--dry-run` safe) |
| 09 | `09_sonar_room_scan.py` | Spin-scan polar distance profile (legacy M1 baseline) | `PYTHONPATH=src python3 examples/09_sonar_room_scan.py` | Operator beside robot |
| 10 | `10_sonar_motion_calibrate.py` | Drive/spin calibration using HC-SR04 | `PYTHONPATH=src python3 examples/10_sonar_motion_calibrate.py` | Operator beside robot |
| 11 | `11_sonar_explore_mapping.py` | Legacy M3 sonar exploration loop (spin-scan -> ICP -> grid) | `PYTHONPATH=src python3 examples/11_sonar_explore_mapping.py` | Operator beside robot |
| 18 | `18_sonar_wall_follow_capture.py` | Single-sonar wall-following patrol + capture | `PYTHONPATH=src python3 examples/18_sonar_wall_follow_capture.py --frames 150` | Operator beside robot |

## 4. IMX500 AI Camera, Vision Perception & SfM Mapping

| # | Script | Purpose | Command | Safety |
|---|---|---|---|---|
| 05 | `05_ai_camera_check.py` | Verify IMX500 detection, `picamera2` still capture, model list | `python3 examples/05_ai_camera_check.py --photo` | No motion |
| 12 | `12_cam_apriltag_pose.py` | Static AprilTag 36h11 metric pose and undistorted frame | `PYTHONPATH=src python3 examples/12_cam_apriltag_pose.py` | No motion |
| 13 | `13_cam_room_pose.py` | Five-frame ChArUco + AprilTag fixed-wall pose with outlier rejection | `PYTHONPATH=src python3 examples/13_cam_room_pose.py --anchor-height-cm 14.65` | No motion |
| 15 | `15_cam_gate_b_pose_log.py` | Gate B manual-reposition repeatability log | `PYTHONPATH=src python3 examples/15_cam_gate_b_pose_log.py --anchor-height-cm 14.65` | No motion (hand move) |
| 16 | `16_cam_room_capture.py` | Overlapping room stills capture for COLMAP SfM (push stopped car) | `PYTHONPATH=src python3 examples/16_cam_room_capture.py --duration 90` | No motion (hand push) |
| 17 | `17_cam_patrol_capture.py` | Random-bounce patrol + capture (superseded by fused patrol `22`) | `PYTHONPATH=src python3 examples/17_cam_patrol_capture.py --frames 150` | Operator beside robot |
| 20 | `20_cam_detection_check.py` | IMX500 on-sensor object detection check | `PYTHONPATH=src python3 examples/20_cam_detection_check.py` | No motion |
| 21 | `21_cam_dual_mode_check.py` | Compare capture modes and rank exposure by repeatable keypoints | `PYTHONPATH=src python3 examples/21_cam_dual_mode_check.py` | No motion |
| 22 | `22_cam_sonar_patrol_capture.py` | Vision + sonar fused patrol with 2028×1520 SfM frame capture | `PYTHONPATH=src python3 examples/22_cam_sonar_patrol_capture.py --dry-run --frames 10` | Operator beside robot (`--dry-run` safe) |
| 23 | `23_cam_spin_rate_check.py` | Measure spin rate and dead time visually (no encoders/protractor) | `PYTHONPATH=src python3 examples/23_cam_spin_rate_check.py --speed 200` | Operator beside robot |
| 24 | `24_cam_linear_speed_check.py` | Measure forward/reverse distance against a wall AprilTag | `PYTHONPATH=src python3 examples/24_cam_linear_speed_check.py --speed 200` | Operator beside robot |
| 27 | `27_cam_ground_view_calibrate.py` | Bird's-eye homography calibration from target rectangle / ChArUco | `PYTHONPATH=src python3 examples/27_cam_ground_view_calibrate.py --auto --size-m 0.10,0.05` | No motion |
| 30 | `30_cam_motion_calibrate.py` | Time-based open-loop motion model calibration | `PYTHONPATH=src python3 examples/30_cam_motion_calibrate.py --mode forward --seconds 1.0` | Operator beside robot |
| 31 | `31_cam_ground_tag_pose.py` | Flat AprilTag map-frame (x, y, heading) pose check | `PYTHONPATH=src python3 examples/31_cam_ground_tag_pose.py --tag-map scratch/landmarks/task1-tag-map.json` | No motion |
| 33 | `33_cam_tag_self_calibrate.py` | Self-calibrate intrinsics from Task-1 AprilTags | `PYTHONPATH=src python3 examples/33_cam_tag_self_calibrate.py` | No motion |
| 34 | `34_cam_tag_view_collect.py` | Collect AprilTag corner views while rotating car by hand | `PYTHONPATH=src python3 examples/34_cam_tag_view_collect.py` | No motion (hand rotate) |
| 35 | `35_cam_object_id_check.py` | Latency and accuracy check for one-shot tabletop object ID | `PYTHONPATH=src python3 examples/35_cam_object_id_check.py` | No motion |

## 5. Task-1 Autonomous Line Following & IR Navigation

| # | Script | Purpose | Command | Safety |
|---|---|---|---|---|
| 25 | `25_cam_line_follow_capture.py` | BEV line-detector capture + overlay verification (Gate A) | `PYTHONPATH=src python3 examples/25_cam_line_follow_capture.py` | No motion |
| 26 | `26_cam_line_follow_drive.py` | Closed-loop camera line-follow drive (Gate B) | `PYTHONPATH=src python3 examples/26_cam_line_follow_drive.py --duration 8 --speed 150` | Operator beside robot |
| 29 | `29_cam_route_nav_drive.py` | Vision-driven Task-1 state machine (route plan advisory) | `PYTHONPATH=src python3 examples/29_cam_route_nav_drive.py --dry-run --duration 10` | Operator beside robot (`--dry-run` safe) |
| 32 | `32_cam_tag_nav_drive.py` | AprilTag-supervised black-line navigation | `PYTHONPATH=src python3 examples/32_cam_tag_nav_drive.py --dry-run --duration 10` | Operator beside robot (`--dry-run` safe) |
| 36 | `36_ir_tracing_check.py` | Yahboom 4-channel IR sensor normalized readout (`1`=black, `0`=white) | `PYTHONPATH=src python3 examples/36_ir_tracing_check.py` | No motion |
| 38 | `38_map1_cam_line_follow.py` | Map1 circular-track drive using downward camera only | `PYTHONPATH=src python3 examples/38_map1_cam_line_follow.py --dry-run --duration 10` | Operator beside robot (`--dry-run` safe) |
| 39 | `39_map1_ir_line_follow.py` | Map1 continuous-loop drive using 4-channel IR sensor only + reverse recovery | `PYTHONPATH=src python3 examples/39_map1_ir_line_follow.py --dry-run --duration 30` | Operator beside robot (`--dry-run` safe) |
| 42 | `42_ir_geometry_sweep.py` | Measure physical IR bar sensor spacing by sweeping a black strip | `PYTHONPATH=src python3 examples/42_ir_geometry_sweep.py` | No motion |
