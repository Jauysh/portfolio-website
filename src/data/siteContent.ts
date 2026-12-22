import { LocalizedText, ProjectBlockId } from "./types";

export const HERO_CONTENT = {
  badge: {
    kk: "Product Studio & Principal Architecture",
    en: "Product Studio & Principal Architecture",
    ru: "Product Studio & Principal Architecture",
  },
  roleTitle: {
    kk: "AI SaaS, Rust Systems & Infrastructure Architect",
    en: "AI SaaS, Rust Systems & Infrastructure Architect",
    ru: "AI SaaS, Rust Systems и IT-Архитектор",
  },
  name: {
    kk: "Азамат Жауыш",
    en: "Azamat Jauysh",
    ru: "Азамат Жауыш",
  },
  headline: {
    kk: "Коммерциялық AI SaaS, Rust жүйелері және 8-кампустық цифрлық экожүйелер",
    en: "Commercial AI SaaS, Rust Systems & 8-Campus Digital Ecosystems",
    ru: "Коммерческие AI SaaS, Rust-системы и экосистемы 8 кампусов",
  },
  subHeadline: {
    kk: "GovTech пен EdTech AI платформаларын, 2.3 МБ Rust смарт-тақта және қаржы жүйелерін, OMR аппаратуралық көпірін және SD-WAN / Proxmox бұлтын End-to-End жобалаймын.",
    en: "End-to-end architect of live GovTech & EdTech AI SaaS, 2.3 MB Rust desktop/MDM systems, hardware-to-cloud OMR, and 8-unit SD-WAN / Proxmox infrastructure.",
    ru: "End-to-End разработка живых платформ GovTech и EdTech AI, сверхлегких Rust-систем (1.1–2.3 МБ), аппаратного OMR и инфраструктуры SD-WAN / Proxmox.",
  },
  primaryCta: {
    kk: "Барлық 18 жүйе каталогы",
    en: "Explore All 18 Systems",
    ru: "Каталог из 18 систем",
  },
  secondaryCta: {
    kk: "B2B Демо сұрау",
    en: "Request B2B Demo",
    ru: "Запросить B2B-демо",
  },
  cvCta: {
    kk: "CV (1-бет PDF)",
    en: "CV (1-Page PDF)",
    ru: "CV (1 стр. PDF)",
  },
};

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
