import { useState } from 'react';
import { AlertTriangle, CheckCircle2, FileCode2, RefreshCw, ShieldCheck } from 'lucide-react';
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
    <section id="workflow" className="hairline-t bg-[var(--paper-deep)]/55 py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="max-w-3xl">
          <span className="chapter-kicker">
            {lang === 'zh' ? 'Chapter II · 临床执行路径' : 'Chapter II · 7-Step Pathway'}
          </span>
          <h2 className="font-display mt-4 text-3xl font-medium tracking-[-0.02em] text-[var(--ink)] sm:text-5xl">
            {lang === 'zh' ? (
              <>
                一条自带<span className="italic text-[var(--viridian)]">急症旁路与核验回路</span>的
                7 步管线
              </>
            ) : (
              <>
                A 7-step pathway with{' '}
                <span className="italic text-[var(--viridian)]">bypass &amp; gate controls</span>
              </>
            )}
          </h2>
        </div>

        {/* Custom Architectural SVG Pathway Map */}
        <div className="instrument-plate mt-10 overflow-x-auto rounded-2xl p-6 sm:p-8">
          <div className="min-w-[680px]">
            {/* Top annotation band (Emergency bypass + Live verify loop) */}
            <div className="mb-3 grid grid-cols-7 gap-2 font-mono text-[10px] tracking-wide">
              <div className="col-span-2 flex items-center gap-1.5 text-[var(--vermilion)]">
                <AlertTriangle className="h-3 w-3 shrink-0" />
                <span>{lang === 'zh' ? '红旗急症立即置顶旁路' : 'Emergency bypass'}</span>
              </div>
              <div className="col-span-2 flex items-center gap-1.5 text-[var(--slate)]">
                <RefreshCw className="h-3 w-3 shrink-0" />
                <span>{lang === 'zh' ? '打开原文实时复核' : 'Live source check'}</span>
              </div>
              <div className="col-span-2" />
              <div className="flex items-center justify-end gap-1.5 text-[var(--viridian)]">
                <ShieldCheck className="h-3 w-3 shrink-0" />
                <span>{lang === 'zh' ? '零容忍闸门' : 'Gate barrier'}</span>
              </div>
            </div>

            {/* Interactive SVG conduit + station nodes */}
            <div className="relative">
              <div className="absolute top-6 right-[7%] left-[7%] h-[2px] bg-[var(--rule-strong)]" />
              <div
                className="absolute top-6 left-[7%] h-[2px] bg-[var(--viridian)] transition-all duration-300"
                style={{ width: `${(activeIndex / 6) * 86}%` }}
              />
              <div className="relative grid grid-cols-7 gap-2">
                {WORKFLOW_STEPS.map((step, index) => {
                  const isActive = index === activeIndex;
                  const isPast = index < activeIndex;
                  const isEmergency = index === 0;
                  const isGate = index === 6;
                  return (
                    <button
                      key={step.id}
                      id={`workflow-step-${step.id}`}
                      type="button"
                      onClick={() => setActiveIndex(index)}
                      aria-pressed={isActive}
                      className="group flex cursor-pointer flex-col items-center gap-2.5 text-center"
                    >
                      <span
                        className={`flex h-12 w-12 items-center justify-center rounded-full border-2 font-display text-lg italic transition-all duration-200 ${
                          isActive
                            ? isEmergency
                              ? 'scale-110 border-[var(--vermilion)] bg-[var(--vermilion)] text-white shadow-md'
                              : 'scale-110 border-[var(--viridian)] bg-[var(--viridian)] text-[var(--viridian-ink)] shadow-md'
                            : isPast
                              ? 'border-[var(--viridian)] bg-[var(--folio)] text-[var(--viridian)]'
                              : isGate
                                ? 'border-[var(--ink)] bg-[var(--folio)] text-[var(--ink)]'
                                : 'border-[var(--rule-strong)] bg-[var(--folio)] text-[var(--ink-muted)] group-hover:border-[var(--ink)] group-hover:text-[var(--ink)]'
                        }`}
                      >
                        {step.num}
                      </span>
                      <span
                        className={`text-xs font-semibold leading-tight transition-colors ${
                          isActive
                            ? 'text-[var(--ink)]'
                            : 'text-[var(--ink-muted)] group-hover:text-[var(--ink)]'
                        }`}
                      >
                        {t(step.title, lang)}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Active Stage Inspector */}
          <div
            key={current.id}
            className="folio-enter mt-8 grid gap-8 border-t border-[var(--rule)] pt-7 lg:grid-cols-12"
          >
            <div className="lg:col-span-5">
              <div className="flex flex-wrap items-center gap-2">
                <span className={activeIndex === 0 ? 'stamp-vermilion' : 'stamp-viridian'}>
                  STATION {current.num} / 07
                </span>
                <span className="inline-flex items-center gap-1.5 font-mono text-[11px] text-[var(--ink-muted)]">
                  <FileCode2 className="h-3.5 w-3.5" />
                  {current.refFile}
                </span>
              </div>
              <h3 className="font-display mt-3 text-3xl font-medium text-[var(--ink)]">
                {t(current.title, lang)}
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-[var(--ink-2)]">
                {t(current.summary, lang)}
              </p>
            </div>

            <div className="flex flex-col justify-between gap-6 lg:col-span-7">
              <ul className="space-y-3">
                {current.checks.map((chk) => (
                  <li
                    key={chk.en}
                    className="flex items-start gap-3 rounded-xl bg-[var(--folio-tint)] px-4 py-3 text-sm text-[var(--ink)]"
                  >
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[var(--viridian)]" />
                    <span className="leading-relaxed">{t(chk, lang)}</span>
                  </li>
                ))}
              </ul>

              <div className="flex flex-wrap items-center justify-between gap-4 border-t border-[var(--rule)] pt-4">
                <div>
                  <div className="font-mono text-[10px] uppercase tracking-wider text-[var(--ink-muted)]">
                    {lang === 'zh' ? '阶段交付物' : 'Stage Deliverable'}
                  </div>
                  <div className="mt-0.5 text-sm font-semibold text-[var(--ink)]">
                    {t(current.output, lang)}
                  </div>
                </div>
                <div className="flex gap-2">
                  <button
                    type="button"
                    disabled={activeIndex === 0}
                    onClick={() => setActiveIndex((i) => Math.max(0, i - 1))}
                    className="btn-outline px-4 py-1.5 text-xs disabled:opacity-35"
                  >
                    {lang === 'zh' ? '上一步' : 'Prev'}
                  </button>
                  <button
                    type="button"
                    disabled={activeIndex === WORKFLOW_STEPS.length - 1}
                    onClick={() =>
                      setActiveIndex((i) => Math.min(WORKFLOW_STEPS.length - 1, i + 1))
                    }
                    className="btn-ink px-4 py-1.5 text-xs disabled:opacity-35"
                  >
                    {lang === 'zh' ? '下一步' : 'Next'}
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
