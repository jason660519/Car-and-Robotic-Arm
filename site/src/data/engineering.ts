import type { Locale } from '../i18n/ui';

export const REPO_URL = 'https://github.com/jason660519/Car-and-Robotic-Arm';

export const PROJECT_STATS = {
  pythonModules: '27',
  pythonLoc: '~7.9k',
  unitTests: '551',
  testFiles: '25',
  adrs: '4',
  hardwareLogs: '22',
  exampleScripts: '40',
};

export interface ArchitectureLayer {
  id: string;
  tag: string;
  modules: string[];
  en: { title: string; summary: string };
  zh: { title: string; summary: string };
}

export const ARCHITECTURE_LAYERS: ArchitectureLayer[] = [
  {
    id: 'driver',
    tag: 'Layer 1',
    modules: ['nezha.py', 'car.py', 'servo.py', 'config.py', 'power.py'],
    en: {
      title: 'Driver & Safety',
      summary:
        'Hardware-I2C NeZha driver ported from Arduino/STM32/C51 SDKs, signed-speed differential drive, Errno 121 retries, best-effort safe stop, and PMIC undervoltage decoding.',
    },
    zh: {
      title: '驅動與安全層',
      summary:
        '從 Arduino/STM32/C51 SDK 移植的 NeZha 硬體 I2C 驅動、帶號差速控制、Errno 121 重試、best-effort 安全停車與 PMIC 欠壓位元解碼。',
    },
  },
  {
    id: 'sensors',
    tag: 'Layer 2',
    modules: ['sonar.py', 'ir_tracing.py', 'motion.py', 'frame_quality.py'],
    en: {
      title: 'Sensors & Calibration',
      summary:
        'Injectable-clock HC-SR04 timing, normalized 4-channel IR readout, open-loop time/angle motion model, and SfM image-quality scoring.',
    },
    zh: {
      title: '感測與校正層',
      summary:
        '可注入時脈的 HC-SR04 測距、標準化 4 通道 IR 讀值、開迴路時間/轉角運動模型與 SfM 影像品質評估。',
    },
  },
  {
    id: 'perception',
    tag: 'Layer 3',
    modules: ['vision.py', 'landmarks.py', 'ground_view.py', 'line_follow.py', 'scale.py', 'mapping.py'],
    en: {
      title: 'Perception & Localization',
      summary:
        'IMX500 intrinsics and undistortion, 20 mm AprilTag 36h11 6-DOF localization, BEV homography line detection, and COLMAP SfM metric scale anchoring.',
    },
    zh: {
      title: '感知與定位層',
      summary:
        'IMX500 內參校正與去畸變、20 mm AprilTag 36h11 6-DOF 定位、鳥瞰單應性黑線偵測與 COLMAP SfM 實體尺度錨定。',
    },
  },
  {
    id: 'navigation',
    tag: 'Layer 4',
    modules: ['ir_geometry.py', 'ir_route.py', 'ir_line_nav.py', 'line_nav.py', 'tag_nav.py', 'vision_avoid.py'],
    en: {
      title: 'Navigation & Recovery',
      summary:
        '16-state IR geometry controller, phase-tracked & distance-gated junction sequencer, command-history reverse-replay recovery, and vision+sonar obstacle fusion.',
    },
    zh: {
      title: '導航與恢復層',
      summary:
        '16 狀態 IR 幾何控制器、階段追蹤與距離閘門路口序列器、指令歷史倒車重播恢復與視覺＋超音波避障融合。',
    },
  },
];

export interface PortComparisonRow {
  dimension: Record<Locale, string>;
  vendor: Record<Locale, string>;
  carbot: Record<Locale, string>;
}

