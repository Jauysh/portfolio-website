# STATUS.md — niaz.kz (Engineering Brand & B2B Product Studio)

> Соңғы жаңарту: `2026-12-06` · Негізгі бранч: `main` · Продакшн: `https://niaz.kz`

---

## 1. Маңызды Сәулеттік Шешімдер (Architectural Decisions)

- **Технологиялық стек:** `Next.js 16.4.6` (App Router, SSG `64/64` статикалық бет + API Routes), `React 19.2`, `TypeScript 5`, `Tailwind CSS v4`, `next-intl v4`, `framer-motion`.
- **3-Флагмандық Bento Иерархиясы (`Linear / Apple Bento UX`):**
  - Басты бет (`src/app/[locale]/page.tsx`, `src/components/FlagshipBento.tsx`) **3 ірі экожүйеге** топтастырылды:
    1. `Auto-Tender` (GovTech AI & B2B Sourcing ROI радары, 4-қабатты Neuro-Symbolic верификатор).
    2. `OmniCheck` (Agentic EdTech AI + карточка ішіндегі интерактивті client-side **GDPR PII Mask** ауыстырғышы).
    3. `8-Unit K-12 Digital OS` (`Core K-12 SIS` орталық PostgreSQL 16 ядросы және оған жалғанған 8 кампустық модуль + B2B ERP/PWA жолағы).
  - Мәтін көлемі басты бетте **~63%-ға** (`1 873` → `698` сөз), ал `/projects` каталогында **~44%-ға** ықшамдалды. Ұзын техникалық талдаулар тек `/projects/[slug]` ішкі беттерінде (`13` өндірістік жүйе) қалдырылды.
- **Көптілділік (i18n) және SEO / AI-GEO:**
  - Тілдер: `kk` (әдепкі, префикссіз `/`), `en` (`/en`), `ru` (`/ru`) — `localePrefix: 'as-needed'`, **`localeDetection: false`**.
  - Каноникалық URL мен `hreflang` (`kk`, `en`, `ru`, `x-default`) тек бір орталықтан — `src/lib/seo.ts` арқылы генерацияланады.
  - AI іздеу жүйелері (ChatGPT, Claude, Perplexity, Gemini) үшін `public/llms.txt`, `public/llms-full.txt`, JSON-LD (`Person` + `SoftwareApplication`), динамикалық `sitemap.ts`, `robots.ts` және `opengraph-image.tsx` бапталған.
- **Қауіпсіздік, Телеметрия және Telegram Интеграциясы:**
  - HTTP қауіпсіздік хедерлері (`next.config.ts`): `HSTS`, қатаң `CSP`, `X-Content-Type-Options: nosniff`, `Referrer-Policy`, `Permissions-Policy`.
  - **Telegram Mini App WebView қолдауы:** `X-Frame-Options` алынып тасталып, орнына CSP `frame-ancestors 'self' https://web.telegram.org https://*.telegram.org https://t.me https://*.t.me` енгізілді.
  - **API маршруттары:**
    - `POST /api/contact` — B2B лид формасы (origin тексерісі, honeypot, rate-limit, HTML-escape, Telegram хабарламасы).
    - `POST /api/visit` — Нақты келушілер телеметриясы (Vercel Geo хедерлері, боттарды / LAN IP / `niaz_owner` cookie / `OWNER_IPS` сүзгілеу, IP бойынша 30 минуттық cooldown).
    - `POST /api/telegram/webhook` — Интерактивті B2B консьерж-бот (`/start`, `/projects`, `/contact`, Mini App батырмасы және хабарламаларды иесіне бағыттау; `x-telegram-bot-api-secret-token` + `crypto.timingSafeEqual` верификациясы).

---

## 2. Сервердегі Папкалар, Сервистер және Айнымалы Атаулары (Құпиясөзсіз)

### Бұлттық және Сыртқы Сервистер
- **Домен & DNS:** `niaz.kz` (`PS.kz` DNS → Vercel).
- **GitHub Репозиторийі:** `Jauysh/portfolio-website` (`main` бранчы продакшнға авто-деплой жасайды).
- **Vercel Продакшн Жобасы:** `portfolio-website` (`prj_yKDIudM6ElGTJVRLIQLklzUZo7Kc`).
- **Аналитика & Іздеу:** Google Analytics 4 (`NEXT_PUBLIC_GA_MEASUREMENT_ID`) + Google Search Console (`public/google*.html` верификациясы).
- **Telegram Бот:** `@jauysh_portfolio_web_bot` → Webhook URL: `https://niaz.kz/api/telegram/webhook`.
- **Қоршаған орта айнымалылары (тек атаулары, мәндері Vercel Env пен `.env.local` ішінде):**
  - `NEXT_PUBLIC_SITE_URL`
  - `NEXT_PUBLIC_GA_MEASUREMENT_ID`
  - `TELEGRAM_BOT_TOKEN`
  - `TELEGRAM_CHAT_ID`
  - `TELEGRAM_WEBHOOK_SECRET`
  - `OWNER_IPS`

### Self-Hosted / Docker Конфигурациясы (`Dockerfile`, `docker-compose.yml`)
- **Compose сервисі:** `portfolio_web`
- **Контейнер атауы:** `portfolio_nextjs` (`node:20-alpine`, ішкі порт `3000`, сыртқы Docker желісі `proxy-net`).

