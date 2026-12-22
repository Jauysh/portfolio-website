"use client";

import { useState } from "react";
import {
  ArrowRight,
  ArrowUpRight,
  ShieldCheck,
  Sparkles,
  Database,
  EyeOff,
  Eye,
  Tv,
  Network,
  Users,
  Trophy,
  BarChart3,
  Cpu,
  Receipt,
  ScanLine,
} from "lucide-react";
import { Link } from "@/i18n/routing";
import { ALL_PROJECTS } from "@/data/projectsData";

export default function FlagshipBento({ locale }: { locale: string }) {
  const [piiMasked, setPiiMasked] = useState(true);

  const enterpriseModules = [
    {
      slug: "factura-b2b",
      icon: Receipt,
      title:
        locale === "kk"
          ? "Factura B2B (Rust)"
          : locale === "ru"
          ? "Factura B2B (Rust)"
          : "Factura B2B (Rust)",
      metric: "1.1 MB · AI OCR · Bank",
    },
    {
      slug: "omr-platform",
      icon: ScanLine,
      title:
        locale === "kk"
          ? "OMR Scanner (SR-6000)"
          : locale === "ru"
          ? "OMR Сканер (SR-6000)"
          : "OMR Scanner (SR-6000)",
      metric: ".NET 8 USB · 6,000/hr",
    },
    {
      slug: "luminamath",
      icon: Trophy,
      title:
        locale === "kk"
          ? "LuminaMath Олимпиадасы"
          : locale === "ru"
          ? "Олимпиада LuminaMath"
          : "LuminaMath Olympiad",
      metric: "1,200 req/s · Live PDF",
    },
    {
      slug: "infomatrix",
      icon: Cpu,
      title:
        locale === "kk"
          ? "Infomatrix IT & AI"
          : locale === "ru"
          ? "Infomatrix IT и ИИ"
          : "Infomatrix IT & AI",
      metric: "AI Screen · QR Jury",
    },
    {
      slug: "hr-orizont",
      icon: Users,
      title:
        locale === "kk"
          ? "EduStaff HR & IAM"
          : locale === "ru"
          ? "EduStaff HR и IAM"
          : "EduStaff HR & IAM",
      metric: "582 IAM · 13.3ms TTFB",
    },
    {
      slug: "gm-app",
      icon: BarChart3,
      title:
        locale === "kk"
          ? "GM-App Қабылдау MIS"
          : locale === "ru"
          ? "GM-App Прием MIS"
          : "GM-App Admissions MIS",
      metric: "30 → 1 DB · 50+ Басшы",
    },
    {
      slug: "smart-tv-signage",
      icon: Tv,
      title:
        locale === "kk"
          ? "CampusCast Smart TV"
          : locale === "ru"
          ? "CampusCast Smart TV"
          : "CampusCast Smart TV",
      metric: "13 MB · HTTP 206 · $0",
    },
    {
      slug: "school-it-infra",
      icon: Network,
      title:
        locale === "kk"
          ? "WireGuard SD-WAN & NOC"
          : locale === "ru"
          ? "WireGuard SD-WAN и NOC"
          : "WireGuard SD-WAN & NOC",
      metric: "8 Sites · 41x TTFB",
    },
  ];

  return (
    <div className="space-y-6">
      {/* Top 3 Commercial Flagship Products */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
        {/* 01 · AUTO-TENDER */}
        <div className="rounded-3xl border border-slate-200 bg-white dark:border-white/10 dark:bg-[#111622] p-6 flex flex-col justify-between gap-5 shadow-sm dark:shadow-none hover:border-amber-500/40 dark:hover:border-amber/40 transition-all">
          <div className="space-y-4">
            <div className="flex items-center justify-between gap-2">
              <span className="text-[10px] font-mono font-bold uppercase tracking-wider px-2.5 py-1 rounded-full bg-amber-500/15 text-amber-700 dark:text-amber border border-amber-500/25">
                {"01 · GOVTECH AI"}
              </span>
              <span className="text-[10px] font-mono text-emerald-600 dark:text-emerald-400">
                $0 Idle · 5 Portals
              </span>
            </div>

            <div>
              <Link href="/projects/auto-tender" className="group inline-block">
                <h3 className="text-lg sm:text-xl font-bold text-slate-900 dark:text-white group-hover:text-amber-600 dark:group-hover:text-amber transition-colors">
                  Auto-Tender Intelligence
                </h3>
              </Link>
              <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 mt-1.5 leading-relaxed">
                {locale === "kk"
                  ? "PDF спецификацияларды 4-қабатты ЖИ верификаторымен тексеріп, РНУ тәуекелін, Pre-RFP бюджеттер мен 1688/OEM маржасын есептейді."
                  : locale === "ru"
                  ? "4-уровневый ИИ-разбор PDF-спецификаций, защита от РНУ, Pre-RFP прогноз и расчет маржи РК / 1688 / OEM."
                  : "4-layer neuro-symbolic PDF verifier flagging blacklist traps, 6–12 mo Pre-RFP budgets, and retail/1688/OEM ROI."}
              </p>
            </div>

            <div className="rounded-2xl border border-slate-200 dark:border-white/10 bg-slate-950 text-slate-200 p-3.5 font-mono text-[11px] space-y-2.5">
              <div className="flex items-center justify-between text-[10px] text-slate-400 border-b border-white/10 pb-2">
                <span>TEMP=0.0 JUDGE</span>
                <span className="text-emerald-400 font-bold">ANTI-RNU: SAFE</span>
              </div>
              <div className="grid grid-cols-3 gap-1.5 text-center">
                <div className="p-2 rounded-xl bg-white/[0.04]">
                  <div className="text-[9px] text-slate-400">RLS Cache</div>
                  <div className="text-xs font-bold text-white mt-0.5">0.005s</div>
                </div>
                <div className="p-2 rounded-xl bg-emerald-500/10 border border-emerald-500/20">
                  <div className="text-[9px] text-emerald-300">Billing</div>
                  <div className="text-xs font-bold text-emerald-400 mt-0.5">Kaspi+Polar</div>
                </div>
                <div className="p-2 rounded-xl bg-amber-500/10 border border-amber-500/20">
                  <div className="text-[9px] text-amber-300">OEM CRM</div>
                  <div className="text-xs font-bold text-amber mt-0.5">411+</div>
                </div>
              </div>
            </div>
          </div>

          <div className="flex items-center justify-between gap-2 pt-3.5 border-t border-slate-200/80 dark:border-white/10">
            <Link
              href="/projects/auto-tender"
              className="inline-flex items-center gap-1 text-xs font-mono font-bold text-slate-900 dark:text-white hover:text-amber-600 dark:hover:text-amber transition-colors"
            >
              <span>
                {locale === "kk" ? "Кейс" : locale === "ru" ? "Кейс" : "Case Study"}
              </span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
            <a
              href="https://tenderscan.kz"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 px-3 py-1.5 rounded-xl bg-amber text-slate-950 font-mono text-[11px] font-bold hover:bg-amber/90 transition-colors"
            >
              <span>tenderscan.kz</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </a>
          </div>
        </div>

        {/* 02 · OMNICHECK V2 */}
        <div className="rounded-3xl border border-slate-200 bg-white dark:border-white/10 dark:bg-[#111622] p-6 flex flex-col justify-between gap-5 shadow-sm dark:shadow-none hover:border-emerald-500/40 transition-all">
          <div className="space-y-4">
            <div className="flex items-center justify-between gap-2">
              <span className="text-[10px] font-mono font-bold uppercase tracking-wider px-2.5 py-1 rounded-full bg-emerald-500/15 text-emerald-700 dark:text-emerald-300 border border-emerald-500/25">
                {"02 · AGENTIC EDTECH"}
              </span>
              <span className="text-[10px] font-mono text-slate-500 dark:text-slate-400">
                4 Modes · 4 Locales
              </span>
            </div>

            <div>
              <Link href="/projects/omnicheck" className="group inline-block">
                <h3 className="text-lg sm:text-xl font-bold text-slate-900 dark:text-white group-hover:text-emerald-600 dark:group-hover:text-emerald-400 transition-colors">
                  OmniCheck v2 AI
                </h3>
              </Link>
              <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 mt-1.5 leading-relaxed">
                {locale === "kk"
                  ? "Қолжазба дәптерлерді Gemini 2.5 Vision-мен тексеріп, Mastery Recovery, таңғы сергіту және «Жылы лебіз» ата-ана есебін жүргізеді."
                  : locale === "ru"
                  ? "Проверка рукописных работ через Gemini 2.5 Vision, Mastery Recovery, разминка класса и «Тёплый отклик» родителям."
                  : "Grades handwritten notebooks with Gemini 2.5 Vision, running Mastery Recovery, Morning Warm-up, and Warm Family Briefings."}
              </p>
            </div>

            {/* Interactive GDPR Shield Toggle */}
            <div className="rounded-2xl border border-slate-200 dark:border-white/10 bg-slate-950 text-slate-200 p-3.5 font-mono text-[11px] space-y-2.5">
              <div className="flex items-center justify-between gap-1.5 border-b border-white/10 pb-2">
                <div className="flex items-center gap-1 text-[10px] truncate">
                  <ShieldCheck className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                  <span className={piiMasked ? "text-emerald-400 font-bold truncate" : "text-rose-400 truncate"}>
                    {piiMasked ? "[TOP-7% PII MASKED]" : "Әлихан С. · 9«А»"}
                  </span>
                </div>
                <button
                  type="button"
                  onClick={() => setPiiMasked(!piiMasked)}
                  className="px-2 py-0.5 rounded-md bg-white/10 hover:bg-white/15 text-[10px] font-bold text-white flex items-center gap-1 shrink-0 cursor-pointer transition-colors"
                >
                  {piiMasked ? <EyeOff className="w-3 h-3 text-emerald-400" /> : <Eye className="w-3 h-3 text-rose-400" />}
                  <span>{piiMasked ? "GDPR ON" : "RAW"}</span>
                </button>
              </div>

              <div className="grid grid-cols-3 gap-1.5 text-center">
                <div className="p-2 rounded-xl bg-white/[0.04]">
                  <div className="text-[9px] text-slate-400">Auth</div>
                  <div className="text-xs font-bold text-white mt-0.5">QR / PIN</div>
                </div>
                <div className="p-2 rounded-xl bg-emerald-500/10 border border-emerald-500/20">
                  <div className="text-[9px] text-emerald-300">Loop</div>
                  <div className="text-xs font-bold text-emerald-400 mt-0.5">Recovery</div>
                </div>
                <div className="p-2 rounded-xl bg-amber-500/10 border border-amber-500/20">
                  <div className="text-[9px] text-amber-300">Stack</div>
                  <div className="text-xs font-bold text-amber mt-0.5">$0 Cloud</div>
                </div>
              </div>
            </div>
          </div>

          <div className="flex items-center justify-between gap-2 pt-3.5 border-t border-slate-200/80 dark:border-white/10">
            <Link
              href="/projects/omnicheck"
              className="inline-flex items-center gap-1 text-xs font-mono font-bold text-slate-900 dark:text-white hover:text-emerald-600 dark:hover:text-emerald-400 transition-colors"
            >
              <span>
                {locale === "kk" ? "Кейс" : locale === "ru" ? "Кейс" : "Case Study"}
              </span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
            <a
              href="https://omnicheck.niaz.kz"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 px-3 py-1.5 rounded-xl bg-emerald-500 text-slate-950 font-mono text-[11px] font-bold hover:bg-emerald-400 transition-colors"
            >
              <span>omnicheck.niaz.kz</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </a>
          </div>
        </div>

        {/* 03 · RUST SMARTBOARD SUITE (OPENNOTE + UNLOCKBOARD) */}
        <div className="rounded-3xl border border-slate-200 bg-white dark:border-white/10 dark:bg-[#111622] p-6 flex flex-col justify-between gap-5 shadow-sm dark:shadow-none hover:border-cyan-500/40 transition-all">
          <div className="space-y-4">
            <div className="flex items-center justify-between gap-2">
              <span className="text-[10px] font-mono font-bold uppercase tracking-wider px-2.5 py-1 rounded-full bg-cyan-500/15 text-cyan-700 dark:text-cyan-300 border border-cyan-500/25">
                {"03 · RUST SMARTBOARD"}
              </span>
              <span className="text-[10px] font-mono text-cyan-600 dark:text-cyan-400">
                Tauri v2 · Axum
              </span>
            </div>

            <div>
              <Link href="/projects/opennote" className="group inline-block">
                <h3 className="text-lg sm:text-xl font-bold text-slate-900 dark:text-white group-hover:text-cyan-600 dark:group-hover:text-cyan-400 transition-colors">
                  OpenNote &amp; UnlockBoard
                </h3>
              </Link>
              <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 mt-1.5 leading-relaxed">
                {locale === "kk"
                  ? "2.3 МБ Rust 4K смарт-тақтасы (0px PDF оверлей, офлайн кілттер) және Ed25519 + офлайн TOTP қолжетімділік бақылауы."
                  : locale === "ru"
                  ? "2.3 МБ Rust 4K-доска (0px оверлей поверх PDF, офлайн-ключи) и контроль доступа на Ed25519 + офлайн TOTP."
                  : "2.3 MB Rust 4K whiteboard (0px PDF overlay, offline keys) paired with Ed25519 + offline TOTP board access control."}
              </p>
            </div>

            <div className="rounded-2xl border border-slate-200 dark:border-white/10 bg-slate-950 text-slate-200 p-3.5 font-mono text-[11px] space-y-2.5">
              <div className="flex items-center justify-between text-[10px] text-slate-400 border-b border-white/10 pb-2">
                <span>RUST DESKTOP + MDM</span>
                <span className="text-cyan-400 font-bold">v1.2.1 LIVE</span>
              </div>
              <div className="grid grid-cols-3 gap-1.5 text-center">
                <div className="p-2 rounded-xl bg-white/[0.04]">
                  <div className="text-[9px] text-slate-400">Installer</div>
                  <div className="text-xs font-bold text-white mt-0.5">2.3 MB</div>
                </div>
                <div className="p-2 rounded-xl bg-cyan-500/10 border border-cyan-500/20">
                  <div className="text-[9px] text-cyan-300">4GB OPS</div>
                  <div className="text-xs font-bold text-cyan-400 mt-0.5">60 FPS</div>
                </div>
                <div className="p-2 rounded-xl bg-emerald-500/10 border border-emerald-500/20">
                  <div className="text-[9px] text-emerald-300">Lock MDM</div>
                  <div className="text-xs font-bold text-emerald-400 mt-0.5">Ed25519</div>
                </div>
              </div>
            </div>
          </div>

          <div className="flex items-center justify-between gap-2 pt-3.5 border-t border-slate-200/80 dark:border-white/10">
            <div className="flex items-center gap-3 text-xs font-mono font-bold">
              <Link
                href="/projects/opennote"
                className="text-slate-900 dark:text-white hover:text-cyan-600 dark:hover:text-cyan-400 transition-colors"
              >
                OpenNote
              </Link>
              <span className="text-slate-300 dark:text-white/20">·</span>
              <Link
                href="/projects/unlockboard"
                className="text-slate-600 dark:text-slate-300 hover:text-cyan-600 dark:hover:text-cyan-400 transition-colors"
              >
                UnlockBoard
              </Link>
            </div>
            <a
              href="https://opennote.niaz.kz"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 px-3 py-1.5 rounded-xl bg-cyan-400 text-slate-950 font-mono text-[11px] font-bold hover:bg-cyan-300 transition-colors"
            >
              <span>opennote.niaz.kz</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </a>
          </div>
        </div>
      </div>

      {/* 04 · 8-UNIT K-12 OS, RUST FINTECH & OMR HARDWARE */}
      <div className="rounded-3xl border border-slate-200 bg-white dark:border-white/10 dark:bg-[#111622] p-6 sm:p-8 space-y-6 shadow-sm dark:shadow-none">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-5 pb-6 border-b border-slate-200 dark:border-white/10">
          <div className="space-y-2 max-w-3xl">
            <div className="flex flex-wrap items-center gap-2">
              <span className="text-[11px] font-mono font-bold uppercase tracking-wider px-2.5 py-1 rounded-full bg-cyan-500/15 text-cyan-700 dark:text-cyan-300 border border-cyan-500/25">
                {"04 · 8-UNIT K-12 OS, RUST FINTECH & HARDWARE"}
              </span>
              <span className="text-[11px] font-mono text-slate-500 dark:text-slate-400">
                PostgreSQL 16 SSOT · Proxmox 9.2 (CT 100–107)
              </span>
            </div>

            <Link href="/projects/core-sis" className="group inline-flex items-center gap-2">
              <Database className="w-6 h-6 text-amber-500 shrink-0" />
              <h3 className="text-xl sm:text-2xl font-bold text-slate-900 dark:text-white group-hover:text-amber-600 dark:group-hover:text-amber transition-colors">
                {locale === "kk"
                  ? "Core SIS Ядросы, Rust FinTech & Аппаратуралық OMR Экожүйесі"
                  : locale === "ru"
                  ? "Ядро Core SIS, Rust FinTech и аппаратная OMR-экосистема"
                  : "Core SIS Hub, Rust FinTech & Hardware-to-Cloud Ecosystem"}
              </h3>
            </Link>

            <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
              {locale === "kk"
                ? "481 форманы біріктірген 100% DB-First PostgreSQL 16 ядросы, 1.1 МБ Rust B2B төлем порталы, Sekonic SR-6000 OMR бұлты, ұлттық олимпиадалар, Smart TV және 8-нүктелі SD-WAN."
                : locale === "ru"
                ? "100% DB-First ядро PostgreSQL 16 вместо 481 формы, 1.1 МБ Rust-портал оплат, облачный OMR (Sekonic SR-6000), национальные олимпиады, Smart TV и SD-WAN на 8 узлов."
                : "100% DB-First PostgreSQL 16 core replacing 481 forms, paired with a 1.1 MB Rust payables portal, Sekonic SR-6000 OMR cloud, national Olympiads, Smart TV, and 8-site SD-WAN."}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3 shrink-0">
            <Link
              href="/projects/core-sis"
              className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-slate-900 text-white dark:bg-amber dark:text-slate-950 font-mono text-xs font-bold hover:opacity-90 transition-all"
            >
              <span>Core SIS Case Study</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
            <Link
              href="/infrastructure"
              className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl border border-slate-200 dark:border-white/15 text-xs font-mono font-semibold text-slate-700 dark:text-slate-200 hover:border-amber-500/40 transition-colors"
            >
              <span>SD-WAN &amp; DMZ</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </Link>
          </div>
        </div>

        {/* 8 Core Enterprise Modules Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
          {enterpriseModules.map((mod) => {
            const Icon = mod.icon;
            return (
              <Link
                key={mod.slug}
                href={`/projects/${mod.slug}`}
                className="group p-4 rounded-2xl border border-slate-200/80 bg-slate-50/70 hover:bg-white dark:border-white/10 dark:bg-white/[0.02] dark:hover:bg-white/[0.05] hover:border-amber-500/40 transition-all flex items-start justify-between gap-3"
              >
                <div className="space-y-1 min-w-0">
                  <div className="flex items-center gap-2">
                    <Icon className="w-4 h-4 text-emerald-600 dark:text-emerald-400 shrink-0" />
                    <span className="text-xs sm:text-sm font-bold text-slate-900 dark:text-white group-hover:text-amber-600 dark:group-hover:text-amber truncate transition-colors">
                      {mod.title}
                    </span>
                  </div>
                  <div className="text-[11px] font-mono text-slate-500 dark:text-slate-400 pl-6 truncate">
                    {mod.metric}
                  </div>
                </div>
                <ArrowUpRight className="w-3.5 h-3.5 text-slate-400 group-hover:text-amber-500 shrink-0 mt-0.5 transition-colors" />
              </Link>
            );
          })}
        </div>

        {/* Additional Systems Strip */}
        <div className="pt-3 border-t border-slate-200/70 dark:border-white/10 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs font-mono">
          <div className="flex flex-wrap items-center gap-2 text-slate-500 dark:text-slate-400">
            <Sparkles className="w-3.5 h-3.5 text-amber-500 shrink-0" />
            <Link
              href="/projects/ssp"
              className="px-2.5 py-1 rounded-lg bg-slate-100 dark:bg-white/5 text-slate-800 dark:text-slate-200 hover:text-amber-600 dark:hover:text-amber transition-colors"
            >
              SSP Electives
            </Link>
            <Link
              href="/projects/corporate-web-cms"
              className="px-2.5 py-1 rounded-lg bg-slate-100 dark:bg-white/5 text-slate-800 dark:text-slate-200 hover:text-amber-600 dark:hover:text-amber transition-colors"
            >
              3D-Secure CMS
            </Link>
            <Link
              href="/projects/media-os"
              className="px-2.5 py-1 rounded-lg bg-slate-100 dark:bg-white/5 text-slate-800 dark:text-slate-200 hover:text-amber-600 dark:hover:text-amber transition-colors"
            >
              Media OS v2.2
            </Link>
            <Link
              href="/projects/my-family"
              className="px-2.5 py-1 rounded-lg bg-slate-100 dark:bg-white/5 text-slate-800 dark:text-slate-200 hover:text-amber-600 dark:hover:text-amber transition-colors"
            >
              «Береке» Family OS
            </Link>
            <Link
              href="/projects/1c-enterprise"
              className="px-2.5 py-1 rounded-lg bg-slate-100 dark:bg-white/5 text-slate-800 dark:text-slate-200 hover:text-amber-600 dark:hover:text-amber transition-colors"
            >
              1C Linux
            </Link>
          </div>

          <Link
            href="/projects"
            className="text-emerald-600 dark:text-emerald-400 font-bold hover:underline inline-flex items-center gap-1 shrink-0"
          >
            <span>
              {locale === "kk"
                ? `Барлық ${ALL_PROJECTS.length} кейс каталогы`
                : locale === "ru"
                ? `Весь каталог (${ALL_PROJECTS.length} систем)`
                : `View All ${ALL_PROJECTS.length} Case Studies`}
            </span>
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>
      </div>
    </div>
  );
}
