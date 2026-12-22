"use client";

import {
  ArrowRight,
  ArrowUpRight,
  CheckCircle2,
  MessageCircle,
  ShieldCheck,
  Sparkles,
  Clock,
  FileCheck2,
} from "lucide-react";
import { Link } from "@/i18n/routing";
import { useLocale } from "next-intl";
import {
  BUSINESS_SOLUTIONS,
  WORK_STEPS,
  WHATSAPP_DISPLAY,
  getWhatsAppUrl,
} from "@/data/siteContent";
import { pickLocale } from "@/data/types";
import ArchitectureBenchmarks from "@/components/ArchitectureBenchmarks";

export default function BusinessLandingPage() {
  const locale = useLocale();

  const readyProducts = [
    {
      name: "Auto-Tender",
      domain: "tenderscan.kz",
      url: "https://tenderscan.kz",
      desc:
        locale === "kk"
          ? "Тендерлік PDF құжаттарды секундта тексеріп, РНУ қаупі мен нақты маржаны есептейді."
          : locale === "ru"
          ? "За секунды проверяет тендерные PDF, выявляет риски РНУ и считает чистую маржу."
          : "Checks tender PDFs in seconds, flags blacklist risks, and calculates net margin.",
    },
    {
      name: "OmniCheck AI",
      domain: "omnicheck.niaz.kz",
      url: "https://omnicheck.niaz.kz",
      desc:
        locale === "kk"
          ? "Мектептер мен оқу орталықтарында дәптер тексеру уақытын 80% үнемдейді."
          : locale === "ru"
          ? "Сокращает время проверки тетрадей в школах и учебных центрах на 80%."
          : "Cuts homework grading time by 80% for schools and tutoring centers.",
    },
    {
      name: "OpenNote",
      domain: "opennote.niaz.kz",
      url: "https://opennote.niaz.kz",
      desc:
        locale === "kk"
          ? "Сыныптағы интерактивті тақталарды қатусыз, лезде жұмыс істететін жеңіл бағдарлама."
          : locale === "ru"
          ? "Сверхлегкая программа для школьных смарт-досок — работает мгновенно без зависаний."
          : "Ultra-fast smartboard software that eliminates lag on classroom interactive panels.",
    },
  ];

  const trustPillars = [
    {
      icon: ShieldCheck,
      title:
        locale === "kk"
          ? "Делдалсыз — тікелей архитектормен"
          : locale === "ru"
          ? "Без посредников и наценок агентств"
          : "Direct with the Principal Architect",
      desc:
        locale === "kk"
          ? "Мәселеңізді менеджер емес, жүйені өзі жобалайтын инженер тікелей тыңдап шешеді."
          : locale === "ru"
          ? "Вашу задачу сразу разбирает и решает сам инженер-архитектор, а не менеджер по продажам."
          : "Zero agency middlemen — the engineer who designs and ships your system works directly with you.",
    },
    {
      icon: FileCheck2,
      title:
        locale === "kk"
          ? "Ресми ЖК «NIAZ» · Шарт · ЭСФ · АВР"
          : locale === "ru"
          ? "Официально ИП «NIAZ» · Договор · ЭСФ · АВР"
          : "Official B2B Contract & Invoicing",
      desc:
        locale === "kk"
          ? "Қазақстан мен халықаралық компаниялармен ресми шот, жабылу құжаттары және нақты мерзіммен."
          : locale === "ru"
          ? "Полный пакет закрывающих документов (ЭСФ, АВР), прозрачная смета и фиксированные сроки."
          : "Clear deliverables, fixed pricing, and formal B2B invoicing for local and global clients.",
    },
    {
      icon: Clock,
      title:
        locale === "kk"
          ? "1–4 аптада нақты нәтиже"
          : locale === "ru"
          ? "Рабочий результат за 1–4 недели"
          : "Live System in 1–4 Weeks",
      desc:
        locale === "kk"
          ? "18 өндірістік жүйеде тексерілген дайын модульдер арқасында 3 есе жылдам іске қосамыз."
          : locale === "ru"
          ? "За счет готовых модулей из 18 рабочих проектов запускаем решения в 3 раза быстрее рынка."
          : "Proven building blocks from 18 production systems let us launch 3x faster than custom agencies.",
    },
  ];

  return (
    <div className="min-h-screen bg-slate-50 text-slate-600 dark:bg-[#0B0E14] dark:text-slate-gray font-sans">
      <div className="fixed inset-0 bg-[radial-gradient(circle_at_top_right,#d1fae5,#f8fafc)] dark:bg-[radial-gradient(circle_at_top_right,#0f2922,#0B0E14)] -z-10" />

      <main className="max-w-5xl mx-auto px-4 sm:px-6 pt-20 pb-20 lg:py-28 space-y-14 sm:space-y-18">
        {/* 1. CLEAN BUSINESS HERO */}
        <section className="rounded-3xl border border-slate-200 bg-white dark:border-white/10 dark:bg-[#111622] p-7 sm:p-11 shadow-xl space-y-6">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/25 text-xs font-mono font-semibold text-emerald-700 dark:text-emerald-300">
            <Sparkles className="w-3.5 h-3.5 shrink-0" />
            <span>
              {locale === "kk"
                ? "ЖК «NIAZ» · Кәсіпкерлерге арналған AI және IT шешімдер"
                : locale === "ru"
                ? "ИП «NIAZ» · Понятные AI и ИТ-решения для бизнеса"
                : "NIAZ Studio · Turnkey AI & IT Solutions for Business"}
            </span>
          </div>

          <h1 className="text-3xl sm:text-5xl font-bold tracking-tight text-slate-900 dark:text-white leading-[1.12] max-w-4xl">
            {locale === "kk"
              ? "Бизнесіңізді Excel хаосынан, қол еңбегінен және IT-ақаулардан арылтамыз"
              : locale === "ru"
              ? "Избавим ваш бизнес от хаоса в Excel, ручного труда и постоянных ИТ-сбоев"
              : "Free your business from Excel chaos, manual work, and IT downtime"}
          </h1>

          <p className="text-base sm:text-lg text-slate-600 dark:text-slate-300 leading-relaxed max-w-3xl">
            {locale === "kk"
              ? "Артық IT-терминсіз: 15 минутта бизнесіңіздегі басты шығынды тауып, 1–4 аптада жұмыс істейтін дайын жүйені қосып беремін."
              : locale === "ru"
              ? "Без сложного жаргона: за 15 минут найдем главную точку потерь в процессах и за 1–4 недели запустим работающую систему."
              : "No technical jargon: in 15 minutes we identify your biggest operational bottleneck and launch a working system in 1–4 weeks."}
          </p>

          <div className="flex flex-col sm:flex-row flex-wrap items-stretch sm:items-center gap-3 pt-1">
            <a
              href={getWhatsAppUrl(locale)}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-emerald-500 text-slate-950 font-bold text-sm sm:text-base hover:bg-emerald-400 transition-all shadow-lg shadow-emerald-500/20"
            >
              <MessageCircle className="w-4 h-4 shrink-0" />
              <span>
                {locale === "kk"
                  ? `WhatsApp-қа жазу (${WHATSAPP_DISPLAY})`
                  : locale === "ru"
                  ? `Написать в WhatsApp (${WHATSAPP_DISPLAY})`
                  : `Chat on WhatsApp (${WHATSAPP_DISPLAY})`}
              </span>
            </a>

            <Link
              href="/contact"
              className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-slate-900 text-white dark:bg-amber dark:text-slate-950 font-semibold text-sm sm:text-base hover:opacity-90 transition-all"
            >
              <span>
                {locale === "kk"
                  ? "Тегін 15-мин диагностика"
                  : locale === "ru"
                  ? "Бесплатный разбор (15 мин)"
                  : "Book Free 15-Min Audit"}
              </span>
              <ArrowRight className="w-4 h-4 shrink-0" />
            </Link>
          </div>

          <div className="flex flex-wrap gap-2 pt-2 text-[11px] font-mono text-slate-500 dark:text-slate-400">
            <span className="px-2.5 py-1 rounded-lg bg-slate-100 dark:bg-white/5">
              ✓ {locale === "kk" ? "18 тірі жүйе" : locale === "ru" ? "18 живых систем" : "18 Live Systems"}
            </span>
            <span className="px-2.5 py-1 rounded-lg bg-slate-100 dark:bg-white/5">
              ✓ {locale === "kk" ? "Ресми шарт · ЭСФ · АВР" : locale === "ru" ? "Договор · ЭСФ · АВР" : "Official B2B Contract"}
            </span>
            <span className="px-2.5 py-1 rounded-lg bg-slate-100 dark:bg-white/5">
              ✓ {locale === "kk" ? "Делдалсыз тікелей жұмыс" : locale === "ru" ? "Напрямую без посредников" : "Direct Delivery"}
            </span>
          </div>
        </section>

        {/* 2. 4 CLEAR BUSINESS PROBLEMS -> SOLUTIONS */}
        <section className="space-y-5">
          <div>
            <h2 className="text-xs font-mono tracking-widest text-emerald-600 dark:text-emerald-400 uppercase">
              {"// 01 · "}
              {locale === "kk"
                ? "ҚАНДАЙ ПРОБЛЕМАНЫ ШЕШЕМІЗ?"
                : locale === "ru"
                ? "КАКИЕ ПРОБЛЕМЫ РЕШАЕМ?"
                : "PROBLEMS WE SOLVE"}
            </h2>
            <p className="text-2xl sm:text-3xl font-bold text-slate-900 dark:text-white mt-1">
              {locale === "kk"
                ? "Сіздің бизнесіңізде мына 4 мәселенің бірі бар ма?"
                : locale === "ru"
                ? "Узнаете одну из этих 4 задач в своем бизнесе?"
                : "Facing one of these 4 operational bottlenecks?"}
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {BUSINESS_SOLUTIONS.map((item) => (
              <div
                key={item.id}
                className="p-6 rounded-2xl border border-slate-200 bg-white dark:border-white/10 dark:bg-[#111622] flex flex-col justify-between gap-4 shadow-sm dark:shadow-none"
              >
                <div className="space-y-2">
                  <div className="flex items-center justify-between gap-2">
                    <CheckCircle2 className="w-5 h-5 text-emerald-500 shrink-0" />
                    <span className="text-[11px] font-mono px-2.5 py-0.5 rounded-full bg-emerald-500/10 text-emerald-700 dark:text-emerald-300">
                      {pickLocale(item.resultTag, locale)}
                    </span>
                  </div>
                  <h3 className="text-lg font-bold text-slate-900 dark:text-white">
                    {pickLocale(item.pain, locale)}
                  </h3>
                  <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                    {pickLocale(item.solution, locale)}
                  </p>
                </div>

                <div className="flex items-center justify-between pt-3 border-t border-slate-100 dark:border-white/10 text-xs font-mono">
                  <Link
                    href={item.href}
                    className="text-slate-700 dark:text-slate-200 hover:text-amber-600 dark:hover:text-amber inline-flex items-center gap-1 font-semibold"
                  >
                    <span>{locale === "kk" ? "Нақты кейсті көру" : locale === "ru" ? "Посмотреть кейс" : "View case"}</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                  <a
                    href={getWhatsAppUrl(locale)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-emerald-600 dark:text-emerald-400 font-bold hover:underline"
                  >
                    WhatsApp →
                  </a>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* 3. 3 READY-TO-USE LIVE PRODUCTS */}
        <section className="space-y-5">
          <div>
            <h2 className="text-xs font-mono tracking-widest text-amber-600 dark:text-amber uppercase">
              {"// 02 · "}
              {locale === "kk"
                ? "ДӘЛ ҚАЗІР ҚОСУҒА БОЛАТЫН ДАЙЫН ӨНІМДЕР"
                : locale === "ru"
                ? "ГОТОВЫЕ ПРОДУКТЫ (МОЖНО ЗАПУСТИТЬ СЕГОДНЯ)"
                : "READY-TO-USE LIVE PRODUCTS"}
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {readyProducts.map((prod) => (
              <a
                key={prod.domain}
                href={prod.url}
                target="_blank"
                rel="noopener noreferrer"
                className="group p-5 rounded-2xl border border-slate-200 bg-white dark:border-white/10 dark:bg-[#111622] hover:border-amber-500/40 transition-all flex flex-col justify-between gap-3"
              >
                <div className="space-y-1.5">
                  <div className="flex items-center justify-between gap-2">
                    <h3 className="text-base font-bold text-slate-900 dark:text-white group-hover:text-amber-600 dark:group-hover:text-amber transition-colors">
                      {prod.name}
                    </h3>
                    <ArrowUpRight className="w-4 h-4 text-slate-400 group-hover:text-amber-500 shrink-0" />
                  </div>
                  <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                    {prod.desc}
                  </p>
                </div>
                <span className="text-xs font-mono text-emerald-600 dark:text-emerald-400 font-semibold">
                  {prod.domain} ↗
                </span>
              </a>
            ))}
          </div>
        </section>

        {/* 4. TRUST PILLARS + 3-STEP PROCESS */}
        <section className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {trustPillars.map((p, idx) => {
              const Icon = p.icon;
              return (
                <div
                  key={idx}
                  className="p-5 rounded-2xl border border-slate-200 bg-white dark:border-white/10 dark:bg-white/[0.02] space-y-2"
                >
                  <Icon className="w-5 h-5 text-emerald-500" />
                  <h3 className="text-sm sm:text-base font-bold text-slate-900 dark:text-white">
                    {p.title}
                  </h3>
                  <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
                    {p.desc}
                  </p>
                </div>
              );
            })}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {WORK_STEPS.map((s) => (
              <div
                key={s.step}
                className="p-5 rounded-2xl border border-amber-500/20 bg-amber-500/[0.04] space-y-1.5"
              >
                <span className="text-xs font-mono font-bold text-amber-600 dark:text-amber">
                  {locale === "kk" ? `ҚАДАМ ${s.step}` : locale === "ru" ? `ШАГ ${s.step}` : `STEP ${s.step}`}
                </span>
                <h3 className="text-sm sm:text-base font-bold text-slate-900 dark:text-white">
                  {pickLocale(s.title, locale)}
                </h3>
                <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
                  {pickLocale(s.desc, locale)}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* 5. BUSINESS ROI CALCULATOR */}
        <ArchitectureBenchmarks locale={locale} />

        {/* 6. FINAL DIRECT CONVERSION CTA */}
        <section className="rounded-3xl border border-slate-200 dark:border-white/10 bg-slate-900 text-white p-7 sm:p-10 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6">
          <div className="space-y-2 max-w-2xl">
            <h2 className="text-xl sm:text-2xl font-bold leading-snug">
              {locale === "kk"
                ? "Қай жерде уақыт пен ақша жоғалтып жатқаныңызды 15 минутта бірге есептейік"
                : locale === "ru"
                ? "Давайте за 15 минут разберем, где ваш бизнес теряет время и деньги"
                : "Let's spend 15 minutes mapping where automation saves you the most"}
            </h2>
            <p className="text-sm text-slate-300">
              {locale === "kk"
                ? "Міндеттемесіз тегін кеңес. WhatsApp немесе Telegram-ға жаза салыңыз."
                : locale === "ru"
                ? "Бесплатная консультация без обязательств. Просто напишите в WhatsApp или Telegram."
                : "Zero-obligation consultation. Reach out directly on WhatsApp or Telegram."}
            </p>
          </div>

          <div className="flex flex-col sm:flex-row gap-3 w-full lg:w-auto shrink-0">
            <a
              href={getWhatsAppUrl(locale)}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-emerald-500 text-slate-950 font-bold hover:bg-emerald-400 transition-colors text-sm"
            >
              <MessageCircle className="w-4 h-4 shrink-0" />
              <span>WhatsApp</span>
            </a>
            <a
              href="https://t.me/jauysh"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-xl bg-white/10 text-white font-semibold hover:bg-white/20 transition-colors text-sm"
            >
              <span>Telegram (@jauysh)</span>
            </a>
            <Link
              href="/contact"
              className="inline-flex items-center justify-center gap-1.5 px-5 py-3.5 rounded-xl bg-amber text-slate-950 font-bold hover:bg-amber/90 transition-colors text-sm"
            >
              <span>{locale === "kk" ? "Өтінім" : locale === "ru" ? "Заявка" : "Form"}</span>
              <ArrowRight className="w-4 h-4 shrink-0" />
            </Link>
          </div>
        </section>
      </main>
    </div>
  );
}
