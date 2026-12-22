# Azamat Jauysh (Азамат Жауыш) — Engineering Brand & B2B Product Studio (`niaz.kz`)

**AI SaaS, Rust Systems & Enterprise IT Infrastructure Architect**

Official B2B engineering studio and case study showcase (`https://niaz.kz`), built with **Next.js 16 (App Router, SSG)**, **React 19**, **TypeScript 5**, **Tailwind CSS v4**, and **`next-intl` (`kk` / `en` / `ru`)**.

---

## 🏛 Architecture (`18` Production Systems)

1. **Commercial AI SaaS & Rust Products (`ai-saas`)**
   - **Auto-Tender** (`https://tenderscan.kz`) — 5 procurement portals, 4-layer neuro-symbolic AI verifier, `$0`-idle Cloud Run, Kaspi Pay + Polar.sh 24/7 MoR.
   - **OmniCheck v2** (`https://omnicheck.niaz.kz`) — 4-scale Vision AI homework grading & Mastery Recovery SaaS (`KK/RU/EN/AR` RTL), Top-7% Canvas GDPR shield, QR/PIN auth.
   - **OpenNote** (`https://opennote.niaz.kz`) — `2.3 MB` Rust (Tauri v2) + 4K DirectInk smartboard suite (`60 FPS` on `4 GB` OPS), `0px` PDF overlay, Cloudflare Workers/D1 offline `ON1.` keys.
   - **UnlockBoard** — 5-crate Rust (`Edition 2024`) smartboard MDM: Windows `LocalSystem` service, `egui` lock UI, Ed25519 pairing & single-use offline TOTP.
2. **Unified K-12 Digital OS & National Competitions (`edtech-enterprise`)**
   - **Core K-12 SIS** (`CT 107` 100% DB-First PostgreSQL 16 SSOT), **LuminaMath**, **Infomatrix**, **EduStaff HR/IAM**, **GM-App MIS**, **SSP Electives**, **3D-Secure Web CMS**, and **Enterprise Media OS v2.2**.
3. **SD-WAN, Proxmox 9.2, Smart TV & Hardware OMR (`infra-devops`)**
   - **OMR Exam Platform** (Sekonic SR-6000 `.NET 8` USB Agent + FastAPI + 2-plate CMYK PDF), **CampusCast Smart TV** (`~13 MB` Zero-Dep Python, HTTP 206, `ffmpeg`), and **8-Site WireGuard SD-WAN / 6× AdGuard DNS / 5-Layer DMZ**.
4. **Rust FinTech, 1C ERP & Family OS (`erp-consumer`)**
   - **Factura B2B** (`~1.1 MB` static `musl` Rust accounts payable & bank export), **«Береке» 5-Tab Family OS** (Habits, YNAB Finance, 44-dish Menu, WHO First-Aid), and **1C:Enterprise 8.3 + Postgres Pro 16**.

---

## 💻 Quick Start on a New Computer (Migration Guide)

### 1. Prerequisites
- **Node.js `>= 20.x`** (LTS recommended) & `npm`
- **Git** (and optionally **Vercel CLI** for pulling production env secrets in one command)

### 2. Clone & Install Deterministic Dependencies
```bash
git clone https://github.com/Jauysh/portfolio-website.git
cd portfolio-website
npm ci
```

### 3. Configure Environment Variables (`.env.local`)
Secrets are never committed to Git. Create `.env.local` using **Option A** (automatic via Vercel) or **Option B** (manual from `.env.example`):

**Option A — Pull directly from Vercel (`portfolio-website`):**
```bash
npx vercel login
npx vercel link
npx vercel env pull .env.local
```

**Option B — Copy template manually:**
```bash
cp .env.example .env.local
# Fill in TELEGRAM_BOT_TOKEN, TELEGRAM_CHAT_ID, TELEGRAM_WEBHOOK_SECRET, OWNER_IPS
```

### 4. Run, Verify & Deploy
```bash
npm run dev      # Local dev server -> http://localhost:3000
npm run lint     # ESLint v9 check (0 warnings/errors expected)
npm run build    # Full Next.js 16 SSG production build (79 static pages)
```
Pushing to `origin/main` automatically triggers a production deployment on Vercel (`https://niaz.kz`).

> 📖 Read [`AGENTS.md`](./AGENTS.md) and [`STATUS.md`](./STATUS.md) before modifying routes, `src/proxy.ts`, or SEO/CSP headers.
