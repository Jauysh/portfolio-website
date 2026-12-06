# Azamat Jauysh (Азамат Жауыш) — Engineering Brand & B2B Product Studio (`niaz.kz`)

**Full-Stack & AI Product Engineer | GovTech, EdTech & Enterprise Infrastructure Architect**

Official B2B engineering studio and case study showcase (`https://niaz.kz`), built with **Next.js 16 (App Router, SSG)**, **React 19**, **TypeScript 5**, **Tailwind CSS v4**, and **`next-intl` (`kk` / `en` / `ru`)**.

---

## 🏛 3-Flagship Architecture (`13` Production Systems)

1. **GovTech AI & B2B Procurement Intelligence**
   - **Auto-Tender GovTech AI** — Multi-portal procurement radar across 5 national tender platforms, 4-layer Neuro-Symbolic AI verifier, Pre-RFP budget forecasting, and domestic/1688/OEM landed-cost ROI engine.
2. **Agentic EdTech AI**
   - **OmniCheck Agentic AI** — Multimodal notebook grading, 4 workspace modes, client-side HTML5 Canvas Top-7% GDPR PII Mask, 64-bit `dHash` anti-plagiarism, and automated `Concept Gap -> Mastery Recovery -> Morning Warm-up` loop.
3. **8-Unit Unified K-12 Digital OS & Enterprise Infrastructure**
   - **Core K-12 SIS & API Gateway** — Central `PostgreSQL 16` Single Source of Truth consolidating `481` legacy forms into `9` normalized modules with Google Workspace RBAC.
   - **LuminaMath Olympiad Platform** — High-concurrency national math olympiad engine (`1,200` simultaneous participants, stateless OMR PDF streaming).
   - **EduStaff HR & Workspace IAM** — `582` staff IAM records, `239` trilingual digital CVs, and QR-verified A4 olympiad diplomas (`13.3 ms` TTFB).
   - **GM-App Admissions MIS**, **SSP Elective Engine**, **3D-Secure Corporate Web CMS**, **5-Agent AI Media OS**, **CampusCast Smart TV Signage (`7` campuses)**, and **Multi-Campus WireGuard SD-WAN / Proxmox LXC (`CT 100 – CT 107`)**.
   - **ERP & Consumer PWA** — **My Family** offline-first PWA and **1C:Enterprise 8.3.25 + Postgres Pro 16** Linux cluster.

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
npm run build    # Full Next.js 16 SSG production build (64 static pages)
```
Pushing to `origin/main` automatically triggers a production deployment on Vercel (`https://niaz.kz`).

> 📖 Read [`AGENTS.md`](./AGENTS.md) and [`STATUS.md`](./STATUS.md) before modifying routes, `src/proxy.ts`, or SEO/CSP headers.
