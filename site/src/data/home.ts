import type { Locale } from '../i18n/ui';

export interface HomeLocaleCopy {
  ctaEngineering: string;
  ctaGithub: string;
  ctaInventory: string;
  heroAlt: string;
  quickFacts: {
    modules: string;
    tests: string;
    adrs: string;
    parts: string;
  };
  spotlight: {
    kicker: string;
    title: string;
    body: string;
    link: string;
    vendorLabel: string;
    vendorSub: string;
    carbotLabel: string;
    carbotSub: string;
    flowAria: string;
  };
  arch: {
    kicker: string;
    title: string;
    subtitle: string;
  };
  cards: [
    { tag: string; title: string; desc: string },
    { tag: string; title: string; desc: string },
    { tag: string; title: string; desc: string },
  ];
  contactGithub: string;
  hardwareHeading: string;
  hardware: Array<[string, string]>;
  safetyHeading: string;
  safetyRules: string[];
}

export function getHomeCopy(
  locale: Locale,
  counts: { modules: number; photos: number; sections: number; steps: number },
): HomeLocaleCopy {
  const map: Record<Locale, HomeLocaleCopy> = {
    en: {
      ctaEngineering: 'Engineering Deep-Dives',
      ctaGithub: 'View on GitHub',
      ctaInventory: 'My Inventory',
      heroAlt: 'CarBot autonomous mobile robot and robotic arm hardware build',
      quickFacts: {
        modules: 'Python modules',
        tests: 'Offline unit tests',
        adrs: 'Architecture ADRs',
        parts: 'Tracked hardware parts',
      },
      spotlight: {
        kicker: 'Featured Engineering Highlight',
        title: 'Arduino / STM32 / C51 -> Raspberry Pi 5 Python Driver Port',
        body: 'The Yourfun NeZha motor board ships with undocumented microcontroller bit-bang C/C++ SDKs and no wire specification. I reconstructed the full I2C protocol by cross-reading all three vendor SDKs, ported it to Linux hardware I2C on Raspberry Pi 5 in Python (smbus2), authored the missing differential-drive layer, and verified it with byte-exact FakeBus unit tests plus live hardware runs.',
        link: 'Read full port comparison ->',
        vendorLabel: 'Vendor SDKs (read-only)',
        vendorSub: 'Software bit-bang I2C / no wire spec',
        carbotLabel: 'CarBot Implementation',
        carbotSub: 'Hardware I2C 0x40 · Errno 121 retry · FakeBus tests',
        flowAria: 'Porting flow',
      },
      arch: {
        kicker: 'System Stack',
        title: '4-Layer Robotics Software Architecture',
        subtitle:
          'Hardware-decoupled Python architecture allowing drivers, perception, localization, and state machines to run offline in pytest.',
      },
      cards: [
        {
          tag: '01 · Architecture',
          title: 'Engineering & Case Studies',
          desc: 'Arduino-to-Pi driver port, AprilTag 6-DOF localization, 16-state IR navigation with reverse replay, and COLMAP SfM mapping.',
        },
        {
          tag: '02 · Hardware',
          title: 'My Inventory',
          desc: `${counts.modules} tracked modules and ${counts.photos} real photos with specs, Pi 5 pinouts, and wiring tables.`,
        },
        {
          tag: '03 · Build Log',
          title: 'Mechanical Assembly Guide',
          desc: `${counts.sections} sections and ${counts.steps} documented steps verified against the vendor manual.`,
        },
      ],
      contactGithub: 'Contact on GitHub',
      hardwareHeading: 'Hardware Platform',
      hardware: [
        ['Controller', 'Raspberry Pi 5 (Linux /dev/i2c-1)'],
        ['Motor driver', 'Yourfun NeZha bus board (I2C 0x40, Python driver port)'],
        ['Chassis', 'Dasheng 4-wheel platform (4× N20 DC motors)'],
        ['Vision', 'Raspberry Pi AI Camera (IMX500)'],
        ['Range / line', 'HC-SR04 ultrasonic + Yahboom 4-channel IR array'],
        ['Power', 'HXS 18650 11.1V 1200mAh battery pack'],
      ],
      safetyHeading: 'Safety Engineering',
      safetyRules: [
        'Supply 12V to the NeZha board; reversed polarity destroys the board.',
        'Never power the Pi from NeZha 5V and USB-C simultaneously.',
        'Keep I2C bus speed at or below 200 kHz (Pi default 100 kHz is correct).',
        'Address 0x40 clashes with default PCA9685 PWM HAT boards.',
        'Never plug a 2-pin motor lead into a 4-pin encoder header; lift wheels for initial tests.',
      ],
    },
    zh: {
      ctaEngineering: '探索工程架構',
      ctaGithub: '查看 GitHub 程式碼',
      ctaInventory: '硬體庫存',
      heroAlt: 'CarBot 自主移動機器人與機械臂實拍照片',
      quickFacts: {
        modules: 'Python 核心模組',
        tests: '離線單元測試',
        adrs: '架構決策紀錄',
        parts: '實測硬體模組',
      },
      spotlight: {
        kicker: '核心工程亮點',
        title: 'Arduino / STM32 / C51 -> Raspberry Pi 5 Python 驅動移植',
        body: '原廠 NeZha 馬達驅動板未提供 I2C 協議文件，且只附單晶片 bit-bang C/C++ 函式庫。本專案交叉比對三套原廠 SDK 重建通訊協議，以 Linux 硬體 I2C（smbus2）改寫為安全可靠的 Python 驅動，補上原廠空白的差速控制層，並透過 FakeBus 位元組級單元測試與 Pi 5 實機驗證。',
        link: '閱讀完整移植比較 ->',
        vendorLabel: '原廠來源（唯讀）',
        vendorSub: '軟體 bit-bang I2C / 無協議文件',
        carbotLabel: 'CarBot 重構實作',
        carbotSub: '硬體 I2C 0x40 · Errno 121 重試 · FakeBus 測試',
        flowAria: '移植流程',
      },
      arch: {
        kicker: '系統架構',
        title: '四層式機器人軟體架構',
        subtitle:
          '核心邏輯與硬體解耦，所有控制、定位與狀態機模組皆可在開發機上以 Fake/Mock 離線驗證。',
      },
      cards: [
        {
          tag: '01 · 架構',
          title: '架構與技術深度案例',
          desc: 'NeZha Arduino 轉 Python 驅動移植、AprilTag 6-DOF 定位、16 狀態 IR 導航與倒車重播、COLMAP SfM 建圖。',
        },
        {
          tag: '02 · 硬體',
          title: '硬體與感測器庫存',
          desc: `${counts.modules} 項模組、${counts.photos} 張實拍照片，含規格參數、Raspberry Pi 5 接線表與範例程式。`,
        },
        {
          tag: '03 · 組裝紀錄',
          title: '機械與底盤組裝指南',
          desc: `${counts.sections} 個章節、${counts.steps} 個步驟，逐頁對照原廠說明書與機構組裝細節。`,
        },
      ],
      contactGithub: '聯繫我（GitHub）',
      hardwareHeading: '硬體平台規格',
      hardware: [
        ['主控運算', 'Raspberry Pi 5 (Linux /dev/i2c-1)'],
        ['驅動板', '有方 NeZha 總線驅動板（I2C 0x40，已移植 Python 驅動）'],
        ['移動底盤', '大聖多形態四輪底盤（4× N20 直流馬達）'],
        ['視覺感知', 'Raspberry Pi AI Camera (IMX500)'],
        ['距離與巡線', 'HC-SR04 超音波 + Yahboom 4 通道 IR 感測器'],
        ['供電電池', 'HXS 18650 11.1V 1200mAh 鋰電池'],
      ],
      safetyHeading: '安全工程規範',
      safetyRules: [
        '驅動板需 12V 供電，正負極接反會直接損壞電路。',
        '驅動板 5V 餵給 Pi 時禁止同時接 USB-C，避免雙電源對灌。',
        'I2C 時脈須保持 <= 200 kHz（Pi 預設 100 kHz 正確）。',
        '位址 0x40 與預設 PCA9685 HAT 衝突，共掛匯流排前須改跳線。',
        '2-pin 馬達線禁止插入 4-pin 編碼器接口；首次測試務必架空車輪。',
      ],
    },
    'zh-cn': {
      ctaEngineering: '探索工程架构',
      ctaGithub: '查看 GitHub 代码',
      ctaInventory: '硬件清单',
      heroAlt: 'CarBot 自主移动机器人与机械臂实拍照片',
      quickFacts: {
        modules: 'Python 核心模块',
        tests: '离线单元测试',
        adrs: '架构决策记录',
        parts: '实测硬件模块',
      },
      spotlight: {
        kicker: '核心工程亮点',
        title: 'Arduino / STM32 / C51 -> Raspberry Pi 5 Python 驱动移植',
        body: '原厂 NeZha 电机驱动板未提供 I2C 协议文档，且仅附带单片机软件 bit-bang C/C++ 库。本项目交叉比对三套原厂 SDK 重建通信协议，使用 Linux 硬件 I2C（smbus2）改写为安全可靠的 Python 驱动，补齐原厂空白的差速控制层，并通过 FakeBus 字节级单元测试与 Pi 5 实机验证。',
        link: '阅读完整移植对比 ->',
        vendorLabel: '原厂来源（只读）',
        vendorSub: '软件 bit-bang I2C / 无协议文档',
        carbotLabel: 'CarBot 重构实现',
        carbotSub: '硬件 I2C 0x40 · Errno 121 重试 · FakeBus 测试',
        flowAria: '移植流程',
      },
      arch: {
        kicker: '系统架构',
        title: '四层式机器人软件架构',
        subtitle:
          '核心逻辑与硬件解耦，所有控制、定位与状态机模块均可在开发机上通过 Fake/Mock 离线验证。',
      },
      cards: [
        {
          tag: '01 · 架构',
          title: '架构与技术深度案例',
          desc: 'NeZha Arduino 转 Python 驱动移植、AprilTag 6-DOF 定位、16 状态 IR 导航与倒车重播、COLMAP SfM 建图。',
        },
        {
          tag: '02 · 硬件',
          title: '硬件与传感器清单',
          desc: `${counts.modules} 项模块、${counts.photos} 张实拍照片，含规格参数、Raspberry Pi 5 接线表与示例程序。`,
        },
        {
          tag: '03 · 组装记录',
          title: '机械与底盘组装指南',
          desc: `${counts.sections} 个章节、${counts.steps} 个步骤，逐页对照原厂说明书与机构组装细节。`,
        },
      ],
      contactGithub: '联系我（GitHub）',
      hardwareHeading: '硬件平台规格',
      hardware: [
        ['主控运算', 'Raspberry Pi 5 (Linux /dev/i2c-1)'],
        ['驱动板', '有方 NeZha 总线驱动板（I2C 0x40，已移植 Python 驱动）'],
        ['移动底盘', '大圣多形态四轮底盘（4× N20 直流电机）'],
        ['视觉感知', 'Raspberry Pi AI Camera (IMX500)'],
        ['测距与循迹', 'HC-SR04 超声波 + Yahboom 4 通道 IR 传感器'],
        ['供电电池', 'HXS 18650 11.1V 1200mAh 锂电池'],
      ],
      safetyHeading: '安全工程规范',
      safetyRules: [
        '驱动板需 12V 供电，正负极接反会直接损坏电路。',
        '驱动板 5V 给 Pi 供电时禁止同时插 USB-C，避免双电源反灌。',
        'I2C 时钟须保持 <= 200 kHz（Pi 默认 100 kHz 正确）。',
        '地址 0x40 与默认 PCA9685 HAT 冲突，共挂总线前须修改跳线。',
        '2-pin 电机线禁止插入 4-pin 编码器接口；首次测试务必架空车轮。',
      ],
    },
    ja: {
      ctaEngineering: '技術詳細を見る',
      ctaGithub: 'GitHub を開く',
      ctaInventory: 'ハードウェア一覧',
      heroAlt: 'CarBot 自律移動ロボットとロボットアームの実機写真',
      quickFacts: {
        modules: 'Python モジュール',
        tests: 'オフライン単体テスト',
        adrs: '設計判断 ADR',
        parts: '管理ハードウェア数',
      },
      spotlight: {
        kicker: '注目のエンジニアリング成果',
        title: 'Arduino / STM32 / C51 -> Raspberry Pi 5 Python ドライバ移植',
        body: 'NeZha モータードライバ基板には I2C プロトコル仕様書がなく、マイコン向け bit-bang C/C++ SDK のみが付属していました。3 種類のベンダー SDK を照合してプロトコルを復元し、Raspberry Pi 5 の Linux ハードウェア I2C（smbus2）上で動作する安全な Python ドライバへ移植。未実装だった差動駆動層を新規実装し、FakeBus によるバイト単位テストと実機検証を完了しています。',
        link: '移植比較の詳細を見る ->',
        vendorLabel: 'ベンダー SDK（読み取り専用）',
        vendorSub: 'ソフト bit-bang I2C / 仕様書なし',
        carbotLabel: 'CarBot 再実装',
        carbotSub: 'ハード I2C 0x40 · Errno 121 リトライ · FakeBus テスト',
        flowAria: '移植フロー',
      },
      arch: {
        kicker: 'システム構成',
        title: '4 層ロボティクス・ソフトウェア構成',
        subtitle:
          'ハードウェアから分離した Python 設計により、ドライバ・認識・位置推定・ステートマシンを pytest でオフライン検証可能。',
      },
      cards: [
        {
          tag: '01 · アーキテクチャ',
          title: '技術ケーススタディ',
          desc: 'Arduino→Pi ドライバ移植、AprilTag 6-DOF 位置推定、16 状態 IR ナビと逆再生リカバリ、COLMAP SfM マッピング。',
        },
        {
          tag: '02 · ハードウェア',
          title: 'ハードウェア & センサ一覧',
          desc: `${counts.modules} モジュール・${counts.photos} 枚の実機写真。仕様、Pi 5 ピン配列、配線表を収録。`,
        },
        {
          tag: '03 · 組立ログ',
          title: 'メカ・シャーシ組立ガイド',
          desc: `${counts.sections} セクション・${counts.steps} ステップをメーカー説明書と照合して整理。`,
        },
      ],
      contactGithub: 'GitHub で連絡する',
      hardwareHeading: 'ハードウェア構成',
      hardware: [
        ['メイン制御', 'Raspberry Pi 5 (Linux /dev/i2c-1)'],
        ['ドライバ基板', 'Yourfun NeZha バス基板（I2C 0x40・Python 移植済）'],
        ['シャーシ', 'Dasheng 4 輪プラットフォーム（4× N20 DC モーター）'],
        ['ビジョン', 'Raspberry Pi AI Camera (IMX500)'],
        ['距離・ライン', 'HC-SR04 超音波 + Yahboom 4ch IR センサ'],
        ['電源', 'HXS 18650 11.1V 1200mAh バッテリーパック'],
      ],
      safetyHeading: '安全設計ルール',
      safetyRules: [
        'NeZha 基板は 12V 給電。逆極性接続は基板破損の原因になります。',
        'NeZha の 5V 給電と Pi の USB-C 給電を同時に接続しないでください。',
        'I2C クロックは 200 kHz 以下を維持（Pi 標準の 100 kHz が適切）。',
        'アドレス 0x40 は標準 PCA9685 PWM HAT と競合します。',
        '2-pin モーター線を 4-pin エンコーダ端子に挿さず、初回テストは車輪を浮かせて実施してください。',
      ],
    },
    de: {
      ctaEngineering: 'Architektur & Fallstudien',
      ctaGithub: 'Auf GitHub ansehen',
      ctaInventory: 'Hardware-Inventar',
      heroAlt: 'CarBot autonomer mobiler Roboter und Roboterarm im Hardwareaufbau',
      quickFacts: {
        modules: 'Python-Module',
        tests: 'Offline-Unit-Tests',
        adrs: 'Architektur-ADRs',
        parts: 'Erfasste Bauteile',
      },
      spotlight: {
        kicker: 'Engineering-Highlight',
        title: 'Arduino / STM32 / C51 -> Raspberry Pi 5 Python-Treiberportierung',
        body: 'Das NeZha-Motortreiberboard wird ohne Protokollspezifikation und nur mit Bit-Bang-C/C++-SDKs für Mikrocontroller geliefert. Ich habe das vollständige I2C-Protokoll durch Abgleich aller drei Hersteller-SDKs rekonstruiert, auf Linux-Hardware-I2C am Raspberry Pi 5 in Python (smbus2) portiert, die fehlende Differential-Drive-Schicht entwickelt und per bytegenauen FakeBus-Tests sowie Echtbetrieb verifiziert.',
        link: 'Vollständigen Vergleich lesen ->',
        vendorLabel: 'Hersteller-SDKs (schreibgeschützt)',
        vendorSub: 'Software-Bit-Bang-I2C / keine Spezifikation',
        carbotLabel: 'CarBot-Implementierung',
        carbotSub: 'Hardware-I2C 0x40 · Errno-121-Retry · FakeBus-Tests',
        flowAria: 'Portierungsablauf',
      },
      arch: {
        kicker: 'Systemarchitektur',
        title: '4-Schichten-Robotik-Softwarearchitektur',
        subtitle:
          'Von der Hardware entkoppeltes Python-Design: Treiber, Wahrnehmung, Lokalisierung und Zustandsautomaten lassen sich vollständig offline in pytest prüfen.',
      },
      cards: [
        {
          tag: '01 · Architektur',
          title: 'Fallstudien & Technik',
          desc: 'Arduino-zu-Pi-Treiberportierung, AprilTag-6-DOF-Lokalisierung, 16-Zustands-IR-Navigation mit Reverse-Replay und COLMAP-SfM-Mapping.',
        },
        {
          tag: '02 · Hardware',
          title: 'Hardware- & Sensor-Inventar',
          desc: `${counts.modules} erfasste Module und ${counts.photos} echte Fotos mit Spezifikationen, Pi-5-Pinout und Verdrahtungstabellen.`,
        },
        {
          tag: '03 · Aufbau',
          title: 'Mechanische Aufbauanleitung',
          desc: `${counts.sections} Abschnitte und ${counts.steps} dokumentierte Montageschritte anhand des Herstellerhandbuchs.`,
        },
      ],
      contactGithub: 'Über GitHub kontaktieren',
      hardwareHeading: 'Hardware-Plattform',
      hardware: [
        ['Controller', 'Raspberry Pi 5 (Linux /dev/i2c-1)'],
        ['Motortreiber', 'Yourfun NeZha Bus-Platine (I2C 0x40, Python-Portierung)'],
        ['Chassis', 'Dasheng 4-Rad-Plattform (4× N20-DC-Motoren)'],
        ['Kamera', 'Raspberry Pi AI Camera (IMX500)'],
        ['Abstand / Linie', 'HC-SR04 Ultraschall + Yahboom 4-Kanal-IR-Sensor'],
        ['Stromversorgung', 'HXS 18650 11,1 V 1200 mAh Akkupack'],
      ],
      safetyHeading: 'Sicherheitsrichtlinien',
      safetyRules: [
        'NeZha-Platine mit 12 V versorgen; Verpolung zerstört die Elektronik.',
        'Raspberry Pi niemals gleichzeitig über NeZha-5V und USB-C speisen.',
        'I2C-Takt bei maximal 200 kHz halten (Pi-Standard 100 kHz ist korrekt).',
        'Adresse 0x40 kollidiert mit standardmäßigen PCA9685-PWM-HATs.',
        '2-polige Motorkabel niemals in 4-polige Encoder-Buchsen stecken; Räder vor ersten Tests anheben.',
      ],
    },
  };
  return map[locale];
}
