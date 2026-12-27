import { ArrowRight, FileText } from 'lucide-react';
import { GitHubIcon } from './GitHubIcon';
import { UPGRADE_DIFF } from '../data/guidelinesData';
import type { Lang } from '../types/i18n';
import { t } from '../types/i18n';

interface HeroProps {
  lang: Lang;
}

const METRICS = [
  {
    value: '7',
    label: { zh: '安全与诚实规则', en: 'Safe & Honest Rules' },
  },
  {
    value: '10',
    label: { zh: '专科指南基线（2026-12-27）', en: 'Guideline Domains (2026-12-27)' },
  },
  {
    value: '10 + 7',
    label: { zh: '零容忍关键安全门槛', en: 'Zero-Tolerance Critical Gates' },
  },
  {
    value: '9',
    label: { zh: '明令拦截致害误区', en: 'Harmful Pitfalls Flagged' },
  },
];

export function Hero({ lang }: HeroProps) {
  return (
    <section id="top" className="hero-wash relative overflow-hidden pt-16 pb-20 sm:pt-24 sm:pb-28">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="max-w-4xl">
          <p className="font-mono text-xs tracking-wide text-[var(--accent)] sm:text-[13px]">
            treatment-plans v2.2.0 &nbsp;&middot;&nbsp; Core GRADE (BMJ 2025) + GRADE EtD + GRADE
            GPS (2026) &nbsp;&middot;&nbsp; Baseline 2026-12-27
          </p>

          <h1 className="mt-5 text-[clamp(2.25rem,5vw,4.15rem)] font-extrabold leading-[1.08] tracking-[-0.03em] text-[var(--fg)]">
            {lang === 'zh'
              ? '短小、诚实、可核验的循证治疗方案工作流'
              : 'Short, honest, verifiable evidence-based treatment plans'}
          </h1>

          <p className="mt-6 max-w-2xl text-base leading-relaxed text-[var(--fg-secondary)] sm:text-lg">
            {lang === 'zh' ? (
              <>
                为执业临床医师起草可直接入病历的单页临床卡片（复杂病例 3–4 页）。以
                <strong className="font-semibold text-[var(--fg)]">
                  最佳可得证据 × 患者基线风险/合并症/肝肾功能 × 患者真正诉求
                </strong>
                为核心，拒绝编造数据、拒绝跨体系换算评级、用“关键安全门槛”替代百分比评分。
              </>
            ) : (
              <>
                Drafts chart-ready 1-page clinical cards (or 3–4 pages for complex cases) for
                clinician review. Built on{' '}
                <strong className="font-semibold text-[var(--fg)]">
                  best available evidence × baseline risk, comorbidities &amp; organ function × what
                  the patient wants
                </strong>
                —never inventing facts, never converting ratings, and replacing percentage scores
                with zero-tolerance critical gates.
              </>
            )}
          </p>

          <div className="mt-9 flex flex-wrap items-center gap-3">
            <a href="#workbench" className="btn-primary">
              {lang === 'zh' ? '进入交互工作台' : 'Open Clinical Workbench'}
              <ArrowRight className="h-4 w-4" />
            </a>
            <a href="#templates" className="btn-secondary">
              <FileText className="h-4 w-4" />
              {lang === 'zh' ? '浏览模板与 Skill 源码' : 'Browse Templates & Source'}
            </a>
            <a
              href="https://github.com/bbylw/Clinical-AI-Agent"
              target="_blank"
              rel="noopener noreferrer"
              className="btn-secondary"
            >
              <GitHubIcon className="h-4 w-4" />
              GitHub
            </a>
          </div>
        </div>

        {/* Hairline metric ledger */}
        <dl className="mt-16 grid grid-cols-2 gap-x-8 gap-y-6 border-y border-[var(--border)] py-7 lg:grid-cols-4">
          {METRICS.map((m) => (
            <div key={m.value} className="flex flex-col gap-1">
              <dt className="text-xs font-medium text-[var(--muted)]">{t(m.label, lang)}</dt>
              <dd className="font-mono text-2xl font-semibold tracking-tight text-[var(--fg)] tabular-nums sm:text-3xl">
                {m.value}
              </dd>
            </div>
          ))}
        </dl>

        {/* Compact v1 -> v2.2.0 paradigm shift ledger */}
        <div className="mt-12 surface-panel overflow-hidden rounded-2xl">
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[var(--border)] bg-[var(--bg-subtle)] px-5 py-3.5 sm:px-6">
            <h2 className="text-sm font-semibold text-[var(--fg)]">
              {lang === 'zh'
                ? 'v2.2.0 重大升级对照（相比旧版静态提示词）'
                : 'What Changed in v2.2.0 vs. Legacy Static Prompt'}
            </h2>
            <span className="font-mono text-xs text-[var(--muted)]">
              {lang === 'zh' ? '2026-04 → 2026-12-27' : 'Apr 2026 → Dec 27, 2026'}
            </span>
          </div>
          <div className="overflow-x-auto">
            <table className="clinical-table">
              <thead>
                <tr>
                  <th className="w-36">{lang === 'zh' ? '维度' : 'Area'}</th>
                  <th>{lang === 'zh' ? '旧版局限' : 'Before'}</th>
                  <th>{lang === 'zh' ? 'v2.2.0 新规范' : 'v2.2.0 Standard'}</th>
                </tr>
              </thead>
              <tbody>
                {UPGRADE_DIFF.map((row) => (
                  <tr key={row.topic.en}>
                    <td className="font-semibold text-[var(--fg)] whitespace-nowrap">
                      {t(row.topic, lang)}
                    </td>
                    <td className="text-[var(--muted)]">{t(row.before, lang)}</td>
                    <td className="text-[var(--fg)]">{t(row.after, lang)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </section>
  );
}
