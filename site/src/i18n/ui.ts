export const LOCALES = ['en', 'zh'] as const;
export type Locale = (typeof LOCALES)[number];

export const ui = {
  zh: {
    'site.title': 'CarBot · 機器人工程作品集',
    'site.subtitle': 'Jason · Raspberry Pi 5 自主移動機器人與 NeZha Python 驅動移植',
    'nav.home': '總覽',
    'nav.engineering': '架構與技術',
    'nav.inventory': '硬體庫存',
    'nav.assembly': '組裝指南',
    'nav.switch': 'English',
    'home.eyebrow': 'Raspberry Pi 5 · Python I2C Driver Port · Physical AI',
    'home.title': 'CarBot 自主移動機器人工程平台',
    'home.lede':
      '將原廠僅提供 Arduino / STM32 / C51（bit-bang I2C、無協議文件）的 NeZha 馬達驅動板逆向重構並移植為 Raspberry Pi 5 Python 硬體 I2C 驅動；整合 IMX500 AI 相機、AprilTag 6-DOF 定位、COLMAP SfM 建圖與無編碼器自主巡線導航。',
    'project.note':
      '所有關鍵設計決策皆記錄於 ADR 0001–0004，並具備 551 個通過的離線單元測試與 22 份實機驗證日誌。',
    'engineering.title': '系統架構與工程深度案例',
    'engineering.subtitle':
      '從 Arduino / STM32 韌體移植、感測器校準、視覺定位、自主狀態機到硬體安全機制的完整紀錄。',
    'inventory.title': '硬體與感測器模組庫',
    'inventory.search': '搜尋模組名稱、晶片（例如：MPU6050, Servo, PCA9685, 超音波, 循跡）…',
    'inventory.count': '收錄模組',
    'inventory.unit': '項',
    'inventory.empty.title': '未找到符合條件的模組',
    'inventory.empty.desc': '請嘗試使用不同的搜尋關鍵字或切換分類標籤。',
    'inventory.photos': '張照片',
    'inventory.categories': '零件分類',
    'inventory.category.showing': '此分類顯示',
    'inventory.back': '← 返回分類',
    'inventory.section.photos': '模組實體照片',
    'inventory.section.desc': '功能簡介與詳細說明',
    'inventory.section.specs': '規格與硬體參數',
    'inventory.section.raspberryPi': 'Raspberry Pi 5 接線',
    'inventory.section.arduino': 'Arduino 接線',
    'inventory.section.stm32': 'STM32 接線',
    'inventory.section.code': '程式範例',
    'inventory.wiring.pin': '腳位',
    'inventory.wiring.conn': '連接到',
    'pinout.title': 'Raspberry Pi 5 GPIO 針腳圖',
    'pinout.lede':
      '40-pin 排針對照表，顏色代表功能分組。編號與板子實體位置一致：奇數在左排、偶數在右排，Pin 1 在最靠近 USB-C 電源孔的那一端。',
    'pinout.legend': '功能分組',
    'pinout.col.func': '功能',
    'pinout.col.pin': 'Pin',
    'pinout.nezha':
      'NeZha 驅動板的 IIC 接口（G / SDA / SCL / 5V）對應到圖上標記的三根：SDA → Pin 3、SCL → Pin 5、G → Pin 6。驅動板若已自行供電，5V 那條就不要接到 Pi，避免兩組電源對灌。',
    'pinout.warn':
      'GPIO 邏輯電平是 3.3V。不要把 5V 訊號直接接到訊號腳位，也不要把 5V 灌進 Pin 1 或 Pin 17。',
    'pinout.source': '資料來源',
    'pinout.source.doc': '專案硬體筆記',
    'pinout.source.official': 'Raspberry Pi 官方 GPIO 文件',
    'assembly.title': '大聖多形態小車 + 機械臂組裝指南',
    'lightbox.filename': '檔名',
  },
  en: {
    'site.title': 'CarBot · Robotics Portfolio',
    'site.subtitle': 'Jason · Raspberry Pi 5 Autonomous Mobile Robot & NeZha Python Driver Port',
    'nav.home': 'Overview',
    'nav.engineering': 'Engineering',
    'nav.inventory': 'My Inventory',
    'nav.assembly': 'Assembly Guide',
    'nav.switch': '繁體中文',
    'home.eyebrow': 'Raspberry Pi 5 · Python I2C Driver Port · Physical AI',
    'home.title': 'CarBot Autonomous Mobile Robot',
    'home.lede':
      'Full-stack robotics platform built around a reverse-engineered Raspberry Pi 5 Python driver ported from undocumented Arduino / STM32 / C51 motor-board SDKs — integrating IMX500 AI perception, AprilTag 6-DOF localization, COLMAP SfM mapping, and encoder-free autonomous navigation.',
    'project.note':
      'Backed by 4 Architecture Decision Records, 551 passing offline pytest unit tests with hardware fakes, and 22 dated hardware verification logs.',
    'engineering.title': 'Architecture & Engineering Deep-Dives',
    'engineering.subtitle':
      'From Arduino/STM32-to-Pi driver porting and sensor calibration to 6-DOF localization, state-machine navigation, and hardware safety gates.',
    'inventory.title': 'My Inventory',
    'inventory.search': 'Search modules or chips (e.g. MPU6050, Servo, PCA9685, Ultrasonic)…',
    'inventory.count': 'Modules',
    'inventory.unit': '',
    'inventory.empty.title': 'No modules matched',
    'inventory.empty.desc': 'Try a different keyword or switch category.',
    'inventory.photos': 'photos',
    'inventory.categories': 'Categories',
    'inventory.category.showing': 'Showing',
    'inventory.back': '← Back to category',
    'inventory.section.photos': 'Module Photos',
    'inventory.section.desc': 'Overview & Details',
    'inventory.section.specs': 'Specifications',
    'inventory.section.raspberryPi': 'Raspberry Pi 5 Wiring',
    'inventory.section.arduino': 'Arduino Wiring',
    'inventory.section.stm32': 'STM32 Wiring',
    'inventory.section.code': 'Code Example',
    'inventory.wiring.pin': 'Pin',
    'inventory.wiring.conn': 'Connects to',
    'pinout.title': 'Raspberry Pi 5 GPIO Pinout',
    'pinout.lede':
      'The 40-pin header, colour-coded by function. Numbering follows the physical board: odd pins in the left column, even pins in the right, with Pin 1 at the end nearest the USB-C power connector.',
    'pinout.legend': 'Function groups',
    'pinout.col.func': 'Function',
    'pinout.col.pin': 'Pin',
    'pinout.nezha':
      'The NeZha bus board IIC header (G / SDA / SCL / 5V) maps to the three marked pins: SDA to Pin 3, SCL to Pin 5, G to Pin 6. Leave the 5V wire off when the board already has its own supply, so two rails do not fight.',
    'pinout.warn':
      'GPIO logic is 3.3V. Never feed a 5V signal into a GPIO pin, and never feed 5V into Pin 1 or Pin 17.',
    'pinout.source': 'Sources',
    'pinout.source.doc': 'Project hardware notes',
    'pinout.source.official': 'Official Raspberry Pi GPIO documentation',
    'assembly.title': 'Dasheng Multi-Form Smart Car & Robotic Arm Assembly Guide',
    'lightbox.filename': 'Filename',
  },
} as const;

export function t(locale: Locale) {
  return (key: keyof (typeof ui)['en']): string => ui[locale][key] ?? ui.en[key];
}

export function href(locale: Locale, path = ''): string {
  const base = import.meta.env.BASE_URL.replace(/\/$/, '');
  const clean = path.replace(/^\/|\/$/g, '');
  const prefix = locale === 'zh' ? '/zh' : '';
  return `${base}${prefix}${clean ? `/${clean}` : ''}/`;
}
