"use client";

import { useState } from "react";
import { Calculator, MessageCircle } from "lucide-react";
import { getWhatsAppUrl } from "@/data/siteContent";

export default function ArchitectureBenchmarks({ locale }: { locale: string }) {
  const [mode, setMode] = useState<"business" | "school">("business");

  // Business mode state
  const [staff, setStaff] = useState(25);
  const [manualHoursPerDay, setManualHoursPerDay] = useState(2);
  const [branches, setBranches] = useState(2);

  // School mode state
  const [students, setStudents] = useState(1500);
  const [teachers, setTeachers] = useState(110);
  const [campuses, setCampuses] = useState(3);

  const bizSavedHours = Math.round(staff * manualHoursPerDay * 220 * 0.55);
  const bizSavingsUsd = Math.round(bizSavedHours * 4.5 + branches * 2400);
  const bizSavingsMlnKzt = ((bizSavingsUsd * 500) / 1_000_000).toFixed(1);

  const schoolSavedHours = Math.round(teachers * 36 * 1.25);
  const schoolPapers = Math.round(students * 28);
  const schoolSavingsUsd = Math.round(campuses * 4200 + students * 6.5);

  return (
    <div className="p-6 sm:p-8 rounded-3xl border border-slate-200 bg-white dark:border-white/10 dark:bg-[#111622] shadow-sm dark:shadow-none space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-200 dark:border-white/10 pb-4">
        <div>
          <span className="text-[11px] font-mono uppercase tracking-wider text-emerald-600 dark:text-emerald-400 flex items-center gap-1.5">
            <Calculator className="w-3.5 h-3.5" />
            <span>{"// ROI & SAVINGS CALCULATOR"}</span>
          </span>
          <h3 className="text-lg sm:text-xl font-bold text-slate-900 dark:text-white mt-0.5">
            {locale === "kk"
              ? "Автоматтандырудан түсетін жылдық үнем есептегіші"
              : locale === "ru"
              ? "Калькулятор годовой экономии от автоматизации"
              : "Annual Automation Time & Cost Savings Calculator"}
          </h3>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <div className="inline-flex p-1 rounded-xl bg-slate-100 dark:bg-white/5 border border-slate-200 dark:border-white/10 text-xs font-mono">
            <button
              type="button"
              onClick={() => setMode("business")}
              className={`px-3 py-1.5 rounded-lg font-semibold transition-colors cursor-pointer ${
                mode === "business"
                  ? "bg-slate-900 text-white dark:bg-amber dark:text-slate-950"
                  : "text-slate-600 dark:text-slate-300"
              }`}
            >
              {locale === "kk" ? "Бизнес" : locale === "ru" ? "Бизнес" : "Business"}
            </button>
            <button
              type="button"
              onClick={() => setMode("school")}
              className={`px-3 py-1.5 rounded-lg font-semibold transition-colors cursor-pointer ${
                mode === "school"
                  ? "bg-slate-900 text-white dark:bg-amber dark:text-slate-950"
                  : "text-slate-600 dark:text-slate-300"
              }`}
            >
              {locale === "kk" ? "Мектеп" : locale === "ru" ? "Школа" : "School"}
            </button>
          </div>

          <a
            href={getWhatsAppUrl(locale)}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-emerald-500 text-slate-950 font-mono font-bold text-xs hover:bg-emerald-400 transition-all shrink-0"
          >
            <MessageCircle className="w-3.5 h-3.5" />
            <span>
              {locale === "kk" ? "Есепті талқылау" : locale === "ru" ? "Обсудить расчет" : "Discuss ROI"}
            </span>
          </a>
        </div>
      </div>

      {mode === "business" ? (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
          <div className="lg:col-span-6 space-y-4">
            <div className="space-y-1.5">
              <div className="flex justify-between text-xs font-mono">
                <span className="text-slate-600 dark:text-slate-300">
                  {locale === "kk" ? "Қызметкер саны:" : locale === "ru" ? "Сотрудников:" : "Team size:"}
                </span>
                <span className="font-bold text-slate-900 dark:text-amber">{staff}</span>
              </div>
              <input
                type="range"
                min={5}
                max={200}
                step={5}
                value={staff}
                onChange={(e) => setStaff(Number(e.target.value))}
                aria-label="Team size"
                className="w-full accent-amber-500 cursor-pointer"
              />
            </div>

            <div className="space-y-1.5">
              <div className="flex justify-between text-xs font-mono">
                <span className="text-slate-600 dark:text-slate-300">
                  {locale === "kk"
                    ? "Күнделікті қол еңбегі / Excel (сағ):"
                    : locale === "ru"
                    ? "Ручной труд / Excel в день (ч):"
                    : "Manual / Excel work per day (hrs):"}
                </span>
                <span className="font-bold text-slate-900 dark:text-amber">{manualHoursPerDay}h</span>
              </div>
              <input
                type="range"
                min={1}
                max={6}
                step={0.5}
                value={manualHoursPerDay}
                onChange={(e) => setManualHoursPerDay(Number(e.target.value))}
                aria-label="Manual hours"
                className="w-full accent-amber-500 cursor-pointer"
              />
            </div>

            <div className="space-y-1.5">
              <div className="flex justify-between text-xs font-mono">
                <span className="text-slate-600 dark:text-slate-300">
                  {locale === "kk" ? "Филиал / нүкте саны:" : locale === "ru" ? "Филиалов / точек:" : "Offices / branches:"}
                </span>
                <span className="font-bold text-slate-900 dark:text-amber">{branches}</span>
              </div>
              <input
                type="range"
                min={1}
                max={15}
                step={1}
                value={branches}
                onChange={(e) => setBranches(Number(e.target.value))}
                aria-label="Branches"
                className="w-full accent-amber-500 cursor-pointer"
              />
            </div>
          </div>

          <div className="lg:col-span-6 grid grid-cols-1 sm:grid-cols-3 gap-3">
            <div className="p-4 rounded-2xl border border-emerald-500/25 bg-emerald-500/[0.06] space-y-1">
              <div className="text-[10px] font-mono uppercase text-emerald-700 dark:text-emerald-400">
                {locale === "kk" ? "Үнемделетін уақыт" : locale === "ru" ? "Экономия времени" : "Hours Saved / Yr"}
              </div>
              <div className="text-2xl font-bold font-mono text-slate-900 dark:text-white">
                {bizSavedHours.toLocaleString()}h
              </div>
              <div className="text-[11px] text-slate-600 dark:text-slate-300">
                AI + CRM + 1C
              </div>
            </div>

            <div className="p-4 rounded-2xl border border-amber-500/25 bg-amber-500/[0.06] space-y-1">
              <div className="text-[10px] font-mono uppercase text-amber-700 dark:text-amber">
                {locale === "kk" ? "Жылдық үнем" : locale === "ru" ? "Экономия в год" : "Annual Savings"}
              </div>
              <div className="text-2xl font-bold font-mono text-slate-900 dark:text-white">
                ${bizSavingsUsd.toLocaleString()}
              </div>
              <div className="text-[11px] text-slate-600 dark:text-slate-300">
                ~{bizSavingsMlnKzt} млн ₸
              </div>
            </div>

            <div className="p-4 rounded-2xl border border-cyan-500/25 bg-cyan-500/[0.06] space-y-1">
              <div className="text-[10px] font-mono uppercase text-cyan-700 dark:text-cyan-300">
                {locale === "kk" ? "Өзін ақтауы" : locale === "ru" ? "Окупаемость" : "Payback Period"}
              </div>
              <div className="text-2xl font-bold font-mono text-slate-900 dark:text-white">
                {locale === "kk" ? "1–2 ай" : locale === "ru" ? "1–2 мес" : "1–2 mo"}
              </div>
              <div className="text-[11px] text-slate-600 dark:text-slate-300">
                {locale === "kk" ? "Іске қосу: 1–4 апта" : locale === "ru" ? "Запуск: 1–4 нед." : "Launch: 1–4 wks"}
              </div>
            </div>
          </div>
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
          <div className="lg:col-span-6 space-y-4">
            <div className="space-y-1.5">
              <div className="flex justify-between text-xs font-mono">
                <span className="text-slate-600 dark:text-slate-300">
                  {locale === "kk" ? "Оқушы саны:" : locale === "ru" ? "Учеников:" : "Students:"}
                </span>
                <span className="font-bold text-slate-900 dark:text-amber">
                  {students.toLocaleString()}
                </span>
              </div>
              <input
                type="range"
                min={100}
                max={10000}
                step={100}
                value={students}
                onChange={(e) => setStudents(Number(e.target.value))}
                aria-label="Students"
                className="w-full accent-amber-500 cursor-pointer"
              />
            </div>

            <div className="space-y-1.5">
              <div className="flex justify-between text-xs font-mono">
                <span className="text-slate-600 dark:text-slate-300">
                  {locale === "kk" ? "Мұғалім саны:" : locale === "ru" ? "Учителей:" : "Teachers:"}
                </span>
                <span className="font-bold text-slate-900 dark:text-amber">{teachers}</span>
              </div>
              <input
                type="range"
                min={10}
                max={800}
                step={10}
                value={teachers}
                onChange={(e) => setTeachers(Number(e.target.value))}
                aria-label="Teachers"
                className="w-full accent-amber-500 cursor-pointer"
              />
            </div>

            <div className="space-y-1.5">
              <div className="flex justify-between text-xs font-mono">
                <span className="text-slate-600 dark:text-slate-300">
                  {locale === "kk" ? "Кампус саны:" : locale === "ru" ? "Кампусов:" : "Campuses:"}
                </span>
                <span className="font-bold text-slate-900 dark:text-amber">{campuses}</span>
              </div>
              <input
                type="range"
                min={1}
                max={15}
                step={1}
                value={campuses}
                onChange={(e) => setCampuses(Number(e.target.value))}
                aria-label="Campuses"
                className="w-full accent-amber-500 cursor-pointer"
              />
            </div>
          </div>

          <div className="lg:col-span-6 grid grid-cols-1 sm:grid-cols-3 gap-3">
            <div className="p-4 rounded-2xl border border-emerald-500/25 bg-emerald-500/[0.06] space-y-1">
              <div className="text-[10px] font-mono uppercase text-emerald-700 dark:text-emerald-400">
                {locale === "kk" ? "Үнемделген сағат" : locale === "ru" ? "Часов в год" : "Hours Saved / Yr"}
              </div>
              <div className="text-2xl font-bold font-mono text-slate-900 dark:text-white">
                {schoolSavedHours.toLocaleString()}h
              </div>
              <div className="text-[11px] text-slate-600 dark:text-slate-300">
                OmniCheck + OMR
              </div>
            </div>

            <div className="p-4 rounded-2xl border border-amber-500/25 bg-amber-500/[0.06] space-y-1">
              <div className="text-[10px] font-mono uppercase text-amber-700 dark:text-amber">
                {locale === "kk" ? "Тексерілген жұмыс" : locale === "ru" ? "Работ в год" : "Graded Works / Yr"}
              </div>
              <div className="text-2xl font-bold font-mono text-slate-900 dark:text-white">
                {schoolPapers.toLocaleString()}
              </div>
              <div className="text-[11px] text-slate-600 dark:text-slate-300">
                STEM · OMR · OpenNote
              </div>
            </div>

            <div className="p-4 rounded-2xl border border-cyan-500/25 bg-cyan-500/[0.06] space-y-1">
              <div className="text-[10px] font-mono uppercase text-cyan-700 dark:text-cyan-300">
                {locale === "kk" ? "Жылдық IT үнемі" : locale === "ru" ? "ИТ-экономия / год" : "Annual IT Savings"}
              </div>
              <div className="text-2xl font-bold font-mono text-slate-900 dark:text-white">
                ${schoolSavingsUsd.toLocaleString()}
              </div>
              <div className="text-[11px] text-slate-600 dark:text-slate-300">
                Core SIS + SD-WAN
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
