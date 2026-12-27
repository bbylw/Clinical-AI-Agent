import { useState } from 'react';
import { CheckCircle2, FileCode2 } from 'lucide-react';
import { WORKFLOW_STEPS } from '../data/workflowData';
import type { Lang } from '../types/i18n';
import { t } from '../types/i18n';

interface WorkflowSectionProps {
  lang: Lang;
}

export function WorkflowSection({ lang }: WorkflowSectionProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const current = WORKFLOW_STEPS[activeIndex] ?? WORKFLOW_STEPS[0]!;

  return (
    <section id="workflow" className="hairline-t bg-[var(--bg-subtle)] py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="max-w-2xl">
          <p className="font-mono text-xs font-medium uppercase tracking-wider text-[var(--accent)]">
            {lang === 'zh' ? '02 · 标准化临床流程' : '02 · 7-Step Clinical Workflow'}
          </p>
          <h2 className="mt-3 text-3xl font-bold tracking-tight text-[var(--fg)] sm:text-4xl">
            {lang === 'zh'
              ? '从急症排查到安全门槛交付'
              : 'From emergency screening to critical-gate sign-off'}
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-[var(--muted)] sm:text-base">
            {lang === 'zh'
              ? '点击任意步骤查看核查动作、预期输出与对应的技能参考文件。'
              : 'Select any step to inspect its exact checks, deliverable output, and source file.'}
          </p>
        </div>

        <div className="mt-10 grid gap-6 lg:grid-cols-12">
          {/* Stepper column */}
          <div
            className="flex flex-col gap-1.5 lg:col-span-5"
            role="tablist"
            aria-label={lang === 'zh' ? '7 步工作流' : '7-step workflow'}
          >
            {WORKFLOW_STEPS.map((step, index) => {
              const isActive = index === activeIndex;
              return (
                <button
                  key={step.id}
                  id={`workflow-step-${step.id}`}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  aria-controls="workflow-panel"
                  onClick={() => setActiveIndex(index)}
                  className={`flex cursor-pointer items-center gap-4 rounded-xl border px-4 py-3.5 text-left transition-all ${
                    isActive
                      ? 'border-[var(--accent)] bg-[var(--surface)] text-[var(--fg)] shadow-sm'
                      : 'border-transparent bg-transparent text-[var(--muted)] hover:border-[var(--border)] hover:bg-[var(--surface)]/60 hover:text-[var(--fg-secondary)]'
                  }`}
                >
                  <span
                    className={`font-mono text-xs font-semibold tabular-nums ${
                      isActive ? 'text-[var(--accent)]' : 'text-[var(--muted)]'
                    }`}
                  >
                    {step.num}
                  </span>
                  <span className="flex-1 text-sm font-semibold">{t(step.title, lang)}</span>
                </button>
              );
            })}
          </div>

          {/* Detail panel */}
          <div
            id="workflow-panel"
            role="tabpanel"
            aria-labelledby={`workflow-step-${current.id}`}
            className="surface-panel flex flex-col justify-between rounded-2xl p-6 sm:p-8 lg:col-span-7"
          >
            <div>
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="badge-accent font-mono">STEP {current.num} / 07</span>
                <span className="inline-flex items-center gap-1.5 font-mono text-xs text-[var(--muted)]">
                  <FileCode2 className="h-3.5 w-3.5" />
                  {current.refFile}
                </span>
              </div>

              <h3 className="mt-5 text-2xl font-bold tracking-tight text-[var(--fg)]">
                {t(current.title, lang)}
              </h3>

              <p className="mt-3 text-sm leading-relaxed text-[var(--fg-secondary)] sm:text-base">
                {t(current.summary, lang)}
              </p>

              <ul className="mt-6 space-y-3 border-t border-[var(--border)] pt-6">
                {current.checks.map((chk) => (
                  <li key={chk.en} className="flex items-start gap-3 text-sm text-[var(--fg)]">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[var(--accent)]" />
                    <span className="leading-relaxed">{t(chk, lang)}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-[var(--border)] pt-5">
              <div>
                <div className="text-[11px] font-medium uppercase tracking-wider text-[var(--muted)]">
                  {lang === 'zh' ? '阶段交付物' : 'Step Output'}
                </div>
                <div className="mt-1 text-sm font-semibold text-[var(--fg)]">
                  {t(current.output, lang)}
                </div>
              </div>
              <div className="flex gap-2">
                <button
                  type="button"
                  disabled={activeIndex === 0}
                  onClick={() => setActiveIndex((i) => Math.max(0, i - 1))}
                  className="btn-secondary px-3.5 py-2 text-xs disabled:cursor-not-allowed disabled:opacity-40"
                >
                  {lang === 'zh' ? '上一步' : 'Previous'}
                </button>
                <button
                  type="button"
                  disabled={activeIndex === WORKFLOW_STEPS.length - 1}
                  onClick={() => setActiveIndex((i) => Math.min(WORKFLOW_STEPS.length - 1, i + 1))}
                  className="btn-primary px-3.5 py-2 text-xs disabled:cursor-not-allowed disabled:opacity-40"
                >
                  {lang === 'zh' ? '下一步' : 'Next'}
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