### Жергілікті Жұмыс Папкалары (`/Users/jauysh/Documents/projects/`) және Кейс Топологиясы
- `personal/portfolio-website` — осы портфолио және B2B студия сайты.
- `personal/auto-tender` — `Auto-Tender` (GovTech AI & Global Sourcing ROI).
- `personal/omnicheck` — `OmniCheck` (Agentic EdTech AI & Mastery Recovery).
- `personal/my-family` — `My Family` (Offline-First PWA & Gamified Economy).
- `personal/1c` — `1C:Enterprise 8.3` Linux серверлік кластері және бөлшек ERP.
- `school/*` — 8-кампустық білім беру экожүйесінің бастапқы жобалары; `/infrastructure` бетіндегі Proxmox LXC сәулеті:
  - `CT 100` — MeshCentral RMM (қашықтан басқару).
  - `CT 103` — Helpdesk Mini v2.2 + Live NOC v3.0 + CampusCast Smart TV Signage + Ansible DR.
  - `CT 104` — Nginx WAF + Proxy Cache + FreeRADIUS 802.1X.
  - `CT 105` — 1C:Enterprise 8.3.25 Cluster + Postgres Pro 1C 16.
  - `CT 106` — EduStaff HR, Olympiad Registry & Google Workspace IAM.
  - `CT 107` — Core K-12 SIS & Unified REST API Gateway (`PostgreSQL 16`).

---

## 3. Ескеретін Тұзақтар (Gotchas & Guardrails)

1. **Next.js 16 ерекшеліктері (`AGENTS.md`):**
   - Ескі `src/middleware.ts` орнына `src/proxy.ts` қолданылады.
   - Беттердегі `params` — асинхронды `Promise` (`const { locale, slug } = await params`). Жаңа код жазар алдында `node_modules/next/dist/docs/` тексерілуі тиіс.
2. **Сыртқы жоба сілтемелеріне қатаң тыйым (`Zero External Project Links`):**
   - Кейстерге, карточкаларға, `sitemap.xml` немесе `public/llms*.txt` файлдарына клиенттердің/мектептің ішкі домендерін және `liveUrl` / `repoUrl` сілтемелерін жазуға болмайды.
3. **Google Search Console және `localeDetection: false`:**
   - `src/i18n/routing.ts` ішінде `localeDetection: false` міндетті түрде сақталуы керек. Оны қосса, `Accept-Language` бойынша `307` редирект іске қосылып, GSC-де `Page with redirect` және каноникалық дубликаттар пайда болады.
4. **Ескі маршруттарды өшіргенде `308` редирект қою:**
   - Каталогтан алынған беттер (мысалы, `/projects/command-center`) GSC-де `404` бермеуі үшін `next.config.ts` ішіндегі `redirects()` арқылы `/projects` бетіне тұрақты (`permanent: true`) бағытталуы тиіс.
5. **Telegram Mini App ішіндегі `refused to connect` қатесі:**
   - `next.config.ts` хедерлеріне ешқашан `X-Frame-Options: SAMEORIGIN` қоспаңыз — ол Telegram WebView iframe-ін бұғаттайды. Тек CSP `frame-ancestors` директивасын қолданыңыз.
6. **Иесінің өз кірулерін Telegram-ға жібермеу:**
   - Браузерде `niaz_owner=1` cookie орнату немесе Vercel-дегі `OWNER_IPS` айнымалысына IP қосу арқылы өз кірулеріңізді `/api/visit` хабарламаларынан сүзіп тастауға болады.
7. **Жергілікті жеке PDF құжаттар:**
   - Жоба түбіріндегі жеке PDF файлдарды Git-ке қоспау үшін ешқашан `git add .` командасын тексерусіз қолданбаңыз (`git status` арқылы тек қажетті код файлдарын қосыңыз).
8. **`minimatch` қауіпсіздік патчы:**
   - `package.json` ішіндегі `overrides` (`minimatch: ^11.0.6`) транзитивті ESLint ReDoS осалдығын жабады (`npm audit` = `0 vulnerabilities`), оны өшірмеңіз.

---

## 4. Аяқталмаған Істер және Келесі Қадамдар (Open Items)

- [ ] **Google Search Console — Validate Fix:** Индексация қателері (`Page with redirect`, `Alternate page with proper canonical tag`, `404`) кодта түзетілді; GSC кабинетінде **Validate Fix** батырмасын басып, қайта индекстелуін бақылау.
- [ ] **Distributed Rate-Limiting (қажеттілікке қарай):** `/api/contact` және `/api/visit` ішіндегі in-memory `Map` кэшін трафик артқанда Vercel KV немесе Upstash Redis-ке көшіру.
- [ ] **Кейстерге Redacted UI скриншоттарын қосу (қалауыңызша):** Ішкі `/projects/[slug]` беттеріндегі интерактивті консольдік превьюлерді (`ProductVisualPreview.tsx`) құпия деректері жасырылған нақты интерфейс скриншоттарымен толықтыру.
- [x] **Репозиторий тазалығы (Housekeeping):** `.gitignore` ішіне `/*.pdf` ережесі қосылды, `package.json` (`niaz-portfolio`, `node >= 20`) және `README.md` жаңа компьютерге көшуге толық бейімделді.

---

## 5. Жаңа Компьютерде Іске Қосу (Migration Checklist)

```bash
git clone https://github.com/Jauysh/portfolio-website.git
cd portfolio-website
npm ci
# Құпия айнымалыларды Vercel-ден бір командамен тарту (немесе ескі компьютердегі .env.local файлын көшіру):
npx vercel login && npx vercel link && npx vercel env pull .env.local
npm run dev
```