export const DRIVER_PORT_COMPARISON: PortComparisonRow[] = [
  {
    dimension: { en: 'Target platform', zh: '目標平台' },
    vendor: { en: 'Arduino / STM32 / C51 MCUs', zh: 'Arduino / STM32 / C51 單晶片' },
    carbot: { en: 'Raspberry Pi 5 (Linux Python 3.11+)', zh: 'Raspberry Pi 5（Linux Python 3.11+）' },
  },
  {
    dimension: { en: 'Protocol spec', zh: '通訊協議文件' },
    vendor: { en: 'None — only #define constants across 3 SDKs', zh: '無文件，僅分散於 3 套 SDK 的 #define' },
    carbot: { en: 'Reconstructed wire spec (docs/hardware/nezha-i2c-protocol.md)', zh: '交叉比對重建完整協議（nezha-i2c-protocol.md）' },
  },
  {
    dimension: { en: 'I2C transport', zh: 'I2C 傳輸方式' },
    vendor: { en: 'Software bit-bang GPIO (NeZha_I2C.cpp)', zh: '軟體 bit-bang GPIO（NeZha_I2C.cpp）' },
    carbot: { en: 'Hardware /dev/i2c-1 via smbus2 (7-bit 0x40, <=200 kHz)', zh: 'Linux 硬體 /dev/i2c-1 + smbus2（7-bit 0x40）' },
  },
  {
    dimension: { en: 'Motor API safety', zh: '馬達 API 安全性' },
    vendor: { en: 'Dual raw PWM args (both non-zero is invalid)', zh: '雙通道原始 PWM（同時非零屬非法狀態）' },
    carbot: { en: 'Single signed speed (-1000..1000); invalid state unrepresentable', zh: '單一帶號速度（-1000..1000），杜絕非法雙啟狀態' },
  },
  {
    dimension: { en: 'Differential drive', zh: '差速底盤控制' },
    vendor: { en: 'Declared in headers, unimplemented in source', zh: '標頭檔有宣告，實作完全空白' },
    carbot: { en: 'Implemented in car.py with config-driven wheel mapping', zh: '於 car.py 實作，輪位與反轉皆由 config 驅動' },
  },
  {
    dimension: { en: 'Fault tolerance', zh: '容錯與安全停車' },
    vendor: { en: 'No ACK check or cleanup path', zh: '無 ACK 驗證與異常停車機制' },
    carbot: { en: 'Errno 121 retries, context manager, finally & best-effort stop', zh: 'Errno 121 重試、context manager、finally 安全停車' },
  },
  {
    dimension: { en: 'Verification', zh: '驗證策略' },
    vendor: { en: 'Manual flash-and-observe examples', zh: '僅人工燒錄觀察' },
    carbot: { en: 'Byte-exact FakeBus pytest suite + live Pi 5 hardware tests', zh: 'FakeBus 位元組級單元測試＋Pi 5 實機驗證' },
  },
];

export interface CaseStudy {
  id: string;
  image: string;
  imageAlt: Record<Locale, string>;
  links: { label: Record<Locale, string>; url: string }[];
  en: {
    kicker: string;
    title: string;
    challenge: string;
    solution: string;
    metrics: string[];
  };
  zh: {
    kicker: string;
    title: string;
    challenge: string;
    solution: string;
    metrics: string[];
  };
}

