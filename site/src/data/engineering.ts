import type { Locale } from '../i18n/ui';

export const REPO_URL = 'https://github.com/jason660519/Car-and-Robotic-Arm';
export const RESUME_URL = 'https://jason-resume-brown.vercel.app/';

export const PROJECT_STATS = {
  pythonModules: '27',
  pythonLoc: '~7.9k',
  unitTests: '551',
  testFiles: '25',
  adrs: '4',
  hardwareLogs: '22',
  exampleScripts: '40',
};

export interface EngPageCopy {
  kicker: string;
  statModules: string;
  statLoc: string;
  statTests: string;
  statLogs: string;
  portKicker: string;
  portTitle: string;
  portBody: string;
  colDimension: string;
  colVendor: string;
  colCarbot: string;
  pcbCaption: string;
  casesKicker: string;
  casesTitle: string;
  challengeLabel: string;
  solutionLabel: string;
  stackKicker: string;
  stackTitle: string;
  adrKicker: string;
  adrTitle: string;
  timelineKicker: string;
  timelineTitle: string;
  mountsKicker: string;
  mountsTitle: string;
  profileLink: string;
  repoLink: string;
}

export const ENG_COPY: Record<Locale, EngPageCopy> = {
  en: {
    kicker: 'Engineering Portfolio',
    statModules: 'Python modules',
    statLoc: 'Core Python LOC',
    statTests: 'Unit tests (pytest)',
    statLogs: 'Hardware logs',
    portKicker: 'Signature Engineering Work',
    portTitle: 'NeZha Board: Arduino / STM32 / C51 -> Raspberry Pi 5 Python Port',
    portBody:
      'The vendor supplied only microcontroller bit-bang C/C++ SDKs with no wire-protocol specification and unimplemented differential-drive headers. I reconstructed the wire format, rewrote the driver on Linux hardware I2C in Python, and verified every transfer byte-for-byte with FakeBus tests.',
    colDimension: 'Dimension',
    colVendor: 'Vendor SDKs (Arduino/STM32/C51)',
    colCarbot: 'CarBot (Raspberry Pi 5 Python)',
    pcbCaption: 'NeZha board layout (7-bit I2C address 0x40, converted from vendor 8-bit 0x80)',
    casesKicker: 'Case Studies',
    casesTitle: 'Perception, Localization & Navigation Deep-Dives',
    challengeLabel: 'Challenge: ',
    solutionLabel: 'Solution: ',
    stackKicker: 'Software Stack',
    stackTitle: '4-Layer Architecture & Hardware Decoupling',
    adrKicker: 'Architecture Decisions',
    adrTitle: 'Architecture Decision Records (ADRs)',
    timelineKicker: 'Verification History',
    timelineTitle: 'Hardware Verification Timeline',
    mountsKicker: 'Mechanical Geometry',
    mountsTitle: 'Camera Mount Geometry & Chassis Reference',
    profileLink: 'GitHub Profile (Collaboration)',
    repoLink: 'CarBot Repository',
  },
  zh: {
    kicker: '工程作品集',
    statModules: 'Python 模組',
    statLoc: '核心程式行數',
    statTests: '離線單元測試',
    statLogs: '實機驗證日誌',
    portKicker: '代表性工程實作',
    portTitle: 'NeZha 驅動板：Arduino / STM32 / C51 移植至 Raspberry Pi 5 Python',
    portBody:
      '原廠只提供單晶片 C/C++ bit-bang I2C 函式庫，沒有公開線通訊協議，差速控制函式也只有宣告沒有實作。本專案完整重建協議、改寫為 Linux 硬體 I2C 驅動，並以 FakeBus 驗證每一個位元組序列。',
    colDimension: '面向',
    colVendor: '原廠 SDK（Arduino/STM32/C51）',
    colCarbot: 'CarBot（Raspberry Pi 5 Python）',
    pcbCaption: 'NeZha 驅動板布局（I2C 7-bit 位址 0x40，由原廠 8-bit 0x80 右移轉換）',
    casesKicker: '深度技術案例',
    casesTitle: '感知、定位與自主導航關鍵突破',
    challengeLabel: '問題挑戰：',
    solutionLabel: '工程解法：',
    stackKicker: '軟體堆疊',
    stackTitle: '四層式架構與測試隔離',
    adrKicker: '架構決策',
    adrTitle: '架構決策紀錄（ADRs）',
    timelineKicker: '驗證歷程',
    timelineTitle: '實機驗證里程碑',
    mountsKicker: '機構幾何',
    mountsTitle: '雙模式相機安裝與底盤參考',
    profileLink: 'GitHub 個人頁面（聯繫合作）',
    repoLink: 'CarBot 專案儲存庫',
  },
  'zh-cn': {
    kicker: '工程作品集',
    statModules: 'Python 模块',
    statLoc: '核心代码行数',
    statTests: '离线单元测试',
    statLogs: '实机验证日志',
    portKicker: '代表性工程实现',
    portTitle: 'NeZha 驱动板：Arduino / STM32 / C51 移植至 Raspberry Pi 5 Python',
    portBody:
      '原厂只提供单片机 C/C++ bit-bang I2C 库，没有公开通信协议，差速控制函数也只有声明没有实现。本项目完整重建协议、改写为 Linux 硬件 I2C 驱动，并用 FakeBus 验证每一个字节序列。',
    colDimension: '维度',
    colVendor: '原厂 SDK（Arduino/STM32/C51）',
    colCarbot: 'CarBot（Raspberry Pi 5 Python）',
    pcbCaption: 'NeZha 驱动板布局（I2C 7-bit 地址 0x40，由原厂 8-bit 0x80 右移转换）',
    casesKicker: '深度技术案例',
    casesTitle: '感知、定位与自主导航关键突破',
    challengeLabel: '问题挑战：',
    solutionLabel: '工程方案：',
    stackKicker: '软件栈',
    stackTitle: '四层式架构与测试隔离',
    adrKicker: '架构决策',
    adrTitle: '架构决策记录（ADRs）',
    timelineKicker: '验证历程',
    timelineTitle: '实机验证里程碑',
    mountsKicker: '机构几何',
    mountsTitle: '双模式相机安装与底盘参考',
    profileLink: 'GitHub 个人主页（联系合作）',
    repoLink: 'CarBot 项目仓库',
  },
  ja: {
    kicker: 'エンジニアリング・ポートフォリオ',
    statModules: 'Python モジュール',
    statLoc: 'コアコード行数',
    statTests: '単体テスト (pytest)',
    statLogs: '実機検証ログ',
    portKicker: '代表的な実装成果',
    portTitle: 'NeZha 基板：Arduino / STM32 / C51 から Raspberry Pi 5 Python へ移植',
    portBody:
      'ベンダーからは仕様書なしのマイコン向け bit-bang C/C++ SDK と未実装の差動駆動ヘッダのみ提供されていました。プロトコルを復元し、Linux ハードウェア I2C の Python ドライバとして再実装し、FakeBus テストで全バイト列を検証しています。',
    colDimension: '項目',
    colVendor: 'ベンダー SDK（Arduino/STM32/C51）',
    colCarbot: 'CarBot（Raspberry Pi 5 Python）',
    pcbCaption: 'NeZha 基板レイアウト（7-bit I2C アドレス 0x40、ベンダー 8-bit 0x80 から変換）',
    casesKicker: 'ケーススタディ',
    casesTitle: '認識・自己位置推定・自律ナビゲーションの詳細',
    challengeLabel: '課題：',
    solutionLabel: '解決策：',
    stackKicker: 'ソフトウェア構成',
    stackTitle: '4 層アーキテクチャとハードウェア分離',
    adrKicker: '設計判断',
    adrTitle: 'アーキテクチャ決定記録（ADR）',
    timelineKicker: '検証履歴',
    timelineTitle: '実機検証マイルストーン',
    mountsKicker: '機構ジオメトリ',
    mountsTitle: 'カメラ搭載ジオメトリとシャーシ参照',
    profileLink: 'GitHub プロフィール（協業・連絡）',
    repoLink: 'CarBot リポジトリ',
  },
  de: {
    kicker: 'Engineering-Portfolio',
    statModules: 'Python-Module',
    statLoc: 'Kern-Codezeilen',
    statTests: 'Unit-Tests (pytest)',
    statLogs: 'Hardware-Protokolle',
    portKicker: 'Schlüsselprojekt',
    portTitle: 'NeZha-Platine: Arduino / STM32 / C51 -> Raspberry Pi 5 Python-Portierung',
    portBody:
      'Der Hersteller lieferte lediglich Bit-Bang-C/C++-SDKs für Mikrocontroller ohne Protokollspezifikation und mit nicht implementierten Differential-Drive-Headern. Ich habe das Protokoll rekonstruiert, den Treiber auf Linux-Hardware-I2C in Python neu geschrieben und jede Übertragung bytegenau per FakeBus getestet.',
    colDimension: 'Aspekt',
    colVendor: 'Hersteller-SDKs (Arduino/STM32/C51)',
    colCarbot: 'CarBot (Raspberry Pi 5 Python)',
    pcbCaption: 'NeZha-Layout (7-Bit-I2C-Adresse 0x40, konvertiert aus 8-Bit 0x80)',
    casesKicker: 'Fallstudien',
    casesTitle: 'Wahrnehmung, Lokalisierung & Navigation im Detail',
    challengeLabel: 'Herausforderung: ',
    solutionLabel: 'Lösung: ',
    stackKicker: 'Software-Stack',
    stackTitle: '4-Schichten-Architektur & Test-Isolation',
    adrKicker: 'Architekturentscheidungen',
    adrTitle: 'Architecture Decision Records (ADRs)',
    timelineKicker: 'Verifikationsverlauf',
    timelineTitle: 'Hardware-Verifikationsmeilensteine',
    mountsKicker: 'Mechanische Geometrie',
    mountsTitle: 'Kameramontage-Geometrie & Chassis-Referenz',
    profileLink: 'GitHub-Profil (Kontakt)',
    repoLink: 'CarBot-Repository',
  },
};

