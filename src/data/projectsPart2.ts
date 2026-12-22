import { ProjectItem } from "./types";

export const PROJECTS_PART_2: ProjectItem[] = [
  {
    id: "ssp",
    slug: "ssp",
    block: "edtech-enterprise",
    featured: false,
    b2bReady: true,
    title: {
      kk: "SSP — Real-Time Transactional Elective Selection Engine",
      en: "SSP — Real-Time Transactional Elective Selection Engine",
      ru: "SSP — Транзакционный движок выбора элективных предметов",
    },
    subtitle: {
      kk: "Next.js 16 + Socket.IO · CT 107 (?schema=ssp) · PostgreSQL Serializable",
      en: "Next.js 16 + Socket.IO · CT 107 (?schema=ssp) · PostgreSQL Serializable",
      ru: "Next.js 16 + Socket.IO · CT 107 (?schema=ssp) · PostgreSQL Serializable",
    },
    domainOrPort: {
      kk: "Proxmox CT 106/107 · Socket.IO",
      en: "Proxmox CT 106/107 · Socket.IO",
      ru: "Proxmox CT 106/107 · Socket.IO",
    },
    statusBadge: {
      kk: "0% Overbooking · Real-Time WebSockets",
      en: "0% Overbooking · Real-Time WebSockets",
      ru: "0% овербукинга · Real-Time WebSockets",
    },
    b2bValue: {
      kk: "Жүздеген оқушы таңдау пәндеріне бір секундта жазылғанда орын лимитінен асып кетуді (overbooking) 100% болдырмайтын транзакциялық жүйе.",
      en: "Eliminates seat overbooking when hundreds of students compete for capped electives while automating lab capacity and teacher tariffs.",
      ru: "На 100% исключает превышение лимитов мест при одновременной записи старшеклассников и автоматизирует тарификацию.",
    },
    summary: {
      kk: "7–12 сыныптардың бейіндік ережелерін (`REAL/UMANIST`, `GPA ≥ 8.0`) тексеретін, `CT 107` оқшауланған `?schema=ssp` схемасында PostgreSQL Serializable + Socket.IO арқылы квота бөлетін жүйе.",
      en: "Next.js 16 + Socket.IO platform on isolated `CT 107` PostgreSQL (`?schema=ssp`) enforcing multi-track academic rules with `Serializable` seat locking.",
      ru: "Платформа Next.js 16 + Socket.IO на изолированной схеме `CT 107` (`?schema=ssp`), обеспечивающая академические правила и `Serializable`-блокировки квот.",
    },
    challenge: {
      kk: "Бір секундта түсетін жүздеген сұраныс қарапайым веб-формаларда орын лимитін бұзып, зертхана сыйымдылығы мен пререквизиттерді есептей алмайды.",
      en: "Simultaneous enrollment surges cause race-condition overbooking in standard web forms and fail to enforce track prerequisites.",
      ru: "Пиковая гонка запросов в обычных формах допускает овербукинг и нарушает квоты профильных лабораторий.",
    },
    solution: {
      kk: "Кастомды Node.js + Socket.IO сервері мен Prisma `Serializable` транзакциясы орталық `CT 107` базасындағы жеке `ssp` схемасына және `/api/v1/ssp/sync` шлюзіне қосылды.",
      en: "Built a custom Node.js + Socket.IO server over Next.js 16 and Prisma `Serializable` transactions backed by `CT 107` (`?schema=ssp`) and `/api/v1/ssp/sync`.",
      ru: "Разработан сервер Node.js + Socket.IO поверх Next.js 16 с транзакциями `Serializable`, отдельной схемой `?schema=ssp` на `CT 107` и API-синхронизацией.",
    },
    outcome: {
      kk: "Пик жүктемеде орын асып кету `0%`-ға түсті, квоталар барлық браузерде нақты уақытта жаңарады, ал 3 кезеңдік оқу жоспары толық цифрланды.",
      en: "Zero seat overbooking under concurrent load, live browser-wide quota bars, and full 3-stage survey → tariff → enrollment execution.",
      ru: "0% овербукинга под пиковой нагрузкой, живые счетчики мест без перезагрузки и полная автоматизация 3 этапов планирования.",
    },
    highlights: {
      kk: [
        "PostgreSQL Serializable Isolation: ДҚБЖ деңгейінде параллель сұраныстар қақтығысын 100% бұғаттау.",
        "CT 107 Schema Isolation (?schema=ssp): Жеке БД серверін көтермей орталық ядромен API синхронизациясы.",
        "3-Stage Academic Engine: Сұраныс анкетасы → Мұғалім сағаты мен зертхана → Тірі квотамен жазылу.",
        "Socket.IO v4.8 Live Quotas: Бос орындарды миллисекундта барлық оқушы экранына тарату.",
      ],
      en: [
        "PostgreSQL Serializable Isolation: Database-enforced protection against concurrent seat race conditions.",
        "CT 107 Schema Isolation (?schema=ssp): Shares master PostgreSQL 16 cleanly with `/api/v1/ssp/sync`.",
        "3-Stage Academic Workflow: Demand Survey → Teacher Tariff & Lab Plan → Live Capped Enrollment.",
        "Socket.IO v4.8 Live Broadcast: Pushes instant seat availability to every connected student.",
      ],
      ru: [
        "Изоляция PostgreSQL Serializable: Железная защита от гонки запросов и овербукинга на уровне СУБД.",
        "Изолированная схема CT 107 (?schema=ssp): Работа без отдельного сервера БД с синхронизацией API.",
        "3-этапный учебный цикл: Сбор спроса → Тарификация и лаборатории → Финальная запись по квотам.",
        "Живые квоты Socket.IO v4.8: Мгновенное обновление остатка мест у всех пользователей онлайн.",
      ],
    },
    architectureFlow: [
      "Student Browser (React 19 + SWR)",
      "Custom Node.js + Socket.IO Server",
      "Track & GPA Rule Validator",
      "Prisma Serializable Transaction",
      "CT 107 PostgreSQL (?schema=ssp)",
      "WebSocket Live Quota Broadcast",
    ],
    techStack: [
      "Next.js 16",
      "React 19",
      "TypeScript",
      "Socket.IO v4.8",
      "PostgreSQL 16 (CT 107)",
      "Prisma (Serializable)",
      "Tailwind CSS v4",
      "jose JWT",
    ],
    metrics: [
      {
        value: "0%",
        label: { kk: "Квота асып кетуі", en: "Seat Overbooking", ru: "Овербукинг мест" },
      },
      {
        value: { kk: "3 Кезең", en: "3 Stages", ru: "3 Этапа" },
        label: { kk: "Сұраныс · Тариф · Квота", en: "Survey · Tariff · Quota", ru: "Спрос · Тариф · Квоты" },
      },
      {
        value: "Real-Time",
        label: { kk: "Socket.IO синхрондау", en: "Socket.IO Live Sync", ru: "Живые квоты" },
      },
      {
        value: "7–12",
        label: { kk: "Сыныптар & Профильдер", en: "Grades & Tracks", ru: "Классы и профили" },
      },
    ],
  },
  {
    id: "corporate-web-cms",
    slug: "corporate-web-cms",
    block: "edtech-enterprise",
    featured: false,
    b2bReady: true,
    title: {
      kk: "Multi-Campus Corporate Portal, CMS & 3D-Secure Tuition Gateway",
      en: "Multi-Campus Corporate Portal, CMS & 3D-Secure Tuition Gateway",
      ru: "Корпоративный портал сети кампусов, CMS и 3D-Secure эквайринг",
    },
    subtitle: {
      kk: "100% DB-First SSOT · 30 Маршрут · Hybrid Next.js + PHP 8.4 · 3D-Secure",
      en: "100% DB-First SSOT · 30 Routes · Hybrid Next.js + PHP 8.4 · 3D-Secure",
      ru: "100% DB-First SSOT · 30 маршрутов · Гибрид Next.js + PHP 8.4 · 3D-Secure",
    },
    domainOrPort: {
      kk: "Hybrid SSG + PHP 8.4 Bridge",
      en: "Hybrid SSG + PHP 8.4 Bridge",
      ru: "Гибрид SSG + PHP 8.4 Bridge",
    },
    statusBadge: {
      kk: "100% DB-First · 3D-Secure",
      en: "100% DB-First · 3D-Secure",
      ru: "100% DB-First · 3D-Secure",
    },
    b2bValue: {
      kk: "4.1 ГБ ауыр WordPress-ті лездік Next.js порталына көшіріп, банк картасымен (3D-Secure) оқу ақысын қабылдауды және AI-іздеу (GEO) көрінісін береді.",
      en: "Replaces bloated WordPress sites with a sub-50ms 30-route Next.js + PHP 8.4 CMS, live 3D-Secure tuition acquiring, and AI-search (GEO) visibility.",
      ru: "Заменяет тяжелый WordPress мгновенным 30-маршрутным порталом Next.js + PHP 8.4 CMS с эквайрингом 3D-Secure и GEO-оптимизацией.",
    },
    summary: {
      kk: "4.1 ГБ WordPress орнына жасалған 3 тілдегі 30 маршруттық `100% DB-First SSOT` порталы: 3D-Secure төлем, 4-транш калькуляторы, CT 107 тірі API витринасы және 2,773 GDPR түлектер базасы.",
      en: "Trilingual 30-route `100% DB-First` Next.js SSG + PHP 8.4 CMS replacing a 4.1 GB WordPress monolith, with 3D-Secure payments, 4-tranche calculator, live CT 107 APIs, and 2,773 GDPR alumni.",
      ru: "Трехъязычный 30-маршрутный портал `100% DB-First` (Next.js SSG + PHP 8.4 CMS) вместо 4.1 ГБ WordPress: эквайринг 3D-Secure, калькулятор, живые API CT 107 и 2 773 выпускника GDPR.",
    },
    challenge: {
      kk: "4.1 ГБ ескі WordPress баяу ашылып, плагин осалдықтарына ұшырады, ал мыңдаған түлек деректерінде SQL деңгейіндегі GDPR сүзгісі болмады.",
      en: "Legacy WordPress bloated to 4.1 GB with slow mobile loads, plugin risks, and no SQL-level GDPR data minimization.",
      ru: "Старый WordPress разросся до 4.1 ГБ с медленной загрузкой, уязвимостями плагинов и без SQL-фильтрации GDPR.",
    },
    solution: {
      kk: "Next.js SSG + қорғалған PHP 8.4 CMS Bridge біріктірілді; барлық мұғалім мен олимпиада жүлдегерлері статикалық файлсыз тікелей `CT 107` SSOT API-ден тартылады, 15 өрісті 3D-Secure эквайрингі мен `llms.txt` сақталды.",
      en: "Paired 30-route Next.js SSG with a hardened PHP 8.4 CMS Bridge, eliminated static fallbacks via live `CT 107` SSOT APIs, preserved 15-field bank 3D-Secure signing, and added Gmail OAuth2 + `llms.txt`.",
      ru: "Связка 30 маршрутов Next.js SSG и PHP 8.4 CMS Bridge: убраны статические списки в пользу живых API `CT 107`, сохранен 15-польный шлюз 3D-Secure и добавлены Gmail OAuth2 + `llms.txt`.",
    },
    outcome: {
      kk: "30 маршрут <50 мс жылдамдықпен ашылады, 2,773 түлектің жеке байланысы SQL деңгейінде 100% қиылады, ал ата-аналар оқу ақысын 24/7 онлайн төлейді.",
      en: "Sub-50ms loads across 30 routes, zero PII leakage across 2,773 alumni (with 1-click Art. 17 Opt-Out), and 24/7 online tuition payments.",
      ru: "Загрузка <50 мс на 30 маршрутах, 0 утечек по 2 773 выпускникам (+ удаление по ст. 17 GDPR) и круглосуточная онлайн-оплата.",
    },
    highlights: {
      kk: [
        "100% DB-First SSOT: Мұғалімдер мен 1996–2026 чемпиондарды статикасыз тікелей CT 107 API-ден көрсету.",
        "3D-Secure & 4-Tranche Calculator: Жеңілдіктер есебі, PDF смета және банк картасымен тікелей төлем.",
        "GDPR Alumni (2,773 түлек): Жеке телефон/email-ді SQL-де қию және 1 басумен Art. 17 Opt-Out.",
        "GEO / AEO (llms.txt) & Gmail OAuth2: ЖИ-іздеу паспорты және SMTP-сыз өтінім жеткізу.",
      ],
      en: [
        "100% DB-First SSOT: Zero static fallback lists — live faculty & Olympiad feeds pulled from CT 107 API.",
        "3D-Secure & 4-Tranche Calculator: Computes discounts, exports PDF quotes, and processes live card payments.",
        "GDPR Alumni Directory (2,773): SQL-layer PII stripping with 1-click GDPR Art. 17 removal.",
        "GEO / AEO (llms.txt) & Gmail OAuth2: Structured AI-search manifests and HTTPS lead delivery.",
      ],
      ru: [
        "100% DB-First SSOT: Никаких статических списков — живые витрины педагогов и призеров из API CT 107.",
        "3D-Secure и калькулятор 4 траншей: Расчет скидок, PDF-смета и прямая оплата картой.",
        "Выпускники по GDPR (2 773): Отсечение личных контактов в SQL и удаление по ст. 17 в 1 клик.",
        "GEO / AEO (llms.txt) и Gmail OAuth2: Паспорт для ИИ-поиска и доставка заявок по HTTPS.",
      ],
    },
    architectureFlow: [
      "Next.js SSG (30 Routes · RO / EN / RU)",
      "Hardened PHP 8.4 CMS Bridge",
      "Bank 3D-Secure Gateway (RSA/MAC)",
      "Live CT 107 SSOT Faculty & Olympiad APIs",
      "MySQL Alumni Store (SQL PII Stripping)",
      "Gmail HTTPS OAuth2 + llms.txt GEO",
    ],
    techStack: [
      "Next.js (SSG + Hybrid)",
      "TypeScript",
      "PHP 8.4 CMS Bridge",
      "MySQL & CT 107 API",
      "3D-Secure Acquiring",
      "Gmail OAuth2 API",
      "GEO/AEO (llms.txt)",
      "Tailwind CSS",
    ],
    metrics: [
      {
        value: "30 / 30",
        label: { kk: "Маршрут 3 тілде", en: "Trilingual Routes", ru: "Маршрутов (3 яз.)" },
      },
      {
        value: "2,773",
        label: { kk: "GDPR түлектер базасы", en: "GDPR Alumni Profiles", ru: "Выпускников GDPR" },
      },
      {
        value: "3D-Secure",
        label: { kk: "Онлайн оқу эквайрингі", en: "Live Card Acquiring", ru: "Онлайн-эквайринг" },
      },
      {
        value: "4.1GB→SSG",
        label: { kk: "WordPress миграциясы", en: "WP → Instant SSG", ru: "Миграция с WP" },
      },
    ],
  },
  {
    id: "media-os",
    slug: "media-os",
    block: "edtech-enterprise",
    featured: false,
    b2bReady: true,
    title: {
      kk: "Enterprise Media OS v2.2 — Zero-SQLite 5-Agent AI Marketing Hub",
      en: "Enterprise Media OS v2.2 — Zero-SQLite 5-Agent AI Marketing Hub",
      ru: "Enterprise Media OS v2.2 — Zero-SQLite 5-агентный ИИ-маркетинг",
    },
    subtitle: {
      kk: "29 Арна · 5-Агенттік AI Pipeline · Zero-Password & Zero-SQLite · Alumni PR",
      en: "29 Channels · 5-Agent AI Pipeline · Zero-Password & Zero-SQLite · Alumni PR",
      ru: "29 каналов · 5 ИИ-агентов · Zero-Password и Zero-SQLite · Alumni PR",
    },
    domainOrPort: {
      kk: "Proxmox CT 106 · 29 Цифрлық Арна",
      en: "Proxmox CT 106 · 29 Digital Channels",
      ru: "Proxmox CT 106 · 29 цифровых каналов",
    },
    statusBadge: {
      kk: "Production v2.2 · Zero-SQLite",
      en: "Production v2.2 · Zero-SQLite",
      ru: "Production v2.2 · Zero-SQLite",
    },
    b2bValue: {
      kk: "29 әлеуметтік аккаунттың құпиясөзін таратпай (Zero-Password), 5 ЖИ-агент арқылы контент, видео субтитр және лид-воронканы бір терезеден басқарады.",
      en: "Governs 29+ social channels without password sharing, automating 5-agent copywriting, photo/video SRT prep, GDPR consent, and lead conversion.",
      ru: "Управляет 29+ каналами без раздачи паролей: 5 ИИ-агентов, фото/видео SRT, контроль GDPR и воронка лидов.",
    },
    summary: {
      kk: "7 филиал мен HQ-дің 29 арнасын біріктіретін `v2.2 Zero-SQLite` таза JS медиа-студиясы: 5-агенттік AI конвейер, 4→3 тілдік авто-аударма, Alumni PR бағыттауы және Lead CRM.",
      en: "Clean-slate `v2.2 Zero-SQLite` JS studio on CT 106 unifying 29 channels with a 5-Agent AI pipeline, 4→3 locale translation, Alumni PR routing, SRT subtitles, and Lead CRM.",
      ru: "Легкая студия `v2.2 Zero-SQLite` на CT 106 для 29 каналов: конвейер 5 ИИ-агентов, перевод 4→3 языка, маршрутизация Alumni PR, субтитры SRT и Lead CRM.",
    },
    challenge: {
      kk: "29 аккаунттың құпиясөздерін тарату қауіпсіздік тәуекелін, дизайн ала-құлалығын және балалар фотосы бойынша GDPR қателерін тудырды.",
      en: "Credential sharing across 29 branch accounts caused security exposure, inconsistent visuals, post overlap, and minor photo GDPR risks.",
      ru: "Раздача паролей от 29 аккаунтов создавала риски утечек, разнобой визуала и нарушения GDPR по фото детей.",
    },
    solution: {
      kk: "Ауыр прототип нативті C++ тәуелділіксіз, локалды SQLite-сыз таза Linear-стильді `v2.2` студиясына қайта құрастырылып, `CT 107` ядросына, Google SSO-ға, 5-агенттік AI-ға және Alumni PR маршрутына қосылды.",
      en: "Rebuilt as a native-dependency-free, Zero-SQLite `v2.2` studio on CT 106 backed by CT 107 & Google SSO, with a 5-Agent AI pipeline, Canvas poster & SRT studio, Ad Spy, and Alumni PR routing.",
      ru: "Пересобрана в легкую Zero-SQLite студию `v2.2` на CT 106 с Google SSO, 5 ИИ-агентами, студией Canvas/SRT, Ad Spy и маршрутизацией Alumni PR.",
    },
    outcome: {
      kk: "29 арна Zero-Password режиміне көшті, 100% GDPR бақылауы орнады, ал әлеуметтік желі сұраныстары мен түлектер жаңалықтары автоматты бағытталады.",
      en: "Secured 29 channels under Zero-Password governance with 100% minor GDPR checks, zero post cannibalization, and direct admissions lead routing.",
      ru: "Все 29 каналов работают без передачи паролей со 100% контролем GDPR и прямой передачей лидов в приемную комиссию.",
    },
    highlights: {
      kk: [
        "v2.2 Zero-SQLite & Zero-Password: Нативті C++ тәуелділіксіз жеңіл standalone студия және құпиясөзсіз 29 арна.",
        "5-Agent AI Pipeline: Этикалық аудит, IG/FB/LinkedIn/YT бейімдеу және 4 ішкі → 3 сыртқы тілге аудару.",
        "Visual, SRT & Alumni PR: Canvas постер, 1-басу фото жақсарту, видео SRT субтитрлері және /alumni авто-маршруты.",
        "Ad Spy & Social-to-Lead CRM: Бәсекелес жарнамасын бақылау және квотаға байланған лид-воронка.",
      ],
      en: [
        "v2.2 Zero-SQLite & Zero-Password: Lean standalone JS studio governing 29 channels without credential sharing.",
        "5-Agent AI Pipeline: Ethical audit, platform-native IG/FB/LinkedIn/YT copy, and 4→3 locale translation.",
        "Canvas, SRT & Alumni PR: 1-click photo enhance, poster generator, AI video SRT subtitles, and Alumni routing.",
        "Ad Spy & Social-to-Lead CRM: Competitor ad tracking and quota-triggered admissions lead capture.",
      ],
      ru: [
        "v2.2 Zero-SQLite и Zero-Password: Легкая standalone-студия без нативных зависимостей для 29 каналов.",
        "Конвейер 5 ИИ-агентов: Аудит этики, адаптация под IG/FB/LinkedIn/YT и перевод 4→3 языка.",
        "Студия Canvas, SRT и Alumni PR: Улучшение фото, постеры, ИИ-субтитры SRT и авто-маршрут /alumni.",
        "Ad Spy и Social-to-Lead CRM: Мониторинг конкурентов и конвертация обращений в лиды приема.",
      ],
    },
    architectureFlow: [
      "7 Branch Editors (Google SSO · CT 106)",
      "5-Agent AI Pipeline (Ethics · Copy · 4→3 Lang)",
      "Canvas Poster + Photo Enhance + SRT",
      "GDPR Consent + Alumni PR Router",
      "Ad Spy + Social-to-Lead CRM (29 Channels)",
    ],
    techStack: [
      "Next.js Standalone",
      "TypeScript",
      "Gemini 2.5 Flash Agents",
      "HTML5 Canvas Studio",
      "AI SRT Engine",
      "Meta & YouTube APIs",
      "Google SSO",
      "Proxmox LXC (CT 106)",
    ],
    metrics: [
      {
        value: { kk: "29 Арна", en: "29 Channels", ru: "29 Каналов" },
        label: { kk: "Zero-Password басқару", en: "Zero-Password Hub", ru: "Без раздачи паролей" },
      },
      {
        value: "5 Agents",
        label: { kk: "AI Маркетинг конвейері", en: "AI Marketing Pipeline", ru: "ИИ-конвейер" },
      },
      {
        value: "Zero-DB",
        label: { kk: "v2.2 Таза JS Standalone", en: "v2.2 Lean Standalone", ru: "v2.2 Без SQLite" },
      },
      {
        value: "Lead CRM",
        label: { kk: "Ad Spy & Alumni PR", en: "Ad Spy & Alumni PR", ru: "Ad Spy и Alumni PR" },
      },
    ],
  },
  {
    id: "smart-tv-signage",
    slug: "smart-tv-signage",
    block: "infra-devops",
    featured: true,
    b2bReady: true,
    title: {
      kk: "CampusCast TV — 7-Campus Smart TV Digital Signage Engine",
      en: "CampusCast TV — 7-Campus Smart TV Digital Signage Engine",
      ru: "CampusCast TV — Smart TV-вещание (Digital Signage) 7 кампусов",
    },
    subtitle: {
      kk: "Zero-Dep Python (~13 MB RAM) · HTTP 206 (5 GB) · ffmpeg .mov · TR/RO/RU/EN",
      en: "Zero-Dep Python (~13 MB RAM) · HTTP 206 (5 GB) · ffmpeg .mov · TR/RO/RU/EN",
      ru: "Zero-Dep Python (~13 МБ RAM) · HTTP 206 (5 ГБ) · ffmpeg .mov · TR/RO/RU/EN",
    },
    domainOrPort: {
      kk: "Proxmox CT 103 · ~13 MB RAM",
      en: "Proxmox CT 103 · ~13 MB RAM",
      ru: "Proxmox CT 103 · ~13 МБ RAM",
    },
    statusBadge: {
      kk: "7 Кампус · $0/TV · HTTP 206",
      en: "7 Campuses · $0/TV · HTTP 206",
      ru: "7 кампусов · $0/TV · HTTP 206",
    },
    b2bValue: {
      kk: "Флешкамен қолмен ролик ауыстыруды және қымбат экран жазылымдарын жойып, барлық филиалдағы Smart TV-ді бір 13 МБ RAM серверінен басқарады.",
      en: "Eliminates USB stick updates and per-screen SaaS fees across multi-branch campuses via a zero-dependency ~13 MB RAM broadcast server.",
      ru: "Убирает флешки и дорогую подписку за каждый телевизор благодаря легкому вещательному серверу (~13 МБ RAM).",
    },
    summary: {
      kk: "Сыртқы тәуелділіксіз жалғыз Python 3 сервері (`~13 MB RAM`, `CT 103`): HTTP 206 Range стриминг (`5 GB` дейін), `ffmpeg .mov` авто-транскодтау, Wi-Fi медиа оңтайландыру және 7 кампус эфирі (`TR/RO/RU/EN`).",
      en: "Zero-dependency single-file Python 3 signage daemon (`~13 MB RAM`, `CT 103`) featuring HTTP 206 Range streaming (up to `5 GB`), `ffmpeg .mov` auto-transcoding, sequential TV caching, and 4-language CMS (`TR/RO/RU/EN`).",
      ru: "Автономный однофайловый Python 3 сервер (`~13 МБ RAM`, `CT 103`): HTTP 206 Range стриминг (до `5 ГБ`), авто-транскод `ffmpeg .mov`, кэш для ТВ и админка на 4 языках (`TR/RO/RU/EN`).",
    },
    challenge: {
      kk: "7 кампустағы теледидарларды флешкамен жаңарту уақыт алды, iPhone `.mov` видеолары Smart TV браузерінде ашылмады, ал коммерциялық Signage сервистері әр экранға ай сайын төлем сұрады.",
      en: "Manual USB updates left stale screens, iPhone `.mov` uploads broke Smart TV browsers, and SaaS signage billed monthly per display.",
      ru: "Обновление ТВ флешками устаревало, iPhone `.mov` не играли в браузерах ТВ, а облачные сервисы требовали абонплату за каждый экран.",
    },
    solution: {
      kk: "`CT 103` ішінде сыртқы тәуелділіксіз Python `ThreadingHTTPServer` (`~13 MB RAM`) көтерілді: `HTTP 206 Range` стримингі (5 ГБ бөлшектеп жүктеу), Wi-Fi медиа авто-оптимизациясы + `ffmpeg .mov → MP4` транскодтау, кезекті TV кэші, бұрыштық веб-виджет және 310 атаулы күн базасы.",
      en: "Built a zero-dependency Python `ThreadingHTTPServer` on `CT 103` (`~13 MB RAM`) with `HTTP 206 Range` streaming (5 GB chunked uploads), Wi-Fi media auto-optimization + `ffmpeg .mov` transcoding, sequential TV cache, corner web widget, and 310-day calendar feed.",
      ru: "На `CT 103` запущен автономный Python `ThreadingHTTPServer` (~13 МБ RAM): `HTTP 206 Range` (загрузка до 5 ГБ), Wi-Fi оптимизация + `ffmpeg .mov → MP4`, последовательный кэш ТВ, угловой виджет и 310 памятных дат.",
    },
    outcome: {
      kk: "7 кампус экрандары 1 секундта жаңарады, `$0/TV` лицензия шығыны, әлсіз Wi-Fi-да да видео үзілмейді және 24/7 Live NOC бақылауында тұр.",
      en: "Sub-second updates across 7 campuses at `$0/TV`, stutter-free playback over campus Wi-Fi, and 24/7 Live NOC health monitoring.",
      ru: "Мгновенное обновление 7 кампусов при `$0/TV`, плавное воспроизведение по Wi-Fi и круглосуточный контроль Live NOC.",
    },
    highlights: {
      kk: [
        "Zero-Dependency Python (~13 MB RAM): Бөлек контейнер ашпай CT 103 ішінде HTTP 206 Range стриминг (5 GB дейін).",
        "Wi-Fi Optimization & ffmpeg .mov Transcode: Телефоннан жүктелген видеоларды Smart TV форматына автоматты бейімдеу.",
        "4-Language Admin CMS (TR/RO/RU/EN): Филиалдық RBAC, слайд мерзімі, бұрыштық виджет және 310 атаулы күн.",
        "WireGuard SD-WAN & $0/TV: Шексіз теледидар қосу және 24/7 Live NOC бақылауы.",
      ],
      en: [
        "Zero-Dependency Python (~13 MB RAM): Runs on CT 103 with HTTP 206 Range streaming and up to 5 GB chunked uploads.",
        "Wi-Fi Auto-Optimization & ffmpeg .mov Transcode: Converts phone uploads into stutter-free Smart TV streams automatically.",
        "4-Language CMS (TR/RO/RU/EN): Branch RBAC, slide expiry, corner web widget, and 310 auto-scheduled milestones.",
        "WireGuard SD-WAN & $0/TV: Unlimited displays over TLS kiosk mode monitored 24/7 by Live NOC.",
      ],
      ru: [
        "Zero-Dependency Python (~13 МБ RAM): Стриминг HTTP 206 Range на CT 103 с загрузкой файлов до 5 ГБ.",
        "Wi-Fi оптимизация и ffmpeg .mov: Авто-конвертация роликов с телефонов под браузеры Smart TV.",
        "CMS на 4 языках (TR/RO/RU/EN): Филиальный RBAC, сроки показа, угловой виджет и 310 дат.",
        "WireGuard SD-WAN и $0/TV: Неограниченное число экранов под 24/7 контролем Live NOC.",
      ],
    },
    architectureFlow: [
      "4-Lang Admin CMS (TR/RO/RU/EN · OAuth/LDAP)",
      "Zero-Dep Python Server (~13 MB · CT 103)",
      "ffmpeg .mov Transcode + Wi-Fi Optimizer",
      "HTTP 206 Range Stream + Sequential TV Cache",
      "Nginx TLS + WireGuard SD-WAN -> 7 Campuses",
    ],
    techStack: [
      "Python 3 (Zero-Dep)",
      "SQLite 3 (WAL)",
      "HTTP 206 Streaming",
      "ffmpeg Transcoder",
      "Nginx TLS & SD-WAN",
      "Proxmox LXC (CT 103)",
    ],
    metrics: [
      {
        value: "~13 MB",
        label: { kk: "Zero-Dep Python RAM", en: "Zero-Dep Python RAM", ru: "RAM (Zero-Dep Python)" },
      },
      {
        value: "5 GB",
        label: { kk: "HTTP 206 & ffmpeg .mov", en: "HTTP 206 & ffmpeg", ru: "HTTP 206 и ffmpeg" },
      },
      {
        value: "$0 / TV",
        label: { kk: "7 Кампус · Шексіз экран", en: "7 Campuses · Unlimited", ru: "7 кампусов · Без лимита" },
      },
      {
        value: "310",
        label: { kk: "Атаулы күн & 4 Тіл", en: "Milestones & 4 Langs", ru: "Дат и 4 языка" },
      },
    ],
  },
  {
    id: "omr-platform",
    slug: "omr-platform",
    block: "infra-devops",
    featured: true,
    b2bReady: true,
    title: {
      kk: "OMR Exam Platform — Hardware-Integrated Sekonic SR-6000 Cloud Suite",
      en: "OMR Exam Platform — Hardware-Integrated Sekonic SR-6000 Cloud Suite",
      ru: "OMR Exam Platform — Аппаратно-облачная система для сканеров Sekonic SR-6000",
    },
    subtitle: {
      kk: "Windows x86 .NET 8 USB Agent · FastAPI + PG 16 · 2-Plate CMYK PDF · 6,000 парақ/сағ",
      en: "Windows x86 .NET 8 USB Agent · FastAPI + PG 16 · 2-Plate CMYK PDF · 6,000 sheets/hr",
      ru: "Windows x86 .NET 8 USB-агент · FastAPI + PG 16 · 2-пластинный CMYK PDF · 6 000 л/ч",
    },
    domainOrPort: {
      kk: "Hardware USB Agent + Cloud FastAPI",
      en: "Hardware USB Agent + Cloud FastAPI",
      ru: "USB-агент + Облачный FastAPI",
    },
    statusBadge: {
      kk: "Hardware-to-Cloud · Sekonic SR-6000",
      en: "Hardware-to-Cloud · Sekonic SR-6000",
      ru: "Hardware-to-Cloud · Sekonic SR-6000",
    },
    b2bValue: {
      kk: "Ескі десктоптық OMR бағдарламаларын (DATASIS) заманауи веб-платформаға ауыстырып, оптикалық сканерден тікелей бұлтқа сағатына 6 000 бланк өңдейді.",
      en: "Replaces legacy desktop OMR software (DATASIS) with a hardware-connected cloud platform scanning 6,000 sheets/hour straight into live analytics.",
      ru: "Заменяет устаревший десктопный OMR (DATASIS) на облачную платформу с прямым USB-мостом на 6 000 бланков/час и живой аналитикой.",
    },
    summary: {
      kk: "Sekonic SR-6000 оптикалық сканеріне арналған Hardware-to-Cloud платформасы: Windows `x86` `.NET 8` USB-WebSocket агенті (`OMRAPI.dll`), `FastAPI + PostgreSQL 16`, 2-пластиналы CMYK баспа PDF генераторы және `React 19` порталы.",
      en: "Hardware-to-cloud OMR suite for Sekonic SR-6000 scanners combining a Windows `x86` `.NET 8` USB WebSocket bridge (`OMRAPI.dll`), `FastAPI + PostgreSQL 16`, Two-Plate CMYK PDF generator, and `React 19` portal.",
      ru: "Аппаратно-облачная OMR-платформа для Sekonic SR-6000: Windows `x86` `.NET 8` USB-мост (`OMRAPI.dll`), `FastAPI + PostgreSQL 16`, генератор CMYK PDF для типографии и портал `React 19`.",
    },
    challenge: {
      kk: "Ескі Windows-қа байланған DATASIS жүйесі онлайн аналитика бермейді, ал типографиялық бланкілерде қызыл LED сенсорына көрінбейтін дәл CMYK түс бөлуі (Drop-out Pink) мен 4.233 мм оптикалық қадам сақталуы шарт.",
      en: "Legacy DATASIS desktop tools lack cloud analytics and student portals, while industrial OMR sheets require strict 2-plate CMYK separation (`Drop-out Pink`) and `1/6 inch` optical pitch.",
      ru: "Старый DATASIS не дает онлайн-аналитики, а печать OMR-бланков требует строгого 2-пластинного CMYK (`Drop-out Pink`) и оптического шага `4.233 мм`.",
    },
    solution: {
      kk: "3-қабатты архитектура құрылды: ① 32-биттік `.NET 8` `SekonicBridge.exe` агенті (`OMRAPI.dll` → `ws://127.0.0.1:8765`, интернет өшкенде `offline_scans.jsonl` буфері), ② `Python 3.12 FastAPI + ReportLab` (100% Black белгілері + Drop-out Pink CMYK PDF, 1–10 шкала), ③ `React 19 + Vite` (`RO/RU/EN`) аналитика порталы.",
      en: "Engineered a 3-tier system: ① single-file `win-x86` `.NET 8` USB agent (`OMRAPI.dll` → WebSocket + `offline_scans.jsonl` buffer), ② `FastAPI + PostgreSQL 16 + ReportLab` (2-plate CMYK PDF generator & 1–10 grading), ③ `React 19 + Tailwind v4` (`RO/RU/EN`) analytics & student portal.",
      ru: "Построена 3-уровневая система: ① однофайловый `win-x86` `.NET 8` USB-агент (`OMRAPI.dll` → WebSocket + буфер `offline_scans.jsonl`), ② `FastAPI + PG 16 + ReportLab` (CMYK PDF и шкала 1–10), ③ портал `React 19` (`RO/RU/EN`).",
    },
    outcome: {
      kk: "Физикалық сканермен де, Linux WebSocket симуляторымен де толық тексерілген End-to-End OMR циклі (CMYK баспа → 6,000 парақ/сағ сканерлеу → Оқушы кабинеті мен Excel есебі) дайын.",
      en: "Delivered an end-to-end OMR lifecycle—from offset-ready CMYK PDFs to offline-resilient USB scanning, instant grading, and student score portals.",
      ru: "Реализован полный цикл OMR: от типографских CMYK-бланков до отказоустойчивого USB-сканирования, аналитики и кабинета ученика.",
    },
    highlights: {
      kk: [
        "Windows x86 .NET 8 USB Bridge: Sekonic OMRAPI.dll-ді WebSocket-ке жалғау және байланыс үзілгенде offline_scans.jsonl буферлеу.",
        "Two-Plate CMYK Offset PDF: 100% Black тайминг белгілері + қызыл LED-ке көрінбейтін Drop-out Pink (C0 M58 Y12 K0, 4.233 мм қадам).",
        "Linux Hardware Simulator: Физикалық сканерсіз бүкіл WebSocket сканерлеу ағынын тестілеу режимі.",
        "React 19 + FastAPI Portal: 1–10 бағалау шкаласы, OpenPyXL есептері және RO/RU/EN оқушы порталы.",
      ],
      en: [
        "Windows x86 .NET 8 USB Bridge: Streams `Sekonic OMRAPI.dll` over WebSockets with `offline_scans.jsonl` recovery.",
        "Two-Plate CMYK Offset PDF: 100% Black timing marks + red-LED-invisible Drop-out Pink (`1/6 inch` optical grid).",
        "Linux Hardware Simulator: Full WebSocket scanner simulator for dry-run CI and development without hardware.",
        "FastAPI + React 19 Portal: Automated 1–10 grading, item analytics, OpenPyXL exports, and RO/RU/EN student portal.",
      ],
      ru: [
        "USB-мост Windows x86 (.NET 8): Связь с `Sekonic OMRAPI.dll` по WebSocket и офлайн-буфер `offline_scans.jsonl`.",
        "2-пластинный CMYK PDF: Черные метки 100% K + невидимый красному LED `Drop-out Pink` (шаг `4.233 мм`).",
        "Симулятор сканера для Linux: Тестирование всего конвейера WebSocket без физического оборудования.",
        "Портал FastAPI + React 19: Шкала 1–10, аналитика заданий, экспорт OpenPyXL и кабинет на 3 языках.",
      ],
    },
    architectureFlow: [
      "ReportLab Two-Plate CMYK PDF Generator",
      "Sekonic SR-6000 Optical Scanner (USB)",
      "Windows x86 .NET 8 Bridge (OMRAPI.dll)",
      "Offline JSONL Buffer + WebSocket Stream",
      "FastAPI + PostgreSQL 16 Grading Engine",
      "React 19 Analytics & Student Portal",
    ],
    techStack: [
      ".NET 8 (win-x86 USB)",
      "Sekonic OMRAPI.dll",
      "Python 3.12 & FastAPI",
      "PostgreSQL 16",
      "ReportLab CMYK PDF",
      "React 19 & Vite",
      "TypeScript & Tailwind v4",
      "Docker Compose",
    ],
    metrics: [
      {
        value: "6,000/hr",
        label: { kk: "SR-6000 сканер жылдамдығы", en: "SR-6000 Scan Speed", ru: "Скорость SR-6000" },
      },
      {
        value: "2-Plate",
        label: { kk: "CMYK Drop-out Pink PDF", en: "CMYK Offset PDF Gen", ru: "CMYK PDF типография" },
      },
      {
        value: ".NET 8",
        label: { kk: "USB WebSocket + Offline", en: "USB Bridge + Offline", ru: "USB-мост и офлайн" },
      },
      {
        value: "3 Locales",
        label: { kk: "RO · RU · EN Портал", en: "RO · RU · EN Portal", ru: "Портал RO · RU · EN" },
      },
    ],
  },
  {
    id: "school-it-infra",
    slug: "school-it-infra",
    block: "infra-devops",
    featured: true,
    b2bReady: true,
    title: {
      kk: "Multi-Campus WireGuard SD-WAN, 5-Layer DMZ & 12MB RAM Live NOC",
      en: "Multi-Campus WireGuard SD-WAN, 5-Layer DMZ & 12MB RAM Live NOC",
      ru: "Сеть WireGuard SD-WAN 8 точек, 5-уровневая DMZ и 12 МБ RAM NOC",
    },
    subtitle: {
      kk: "Proxmox VE 9.2 · 8 SD-WAN Нүкте · 6× AdGuard DNS · 41x TTFB Helpdesk",
      en: "Proxmox VE 9.2 · 8 SD-WAN Sites · 6× AdGuard DNS · 41x Faster Helpdesk",
      ru: "Proxmox VE 9.2 · 8 узлов SD-WAN · 6× AdGuard DNS · TTFB в 41x быстрее",
    },
    domainOrPort: {
      kk: "Private SD-WAN · Proxmox VE 9.2",
      en: "Private SD-WAN · Proxmox VE 9.2",
      ru: "Приватная SD-WAN · Proxmox VE 9.2",
    },
    statusBadge: {
      kk: "8 SD-WAN Нүкте · 41x TTFB",
      en: "8 SD-WAN Sites · 41x Faster TTFB",
      ru: "8 узлов SD-WAN · 41x TTFB",
    },
    b2bValue: {
      kk: "Көп филиалды ұйымдарға арналған эталонды желі мен сервер архитектурасы: WireGuard SD-WAN, 5-қабатты DMZ, өшірілмейтін бэкаптар және 12 МБ RAM NOC/Helpdesk.",
      en: "Turnkey multi-branch infrastructure blueprint: MikroTik WireGuard SD-WAN, 5-layer DMZ, immutable backups, and 12 MB RAM Helpdesk/NOC replacing GLPI/Zabbix.",
      ru: "Эталонная инфраструктура филиальных сетей: MikroTik WireGuard SD-WAN, 5-уровневая DMZ, неизменяемые бэкапы и 12 МБ RAM Helpdesk/NOC.",
    },
    summary: {
      kk: "8 SD-WAN нүктесін (7 кампус + HQ, ~7 мс RTT, 65+ Wi-Fi 6, 6× AdGuard Split-Horizon DNS), Proxmox VE 9.2 (`CT 100–107` Rust/Python/Next.js) кластерін, Google SSO IT Репозиторийін және 100 TB Workspace-ті біріктіру.",
      en: "Unifies 8 SD-WAN sites (~7ms RTT, 65+ Wi-Fi 6 APs, 6× AdGuard Split-Horizon DNS), Proxmox VE 9.2 (`CT 100–107` hosting Rust/Python/Next.js), Google SSO IT Repo, and 100 TB Workspace.",
      ru: "Объединяет 8 узлов SD-WAN (~7 мс RTT, 65+ Wi-Fi 6, 6× AdGuard Split-Horizon DNS), кластер Proxmox VE 9.2 (`CT 100–107`), Google SSO IT-репозиторий и 100 ТБ Workspace.",
    },
    challenge: {
      kk: "Филиал желілерінде IP қиылысып, роутер бэкаптары қолмен жасалды, ал ауыр GLPI/Zabbix контейнерлері Proxmox дискісі мен жадын жеп, TTFB ~1 секундқа дейін баяулады.",
      en: "Distributed branches had overlapping subnets and manual backups, while heavy GLPI/Zabbix stacks starved Proxmox IOPS and RAM (~978 ms TTFB).",
      ru: "Пересечение подсетей, ручные бэкапы роутеров и тяжелые GLPI/Zabbix перегружали диски и память Proxmox (~978 мс TTFB).",
    },
    solution: {
      kk: "MikroTik CRS418 WireGuard SD-WAN, 6× филиалдық AdGuard Home Split-Horizon DNS, 12 МБ RAM Python/SQLite WAL Helpdesk & Live NOC v3.0, Google SSO Read-Only IT Repo, 5-деңгейлі DMZ, Ansible 02:00 DR және `chattr +i` бэкаптары енгізілді.",
      en: "Built MikroTik CRS418 WireGuard SD-WAN, 6× branch AdGuard Split-Horizon DNS, 12 MB RAM Python/SQLite WAL Helpdesk & Live NOC, Google SSO Read-Only IT Repo, 5-Layer DMZ, Ansible DR, and `chattr +i` vaults.",
      ru: "Построены MikroTik WireGuard SD-WAN, 6× AdGuard Split-Horizon DNS, 12 МБ RAM Python/SQLite WAL Helpdesk и NOC, Google SSO IT-репозиторий, 5-уровневая DMZ, Ansible DR и бэкапы `chattr +i`.",
    },
    outcome: {
      kk: "Helpdesk TTFB 41 есе (978 мс → 23.6 мс) жылдамдады, 8 нүкте ~7 мс RTT-мен байланысты, ал барлық роутер мен БД бэкаптары түнде автоматты түрде өшірілмейтін етіп құлыпталады.",
      en: "41x faster Helpdesk TTFB (978 ms → 23.6 ms) on ~12 MB RAM, ~7ms inter-city SD-WAN, automated 02:00 AM Ansible vaults, and root-immutable 03:15 AM SQL dumps.",
      ru: "Отклик Helpdesk ускорен в 41 раз (978 → 23.6 мс) на ~12 МБ RAM, ~7 мс SD-WAN и ночные неизменяемые бэкапы Ansible + `chattr +i`.",
    },
    highlights: {
      kk: [
        "8-Site WireGuard SD-WAN & 6× AdGuard DNS: 10G SFP+ MikroTik ядросы (~7 мс RTT), 65+ Wi-Fi 6 AP, 802.1X және Split-Horizon DNS.",
        "Proxmox VE 9.2 (CT 100–107): Rust (Factura 1.1 MB), Python (Helpdesk/NOC/TV 12 MB) және Next.js/PostgreSQL 16 кластері.",
        "5-Layer DMZ & Immutable DR: MikroTik DMZ + Proxmox iptables + Nginx WAF (444 drop) + Fail2Ban + Ansible + chattr +i.",
        "Google SSO IT Repo & 100 TB Cloud: Барлық филиалға ортақ Read-Only IT бағдарламалар қоймасы және Workspace IAM.",
      ],
      en: [
        "8-Site WireGuard SD-WAN & 6× AdGuard DNS: 10G SFP+ MikroTik core (~7ms RTT), 65+ Wi-Fi 6 APs, 802.1X, and Split-Horizon DNS.",
        "Proxmox VE 9.2 (CT 100–107): Runs Rust (`Factura 1.1 MB`), Python (`Helpdesk/NOC/TV 12 MB`), and PostgreSQL 16 SSOT.",
        "5-Layer DMZ & Immutable DR: Router + hypervisor firewall, Nginx WAF (444 drop), Fail2Ban, Ansible, and `chattr +i`.",
        "Google SSO IT Repo & 100 TB Cloud: Centralized read-only software repository across branches plus Workspace IAM.",
      ],
      ru: [
        "8 узлов WireGuard SD-WAN и 6× AdGuard DNS: Ядро 10G SFP+ (~7 мс RTT), 65+ Wi-Fi 6, 802.1X и Split-Horizon DNS.",
        "Proxmox VE 9.2 (CT 100–107): Единый кластер для сервисов Rust (1.1 МБ), Python (12 МБ) и PostgreSQL 16.",
        "5-уровневая DMZ и DR: MikroTik + Proxmox iptables + Nginx WAF (444) + Fail2Ban + Ansible + `chattr +i`.",
        "Google SSO IT-репозиторий и 100 ТБ облако: Централизованная выдача ПО филиалам и управление Workspace IAM.",
      ],
    },
    architectureFlow: [
      "8 SD-WAN Sites + 65 Wi-Fi 6 + 6× AdGuard",
      "MikroTik CRS418 Core + 5-Layer DMZ",
      "Proxmox VE 9.2 Cluster (CT 100 – CT 107)",
      "12MB Python NOC/Helpdesk + 1.1MB Rust Apps",
      "Google SSO IT Repo + 100TB Workspace",
      "Ansible 02:00 Vault + chattr +i 03:15 DR",
    ],
    techStack: [
      "Proxmox VE 9.2",
      "MikroTik WireGuard SD-WAN",
      "AdGuard Split-Horizon DNS",
      "CAPsMAN Wi-Fi 6 & 802.1X",
      "Python & SQLite WAL",
      "Nginx WAF & Fail2Ban",
      "Ansible & chattr +i",
      "Google Workspace (100 TB)",
    ],
    metrics: [
      {
        value: "23.6 ms",
        label: { kk: "Helpdesk TTFB (41x)", en: "Helpdesk TTFB (41x)", ru: "TTFB Helpdesk (41x)" },
      },
      {
        value: "~12 MB",
        label: { kk: "NOC/Helpdesk RAM", en: "NOC/Helpdesk RAM", ru: "RAM NOC/Helpdesk" },
      },
      {
        value: "8 Sites",
        label: { kk: "SD-WAN & 6× AdGuard", en: "SD-WAN & 6× AdGuard", ru: "SD-WAN и 6× AdGuard" },
      },
      {
        value: "100 TB",
        label: { kk: "Workspace & 5-Layer DMZ", en: "Workspace & 5-Layer DMZ", ru: "Workspace и 5-Layer DMZ" },
      },
    ],
  },
  {
    id: "factura-b2b",
    slug: "factura-b2b",
    block: "erp-consumer",
    featured: true,
    b2bReady: true,
    title: {
      kk: "Factura B2B — Zero-Bloat Rust Accounts Payable & Bank Export Portal",
      en: "Factura B2B — Zero-Bloat Rust Accounts Payable & Bank Export Portal",
      ru: "Factura B2B — Сверхлегкий Rust-портал оплаты счетов и экспорта в банк",
    },
    subtitle: {
      kk: "Статикалық musl Rust (~1.1 MB RAM) · Gemini OCR + SHA-256 · IBAN MOD-97 · 1CClientBankExchange",
      en: "Static musl Rust (~1.1 MB RAM) · Gemini OCR + SHA-256 · IBAN MOD-97 · Bank Export",
      ru: "Статический musl Rust (~1.1 МБ RAM) · Gemini OCR + SHA-256 · IBAN MOD-97 · Банк-экспорт",
    },
    domainOrPort: {
      kk: "Proxmox CT 106 · Rust musl (~1.1 MB)",
      en: "Proxmox CT 106 · Rust musl (~1.1 MB)",
      ru: "Proxmox CT 106 · Rust musl (~1.1 МБ)",
    },
    statusBadge: {
      kk: "Production Live · ~1.1 MB RAM",
      en: "Production Live · ~1.1 MB RAM",
      ru: "Production Live · ~1.1 МБ RAM",
    },
    b2bValue: {
      kk: "Көп филиалды ұйымдарда сыртқы жеткізуші шоттарын ЖИ-мен оқып, директорлар мақұлдауынан өткізіп, банк-клиентке 1 басумен төлем тізілімін дайындайды.",
      en: "Automates multi-branch supplier invoice OCR, director approval workflows, IBAN/IDNO validation, and 1-click banking export on ~1.1 MB RAM.",
      ru: "Автоматизирует распознавание счетов поставщиков, цепочку согласования директоров, проверку IBAN/IDNO и выгрузку в клиент-банк на ~1.1 МБ RAM.",
    },
    summary: {
      kk: "Оқу процесінен оқшауланған бір бинарлы `musl` Rust (`Axum + SQLite WAL`, `~1.1 MB RAM`) қаржы порталы: `0 мс SHA-256` дубликат сүзгісі, Gemini AI шот оқу, `IBAN MOD-97` тексерісі және `1CClientBankExchange .txt/.csv` экспорты.",
      en: "Production single-binary `musl` Rust (`Axum + rusqlite WAL`, `~1.1 MB RAM`) accounts payable portal with `0 ms SHA-256` deduplication, Gemini invoice OCR, `IBAN MOD-97` validation, and `1CClientBankExchange` export.",
      ru: "Промышленный однобинарный портал на `musl` Rust (`Axum + SQLite WAL`, `~1.1 МБ RAM`): `0 мс SHA-256` антидубликат, ИИ-чтение счетов, проверка `IBAN MOD-97` и экспорт `1CClientBankExchange`.",
    },
    challenge: {
      kk: "8 бөлімшеден келетін B2B төлем шоттарын пошта мен мессенджерден жинау, IBAN/НДС деректерін қолмен банк-клиентке теру қайталама төлемдер мен қателіктерге әкелді.",
      en: "Collecting supplier invoices across 8 branches over email/chat and re-typing IBAN/VAT strings into online banking risked duplicate payments and manual errors.",
      ru: "Сбор счетов от 8 филиалов в чатах и ручной ввод IBAN/НДС в клиент-банк создавали риск двойных оплат и опечаток.",
    },
    solution: {
      kk: "Ішіне 4 тілді (`RO/RU/TR/EN`) UI тігілген статикалық Rust (`Axum + rusqlite WAL`) бинарнигі `CT 106` серверінде іске қосылды: Gemini AI шақырмай тұрып `SHA-256` дубликат тексерісі, `IBAN MOD-97` + 13-цифрлы `IDNO` валидаторы, 5 рөлдік Google SSO RBAC және банкке арналған `.txt/.csv` пакеттік экспорт.",
      en: "Deployed a static `musl` Rust (`Axum + rusqlite WAL`) binary on `CT 106` with embedded 4-language UI, pre-AI `SHA-256` duplicate guard, `IBAN MOD-97` & `IDNO` checksums, 5-role Google SSO RBAC, and 1-click `1CClientBankExchange .txt/.csv` export.",
      ru: "На `CT 106` запущен статический `musl` бинарник Rust (`Axum + SQLite WAL`) со встроенным 4-язычным UI, `SHA-256` фильтром до вызова ИИ, проверкой `IBAN MOD-97`/`IDNO`, 5 ролями Google SSO и пакетным экспортом в банк.",
    },
    outcome: {
      kk: "`~1.1 MB RAM` тұтынуымен 8 бөлімшенің төлем процесін толық цифрландырды; 1С бухгалтерлік контурына оңай көшу үшін оқу базасынан 100% оқшауланған.",
      en: "Digitized accounts payable across all 8 units on ~1.1 MB RAM behind 5-layer DMZ, strictly isolated from academic databases for clean ERP/accounting separation.",
      ru: "Оцифрован контур оплат всех 8 подразделений при ~1.1 МБ RAM за 5-уровневой DMZ с полной изоляцией от учебных БД.",
    },
    highlights: {
      kk: [
        "Single-Binary Rust (~1.1 MB RAM): musl статикалық бинарник, ішіне тігілген 4 тілді UI және автономды SQLite WAL.",
        "0 ms SHA-256 + Gemini OCR: Файл дубликатын ЖИ шақырмай тұрып ұстап, сома/НДС/реквизиттерді автоматты оқу.",
        "Банктік валидация (IBAN MOD-97 & IDNO): 24-таңбалы IBAN мен салық кодын тексеріп, төлем мақсатын қатаң форматтау.",
        "5-Role RBAC & Bank Export: Бухгалтер → Директор → Финансист тізбегі және 1CClientBankExchange .txt/.csv жүктеу.",
      ],
      en: [
        "Single-Binary Rust (~1.1 MB RAM): Static `musl` binary with embedded 4-language UI and autonomous SQLite WAL.",
        "0 ms SHA-256 + Gemini OCR: Intercepts duplicate invoices before AI calls and extracts supplier/VAT fields automatically.",
        "Banking-Grade Validation: Verifies 24-char `IBAN MOD-97` and 13-digit `IDNO` with strict VAT payment descriptions.",
        "5-Role RBAC & Bank Export: Accountant → Director → Financier workflow with 1-click `1CClientBankExchange .txt/.csv`.",
      ],
      ru: [
        "Один бинарник Rust (~1.1 МБ RAM): Статический `musl`, встроенный UI на 4 языках и автономный SQLite WAL.",
        "0 мс SHA-256 + Gemini OCR: Отсечение дубликатов до вызова ИИ и автоизвлечение реквизитов и НДС.",
        "Банковская проверка (IBAN MOD-97 / IDNO): Контроль контрольной суммы IBAN и строгий формат назначения платежа.",
        "5 ролей RBAC и экспорт в банк: Цепочка Бухгалтер → Директор → Финансист и выгрузка `1CClientBankExchange .txt/.csv`.",
      ],
    },
    architectureFlow: [
      "PDF/Photo Upload -> 0ms SHA-256 Guard",
      "Gemini AI Invoice OCR + IBAN MOD-97 Check",
      "Static musl Rust Axum + SQLite WAL (CT 106)",
      "5-Role Approval (Google SSO + DMZ WAF)",
      "1-Click 1CClientBankExchange .txt / .csv",
    ],
    techStack: [
      "Rust (musl Static)",
      "Axum & Tokio",
      "rusqlite (WAL)",
      "Gemini AI OCR",
      "IBAN MOD-97 / SHA-256",
      "Google OAuth 2.0",
      "1CClientBankExchange",
      "Proxmox LXC (CT 106)",
    ],
    metrics: [
      {
        value: "~1.1 MB",
        label: { kk: "Production RAM (Rust)", en: "Production RAM (Rust)", ru: "RAM в проде (Rust)" },
      },
      {
        value: "0 ms",
        label: { kk: "SHA-256 дубликат сүзгісі", en: "SHA-256 Dedup Guard", ru: "SHA-256 антидубликат" },
      },
      {
        value: "MOD-97",
        label: { kk: "IBAN & IDNO валидация", en: "IBAN & IDNO Validation", ru: "Проверка IBAN и IDNO" },
      },
      {
        value: "5 Roles",
        label: { kk: "Мақұлдау & Банк-экспорт", en: "Approval & Bank Export", ru: "Согласование и экспорт" },
      },
    ],
  },
  {
    id: "my-family",
    slug: "my-family",
    block: "erp-consumer",
    featured: false,
    b2bReady: true,
    title: {
      kk: "«Береке» Family OS — 5-Tab Habits, YNAB Finance, Meal & First-Aid PWA",
      en: "“Bereke” Family OS — 5-Tab Habits, YNAB Finance, Meal & First-Aid PWA",
      ru: "«Береке» Family OS — 5-модульное PWA: привычки, финансы YNAB, меню и аптечка",
    },
    subtitle: {
      kk: "Offline-First Family OS · YNAB Конверттер & AI Чек · 44 Тағам Меню · ДДСҰ Протоколдары",
      en: "Offline-First Family OS · YNAB Envelopes & AI Receipts · 44-Dish Menu · WHO First-Aid",
      ru: "Offline-First Family OS · Конверты YNAB и ИИ-чеки · Меню 44 блюда · Протоколы ВОЗ",
    },
    domainOrPort: {
      kk: "Mobile PWA · Offline + Realtime",
      en: "Mobile PWA · Offline + Realtime",
      ru: "Мобильное PWA · Offline + Realtime",
    },
    statusBadge: {
      kk: "5-Tab Family OS · Production PWA",
      en: "5-Tab Family OS · Production PWA",
      ru: "5-модульная Family OS · PWA",
    },
    b2bValue: {
      kk: "Отбасының күнделікті әдетін, YNAB бюджетін, 4-апталық ас мәзірін және дәлелді үй емдеу протоколдарын бір офлайн-бірінші қосымшада біріктіреді.",
      en: "White-label household OS unifying family habits, YNAB envelope budgeting, rotating meal planning, and evidence-based home first-aid in one realtime PWA.",
      ru: "Единая семейная ОС: привычки, конвертный бюджет YNAB, 4-недельное меню и доказательные протоколы первой помощи в одном PWA.",
    },
    summary: {
      kk: "5 модульді отбасылық басқару PWA: әдеттер мен AI экран уақыты, YNAB конверттік қаржы (Kaspi чек AI/Telegram парсері), 44 тағамдық 4-апталық меню → сатып алу көпірі және 8 ДДСҰ/AAP үй емдеу протоколы.",
      en: "5-tab offline-first Family OS PWA combining habits & AI screen-time, YNAB envelope finance with AI/Telegram receipt parsing, a 44-dish 4-week meal-to-grocery bridge, and 8 WHO/AAP home first-aid protocols.",
      ru: "5-табное offline-first PWA: привычки и ИИ-учет экрана, бюджет YNAB с разбором чеков через ИИ/Telegram, 4-недельное меню (44 блюда → список покупок → бюджет) и 8 протоколов первой помощи ВОЗ/AAP.",
    },
    challenge: {
      kk: "Отбасылық әдеттер, айлық бюджет, ас мәзірі, сатып алу тізімі және балалардың қызу/дәрі журналы бөлек жазбаларда шашырап, әкесі мен анасының телефонында нақты уақытта синхрондалмайды.",
      en: "Household habits, budgets, meal plans, shopping lists, and child fever logs live in disconnected notes without conflict-free multi-parent sync.",
      ru: "Семейные привычки, бюджет, меню, покупки и журнал лекарств хранятся вразнобой и не синхронизируются между телефонами родителей без конфликтов.",
    },
    solution: {
      kk: "LocalStorage (`0 мс`) + `/api/sync` single-flight атомарлы біріктіру (`tombstone` + `Supabase Realtime`, `Asia/Almaty` UTC+5) және Telegram OTP + 1 жылдық `HttpOnly` HMAC сессиясы құрылды: Gemini AI экран/чек парсері, YNAB `Safe-to-Spend`, 44 халал тағам менюі және 8 ДДСҰ/AAP протоколы.",
      en: "Built an offline-first Next.js PWA with conflict-free `/api/sync` merging (`Asia/Almaty` TZ, Supabase Realtime), Telegram OTP + 1-year `HttpOnly` HMAC cookies, Gemini AI screen-time/receipt parsing, YNAB `Safe-to-Spend` envelopes, 44-dish meal planner, and 8 WHO/AAP health protocols.",
      ru: "Реализовано offline-first PWA с бесконфликтной синхронизацией `/api/sync` (`Asia/Almaty`, Supabase Realtime), Telegram OTP + `HttpOnly` HMAC-сессией, ИИ-парсингом чеков/экрана, YNAB `Safe-to-Spend`, меню на 44 блюда и 8 протоколами ВОЗ/AAP.",
    },
    outcome: {
      kk: "Ата-ана бір секундта белгі басса да дерек жоғалмайды; дүкен чегі автоматты түрде «Азық-түлік» конвертіне жазылады, ал 21:30-да Telegram кешкі еске салғышы жіберіледі.",
      en: "Zero-conflict dual-parent sync, grocery receipts bridged directly into YNAB envelopes, weight-based fever dosing logs, and automated 21:30 Telegram digests.",
      ru: "Бесконфликтная синхронизация двух родителей, прямая связка покупок с бюджетом, расчет дозировок по весу и авто-сводки в Telegram в 21:30.",
    },
    highlights: {
      kk: [
        "YNAB Қаржы & AI/Telegram Чек: Тұрақты айлық конверттері, күндік Safe-to-Spend және Kaspi чектерін ЖИ арқылы енгізу.",
        "4-Апталық Меню → Қаржы Көпірі: 44 қазақстандық халал тағам, автоматты сатып алу тізімі және бюджетке тікелей жазу.",
        "Дәлелді Үй Емдеу (ДДСҰ/AAP): 8 протокол (103 қызыл жалаушалар), салмақ бойынша доза, қызу журналы және дәріқобдиша.",
        "Telegram OTP & Conflict-Free Sync: 0 мс LocalStorage + Supabase Realtime атомарлы біріктіру (Asia/Almaty).",
      ],
      en: [
        "YNAB Envelope Finance & AI Receipts: Fixed-salary envelopes, daily Safe-to-Spend, and Gemini/Telegram expense parsing.",
        "4-Week Meal → Groceries Bridge: 44 regional halal dishes, auto-aggregated shopping list, and direct Finance sync.",
        "Evidence-Based Home First-Aid: 8 WHO/AAP/NHS protocols (Red Flags), weight-based dosage ref, fever log & medicine kit.",
        "Telegram OTP & Conflict-Free Sync: 0 ms LocalStorage + single-flight Supabase Realtime merge (`Asia/Almaty`).",
      ],
      ru: [
        "Бюджет YNAB и ИИ-чеки: Конверты фиксированной зарплаты, дневной Safe-to-Spend и разбор чеков Kaspi через ИИ/Telegram.",
        "4-недельное меню → Бюджет: 44 халяль-блюда, авто-список покупок и прямая запись трат в конверт «Продукты».",
        "Доказательная аптечка (ВОЗ/AAP): 8 протоколов («красные флаги»), дозы по весу, журнал температуры и сроки лекарств.",
        "Telegram OTP и Conflict-Free Sync: 0 мс LocalStorage + атомарное слияние Supabase Realtime (`Asia/Almaty`).",
      ],
    },
    architectureFlow: [
      "5-Tab Mobile PWA (0ms LocalStorage)",
      "Telegram OTP + 1-Yr HttpOnly HMAC Auth",
      "Single-Flight /api/sync + Supabase Realtime",
      "Gemini AI Receipt & Screen-Time Parser",
      "YNAB Finance + 44-Dish Menu + WHO Health",
    ],
    techStack: [
      "Next.js PWA",
      "TypeScript",
      "Supabase Realtime",
      "PostgreSQL",
      "Gemini 2.5 Flash",
      "Telegram Bot & Cron",
      "Tailwind CSS",
    ],
    metrics: [
      {
        value: "5 Tabs",
        label: { kk: "Әдет · Қаржы · Меню · Денсаулық", en: "Habits · Finance · Menu · Health", ru: "Привычки · Бюджет · Меню · Здоровье" },
      },
      {
        value: "44",
        label: { kk: "Халал тағам · 4-апта цикл", en: "Dishes · 4-Week Cycle", ru: "Блюд · 4-нед. цикл" },
      },
      {
        value: "8 WHO",
        label: { kk: "Дәлелді емдеу протоколы", en: "Evidence First-Aid Docs", ru: "Протоколов ВОЗ/AAP" },
      },
      {
        value: "0 ms",
        label: { kk: "Offline + Conflict-Free Sync", en: "Offline + Atomic Sync", ru: "Офлайн + Атомарный синк" },
      },
    ],
  },
  {
    id: "1c-enterprise",
    slug: "1c-enterprise",
    block: "erp-consumer",
    featured: false,
    b2bReady: true,
    title: {
      kk: "1C:Enterprise 8.3 Linux Cluster & Git/EDT Integration",
      en: "1C:Enterprise 8.3 Linux Cluster & Git/EDT Integration",
      ru: "Кластер 1С:Предприятие 8.3 на Linux и конвейер Git/EDT",
    },
    subtitle: {
      kk: "Ubuntu Server + Postgres Pro 1C v16 · 1C:EDT + Git XML · РИБ & REST Көпірлері",
      en: "Ubuntu Server + Postgres Pro 1C v16 · 1C:EDT + Git XML · RIB & REST Bridges",
      ru: "Ubuntu Server + Postgres Pro 1C v16 · 1C:EDT + Git XML · РИБ и REST-мосты",
    },
    domainOrPort: {
      kk: "Proxmox CT 105 · Linux ERP Cluster",
      en: "Proxmox CT 105 · Linux ERP Cluster",
      ru: "Proxmox CT 105 · Linux ERP-кластер",
    },
    statusBadge: {
      kk: "Linux 64-bit · Postgres Pro 1C v16",
      en: "Linux 64-bit · Postgres Pro 1C v16",
      ru: "Linux 64-bit · Postgres Pro 1C v16",
    },
    b2bValue: {
      kk: "Сауда және есеп базаларын баяу файлдық режимнен тұрақты Linux + Postgres Pro 1C серверіне көшіріп, Git бақылауы мен REST интеграциясын орнатады.",
      en: "Migrates file-mode 1C databases to Linux + Postgres Pro 1C server clusters with clean Git/EDT XML version control and JSON/REST web bridges.",
      ru: "Переводит файловые базы 1С на серверный кластер Linux + Postgres Pro 1C 16 с версионированием в Git/EDT и интеграцией по REST API.",
    },
    summary: {
      kk: "Proxmox LXC (`CT 105`) ортасындағы 64-биттік 1C:Enterprise 8.3 + Postgres Pro 1C v16 кластері және 1C:EDT + Git XML пайплайны.",
      en: "64-bit 1C:Enterprise 8.3 server cluster paired with Postgres Pro 1C v16 on Ubuntu Linux (`CT 105`), maintained via 1C:EDT + Git XML source decomposition.",
      ru: "64-битный кластер 1С:Предприятие 8.3 и Postgres Pro 1C v16 на Ubuntu Linux (`CT 105`) с разработкой расширений через 1C:EDT и Git XML.",
    },
    challenge: {
      kk: "Файлдық базалар бірнеше касса қосылғанда блокировкаға түседі, ал бинарлы конфигурацияларда Git diff және веб-порталдармен байланысу қиын.",
      en: "File-mode 1C setups suffer from lock contention under multi-cashier load and lack transparent Git version history or clean REST connectivity.",
      ru: "Файловые базы 1С страдают от блокировок при работе нескольких касс и не позволяют вести прозрачное ревью в Git.",
    },
    solution: {
      kk: "Ubuntu Server контейнерінде (`CT 105`) 64-биттік 1С сервері мен Postgres Pro 1C v16 бапталды, ал конфигурациялар мен `.cfe` кеңейтімдері 1C:EDT арқылы таза XML ағашына жіктеліп Git-те жүргізіледі.",
      en: "Configured a 64-bit 1C server + Postgres Pro 1C v16 on Ubuntu LXC (`CT 105`) and decomposed configurations/extensions (`.cfe`) into clean XML trees managed with 1C:EDT and Git.",
      ru: "Настроен 64-битный сервер 1С + Postgres Pro 1C v16 в контейнере Ubuntu (`CT 105`), а конфигурации и расширения (`.cfe`) разложены в XML через 1C:EDT и Git.",
    },
    outcome: {
      kk: "Бөлшек сауда мен бухгалтерия үшін тұрақты клиент-серверлік контур, СКД есептері, РИБ синхрондауы және HTTP/JSON интеграциялық көпірлері жасақталды.",
      en: "Delivered a stable Linux client-server ERP contour with SKD analytical reporting, distributed store sync (RIB), non-intrusive `.cfe` extensions, and HTTP/JSON bridges.",
      ru: "Обеспечена стабильная клиент-серверная работа розницы и учета на Linux, отчеты СКД, обмен РИБ и HTTP/JSON-сервисы.",
    },
    highlights: {
      kk: [
        "Linux + Postgres Pro 1C v16 (CT 105): Файлдық блокировкаларды жоятын 64-биттік клиент-серверлік кластер.",
        "1C:EDT + Git XML Source Tree: .cf/.cfe файлдарын XML кодқа жіктеп, таза git diff арқылы бақылау.",
        "Safe .cfe Extensions & SKD Reports: Негізгі конфигурацияны жаңартудан қалдырмай кастомизация жасау.",
        "RIB Store Sync & HTTP JSON API: Филиалдар алмасуы және заманауи веб-жүйелермен интеграция.",
      ],
      en: [
        "Linux + Postgres Pro 1C v16 (CT 105): Dedicated 64-bit server cluster eliminating file-mode locking bottlenecks.",
        "1C:EDT + Git XML Workflow: Clean XML source decomposition enabling Git branching and diff reviews.",
        "Non-Intrusive .cfe Extensions & SKD: Custom retail/accounting logic without breaking vendor updates.",
        "RIB Store Exchange & REST JSON Endpoints: Synchronizes distributed retail nodes and connects to web apps.",
      ],
      ru: [
        "Linux + Postgres Pro 1C v16 (CT 105): Выделенный 64-битный кластер без блокировок файлового режима.",
        "Пайплайн 1C:EDT + Git XML: Декомпозиция конфигураций в текстовые XML-исходники для контроля версий.",
        "Безопасные расширения .cfe и СКД: Доработка розницы и учета с сохранением типовых обновлений.",
        "Обмен РИБ и HTTP JSON-сервисы: Синхронизация торговых точек и REST-мосты к веб-приложениям.",
      ],
    },
    architectureFlow: [
      "1C:EDT + Git XML Source Repository",
      "Proxmox Ubuntu LTS Container (CT 105)",
      "1C:Enterprise 8.3 64-bit Server",
      "Postgres Pro 1C v16 Engine",
      "RIB Sync + REST/HTTP JSON Bridge",
    ],
    techStack: [
      "1C:Enterprise 8.3",
      "1C:EDT",
      "Postgres Pro 1C v16",
      "BSL",
      "Ubuntu Server LTS",
      "Proxmox LXC (CT 105)",
      "Git XML Pipeline",
      "REST / HTTP Services",
    ],
    metrics: [
      {
        value: "v16",
        label: { kk: "Postgres Pro 1C кластері", en: "Postgres Pro 1C Engine", ru: "СУБД Postgres Pro 1C" },
      },
      {
        value: "Git+EDT",
        label: { kk: "XML декомпозициясы", en: "XML Source Decomposition", ru: "XML-исходники в Git" },
      },
      {
        value: "64-bit",
        label: { kk: "Linux серверлік контур", en: "Linux Server Cluster", ru: "Серверный кластер Linux" },
      },
      {
        value: "REST",
        label: { kk: "РИБ & JSON API көпірі", en: "RIB & JSON API Bridge", ru: "Обмен РИБ и JSON API" },
      },
    ],
  },
];