export const CASE_STUDIES: CaseStudy[] = [
  {
    id: 'apriltag-localization',
    image: 'assets/reference/chassis/chassis-side-view-cam-60deg-h27cm.jpg',
    imageAlt: {
      en: 'Side profile of the robot chassis showing the 60-degree elevated IMX500 camera mount at 27 cm height',
      zh: '小車側面圖：IMX500 相機抬高 60 度、離地約 27 公分之遠視安裝幾何',
    },
    links: [
      { label: { en: 'ADR 0003', zh: 'ADR 0003' }, url: `${REPO_URL}/blob/main/docs/adr/0003-landmark-localization-task1.md` },
      { label: { en: 'landmarks.py', zh: 'landmarks.py' }, url: `${REPO_URL}/blob/main/src/carbot/landmarks.py` },
    ],
    en: {
      kicker: 'Localization · Computer Vision',
      title: 'AprilTag 36h11 6-DOF Metric Localization',
      challenge:
        'Without wheel encoders or an IMU, pure dark-strip heuristics accumulated ~28 fragile parameters and still failed at the T-junction and roundabout exit due to open-loop turn drift.',
      solution:
        'Added a deterministic absolute-localization layer using 20 mm AprilTag 36h11 markers printed flat on the 100×70 cm map. Re-solves each tag pose with authoritative map dimensions, rejects outliers, and aggregates (x, y, heading) in an ENU SW-origin frame.',
      metrics: [
        '20 mm tag + 5 mm quiet zone (~78 px span at 40 cm, 2028×1520)',
        '~2–5 mm positional precision, ~0.5–2° heading accuracy',
        'Decoupled width filter ignores tag borders in line tracking',
      ],
    },
    zh: {
      kicker: '定位系統 · 電腦視覺',
      title: 'AprilTag 36h11 6-DOF 實體座標定位',
      challenge:
        '在無輪速編碼器與 IMU 的條件下，純黑線寬度與時間啟發式累積了約 28 個脆弱參數，仍因開迴路轉向漂移在 T 路口與圓環出口失敗。',
      solution:
        '建立確定性絕對定位層：於 100×70 cm 賽道印製 20 mm AprilTag 36h11 地標，依設計尺寸重新解算單張 6-DOF 姿勢、執行離群值剔除，並在西南角原點（X 東 / Y 北）座標系融合輸出 (x, y, 航向)。',
      metrics: [
        '20 mm 方塊＋5 mm 靜音區（40 cm 距離約 78 px）',
        '位置精度約 2–5 mm、航向精度約 0.5–2°',
        '與巡線寬度濾波解耦，不干擾黑線偵測',
      ],
    },
  },
  {
    id: 'ir-navigation',
    image: 'assets/reference/track/map1-route-diagram.png',
    imageAlt: {
      en: 'Corrected 100x70 cm Task-1 orthophoto route map with roundabout and continuous loop phases',
      zh: '經透視校正之 100×70 cm Task-1 賽道鳥瞰圖與連續繞圈階段標示',
    },
    links: [
      { label: { en: 'ir_line_nav.py', zh: 'ir_line_nav.py' }, url: `${REPO_URL}/blob/main/src/carbot/ir_line_nav.py` },
      { label: { en: 'ir_route.py', zh: 'ir_route.py' }, url: `${REPO_URL}/blob/main/src/carbot/ir_route.py` },
      { label: { en: 'IR Design Doc', zh: 'IR 設計文件' }, url: `${REPO_URL}/blob/main/tasks/ir-sensor-tracking/design.md` },
    ],
    en: {
      kicker: 'Control · State Machine',
      title: '16-State IR Geometry, Phase Tracking & Reverse-Replay Recovery',
      challenge:
        'Vendor channel labels were mirrored, out-of-range carpet reads identical to black (1111), and multiple junctions emit the same 1111 reading — making stateless junction rules fail on real paper.',
      solution:
        'Mapped all 16 readings in unit-tested code (ir_geometry.py), stacked three junction preconditions (sequence index, dwell threshold, distance gate), added a straight/arc phase tracker, and built reverse-replay recovery that unwinds the actual recent (left, right, dt) command history.',
      metrics: [
        '42 unit tests validating the 16-state physical channel table',
        'Continuous ~244 cm lap loop across 3 distinct junction actions',
        'Reverse-replay unwinds real motor history before falling back to sweep search',
      ],
    },
    zh: {
      kicker: '控制工程 · 狀態機',
      title: '16 狀態 IR 幾何模型、階段追蹤與倒車重播恢復',
      challenge:
        '實測發現感測器通道順序鏡像、脫紙地毯與黑線同樣讀作 1111，且多個路口都會產生 1111，使無狀態判斷在真實紙面必然誤觸發。',
      solution:
        '於 ir_geometry.py 建立完整 16 狀態真值表並通過單元測試，疊加序列位置、持續時間與距離閘門三重條件；加入直線／圓弧階段追蹤，並在持續脫軌時依時間倒序重播真實 (left, right, dt) 指令歷史退回軌道。',
      metrics: [
        '42 個單元測試驗證 16 狀態實體通道表',
        '連續 ~244 cm 繞圈涵蓋 3 種路口動作決策',
        '脫軌時優先反向重播真實軌跡，避免盲目原地搜尋',
      ],
    },
  },
  {
    id: 'fusion-sfm',
    image: 'assets/reference/chassis/chassis-side-view-cam-90deg-h19cm.jpg',
    imageAlt: {
      en: 'Side profile of the robot chassis showing the downward 90-degree IMX500 line-tracking camera mount at 19 cm height',
      zh: '小車側面圖：IMX500 垂直俯瞰地面、離地約 19 公分之循線安裝幾何',
    },
    links: [
      { label: { en: 'ADR 0002', zh: 'ADR 0002' }, url: `${REPO_URL}/blob/main/docs/adr/0002-visual-sfm-mapping-route.md` },
      { label: { en: 'vision_avoid.py', zh: 'vision_avoid.py' }, url: `${REPO_URL}/blob/main/src/carbot/vision_avoid.py` },
      { label: { en: 'scale.py', zh: 'scale.py' }, url: `${REPO_URL}/blob/main/src/carbot/scale.py` },
    ],
    en: {
      kicker: 'Perception Fusion · 3D Mapping',
      title: 'Vision + Sonar Fusion & COLMAP SfM Scale Anchoring',
      challenge:
        'Single HC-SR04 sonar misses chair legs and angled obstacles, while high-gain auto-exposure inflates raw keypoint counts with sensor noise that breaks Structure-from-Motion matching.',
      solution:
        'Fused IMX500 on-sensor object detection with HC-SR04 timing for safer patrol, ranked camera exposure modes by repeatable cross-frame keypoints rather than raw counts, and built a pycolmap SfM pipeline with 70 mm AprilTag metric scale anchoring and explicit trust thresholds.',
      metrics: [
        'Single IMX500 mode serves both inference and 2028×1520 SfM stills',
        'Rejected noisy high-gain modes (+21% raw keypoints, fewer real matches)',
        'Self-contained pycolmap pipeline with deterministic scale validation',
      ],
    },
    zh: {
      kicker: '感知融合 · 3D 建圖',
      title: '視覺＋超音波融合避障與 COLMAP SfM 尺度錨定',
      challenge:
        '單顆 HC-SR04 容易漏檢椅腳與斜角障礙物，而高增益自動曝光會用雜訊製造假特徵點，導致 SfM 影像配對失敗。',
      solution:
        '融合 IMX500 感測器端物件偵測與超音波距離判讀；改以「跨幀可重複特徵點」而非總點數評估曝光參數；並透過 pycolmap 建立 SfM 管線，以 70 mm AprilTag 錨定真實公尺尺度與可信度閘門。',
      metrics: [
        'IMX500 單一模式同時提供推論與 2028×1520 SfM 高清圖',
        '排除假高分高增益模式（原始點多 21% 但有效配對更少）',
        '整合 pycolmap 與自動化尺度誤差驗證工具',
      ],
    },
  },
];