export interface ArchitectureLayer {
  id: string;
  tag: string;
  modules: string[];
  copy: Record<Locale, { title: string; summary: string }>;
}

export const ARCHITECTURE_LAYERS: ArchitectureLayer[] = [
  {
    id: 'driver',
    tag: 'Layer 1',
    modules: ['nezha.py', 'car.py', 'servo.py', 'config.py', 'power.py'],
    copy: {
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
      'zh-cn': {
        title: '驱动与安全层',
        summary:
          '从 Arduino/STM32/C51 SDK 移植的 NeZha 硬件 I2C 驱动、带号差速控制、Errno 121 重试、best-effort 安全停车与 PMIC 欠压位解码。',
      },
      ja: {
        title: 'ドライバ & 安全層',
        summary:
          'Arduino/STM32/C51 SDK から移植した NeZha ハード I2C ドライバ、符号付き差動制御、Errno 121 リトライ、安全停止、PMIC 低電圧デコード。',
      },
      de: {
        title: 'Treiber & Sicherheit',
        summary:
          'Aus Arduino/STM32/C51 portierter NeZha-Hardware-I2C-Treiber, Differential-Drive mit Vorzeichen, Errno-121-Retries, sicherer Stopp und PMIC-Unterspannungsanalyse.',
      },
    },
  },
  {
    id: 'sensors',
    tag: 'Layer 2',
    modules: ['sonar.py', 'ir_tracing.py', 'motion.py', 'frame_quality.py'],
    copy: {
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
      'zh-cn': {
        title: '传感与校准层',
        summary:
          '可注入时钟的 HC-SR04 测距、标准化 4 通道 IR 读值、开环时间/转角运动模型与 SfM 图像质量评估。',
      },
      ja: {
        title: 'センサ & 較正層',
        summary:
          'クロック注入可能な HC-SR04 測距、正規化 4ch IR 読み出し、オープンループ時間・角度モデル、SfM 画質評価。',
      },
      de: {
        title: 'Sensorik & Kalibrierung',
        summary:
          'HC-SR04-Zeitmessung mit injizierbarer Uhr, normiertes 4-Kanal-IR-Auslesen, Open-Loop-Bewegungsmodell und SfM-Bildqualitätsbewertung.',
      },
    },
  },
  {
    id: 'perception',
    tag: 'Layer 3',
    modules: ['vision.py', 'landmarks.py', 'ground_view.py', 'line_follow.py', 'scale.py', 'mapping.py'],
    copy: {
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
      'zh-cn': {
        title: '感知与定位层',
        summary:
          'IMX500 内参校准与去畸变、20 mm AprilTag 36h11 6-DOF 定位、鸟瞰单应性黑线检测与 COLMAP SfM 真实尺度锚定。',
      },
      ja: {
        title: '認識 & 自己位置推定層',
        summary:
          'IMX500 内部パラメータ・歪み補正、20 mm AprilTag 36h11 6-DOF 位置推定、鳥瞰ホモグラフィ白黒線検出、COLMAP SfM 実寸スケール固定。',
      },
      de: {
        title: 'Wahrnehmung & Lokalisierung',
        summary:
          'IMX500-Kamerakalibrierung & Entzerrung, 20-mm-AprilTag-36h11-6-DOF-Lokalisierung, BEV-Homografie-Linienerkennung und COLMAP-SfM-Skalenverankerung.',
      },
    },
  },
  {
    id: 'navigation',
    tag: 'Layer 4',
    modules: ['ir_geometry.py', 'ir_route.py', 'ir_line_nav.py', 'line_nav.py', 'tag_nav.py', 'vision_avoid.py'],
    copy: {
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
      'zh-cn': {
        title: '导航与恢复层',
        summary:
          '16 状态 IR 几何控制器、阶段跟踪与距离门控路口序列器、指令历史倒车重播恢复与视觉＋超声波避障融合。',
      },
      ja: {
        title: 'ナビゲーション & 回復層',
        summary:
          '16 状態 IR 幾何コントローラ、フェーズ追跡と距離ゲート付き交差点シーケンサ、コマンド履歴の逆再生リカバリ、カメラ＋超音波回避融合。',
      },
      de: {
        title: 'Navigation & Wiederherstellung',
        summary:
          '16-Zustands-IR-Geometrie-Regler, phasenüberwachter & distanzgesteuerter Kreuzungssequenzer, Reverse-Replay-Recovery und Vision+Sonar-Hindernisfusion.',
      },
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
    dimension: { en: 'Target platform', zh: '目標平台', 'zh-cn': '目标平台', ja: '対象プラットフォーム', de: 'Zielplattform' },
    vendor: { en: 'Arduino / STM32 / C51 MCUs', zh: 'Arduino / STM32 / C51 單晶片', 'zh-cn': 'Arduino / STM32 / C51 单片机', ja: 'Arduino / STM32 / C51 マイコン', de: 'Arduino / STM32 / C51 MCUs' },
    carbot: { en: 'Raspberry Pi 5 (Linux Python 3.11+)', zh: 'Raspberry Pi 5（Linux Python 3.11+）', 'zh-cn': 'Raspberry Pi 5（Linux Python 3.11+）', ja: 'Raspberry Pi 5（Linux Python 3.11+）', de: 'Raspberry Pi 5 (Linux Python 3.11+)' },
  },
  {
    dimension: { en: 'Protocol spec', zh: '通訊協議文件', 'zh-cn': '通信协议文档', ja: 'プロトコル仕様書', de: 'Protokollspezifikation' },
    vendor: { en: 'None — only #define constants across 3 SDKs', zh: '無文件，僅分散於 3 套 SDK 的 #define', 'zh-cn': '无文档，仅分散于 3 套 SDK 的 #define', ja: 'なし（3 種の SDK 内に #define が分散）', de: 'Keine – nur #define-Konstanten in 3 SDKs' },
    carbot: { en: 'Reconstructed wire spec (docs/hardware/nezha-i2c-protocol.md)', zh: '交叉比對重建完整協議（nezha-i2c-protocol.md）', 'zh-cn': '交叉比对重建完整协议（nezha-i2c-protocol.md）', ja: '復元済み仕様書（nezha-i2c-protocol.md）', de: 'Rekonstruierte Spezifikation (nezha-i2c-protocol.md)' },
  },
  {
    dimension: { en: 'I2C transport', zh: 'I2C 傳輸方式', 'zh-cn': 'I2C 传输方式', ja: 'I2C 通信方式', de: 'I2C-Transport' },
    vendor: { en: 'Software bit-bang GPIO (NeZha_I2C.cpp)', zh: '軟體 bit-bang GPIO（NeZha_I2C.cpp）', 'zh-cn': '软件 bit-bang GPIO（NeZha_I2C.cpp）', ja: 'ソフト bit-bang GPIO（NeZha_I2C.cpp）', de: 'Software-Bit-Bang-GPIO (NeZha_I2C.cpp)' },
    carbot: { en: 'Hardware /dev/i2c-1 via smbus2 (7-bit 0x40, <=200 kHz)', zh: 'Linux 硬體 /dev/i2c-1 + smbus2（7-bit 0x40）', 'zh-cn': 'Linux 硬件 /dev/i2c-1 + smbus2（7-bit 0x40）', ja: 'Linux ハード /dev/i2c-1 + smbus2（7-bit 0x40）', de: 'Hardware /dev/i2c-1 via smbus2 (7-Bit 0x40, <=200 kHz)' },
  },
  {
    dimension: { en: 'Motor API safety', zh: '馬達 API 安全性', 'zh-cn': '电机 API 安全性', ja: 'モーター API の安全性', de: 'Motor-API-Sicherheit' },
    vendor: { en: 'Dual raw PWM args (both non-zero is invalid)', zh: '雙通道原始 PWM（同時非零屬非法狀態）', 'zh-cn': '双通道原始 PWM（同时非零属非法状态）', ja: '2 チャンネル生 PWM（両方非ゼロは不正状態）', de: 'Doppel-PWM-Argumente (beide ≠ 0 ungültig)' },
    carbot: { en: 'Single signed speed (-1000..1000); invalid state unrepresentable', zh: '單一帶號速度（-1000..1000），杜絕非法雙啟狀態', 'zh-cn': '单一带号速度（-1000..1000），杜绝非法双启状态', ja: '単一符号付き速度（-1000..1000）で不正状態を排除', de: 'Einzelgeschwindigkeit (-1000..1000); ungültiger Zustand unmöglich' },
  },
  {
    dimension: { en: 'Differential drive', zh: '差速底盤控制', 'zh-cn': '差速底盘控制', ja: '差動駆動制御', de: 'Differential-Drive' },
    vendor: { en: 'Declared in headers, unimplemented in source', zh: '標頭檔有宣告，實作完全空白', 'zh-cn': '头文件有声明，实现完全空白', ja: 'ヘッダ宣言のみで実装なし', de: 'In Headern deklariert, aber nicht implementiert' },
    carbot: { en: 'Implemented in car.py with config-driven wheel mapping', zh: '於 car.py 實作，輪位與反轉皆由 config 驅動', 'zh-cn': '在 car.py 实现，轮位与反转均由 config 驱动', ja: 'car.py で実装、車輪割り当ては設定駆動', de: 'In car.py mit konfigurationsgesteuertem Rad-Mapping umgesetzt' },
  },
  {
    dimension: { en: 'Fault tolerance', zh: '容錯與安全停車', 'zh-cn': '容错与安全停车', ja: '耐障害性・安全停止', de: 'Fehlertoleranz' },
    vendor: { en: 'No ACK check or cleanup path', zh: '無 ACK 驗證與異常停車機制', 'zh-cn': '无 ACK 验证与异常停车机制', ja: 'ACK 検証・クリーンアップなし', de: 'Keine ACK-Prüfung oder Stopp-Logik' },
    carbot: { en: 'Errno 121 retries, context manager, finally & best-effort stop', zh: 'Errno 121 重試、context manager、finally 安全停車', 'zh-cn': 'Errno 121 重试、context manager、finally 安全停车', ja: 'Errno 121 リトライ・context manager・finally 停止', de: 'Errno-121-Retries, Context-Manager & Best-Effort-Stopp' },
  },
  {
    dimension: { en: 'Verification', zh: '驗證策略', 'zh-cn': '验证策略', ja: '検証手法', de: 'Verifikation' },
    vendor: { en: 'Manual flash-and-observe examples', zh: '僅人工燒錄觀察', 'zh-cn': '仅人工烧录观察', ja: '手動書き込みと目視確認のみ', de: 'Nur manuelles Flashen & Beobachten' },
    carbot: { en: 'Byte-exact FakeBus pytest suite + live Pi 5 hardware tests', zh: 'FakeBus 位元組級單元測試＋Pi 5 實機驗證', 'zh-cn': 'FakeBus 字节级单元测试＋Pi 5 实机验证', ja: 'FakeBus バイト単位 pytest ＋ Pi 5 実機検証', de: 'Bytegenaue FakeBus-pytest-Suite + Pi-5-Hardwaretests' },
  },
];

export interface CaseStudy {
  id: string;
  image: string;
  imageAlt: Record<Locale, string>;
  links: { label: Record<Locale, string>; url: string }[];
  copy: Record<
    Locale,
    { kicker: string; title: string; challenge: string; solution: string; metrics: string[] }
  >;
}

export const CASE_STUDIES: CaseStudy[] = [
  {
    id: 'apriltag-localization',
    image: 'assets/reference/chassis/chassis-side-view-cam-60deg-h27cm.jpg',
    imageAlt: {
      en: 'Side profile of the robot chassis showing the 60-degree elevated IMX500 camera mount at 27 cm height',
      zh: '小車側面圖：IMX500 相機抬高 60 度、離地約 27 公分之遠視安裝幾何',
      'zh-cn': '小车侧面图：IMX500 相机抬高 60 度、离地约 27 厘米的远视安装几何',
      ja: 'ロボット側面写真：仰角 60°・高さ約 27 cm の IMX500 遠方カメラ搭載',
      de: 'Seitenansicht: um 60° angewinkelte IMX500-Kamera in 27 cm Höhe',
    },
    links: [
      { label: { en: 'ADR 0003', zh: 'ADR 0003', 'zh-cn': 'ADR 0003', ja: 'ADR 0003', de: 'ADR 0003' }, url: `${REPO_URL}/blob/main/docs/adr/0003-landmark-localization-task1.md` },
      { label: { en: 'landmarks.py', zh: 'landmarks.py', 'zh-cn': 'landmarks.py', ja: 'landmarks.py', de: 'landmarks.py' }, url: `${REPO_URL}/blob/main/src/carbot/landmarks.py` },
    ],
    copy: {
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
      'zh-cn': {
        kicker: '定位系统 · 计算机视觉',
        title: 'AprilTag 36h11 6-DOF 真实坐标定位',
        challenge:
          '在无轮速编码器与 IMU 的条件下，纯黑线宽度与时间启发式积累了约 28 个脆弱参数，仍因开环转向漂移在 T 路口与圆环出口失败。',
        solution:
          '建立确定性绝对定位层：在 100×70 cm 赛道印制 20 mm AprilTag 36h11 地标，按设计尺寸重新解算单张 6-DOF 姿态、剔除离群值，并在西南角原点（X 东 / Y 北）坐标系融合输出 (x, y, 航向)。',
        metrics: [
          '20 mm 方块＋5 mm 静音区（40 cm 距离约 78 px）',
          '位置精度约 2–5 mm、航向精度约 0.5–2°',
          '与循迹宽度滤波解耦，不干扰黑线检测',
        ],
      },
      ja: {
        kicker: '自己位置推定 · コンピュータビジョン',
        title: 'AprilTag 36h11 による 6-DOF 実寸位置推定',
        challenge:
          '車輪エンコーダも IMU もない構成では、線幅と時間のヒューリスティックが約 28 パラメータに膨らみ、旋回ドリフトにより T 字路やロータリー出口で失敗していました。',
        solution:
          '100×70 cm マップ上に 20 mm AprilTag 36h11 マーカーを配置し、設計寸法ベースで各タグの 6-DOF 姿勢を再計算・外れ値除去して南西原点座標系の (x, y, 方位) を統合出力します。',
        metrics: [
          '20 mm タグ＋5 mm 余白（距離 40 cm で約 78 px）',
          '位置精度 約 2–5 mm・方位精度 約 0.5–2°',
          'ライン検出の幅フィルタと分離し誤検出を防止',
        ],
      },
      de: {
        kicker: 'Lokalisierung · Computer Vision',
        title: 'Metrische 6-DOF-Lokalisierung mit AprilTag 36h11',
        challenge:
          'Ohne Radencoder oder IMU wuchsen reine Linien-Heuristiken auf ~28 fragile Parameter an und scheiterten dennoch an T-Kreuzung und Kreisverkehrausfahrt durch Drehdrift.',
        solution:
          'Eine deterministische absolute Lokalisierungsschicht mit flach gedruckten 20-mm-AprilTag-36h11-Markern auf der 100×70-cm-Karte berechnet 6-DOF-Posen aus exakten Sollmaßen, verwirft Ausreißer und aggregiert (x, y, Kurs).',
        metrics: [
          '20-mm-Tag + 5-mm-Ruhezone (~78 px Breite bei 40 cm)',
          '~2–5 mm Positionsgenauigkeit, ~0,5–2° Kursgenauigkeit',
          'Vom Breitenfilter der Linienverfolgung entkoppelt',
        ],
      },
    },
  },
  {
    id: 'ir-navigation',
    image: 'assets/reference/track/map1-route-diagram.png',
    imageAlt: {
      en: 'Corrected 100x70 cm Task-1 orthophoto route map with roundabout and continuous loop phases',
      zh: '經透視校正之 100×70 cm Task-1 賽道鳥瞰圖與連續繞圈階段標示',
      'zh-cn': '经透视校正的 100×70 cm Task-1 赛道鸟瞰图与连续绕圈阶段标注',
      ja: '射影補正済み 100×70 cm Task-1 周回マップと各フェーズ表示',
      de: 'Entzerrte 100×70-cm-Orthofoto-Streckenkarte mit Kreisverkehr und Rundkursphasen',
    },
    links: [
      { label: { en: 'ir_line_nav.py', zh: 'ir_line_nav.py', 'zh-cn': 'ir_line_nav.py', ja: 'ir_line_nav.py', de: 'ir_line_nav.py' }, url: `${REPO_URL}/blob/main/src/carbot/ir_line_nav.py` },
      { label: { en: 'ir_route.py', zh: 'ir_route.py', 'zh-cn': 'ir_route.py', ja: 'ir_route.py', de: 'ir_route.py' }, url: `${REPO_URL}/blob/main/src/carbot/ir_route.py` },
      { label: { en: 'IR Design Doc', zh: 'IR 設計文件', 'zh-cn': 'IR 设计文档', ja: 'IR 設計ドキュメント', de: 'IR-Designdoku' }, url: `${REPO_URL}/blob/main/tasks/ir-sensor-tracking/design.md` },
    ],
    copy: {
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
      'zh-cn': {
        kicker: '控制工程 · 状态机',
        title: '16 状态 IR 几何模型、阶段跟踪与倒车重播恢复',
        challenge:
          '实测发现传感器通道顺序镜像、脱纸地毯与黑线同样读作 1111，且多个路口都会产生 1111，使无状态判断在真实纸面必然误触发。',
        solution:
          '在 ir_geometry.py 建立完整 16 状态真值表并通过单元测试，叠加序列位置、持续时间与距离门控三重条件；加入直线／圆弧阶段跟踪，并在持续脱轨时按时间倒序重播真实 (left, right, dt) 指令历史退回轨道。',
        metrics: [
          '42 个单元测试验证 16 状态实体通道表',
          '连续 ~244 cm 绕圈涵盖 3 种路口动作决策',
          '脱轨时优先反向重播真实轨迹，避免盲目原地搜索',
        ],
      },
      ja: {
        kicker: '制御工学 · ステートマシン',
        title: '16 状態 IR 幾何モデル・フェーズ追跡・逆再生リカバリ',
        challenge:
          'センサ配列が反転しており、コース外のカーペットも黒線と同じ 1111 を返すうえ、複数交差点で 1111 が重複するため、状態なし判定は実環境で誤作動しました。',
        solution:
          '全 16 状態を ir_geometry.py でコード化・単体テストし、順序・継続時間・距離ゲートの 3 条件を積層。さらに直線／曲線フェーズ追跡と、(left, right, dt) 履歴を逆順に巻き戻す逆再生リカバリを実装しました。',
        metrics: [
          '42 件の単体テストで 16 状態物理テーブルを検証',
          '約 244 cm の連続周回で 3 種の交差点行動を制御',
          'コースアウト時は無作為な探索より先に実履歴を逆再生',
        ],
      },
      de: {
        kicker: 'Regelung · Zustandsautomat',
        title: '16-Zustands-IR-Geometrie, Phasenverfolgung & Reverse-Replay',
        challenge:
          'Die Kanalreihenfolge des Sensors war gespiegelt, Teppich außerhalb der Bahn liefert identisch zu Schwarz 1111, und mehrere Kreuzungen erzeugen dasselbe 1111-Signal.',
        solution:
          'Alle 16 Zustände wurden in ir_geometry.py abgebildet und getestet; drei Vorbedingungen (Sequenzindex, Verweildauer, Distanzgate) wurden kombiniert und durch Phasenverfolgung sowie ein Reverse-Replay der echten (left, right, dt)-Befehlshistorie ergänzt.',
        metrics: [
          '42 Unit-Tests sichern die 16-Zustands-Kanaltabelle ab',
          'Durchgehender ~244-cm-Rundkurs mit 3 Kreuzungsaktionen',
          'Reverse-Replay fährt echte Historie zurück vor der Suchdrehung',
        ],
      },
    },
  },
  {
    id: 'fusion-sfm',
    image: 'assets/reference/chassis/chassis-side-view-cam-90deg-h19cm.jpg',
    imageAlt: {
      en: 'Side profile of the robot chassis showing the downward 90-degree IMX500 line-tracking camera mount at 19 cm height',
      zh: '小車側面圖：IMX500 垂直俯瞰地面、離地約 19 公分之循線安裝幾何',
      'zh-cn': '小车侧面图：IMX500 垂直俯瞰地面、离地约 19 厘米的循迹安装几何',
      ja: 'ロボット側面写真：真下 90°・高さ約 19 cm の IMX500 ライン追跡カメラ搭載',
      de: 'Seitenansicht: senkrecht nach unten gerichtete IMX500-Kamera in 19 cm Höhe',
    },
    links: [
      { label: { en: 'ADR 0002', zh: 'ADR 0002', 'zh-cn': 'ADR 0002', ja: 'ADR 0002', de: 'ADR 0002' }, url: `${REPO_URL}/blob/main/docs/adr/0002-visual-sfm-mapping-route.md` },
      { label: { en: 'vision_avoid.py', zh: 'vision_avoid.py', 'zh-cn': 'vision_avoid.py', ja: 'vision_avoid.py', de: 'vision_avoid.py' }, url: `${REPO_URL}/blob/main/src/carbot/vision_avoid.py` },
      { label: { en: 'scale.py', zh: 'scale.py', 'zh-cn': 'scale.py', ja: 'scale.py', de: 'scale.py' }, url: `${REPO_URL}/blob/main/src/carbot/scale.py` },
    ],
    copy: {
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
      'zh-cn': {
        kicker: '感知融合 · 3D 建图',
        title: '视觉＋超声波融合避障与 COLMAP SfM 尺度锚定',
        challenge:
          '单颗 HC-SR04 容易漏检椅脚与斜角障碍物，而高增益自动曝光会用噪声制造假特征点，导致 SfM 图像匹配失败。',
        solution:
          '融合 IMX500 传感器端目标检测与超声波测距；改以“跨帧可重复特征点”而非总点数评估曝光参数；并通过 pycolmap 建立 SfM 管线，用 70 mm AprilTag 锚定真实米制尺度与可信度门限。',
        metrics: [
          'IMX500 单一模式同时提供推理与 2028×1520 SfM 高清图',
          '排除高噪声高增益模式（原始点多 21% 但有效匹配更少）',
          '整合 pycolmap 与自动化尺度误差验证工具',
        ],
      },
      ja: {
        kicker: 'センサ融合 · 3D マッピング',
        title: 'カメラ＋超音波融合回避と COLMAP SfM スケール固定',
        challenge:
          'HC-SR04 単体では椅子の脚や斜め障害物を見逃し、高ゲイン自動露出ではノイズ由来の偽特徴点が増えて SfM マッチングが破綻していました。',
        solution:
          'IMX500 オンセンサ物体検出と超音波測距を融合。露出は生の特徴点数ではなくフレーム間再現性で評価し、pycolmap と 70 mm AprilTag による実寸スケール固定パイプラインを構築しました。',
        metrics: [
          '単一 IMX500 モードで推論と 2028×1520 SfM 撮影を両立',
          '高ノイズ露出モードを排除（生点数 +21% でも一致数低下）',
          'pycolmap による決定論的なスケール検証フロー',
        ],
      },
      de: {
        kicker: 'Sensorfusion · 3D-Mapping',
        title: 'Vision + Sonar-Fusion & COLMAP-SfM-Skalenverankerung',
        challenge:
          'Ein einzelner HC-SR04 übersieht Stuhlbeine und schräge Hindernisse, während hohe Verstärkung falsche Keypoints aus Sensorrauschen erzeugt und SfM-Matches zerstört.',
        solution:
          'IMX500-On-Sensor-Objekterkennung wurde mit HC-SR04-Messungen fusioniert; Belichtungsmodi wurden nach reproduzierbaren Cross-Frame-Keypoints bewertet und per pycolmap + 70-mm-AprilTag metrisch verankert.',
        metrics: [
          'Ein IMX500-Modus liefert Inferenz und 2028×1520-SfM-Aufnahmen',
          'Rauschreiche High-Gain-Modi verworfen (+21 % Rohpunkte, weniger Treffer)',
          'Eigenständige pycolmap-Pipeline mit deterministischer Skalenprüfung',
        ],
      },
    },
  },
];

export interface AdrSummary {
  id: string;
  url: string;
  copy: Record<Locale, { title: string; status: string; decision: string }>;
}

export const ADR_SUMMARIES: AdrSummary[] = [
  {
    id: 'ADR 0004',
    url: `${REPO_URL}/blob/main/docs/adr/0004-nezha-python-driver-port.md`,
    copy: {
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
      'zh-cn': {
        title: 'NeZha Arduino/STM32/C51 -> Python 驱动移植',
        status: '已采用・实机验证',
        decision: '交叉比对三套原厂 SDK 重建无文档 I2C 协议，以 Pi 5 Python 硬件 I2C 取代软件 bit-bang 驱动。',
      },
      ja: {
        title: 'NeZha Arduino/STM32/C51 -> Python ドライバ移植',
        status: '採用・実機検証済',
        decision: '3 種の SDK を照合して I2C 仕様を復元し、Pi 5 Python ハードウェア I2C へ置換。',
      },
      de: {
        title: 'NeZha Arduino/STM32/C51 -> Python-Treiberportierung',
        status: 'Angenommen · Hardware-verifiziert',
        decision: 'Undokumentiertes I2C-Protokoll rekonstruiert und Bit-Bang-C++ durch sicheren Python-Hardware-I2C-Treiber ersetzt.',
      },
    },
  },
  {
    id: 'ADR 0003',
    url: `${REPO_URL}/blob/main/docs/adr/0003-landmark-localization-task1.md`,
    copy: {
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
      'zh-cn': {
        title: 'Task-1 平面 AprilTag 36h11 地标定位',
        status: '已采用',
        decision: '以 20 mm AprilTag 36h11 地标取代脆弱的计时与宽度启发式，直接获取地图坐标系 6-DOF 姿态。',
      },
      ja: {
        title: 'Task-1 平面 AprilTag 36h11 ランドマーク位置推定',
        status: '採用',
        decision: '不安定な時間・幅ヒューリスティックを 20 mm AprilTag 36h11 による直接 6-DOF 推定へ置換。',
      },
      de: {
        title: 'Flache AprilTag-36h11-Landmarken für Task-1',
        status: 'Angenommen',
        decision: 'Fragile Zeit-/Breitenheuristiken durch 20-mm-AprilTag-36h11-Marker mit direkter 6-DOF-Pose ersetzt.',
      },
    },
  },
  {
    id: 'ADR 0002',
    url: `${REPO_URL}/blob/main/docs/adr/0002-visual-sfm-mapping-route.md`,
    copy: {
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
      'zh-cn': {
        title: '视觉 SfM 建图路线（pycolmap）',
        status: '已采用',
        decision: '采用重叠照片 SfM 重建搭配已知尺寸 AprilTag 尺度锚定，取代易漂移的开环超声波 ICP。',
      },
      ja: {
        title: '視覚 SfM マッピング路線（pycolmap）',
        status: '採用',
        decision: 'ドリフトしやすい超音波 ICP ではなく、AprilTag スケール固定付き COLMAP SfM を選択。',
      },
      de: {
        title: 'Visuelle SfM-Mapping-Route (pycolmap)',
        status: 'Angenommen',
        decision: 'Fotobasiertes COLMAP-SfM mit AprilTag-Skalenverankerung statt driftendem Ultraschall-ICP gewählt.',
      },
    },
  },
  {
    id: 'ADR 0001',
    url: `${REPO_URL}/blob/main/docs/adr/0001-static-site-architecture.md`,
    copy: {
      en: {
        title: 'Astro Multilingual Static Portfolio Architecture',
        status: 'Adopted · 5 Locales',
        decision: 'Migrated isolated HTML pages to Astro with shared i18n data (EN, ZH-TW, ZH-CN, JA, DE), WebP optimization, and GitHub Actions CI/Pages.',
      },
      zh: {
        title: 'Astro 多語靜態作品集架構',
        status: '已採用・5 種語系',
        decision: '將孤立 HTML 遷移為 Astro 元件化架構，支援英文、繁中、簡中、日文與德文，並整合 GitHub Actions CI/Pages。',
      },
      'zh-cn': {
        title: 'Astro 多语言静态作品集架构',
        status: '已采用・5 种语言',
        decision: '将孤立 HTML 迁移为 Astro 组件化架构，支持英文、繁中、简中、日文与德文，并整合 GitHub Actions CI/Pages。',
      },
      ja: {
        title: 'Astro 多言語静的ポートフォリオ構成',
        status: '採用・5 言語対応',
        decision: '個別 HTML を Astro コンポーネント化し、英・繁・簡・日・独の 5 言語対応と GitHub Actions CI/Pages を統合。',
      },
      de: {
        title: 'Mehrsprachige statische Astro-Portfolio-Architektur',
        status: 'Angenommen · 5 Sprachen',
        decision: 'Isolierte HTML-Seiten auf Astro migriert: EN, ZH-TW, ZH-CN, JA, DE, WebP-Optimierung sowie GitHub Actions CI/Pages.',
      },
    },
  },
];

export interface Milestone {
  date: string;
  copy: Record<Locale, { title: string; detail: string }>;
}

export const MILESTONES: Milestone[] = [
  {
    date: '2026-07-30',
    copy: {
      en: {
        title: 'NeZha Driver Port & First Drive',
        detail: 'I2C 0x40 probe verified, M1–M4 wheel mapping confirmed, lifted tests and first floor drive passed.',
      },
      zh: {
        title: 'NeZha 驅動移植與首次行駛',
        detail: '驗證 I2C 0x40 通訊與 M1–M4 輪位方向，完成架空測試與第一次低速地面行駛。',
      },
      'zh-cn': {
        title: 'NeZha 驱动移植与首次行驶',
        detail: '验证 I2C 0x40 通信与 M1–M4 轮位方向，完成架空测试与第一次低速地面行驶。',
      },
      ja: {
        title: 'NeZha ドライバ移植と初走行',
        detail: 'I2C 0x40 疎通と M1–M4 車輪割り当てを確認し、リフトテストおよび低速床走行を完了。',
      },
      de: {
        title: 'NeZha-Treiberportierung & erste Fahrt',
        detail: 'I2C 0x40 verifiziert, M1–M4-Radzuordnung bestätigt, angehobener Test und erste Bodenfahrt bestanden.',
      },
    },
  },
  {
    date: '2026-08-14',
    copy: {
      en: {
        title: 'IMX500 Calibration, Room Anchor & Fused Patrol',
        detail: 'Completed ChArUco intrinsics, AprilTag wall-anchor pose, exposure repeatability benchmark, and vision+sonar dry-run fusion.',
      },
      zh: {
        title: 'IMX500 校正、房間錨點與融合巡邏',
        detail: '完成 ChArUco 內參校正、AprilTag 牆面定位、曝光可重複性基準測試與視覺＋超音波融合驗證。',
      },
      'zh-cn': {
        title: 'IMX500 校准、房间锚点与融合巡逻',
        detail: '完成 ChArUco 内参校准、AprilTag 墙面定位、曝光可重复性基准测试与视觉＋超声波融合验证。',
      },
      ja: {
        title: 'IMX500 較正・室内アンカー・融合パトロール',
        detail: 'ChArUco 内部較正、AprilTag 壁面アンカー、露出再現性評価、カメラ＋超音波ドライラン融合を完了。',
      },
      de: {
        title: 'IMX500-Kalibrierung, Raumanker & Fusion-Patrouille',
        detail: 'ChArUco-Kalibrierung, AprilTag-Wandanker, Belichtungs-Benchmark und Vision+Sonar-Trockentest abgeschlossen.',
      },
    },
  },
  {
    date: '2026-08-16',
    copy: {
      en: {
        title: 'BEV Line Follow & AprilTag Localization Pivot',
        detail: 'Verified ground-view line lock (Gate A/B) and formally adopted AprilTag 36h11 landmarks (ADR 0003).',
      },
      zh: {
        title: 'BEV 巡線驗證與 AprilTag 定位決策',
        detail: '完成鳥瞰黑線鎖定驗證（Gate A/B），並正式決策導入 AprilTag 36h11 地標（ADR 0003）。',
      },
      'zh-cn': {
        title: 'BEV 循迹验证与 AprilTag 定位决策',
        detail: '完成鸟瞰黑线锁定验证（Gate A/B），并正式决策引入 AprilTag 36h11 地标（ADR 0003）。',
      },
      ja: {
        title: 'BEV ライン追跡検証と AprilTag 採用決定',
        detail: '鳥瞰ライン追従（Gate A/B）を検証し、AprilTag 36h11 ランドマーク採用を決定（ADR 0003）。',
      },
      de: {
        title: 'BEV-Linienverfolgung & AprilTag-Entscheidung',
        detail: 'Bodenansichts-Linienlock (Gate A/B) verifiziert und AprilTag-36h11-Landmarken beschlossen (ADR 0003).',
      },
    },
  },
  {
    date: '2026-08-20',
    copy: {
      en: {
        title: '16-State IR Geometry, Phase Tracker & Reverse Replay',
        detail: 'Fixed mirrored channel order, added Errno 121 retry & safe-stop, shipped distance-gated junction sequencing and reverse-replay recovery.',
      },
      zh: {
        title: '16 狀態 IR 幾何、階段追蹤與倒車重播',
        detail: '修正通道鏡像順序、補齊 Errno 121 重試與安全停車，完成距離閘門路口序列器與倒車重播恢復。',
      },
      'zh-cn': {
        title: '16 状态 IR 几何、阶段跟踪与倒车重播',
        detail: '修正通道镜像顺序、补齐 Errno 121 重试与安全停车，完成距离门控路口序列器与倒车重播恢复。',
      },
      ja: {
        title: '16 状態 IR 幾何・フェーズ追跡・逆再生リカバリ',
        detail: '反転チャンネル修正、Errno 121 リトライと安全停止、距離ゲート制御と逆再生リカバリを実装。',
      },
      de: {
        title: '16-Zustands-IR-Geometrie, Phasen-Tracker & Reverse-Replay',
        detail: 'Gespiegelte Kanäle korrigiert, Errno-121-Retry & Stopplogik ergänzt, distanzgesteuerte Kreuzungen und Reverse-Replay implementiert.',
      },
    },
  },
];

export interface CameraMount {
  image: string;
  copy: Record<Locale, { label: string; detail: string }>;
}

export const CAMERA_MOUNTS: CameraMount[] = [
  {
    image: 'assets/reference/chassis/chassis-top-view.jpg',
    copy: {
      en: { label: 'Top-Down Footprint', detail: 'Assembled 4-wheel Dasheng chassis reference' },
      zh: { label: '車體俯視圖', detail: '四輪大聖底盤組裝基準參考' },
      'zh-cn': { label: '车体俯视图', detail: '四轮大圣底盘组装基准参考' },
      ja: { label: '上面俯瞰写真', detail: '4 輪 Dasheng シャーシ基準レイアウト' },
      de: { label: 'Draufsicht', detail: 'Referenz des montierten 4-Rad-Dasheng-Chassis' },
    },
  },
  {
    image: 'assets/reference/chassis/chassis-side-view-cam-60deg-h27cm.jpg',
    copy: {
      en: { label: 'Long-Range Mount (60°)', detail: 'Height ~27 cm · Offset ~9 cm from center' },
      zh: { label: '遠視安裝（抬高 60°）', detail: '離地約 27 cm · 距車體中心水平約 9 cm' },
      'zh-cn': { label: '远视安装（抬高 60°）', detail: '离地约 27 cm · 距车体中心水平约 9 cm' },
      ja: { label: '遠方搭載（仰角 60°）', detail: '地上高 約 27 cm・中心から水平 約 9 cm' },
      de: { label: 'Fernbereich (60°)', detail: 'Höhe ~27 cm · Versatz ~9 cm zur Mitte' },
    },
  },
  {
    image: 'assets/reference/chassis/chassis-front-view-cam-90deg-h19cm.jpg',
    copy: {
      en: { label: 'Front Centered (90°)', detail: 'Height ~19 cm · Laterally centered on chassis' },
      zh: { label: '正面對中（垂直 90°）', detail: '離地約 19 cm · 位於車體正中心軸線' },
      'zh-cn': { label: '正面对中（垂直 90°）', detail: '离地约 19 cm · 位于车体正中心轴线' },
      ja: { label: '正面中央（垂直 90°）', detail: '地上高 約 19 cm・車体中央軸に配置' },
      de: { label: 'Frontal zentriert (90°)', detail: 'Höhe ~19 cm · seitlich mittig am Chassis' },
    },
  },
];

export const FUTURE_RESEARCH: {
  profileUrl: string;
  copy: Record<
    Locale,
    {
      kicker: string;
      title: string;
      summary: string;
      calloutTitle: string;
      calloutBody: string;
      openToWork: string;
      cta: string;
      cards: Array<{ label: string; title: string; body: string }>;
    }
  >;
} = {
  profileUrl: 'https://github.com/jason660519',
  copy: {
    en: {
      kicker: 'Future R&D & Collaboration',
      title: 'Field-Deployable 4-Wheel Construction Robots',
      summary:
        "While Hugging Face's open-source bipedal robot Micro Duck (demonstrated during NVIDIA CEO Jensen Huang's GTC 2026 keynote) is a companion/demo platform, I evaluated adapting that learned-motion workflow into practical, field-deployable 4-wheel construction robots.",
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
          body: "Hugging Face's open-source bipedal robot Micro Duck (featured during NVIDIA CEO Jensen Huang's GTC 2026 keynote) proved the appeal of learned motion, though it remains a demo/companion platform. My goal is adapting that motion-learning workflow to a practical, field-deployable 4-wheel construction robot combining a mobile base and robotic arm.",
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
    'zh-cn': {
      kicker: '后续研究与合作',
      title: '真正可落地的四轮建筑机器人',
      summary:
        'Hugging Face 开源双足机器人 Micro Duck（于 NVIDIA 首席执行官黄仁勋 GTC 2026 大会亮相演示）本质偏向展示与陪伴型平台；本项目评估借鉴其学习型动作管线，打造真正可落地于工地的四轮底盘＋机械臂建筑机器人。',
      calloutTitle: '开放算力支持的建筑机器人合作与研发岗位',
      calloutBody:
        '经深度技术与成本尽职调查（DD）后，确认工地级可靠度需要大量真实机械动作数据与高昂 GPU 训练经费，故暂缓自费训练分支。若贵公司愿意提供 GPU 算力与训练资源，我乐意参与或合作开发定制化“四轮＋机械臂”AI 建筑机器人产品线。',
      openToWork:
        '目前正在寻找机器人相关工作，欢迎有兴趣的老板与团队与我联系。',
      cta: '阅读可行性评估 ->',
      cards: [
        {
          label: '产品定位',
          title: '从展示玩具走向工地落地',
          body: 'NVIDIA 首席执行官黄仁勋（Jensen Huang）在 GTC 2026 大会演示的 Hugging Face 开源双足机器人 Micro Duck 验证了学习型动作的可行性，但本身仍属展示／陪伴型平台；我想做的是把类似的动作学习路径，转化为真正可落地作业的四轮＋机械臂建筑机器人。',
        },
        {
          label: '尽职调查结论',
          title: '为何暂缓独立训练分支',
          body: '经深入技术与财务 DD 后确认，要让建筑级定制化动作策略在实机稳定运行，必须投入大规模真实机械动作数据采集、sim-to-real 迭代与高昂 GPU 训练成本，超出个人自费研究规模；因此审慎终止该分支，将精力集中于稳固驱动、感知、定位与安全工程底座。',
        },
        {
          label: '开放合作',
          title: '寻求算力与产品化合作',
          body: '目前平台驱动移植、校准流程与 551 项离线单元测试均已验证就绪。只要具备相应的 GPU 算力与研发经费支持，我有信心将定制化四轮＋机械臂 AI 建筑机器人产品线从原型推进到实际落地。',
        },
      ],
    },
    ja: {
      kicker: '今後の研究と協業',
      title: '現場投入できる 4 輪建築ロボット',
      summary:
        'NVIDIA CEO Jensen Huang 氏の GTC 2026 基調講演で披露された Hugging Face のオープンソース二足ロボット Micro Duck はデモ／コンパニオン用途ですが、その動作学習ワークフローを実用的な 4 輪建築ロボットへ応用する可能性を評価しました。',
      calloutTitle: '計算資源を備えた建築ロボット協業・採用を募集中',
      calloutBody:
        '詳細な技術・コスト調査（DD）の結果、現場品質の信頼性には大規模な実機動作データと多額の GPU 学習費が必要と判明したため、個人での学習ブランチは一時停止しています。GPU 計算資源を提供いただける企業とともに、4 輪＋ロボットアーム AI 建築ロボット製品ラインの開発に取り組みたいと考えています。',
      openToWork:
        '現在ロボティクス関連の職を探しています。ご関心のある企業・経営者の方はぜひご連絡ください。',
      cta: '評価ノートを読む ->',
      cards: [
        {
          label: '製品方向性',
          title: 'デモロボットから建築現場へ',
          body: 'GTC 2026 で紹介された Hugging Face の Micro Duck は学習型動作の可能性を示しましたが、あくまでデモ・玩具領域です。私は同アプローチを、実際に現場稼働できる 4 輪移動台車＋ロボットアーム型建築ロボットへ展開することを目指しています。',
        },
        {
          label: '調査結論',
          title: '単独学習を一時停止した理由',
          body: '技術・費用面の DD を通じ、建築現場レベルの安定動作には大量の実データ収集、sim-to-real 反復、高額な GPU 予算が不可欠と確認しました。そのため無理に進めず、ドライバ・認識・位置推定・安全基盤の完成度を優先しています。',
        },
        {
          label: '協業募集',
          title: '計算資源があれば製品化まで推進可能',
          body: '基板ドライバ移植、較正手順、551 件のオフラインテストはすでに完了しています。十分な GPU 計算資源と開発予算があれば、カスタム 4 輪＋ロボットアーム AI 建築ロボットをプロトタイプから実運用までやり切る自信があります。',
        },
      ],
    },
    de: {
      kicker: 'Zukünftige F&E & Kooperation',
      title: 'Praxistaugliche 4-Rad-Bauroboter',
      summary:
        'Während Hugging Faces Open-Source-Zweibeinroboter Micro Duck (präsentiert in NVIDIA-CEO Jensen Huangs GTC-2026-Keynote) eine Demo-/Companion-Plattform ist, habe ich geprüft, wie sich dieser Motion-Learning-Ansatz auf echte, baustellentaugliche 4-Rad-Bauroboter übertragen lässt.',
      calloutTitle: 'Offen für GPU-gestützte Baurobotik-Kooperationen & Positionen',
      calloutBody:
        'Nach gründlicher technischer und finanzieller Due Diligence wurde das eigenfinanzierte Policy-Training pausiert, da baustellentaugliche Zuverlässigkeit umfangreiche reale Aktuatordaten und erhebliche GPU-Budgets erfordert. Offen für Partner oder Unternehmen mit GPU-Rechenleistung für maßgeschneiderte 4-Rad-Bauroboter-Produktlinien.',
      openToWork:
        'Ich bin aktuell auf der Suche nach einer Position im Bereich Robotik – interessierte Gründer und Hiring Manager können mich gerne kontaktieren.',
      cta: 'Machbarkeitsstudie lesen ->',
      cards: [
        {
          label: 'Ausrichtung',
          title: 'Von der Demo-Plattform auf die Baustelle',
          body: 'Hugging Faces Open-Source-Roboter Micro Duck (vorgestellt auf der GTC 2026 von NVIDIA-CEO Jensen Huang) zeigt das Potenzial gelernter Bewegungen, bleibt jedoch eine Demo-Plattform. Mein Ziel ist die Übertragung auf praxistaugliche 4-Rad-Bauroboter mit Roboterarm.',
        },
        {
          label: 'Due Diligence',
          title: 'Warum eigenes Training pausiert ist',
          body: 'Die tiefgehende Prüfung ergab, dass zuverlässige Bauroboter-Policies riesige Mengen realer Bewegungsdaten, Sim-to-Real-Iterationen und hohe GPU-Kosten erfordern. Deshalb konzentriere ich mich vorerst auf das robuste Treiber-, Sensor-, Lokalisierungs- und Sicherheitsfundament.',
        },
        {
          label: 'Kooperation',
          title: 'Mit Rechenleistung vom Prototyp zur Serie',
          body: 'Plattform, Treiberportierung, Kalibrierungs-Workflow und 551 Offline-Tests stehen bereit. Mit dedizierter GPU-Rechenleistung und F&E-Budget bin ich zuversichtlich, eine maßgeschneiderte 4-Rad- + Roboterarm-KI-Bauroboter-Produktlinie zur Einsatzreife zu bringen.',
        },
      ],
    },
  },
};
