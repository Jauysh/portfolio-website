import { LocalizedText, ProjectBlockId } from "./types";

export const WHATSAPP_NUMBER = "77071012408";
export const WHATSAPP_DISPLAY = "+7 707 101 24 08";

export function getWhatsAppUrl(locale: string, customText?: string): string {
  const defaultText =
    locale === "kk"
      ? "Сәлеметсіз бе, Азамат! niaz.kz сайтынан жазып тұрмын. Бизнесті автоматтандыру / IT жүйе бойынша сөйлескім келеді."
      : locale === "ru"
      ? "Здравствуйте, Азамат! Пишу с сайта niaz.kz. Хочу обсудить автоматизацию бизнеса / ИТ-систему."
      : "Hi Azamat! Reaching out from niaz.kz regarding B2B automation / software architecture.";
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
    customText || defaultText
  )}`;
}

export const HERO_CONTENT = {
  badge: {
    kk: "ЖК «NIAZ» · AI & IT Engineering Studio",
    en: "NIAZ Studio · AI & IT Engineering",
    ru: "ИП «NIAZ» · AI и ИТ-студия",
  },
  roleTitle: {
    kk: "B2B Автоматтандыру · AI Өнімдер · IT Инфрақұрылым",
    en: "B2B Automation · AI Products · IT Infrastructure",
    ru: "B2B Автоматизация · AI-продукты · ИТ-инфраструктура",
  },
  name: {
    kk: "Азамат Жауыш",
    en: "Azamat Jauysh",
    ru: "Азамат Жауыш",
  },
  headline: {
    kk: "Бизнесіңіздегі қол еңбегін, Excel хаосын және IT-шығынды нақты жүйемен шешемін",
    en: "Eliminating manual work, Excel chaos, and IT overhead with AI & reliable software",
    ru: "Убираю ручной труд, хаос в Excel и ИТ-потери с помощью AI и надежных систем",
  },
  subHeadline: {
    kk: "Тендер, білім беру, қаржы және көп филиалды бизнеске арналған дайын AI өнімдері мен кілтпен тапсырылатын IT жүйелер — 18 өндірістік жүйемен дәлелденген.",
    en: "Production AI products and turnkey software/infrastructure for procurement, education, finance, and multi-branch companies — backed by 18 live systems.",
    ru: "Готовые AI-продукты и ИТ-системы под ключ для тендеров, образования, финансов и филиальных сетей — подтверждено 18 рабочими системами.",
  },
  whatsappCta: {
    kk: "WhatsApp-қа жазу",
    en: "Chat on WhatsApp",
    ru: "Написать в WhatsApp",
  },
  primaryCta: {
    kk: "18 жүйе каталогы",
    en: "Explore 18 Systems",
    ru: "Каталог 18 систем",
  },
  secondaryCta: {
    kk: "Тегін 15-мин аудит",
    en: "Free 15-Min Audit",
    ru: "Бесплатный аудит (15 мин)",
  },
  cvCta: {
    kk: "CV (1-бет PDF)",
    en: "CV (1-Page PDF)",
    ru: "CV (1 стр. PDF)",
  },
};

export const BUSINESS_SOLUTIONS: {
  id: string;
  pain: LocalizedText;
  solution: LocalizedText;
  resultTag: LocalizedText;
  href: string;
}[] = [
  {
    id: "excel-finance",
    pain: {
      kk: "Excel хаосы & қолмен есеп",
      en: "Excel chaos & manual accounting",
      ru: "Хаос в Excel и ручной учет",
    },
    solution: {
      kk: "Шот төлеу, CRM, 1С және басқару есебін бір жүйеге жинаймыз — қате мен қайталама жұмыс жойылады.",
      en: "Unify supplier invoices, CRM, 1C ERP, and management dashboards into one reliable system.",
      ru: "Объединяем оплату счетов, CRM, 1С и управленческие дашборды в одну систему без ошибок.",
    },
    resultTag: {
      kk: "1–3 аптада іске қосу",
      en: "Live in 1–3 weeks",
      ru: "Запуск за 1–3 недели",
    },
    href: "/projects/factura-b2b",
  },
  {
    id: "tenders-ai",
    pain: {
      kk: "Тендер, сатылым & баяу жауап",
      en: "Tenders, sales & slow follow-up",
      ru: "Тендеры, продажи и рутина",
    },
    solution: {
      kk: "Құжатты секундта тексеретін AI-жүйелер, Telegram-боттар және дайын Auto-Tender платформасы.",
      en: "AI document scanners, automated Telegram bots, and our live Auto-Tender sourcing terminal.",
      ru: "ИИ-проверка спецификаций за секунды, Telegram-боты и готовая платформа Auto-Tender.",
    },
    resultTag: {
      kk: "РНУ-дан қорғау & AI",
      en: "AI Speed & Risk Shield",
      ru: "Защита от РНУ и ИИ",
    },
    href: "/projects/auto-tender",
  },
  {
    id: "schools-edtech",
    pain: {
      kk: "Жеке мектеп & оқу орталығы",
      en: "Private schools & prep centers",
      ru: "Частные школы и учебные центры",
    },
    solution: {
      kk: "AI дәптер тексеру (OmniCheck), жеңіл смарт-тақта (OpenNote), оқушы/кадр базасы және олимпиадалар.",
      en: "AI homework grading (OmniCheck), 2.3 MB smartboard suite (OpenNote), SIS, and Olympiad engines.",
      ru: "ИИ-проверка тетрадей (OmniCheck), легкие доски (OpenNote), база учеников и олимпиады.",
    },
    resultTag: {
      kk: "8 кампуста тексерілген",
      en: "Proven across 8 campuses",
      ru: "Проверено на 8 кампусах",
    },
    href: "/projects/omnicheck",
  },
  {
    id: "branches-it",
    pain: {
      kk: "Филиалдар желісі & IT-ақаулар",
      en: "Multi-branch networks & downtime",
      ru: "Сеть филиалов и сбои ИТ",
    },
    solution: {
      kk: "Барлық кеңселерді бір қорғалған желіге қосып, 24/7 тоқтаусыз бақылау мен бэкап орнатамыз.",
      en: "Connect all offices over a secure encrypted network with 24/7 monitoring and ransomware-proof backups.",
      ru: "Объединяем офисы в защищенную сеть с контролем 24/7 и неуязвимыми ночными бэкапами.",
    },
    resultTag: {
      kk: "24/7 бақылау & қорғаныс",
      en: "24/7 Uptime & Security",
      ru: "Контроль 24/7 и защита",
    },
    href: "/infrastructure",
  },
];

export const WORK_STEPS: {
  step: string;
  title: LocalizedText;
  desc: LocalizedText;
}[] = [
  {
    step: "01",
    title: {
      kk: "15-мин тегін талдау",
      en: "Free 15-Min Audit",
      ru: "Бесплатный разбор (15 мин)",
    },
    desc: {
      kk: "WhatsApp не Zoom арқылы басты шығын мен қол еңбегін анықтаймыз.",
      en: "We pinpoint your biggest manual bottlenecks and IT costs on a quick call.",
      ru: "В WhatsApp или Zoom находим главные потери времени и ручной труд.",
    },
  },
  {
    step: "02",
    title: {
      kk: "Нақты баға мен мерзім",
      en: "Clear Scope & Fixed Price",
      ru: "Точная смета и срок",
    },
    desc: {
      kk: "Артық функциясыз, нақты мерзім (1–4 апта) және ЖК «NIAZ» ресми шарты.",
      en: "No bloat — fixed timeline (1–4 weeks), clear ROI, and official contract.",
      ru: "Без лишних функций — четкий срок (1–4 недели) и официальный договор (ЭСФ/АВР).",
    },
  },
  {
    step: "03",
    title: {
      kk: "Іске қосу & үйрету",
      en: "Launch & Team Training",
      ru: "Запуск и обучение",
    },
    desc: {
      kk: "Дайын жүйені қосып, командаңызды үйретіп, техникалық қолдау береміз.",
      en: "We deploy the live system, train your staff, and provide ongoing support.",
      ru: "Запускаем систему в работу, обучаем сотрудников и обеспечиваем поддержку.",
    },
  },
];

export const IMPACT_METRICS: {
  icon: string;
  value: LocalizedText;
  title: LocalizedText;
  detail: LocalizedText;
}[] = [
  {
    icon: "building",
    value: {
      kk: "3 Live SaaS",
      en: "3 Live SaaS",
      ru: "3 Live SaaS",
    },
    title: {
      kk: "Коммерциялық өнімдер",
      en: "Commercial Products",
      ru: "Коммерческие продукты",
    },
    detail: {
      kk: "Auto-Tender · OmniCheck · OpenNote",
      en: "Auto-Tender · OmniCheck · OpenNote",
      ru: "Auto-Tender · OmniCheck · OpenNote",
    },
  },
  {
    icon: "users",
    value: {
      kk: "8 Юнит",
      en: "8 Units",
      ru: "8 Юнитов",
    },
    title: {
      kk: "3,500+ белсенді қолданушы",
      en: "3,500+ Active Users",
      ru: "3 500+ активных юзеров",
    },
    detail: {
      kk: "Core SIS SSOT · 582 IAM · 1,200 req/s",
      en: "Core SIS SSOT · 582 IAM · 1,200 req/s",
      ru: "Core SIS SSOT · 582 IAM · 1 200 req/s",
    },
  },
  {
    icon: "cloud",
    value: {
      kk: "1.1–2.3 MB",
      en: "1.1–2.3 MB",
      ru: "1.1–2.3 МБ",
    },
    title: {
      kk: "Rust & 41x жылдамдық",
      en: "Rust & 41x Speedup",
      ru: "Rust и ускорение 41x",
    },
    detail: {
      kk: "Factura 1.1 MB · OpenNote 2.3 MB · 23.6ms NOC",
      en: "Factura 1.1 MB · OpenNote 2.3 MB · 23.6ms NOC",
      ru: "Factura 1.1 МБ · OpenNote 2.3 МБ · 23.6 мс NOC",
    },
  },
  {
    icon: "globe",
    value: {
      kk: "100 TB+",
      en: "100 TB+",
      ru: "100 ТБ+",
    },
    title: {
      kk: "SD-WAN, Proxmox & OMR",
      en: "SD-WAN, Proxmox & OMR",
      ru: "SD-WAN, Proxmox и OMR",
    },
    detail: {
      kk: "Proxmox 9.2 · 5-Layer DMZ · 6,000/hr OMR",
      en: "Proxmox 9.2 · 5-Layer DMZ · 6,000/hr OMR",
      ru: "Proxmox 9.2 · 5-Layer DMZ · 6 000/ч OMR",
    },
  },
];

export const STRATEGIC_BLOCKS: {
  id: ProjectBlockId;
  badge: LocalizedText;
  title: LocalizedText;
  subtitle: LocalizedText;
  description: LocalizedText;
}[] = [
  {
    id: "ai-saas",
    badge: {
      kk: "AI & Rust",
      en: "AI & Rust",
      ru: "AI и Rust",
    },
    title: {
      kk: "Коммерциялық AI SaaS & Rust",
      en: "Commercial AI SaaS & Rust",
      ru: "Коммерческие AI SaaS и Rust",
    },
    subtitle: {
      kk: "Auto-Tender, OmniCheck v2, OpenNote & UnlockBoard",
      en: "Auto-Tender, OmniCheck v2, OpenNote & UnlockBoard",
      ru: "Auto-Tender, OmniCheck v2, OpenNote и UnlockBoard",
    },
    description: {
      kk: "Тірі GovTech және EdTech AI платформалары мен 2.3 МБ Rust смарт-тақта / Ed25519 MDM жүйелері.",
      en: "Live GovTech & EdTech AI platforms plus ultra-lightweight Rust smartboard & Ed25519 MDM software.",
      ru: "Живые платформы GovTech и EdTech AI, а также сверхлегкие Rust-системы для смарт-досок и MDM.",
    },
  },
  {
    id: "edtech-enterprise",
    badge: {
      kk: "K-12 OS",
      en: "K-12 OS",
      ru: "K-12 ОС",
    },
    title: {
      kk: "Бірыңғай Мектеп ОС & Олимпиадалар",
      en: "Unified K-12 OS & Competitions",
      ru: "Единая школьная ОС и Олимпиады",
    },
    subtitle: {
      kk: "Core SIS, LuminaMath, Infomatrix, HR/IAM, GM-App, SSP, CMS & Media OS",
      en: "Core SIS, LuminaMath, Infomatrix, HR/IAM, GM-App, SSP, CMS & Media OS",
      ru: "Core SIS, LuminaMath, Infomatrix, HR/IAM, GM-App, SSP, CMS и Media OS",
    },
    description: {
      kk: "100% DB-First PostgreSQL 16 ядросы және 8 бөлімшенің олимпиада, кадр, қабылдау және медиа платформалары.",
      en: "100% DB-First PostgreSQL 16 core powering national Olympiads, HR/IAM, Admissions MIS, Web CMS, and Media OS.",
      ru: "100% DB-First ядро PostgreSQL 16 и связанные платформы олимпиад, кадров, приема, сайта и медиа.",
    },
  },
  {
    id: "infra-devops",
    badge: {
      kk: "Infra & OMR",
      en: "Infra & OMR",
      ru: "Infra и OMR",
    },
    title: {
      kk: "SD-WAN, Smart TV & OMR Hardware",
      en: "SD-WAN, Smart TV & OMR Hardware",
      ru: "SD-WAN, Smart TV и OMR Hardware",
    },
    subtitle: {
      kk: "Proxmox 9.2, WireGuard SD-WAN, CampusCast TV & Sekonic SR-6000 OMR",
      en: "Proxmox 9.2, WireGuard SD-WAN, CampusCast TV & Sekonic SR-6000 OMR",
      ru: "Proxmox 9.2, WireGuard SD-WAN, CampusCast TV и Sekonic SR-6000 OMR",
    },
    description: {
      kk: "8 нүктелі WireGuard SD-WAN, 12–13 МБ RAM NOC/TV серверлері және Sekonic SR-6000 аппаратуралық OMR бұлты.",
      en: "8-site WireGuard SD-WAN, 12–13 MB RAM NOC/TV daemons, and .NET 8 USB hardware-to-cloud OMR scanning.",
      ru: "8 узлов WireGuard SD-WAN, 12–13 МБ RAM серверы NOC/TV и аппаратно-облачный OMR для Sekonic SR-6000.",
    },
  },
  {
    id: "erp-consumer",
    badge: {
      kk: "FinTech & OS",
      en: "FinTech & OS",
      ru: "FinTech и ОС",
    },
    title: {
      kk: "Rust FinTech, 1C ERP & Family OS",
      en: "Rust FinTech, 1C ERP & Family OS",
      ru: "Rust FinTech, 1С ERP и Family OS",
    },
    subtitle: {
      kk: "Factura B2B (Rust 1.1 MB), «Береке» 5-Tab Family OS & 1C Linux",
      en: "Factura B2B (Rust 1.1 MB), “Bereke” 5-Tab Family OS & 1C Linux",
      ru: "Factura B2B (Rust 1.1 МБ), «Береке» Family OS и 1С Linux",
    },
    description: {
      kk: "1.1 МБ Rust B2B шот төлеу порталы, 5-модульді отбасылық PWA және Linux + Postgres Pro 1C кластері.",
      en: "1.1 MB Rust accounts payable portal, 5-tab offline-first Family OS PWA, and 64-bit Linux 1C + Postgres Pro cluster.",
      ru: "1.1 МБ Rust-портал B2B-счетов, 5-табное семейное PWA и серверный кластер 1С 8.3 + Postgres Pro на Linux.",
    },
  },
];