export interface AdrSummary {
  id: string;
  url: string;
  en: { title: string; status: string; decision: string };
  zh: { title: string; status: string; decision: string };
}

export const ADR_SUMMARIES: AdrSummary[] = [
  {
    id: 'ADR 0004',
    url: `${REPO_URL}/blob/main/docs/adr/0004-nezha-python-driver-port.md`,
    en: {
      title: 'NeZha Arduino/STM32/C51 -> Python Driver Port',
      status: 'Adopted · Hardware Verified',
      decision: 'Reconstructed the undocumented I2C protocol and replaced vendor bit-bang C++ with a safe Python hardware-I2C driver on Raspberry Pi 5.',
    },
    zh: {
      title: 'NeZha Arduino/STM32/C51 -> Python 驅動移植',
      status: '已採用・實機驗證',
      decision: '交叉比對三套原廠 SDK 重建無文件 I2C 協議，以 Pi 5 Python 硬體 I2C 取代軟體 bit-bang 驅動。',
    },
  },
  {
    id: 'ADR 0003',
    url: `${REPO_URL}/blob/main/docs/adr/0003-landmark-localization-task1.md`,
    en: {
      title: 'Flat AprilTag 36h11 Landmarks for Task-1',
      status: 'Adopted',
      decision: 'Replaced fragile heuristic junction timers with 20 mm AprilTag 36h11 markers providing direct 6-DOF map-frame pose.',
    },
    zh: {
      title: 'Task-1 平面 AprilTag 36h11 地標定位',
      status: '已採用',
      decision: '以 20 mm AprilTag 36h11 地標取代脆弱的計時與寬度啟發式，直接取得地圖座標系 6-DOF 姿勢。',
    },
  },
  {
    id: 'ADR 0002',
    url: `${REPO_URL}/blob/main/docs/adr/0002-visual-sfm-mapping-route.md`,
    en: {
      title: 'Visual SfM Mapping Route (pycolmap)',
      status: 'Adopted',
      decision: 'Selected photo-based COLMAP SfM with known-size AprilTag scale anchoring over open-loop ultrasonic ICP.',
    },
    zh: {
      title: '視覺 SfM 建圖路線（pycolmap）',
      status: '已採用',
      decision: '採用重疊照片 SfM 重建搭配已知尺寸 AprilTag 尺度錨定，取代易漂移的開迴路超音波 ICP。',
    },
  },
  {
    id: 'ADR 0001',
    url: `${REPO_URL}/blob/main/docs/adr/0001-static-site-architecture.md`,
    en: {
      title: 'Astro Bilingual Static Portfolio Architecture',
      status: 'Adopted · Auto-Deploy Ready',
      decision: 'Migrated isolated HTML pages to Astro with shared bilingual data, WebP optimization, and GitHub Actions CI/Pages.',
    },
    zh: {
      title: 'Astro 雙語靜態作品集架構',
      status: '已採用・支援自動部署',
      decision: '將孤立 HTML 遷移為 Astro 元件化架構，整合雙語資料、WebP 最佳化與 GitHub Actions CI/Pages。',
    },
  },
];

