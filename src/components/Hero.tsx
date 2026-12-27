import { useState } from 'react';
import { AlertTriangle, ArrowRight, FileText, ShieldCheck, Stethoscope, User } from 'lucide-react';
import type { Lang } from '../types/i18n';

interface HeroProps {
  lang: Lang;
}

export function Hero({ lang }: HeroProps) {
  const [audience, setAudience] = useState<'clinician' | 'patient'>('clinician');
  const [missingEgfr, setMissingEgfr] = useState(false);
  const [redFlag, setRedFlag] = useState(false);

  return (
    <section
      id="top"
      className="broadsheet-wash relative overflow-hidden pt-10 pb-20 sm:pt-14 sm:pb-28"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        {/* Archival masthead line */}
        <div className="flex flex-wrap items-center justify-between gap-2 border-y border-[var(--rule-strong)] py-2.5 font-mono text-[11px] tracking-wider uppercase text-[var(--ink-muted)]">
          <span>
            {lang === 'zh'
              ? '循证临床方案手稿 · 第 2.2.0 版'
              : 'Clinical Evidence Monograph · Ed. 2.2.0'}
          </span>
          <span>Core GRADE (BMJ 2025) · EtD · GPS (2026)</span>
          <span className="text-[var(--viridian)]">Baseline 2026-12-27</span>
        </div>

        {/* Asymmetric editorial spread */}
        <div className="mt-10 grid items-start gap-12 lg:grid-cols-12 lg:gap-10">
          {/* Left: Monumental Typography + Formula */}
          <div className="lg:col-span-6 lg:pt-4">
            <h1 className="font-display text-[clamp(2.35rem,4.3vw,4.15rem)] font-medium leading-[1.08] tracking-[-0.025em] text-[var(--ink)]">
              {lang === 'zh' ? (
                <>
                  短小、诚实、
                  <br />
                  <span className="sm:whitespace-nowrap">
                    <span className="italic text-[var(--viridian)]">可核验</span>的循证方案
                  </span>
                </>
              ) : (
                <>
                  Short, honest,
                  <br />
                  <span className="italic text-[var(--viridian)]">verifiable</span> care plans
                </>
              )}
            </h1>

            <p className="mt-7 max-w-xl text-base leading-[1.75] text-[var(--ink-2)]">
              {lang === 'zh'
                ? '这不是一份堆砌静态指南的长提示词，而是一套供执业临床医师审核的精密工作流——拒绝编造化验数值，拒绝跨体系换算评级，用零容忍关键安全门槛取代百分比平均分。'
                : 'Not a bloated static prompt—a precision drafting discipline for clinician review. It never invents patient facts, never converts rating systems, and replaces percentage scores with zero-tolerance critical gates.'}
            </p>

            {/* Editorial Equation */}
            <div className="mt-8 border-l-2 border-[var(--ink)] pl-5">
              <div className="font-mono text-[10px] uppercase tracking-[0.12em] text-[var(--ink-muted)]">
                {lang === 'zh' ? '核心决策方程' : 'Core Decision Equation'}
              </div>
              <p className="font-display mt-1.5 text-lg leading-snug italic text-[var(--ink)] sm:text-xl">
                {lang === 'zh'
                  ? '最佳可得证据 × 基线风险 / 合并症 / 肝肾功能 × 患者真正诉求'
                  : 'Best available evidence × baseline risk, comorbidities & organ function × what the patient wants'}
              </p>
            </div>

            <div className="mt-9 flex flex-wrap items-center gap-3">
              <a href="#workbench" className="btn-ink">
                {lang === 'zh' ? '打开临床仪器台' : 'Open Clinical Instruments'}
                <ArrowRight className="h-4 w-4" />
              </a>
              <a href="#templates" className="btn-outline">
                <FileText className="h-4 w-4" />
                {lang === 'zh' ? '翻阅 10 份原稿' : 'Read 10 Source Files'}
              </a>
            </div>

            {/* Quiet broadsheet ledger */}
            <dl className="mt-12 grid grid-cols-2 gap-6 border-t border-[var(--rule)] pt-6 sm:grid-cols-4">
              <div>
                <dt className="font-mono text-[10px] uppercase tracking-wider text-[var(--ink-muted)]">
                  {lang === 'zh' ? '诚实铁律' : 'Safety Rules'}
                </dt>
                <dd className="font-display mt-1 text-3xl font-medium text-[var(--ink)] tabular-nums">
                  07
                </dd>
              </div>
              <div>
                <dt className="font-mono text-[10px] uppercase tracking-wider text-[var(--ink-muted)]">
                  {lang === 'zh' ? '指南专科' : 'Domains'}
                </dt>
                <dd className="font-display mt-1 text-3xl font-medium text-[var(--ink)] tabular-nums">
                  10
                </dd>
              </div>
              <div>
                <dt className="font-mono text-[10px] uppercase tracking-wider text-[var(--ink-muted)]">
                  {lang === 'zh' ? '安全门槛' : 'Critical Gates'}
                </dt>
                <dd className="font-display mt-1 text-3xl font-medium text-[var(--ink)] tabular-nums">
                  10+7
                </dd>
              </div>
              <div>
                <dt className="font-mono text-[10px] uppercase tracking-wider text-[var(--ink-muted)]">
                  {lang === 'zh' ? '致害误区' : 'Hard Stops'}
                </dt>
                <dd className="font-display mt-1 text-3xl font-medium text-[var(--vermilion)] tabular-nums">
                  09
                </dd>
              </div>
            </dl>
          </div>

          {/* Right: LIVE Interactive 1-Page Clinical Folio Card */}
          <div className="lg:col-span-6">
            <div className="folio-card rounded-2xl p-5 sm:p-7">
              {/* Interactive controls strip */}
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[var(--rule)] pb-4">
                <div
                  className="inline-flex rounded-full border border-[var(--rule-strong)] bg-[var(--paper)] p-0.5"
                  role="group"
                  aria-label={lang === 'zh' ? '受众视角切换' : 'Audience mode'}
                >
                  <button
                    id="hero-view-clinician"
                    type="button"
                    onClick={() => setAudience('clinician')}
                    aria-pressed={audience === 'clinician'}
                    className={`inline-flex cursor-pointer items-center gap-1.5 rounded-full px-3 py-1 text-xs font-semibold transition-colors ${
                      audience === 'clinician'
                        ? 'bg-[var(--ink)] text-[var(--folio)]'
                        : 'text-[var(--ink-muted)] hover:text-[var(--ink)]'
                    }`}
                  >
                    <Stethoscope className="h-3.5 w-3.5" />
                    {lang === 'zh' ? '医生版' : 'Clinician'}
                  </button>
                  <button
                    id="hero-view-patient"
                    type="button"
                    onClick={() => setAudience('patient')}
                    aria-pressed={audience === 'patient'}
                    className={`inline-flex cursor-pointer items-center gap-1.5 rounded-full px-3 py-1 text-xs font-semibold transition-colors ${
                      audience === 'patient'
                        ? 'bg-[var(--ink)] text-[var(--folio)]'
                        : 'text-[var(--ink-muted)] hover:text-[var(--ink)]'
                    }`}
                  >
                    <User className="h-3.5 w-3.5" />
                    {lang === 'zh' ? '患者版' : 'Patient'}
                  </button>
                </div>

                <div className="flex flex-wrap gap-1.5">
                  <button
                    id="hero-toggle-egfr"
                    type="button"
                    onClick={() => setMissingEgfr((v) => !v)}
                    aria-pressed={missingEgfr}
                    className={`cursor-pointer rounded-full border px-2.5 py-1 font-mono text-[11px] font-medium transition-colors ${
                      missingEgfr
                        ? 'border-[var(--ochre)] bg-[var(--ochre-soft)] text-[var(--ochre)]'
                        : 'border-[var(--rule)] bg-[var(--paper)] text-[var(--ink-muted)] hover:text-[var(--ink)]'
                    }`}
                  >
                    {missingEgfr ? '● ' : '○ '}
                    {lang === 'zh' ? '模拟缺 eGFR' : 'Missing eGFR'}
                  </button>
                  <button
                    id="hero-toggle-emergency"
                    type="button"
                    onClick={() => setRedFlag((v) => !v)}
                    aria-pressed={redFlag}
                    className={`cursor-pointer rounded-full border px-2.5 py-1 font-mono text-[11px] font-medium transition-colors ${
                      redFlag
                        ? 'border-[var(--vermilion)] bg-[var(--vermilion-soft)] text-[var(--vermilion)]'
                        : 'border-[var(--rule)] bg-[var(--paper)] text-[var(--ink-muted)] hover:text-[var(--ink)]'
                    }`}
                  >
                    {redFlag ? '● ' : '○ '}
                    {lang === 'zh' ? '模拟红旗急症' : 'Red-flag'}
                  </button>
                </div>
              </div>

              {/* Emergency Line-1 Banner (Step 1 override!) */}
              {redFlag && (
                <div
                  className="folio-enter mt-4 flex items-start gap-2.5 rounded-xl border border-[var(--vermilion)]/40 bg-[var(--vermilion-soft)] px-4 py-3 text-xs leading-relaxed text-[var(--vermilion)]"
                  role="alert"
                >
                  <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0" />
                  <div>
                    <strong className="font-semibold">
                      {lang === 'zh'
                        ? '第一步急症置顶 · 暂停常规方案：'
                        : 'STEP 1 EMERGENCY FIRST · Routine plan deferred: '}
                    </strong>
                    {lang === 'zh'
                      ? '若出现胸痛/呼吸困难/局灶神经缺损或酮症表现，立即拨打 [当地急救电话，如 120 / 911 / 999]。患者稳定后再继续下表。'
                      : 'For chest pain, dyspnea, focal deficit, or DKA signs, call [local emergency number: 120 / 911 / 999]. Defer routine orders until stable.'}
                  </div>
                </div>
              )}

              {/* Folio Header */}
              <div className="mt-5 flex items-baseline justify-between gap-2">
                <div>
                  <div className="font-mono text-[10px] uppercase tracking-widest text-[var(--ink-muted)]">
                    {lang === 'zh'
                      ? '合成演示卡片 · PT-001（非真实病例）'
                      : 'SYNTHETIC DEMO FOLIO · PT-001'}
                  </div>
                  <h2 className="font-display mt-0.5 text-xl font-medium text-[var(--ink)]">
                    {audience === 'clinician'
                      ? lang === 'zh'
                        ? '单页治疗方案草案（供医师核准）'
                        : 'One-Page Treatment Plan Draft'
                      : lang === 'zh'
                        ? '带给医生讨论的备忘草稿'
                        : 'Questions to Take to Your Clinician'}
                  </h2>
                </div>
                <span className="stamp-neutral shrink-0">DRAFT · 2026</span>
              </div>

              <div className="editorial-double-rule mt-3" />

              {/* Case Summary Grid */}
              <dl className="mt-4 grid grid-cols-1 gap-2.5 text-xs sm:grid-cols-2">
                <div className="rounded-lg bg-[var(--folio-tint)] px-3 py-2">
                  <dt className="font-mono text-[10px] uppercase text-[var(--ink-muted)]">
                    {lang === 'zh' ? '患者诉求' : 'What matters'}
                  </dt>
                  <dd className="mt-0.5 font-medium text-[var(--ink)]">
                    {lang === 'zh'
                      ? '“能步行去菜场不喘气，少吃几颗药。”'
                      : '“Walk to the market without stopping; fewer pills.”'}
                  </dd>
                </div>
                <div
                  className={`rounded-lg px-3 py-2 transition-colors ${
                    missingEgfr ? 'bg-[var(--ochre-soft)]' : 'bg-[var(--folio-tint)]'
                  }`}
                >
                  <dt
                    className={`font-mono text-[10px] uppercase ${
                      missingEgfr ? 'text-[var(--ochre)]' : 'text-[var(--ink-muted)]'
                    }`}
                  >
                    {missingEgfr
                      ? lang === 'zh'
                        ? 'MISSING INPUTS（缺失项）'
                        : 'MISSING INPUTS'
                      : lang === 'zh'
                        ? '关键指标'
                        : 'Key Findings'}
                  </dt>
                  <dd className="mt-0.5 font-mono text-[11px] font-medium text-[var(--ink)]">
                    {missingEgfr
                      ? lang === 'zh'
                        ? 'eGFR 未提供 → 影响二甲双胍/SGLT2i 医嘱'
                        : 'eGFR missing → gates metformin / SGLT2i'
                      : 'eGFR [lab] · BP [mmHg] · K+ [mmol/L]'}
                  </dd>
                </div>
              </dl>

              {/* Dynamic Order / Question Row */}
              <div
                className={`mt-4 space-y-2.5 border-t border-[var(--rule)] pt-4 transition-opacity ${
                  redFlag ? 'opacity-45' : 'opacity-100'
                }`}
              >
                <div className="flex flex-wrap items-start justify-between gap-2 text-xs">
                  <div className="min-w-0 flex-1">
                    <div className="font-semibold text-[var(--ink)]">
                      {audience === 'clinician'
                        ? missingEgfr
                          ? lang === 'zh'
                            ? '条件式医嘱：二甲双胍方案'
                            : 'Conditional order: Metformin'
                          : lang === 'zh'
                            ? '核准医嘱示例：按合并症与肾功能选药'
                            : 'Sample order: Comorbidity-guided therapy'
                        : lang === 'zh'
                          ? '想向医生确认的问题'
                          : 'Question to raise with clinician'}
                    </div>
                    <p className="mt-1 leading-relaxed text-[var(--ink-2)]">
                      {audience === 'clinician'
                        ? missingEgfr
                          ? lang === 'zh'
                            ? '若 eGFR ≥30 则按说明书起始/维持；若 <30 则禁用并改选替代方案。病日脱水时暂停。'
                            : 'If eGFR ≥30, follow current label; if <30, contraindicated—choose alternative. Pause on sick days.'
                          : lang === 'zh'
                            ? '依据当前核实说明书与 eGFR 决定剂量；同时列出替代终点（HbA1c 对应微血管结局）与获益/危害监测阈值。'
                            : 'Dose per opened label & eGFR; label HbA1c as surrogate for microvascular outcomes with monitoring thresholds.'
                        : missingEgfr
                          ? lang === 'zh'
                            ? '“我最近的肾功能（eGFR）是多少？这个结果会改变目前正在吃的糖尿病药物吗？”'
                            : '“What is my latest kidney result (eGFR), and does it change whether this medicine is safe for me?”'
                          : lang === 'zh'
                            ? '“这个药对我最在意的步行耐力有帮助吗？如果出现呕吐腹泻，哪几种药要先停？”'
                            : '“Does this option help my walking goal? If I get sick with vomiting or diarrhea, which pills should I pause?”'}
                    </p>
                  </div>
                  <span className={missingEgfr ? 'stamp-ochre' : 'stamp-viridian'}>
                    {missingEgfr
                      ? lang === 'zh'
                        ? '条件式'
                        : 'CONDITIONAL'
                      : lang === 'zh'
                        ? '原文分级'
                        : 'VERBATIM RATING'}
                  </span>
                </div>

                <div className="flex flex-wrap items-center justify-between gap-2 border-t border-[var(--rule)] pt-3 text-[11px] text-[var(--ink-muted)]">
                  <span className="inline-flex items-center gap-1.5 font-mono">
                    <ShieldCheck className="h-3.5 w-3.5 text-[var(--viridian)]" />
                    {lang === 'zh' ? '门槛校验：无百分比打分' : 'Critical gates · zero % score'}
                  </span>
                  <span className="font-mono">
                    {lang === 'zh' ? '去标识化：仅留年份 2026' : 'Safe Harbor: year only (2026)'}
                  </span>
                </div>
              </div>
            </div>
            <p className="mt-3 text-center font-mono text-[10px] tracking-wide text-[var(--ink-muted)]">
              {lang === 'zh'
                ? '↑ 点击上方按钮，实时体验受众切换、缺失值条件改写与急症置顶机制'
                : '↑ Toggle audience, Missing eGFR, or Red-flag above to watch v2.2.0 rules react live'}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