export interface Milestone {
  date: string;
  en: { title: string; detail: string };
  zh: { title: string; detail: string };
}

export const MILESTONES: Milestone[] = [
  {
    date: '2026-07-30',
    en: {
      title: 'NeZha Driver Port & First Drive',
      detail: 'I2C 0x40 probe verified, M1–M4 wheel mapping confirmed, lifted tests and first floor drive passed.',
    },
    zh: {
      title: 'NeZha 驅動移植與首次行駛',
      detail: '驗證 I2C 0x40 通訊與 M1–M4 輪位方向，完成架空測試與第一次低速地面行駛。',
    },
  },
  {
    date: '2026-08-14',
    en: {
      title: 'IMX500 Calibration, Room Anchor & Fused Patrol',
      detail: 'Completed ChArUco intrinsics, AprilTag wall-anchor pose, exposure repeatability benchmark, and vision+sonar dry-run fusion.',
    },
    zh: {
      title: 'IMX500 校正、房間錨點與融合巡邏',
      detail: '完成 ChArUco 內參校正、AprilTag 牆面定位、曝光可重複性基準測試與視覺＋超音波融合驗證。',
    },
  },
  {
    date: '2026-08-16',
    en: {
      title: 'BEV Line Follow & AprilTag Localization Pivot',
      detail: 'Verified ground-view line lock (Gate A/B) and formally adopted AprilTag 36h11 landmarks (ADR 0003).',
    },
    zh: {
      title: 'BEV 巡線驗證與 AprilTag 定位決策',
      detail: '完成鳥瞰黑線鎖定驗證（Gate A/B），並正式決策導入 AprilTag 36h11 地標（ADR 0003）。',
    },
  },
  {
    date: '2026-08-20',
    en: {
      title: '16-State IR Geometry, Phase Tracker & Reverse Replay',
      detail: 'Fixed mirrored channel order, added Errno 121 retry & safe-stop, shipped distance-gated junction sequencing and reverse-replay recovery.',
    },
    zh: {
      title: '16 狀態 IR 幾何、階段追蹤與倒車重播',
      detail: '修正通道鏡像順序、補齊 Errno 121 重試與安全停車，完成距離閘門路口序列器與倒車重播恢復。',
    },
  },
];

export const CAMERA_MOUNTS = [
  {
    image: 'assets/reference/chassis/chassis-top-view.jpg',
    en: { label: 'Top-Down Footprint', detail: 'Assembled 4-wheel Dasheng chassis reference' },
    zh: { label: '車體俯視圖', detail: '四輪大聖底盤組裝基準參考' },
  },
  {
    image: 'assets/reference/chassis/chassis-side-view-cam-60deg-h27cm.jpg',
    en: { label: 'Long-Range Mount (60°)', detail: 'Height ~27 cm · Offset ~9 cm from center' },
    zh: { label: '遠視安裝（抬高 60°）', detail: '離地約 27 cm · 距車體中心水平約 9 cm' },
  },
  {
    image: 'assets/reference/chassis/chassis-front-view-cam-90deg-h19cm.jpg',
    en: { label: 'Front Centered (90°)', detail: 'Height ~19 cm · Laterally centered on chassis' },
    zh: { label: '正面對中（垂直 90°）', detail: '離地約 19 cm · 位於車體正中心軸線' },
  },
];

export const FUTURE_RESEARCH = {
  profileUrl: 'https://github.com/jason660519',
  en: {
    kicker: 'Future R&D & Collaboration',
    title: 'Field-Deployable 4-Wheel Construction Robots',
    summary:
      'While Hugging Face\'s open-source bipedal robot Micro Duck (demonstrated during NVIDIA CEO Jensen Huang\'s GTC 2026 keynote) is a companion/demo platform, I evaluated adapting that learned-motion workflow into practical, field-deployable 4-wheel construction robots.',
    calloutTitle: 'Open to Compute-Backed Construction Robotics R&D',
    calloutBody:
      'Paused self-funded policy training after due diligence confirmed the high actuator-data and GPU compute costs required for construction-grade reliability. Open to partnering with or joining a company providing GPU compute to train customized 4-wheel + robotic-arm AI construction robot product lines.',
    openToWork:
      'Currently looking for robotics engineering roles — interested founders and hiring managers are welcome to get in touch.',
    cta: 'Read feasibility note ->',
    cards: [
      {
        label: 'Direction',
        title: 'From Demo Platform to Construction Site',
        body: 'Hugging Face\'s open-source bipedal robot Micro Duck (featured during NVIDIA CEO Jensen Huang\'s GTC 2026 keynote) proved the appeal of learned motion, though it remains a demo/companion platform. My goal is adapting that motion-learning workflow to a practical, field-deployable 4-wheel construction robot combining a mobile base and robotic arm.',
      },
      {
        label: 'Due Diligence',
        title: 'Why Independent Training Is Paused',
        body: 'Deep technical and cost due diligence showed that construction-grade motion policies demand large-scale real-world actuator data collection, sim-to-real iteration, and substantial GPU training budgets beyond a self-funded prototype. The training branch is intentionally paused while keeping the hardware, perception, localization, and safety stack rock solid.',
      },
      {
        label: 'Open Collaboration',
        title: 'Ready for Industry Compute & Productization',
        body: 'With the platform, driver port, calibration workflow, and 551 offline tests already proven, I am confident in taking a customized 4-wheel + robotic-arm AI construction robot product line from prototype to field deployment given dedicated GPU compute and R&D funding.',
      },
    ],
  },
  zh: {
    kicker: '後續研究與合作',
    title: '真正可落地的四輪建築機器人',
    summary:
      'Hugging Face 開源雙足機器人 Micro Duck（於 NVIDIA 執行長黃仁勳 GTC 2026 大會亮相演示）本質偏向展示與陪伴型平台；本專案評估借鏡其學習型動作管線，打造真正可落地於工地的四輪底盤＋機械臂建築機器人。',
    calloutTitle: '開放算力支持之建築機器人合作與研發職缺',
    calloutBody:
      '經深度技術與成本盡職調查（DD）後，確認工地級可靠度需大量真實機械作動資料與高昂 GPU 訓練經費，故暫緩自費訓練分支。若貴公司願意提供 GPU 算力與訓練資源，我樂意參與或合作開發客製化「四輪＋機械臂」AI 建築機器人產品線。',
    openToWork:
      '目前正在尋找機器人相關工作，歡迎有興趣的老闆與團隊與我聯繫。',
    cta: '閱讀可行性評估 ->',
    cards: [
      {
        label: '產品定位',
        title: '從展示玩具走向工地落地',
        body: 'NVIDIA 執行長黃仁勳（Jensen Huang）於 GTC 2026 大會演示的 Hugging Face 開源雙足機器人 Micro Duck 驗證了學習型動作的可行性，但本身仍屬展示／陪伴型平台；我想做的是把類似的動作學習路徑，轉化為真正可落地作業的四輪＋機械臂建築機器人。',
      },
      {
        label: '盡職調查結論',
        title: '為何暫緩獨立訓練分支',
        body: '經深入技術與財務 DD 後確認，要讓建築級客製化動作策略在實機穩定運作，必須投入大規模真實機械作動資料收集、sim-to-real 迭代與高昂 GPU 訓練成本，超出個人自費研究規模；因此審慎終止該分支，將心力集中於穩固驅動、感知、定位與安全工程底座。',
      },
      {
        label: '開放合作',
        title: '徵求算力與產品化合作',
        body: '目前平台驅動移植、校正流程與 551 項離線單元測試皆已驗證就緒。只要具備相應的 GPU 算力與研發經費支持，我有信心將客製化四輪＋機械臂 AI 建築機器人產品線從原型推進到實際落地。',
      },
    ],
  },
};
