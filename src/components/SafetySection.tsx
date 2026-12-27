import { AlertOctagon, Ban, TrendingDown } from 'lucide-react';
import { HARMFUL_MISTAKES, LOW_VALUE_CARE, TAPER_CLASSES } from '../data/workflowData';
import type { Lang } from '../types/i18n';
import { t } from '../types/i18n';

interface SafetySectionProps {
  lang: Lang;
}

export function SafetySection({ lang }: SafetySectionProps) {
  return (
    <section id="safety" className="hairline-t py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="max-w-3xl">
          <span className="chapter-kicker text-[var(--vermilion)]">
            {lang === 'zh' ? 'Chapter V · 高危安全护栏' : 'Chapter V · Hard Safety Guardrails'}
          </span>
          <h2 className="font-display mt-4 text-3xl font-medium tracking-[-0.02em] text-[var(--ink)] sm:text-5xl">
            {lang === 'zh' ? (
              <>
                9 类可能致害的<span className="italic text-[var(--vermilion)]">硬性禁区</span>
              </>
            ) : (
              <>
                Nine mistakes that{' '}
                <span className="italic text-[var(--vermilion)]">cause real harm</span>
              </>
            )}
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-[var(--ink-muted)] sm:text-base">
            {lang === 'zh'
              ? '源自 SKILL.md 的高危安全纠偏清单：从手术当日 β 阻滞剂到 1 型糖尿病基础胰岛素、心衰病日停药与脊柱介入。'
              : 'Directly from SKILL.md: high-stakes safety corrections spanning perioperative care, insulin, opioids, spine procedures, and suicide triage.'}
          </p>
        </div>

        {/* Contrast Cards Grid */}
        <div className="mt-12 grid gap-4 md:grid-cols-2 xl:grid-cols-3">
          {HARMFUL_MISTAKES.map((item, idx) => (
            <article
              key={item.mistake.en}
              className="folio-card flex flex-col justify-between overflow-hidden rounded-2xl"
            >
              <div className="p-5">
                <div className="flex items-center justify-between">
                  <span className="font-display text-2xl italic text-[var(--vermilion)] tabular-nums">
                    {String(idx + 1).padStart(2, '0')}
                  </span>
                  <AlertOctagon className="h-4 w-4 text-[var(--vermilion)]" />
                </div>
                <h3 className="mt-3 text-sm font-bold leading-snug text-[var(--ink)]">
                  {t(item.mistake, lang)}
                </h3>
              </div>
              <div className="border-t border-[var(--rule)] bg-[var(--viridian-soft)]/70 px-5 py-3.5 text-xs leading-relaxed text-[var(--ink)]">
                <span className="font-mono text-[10px] font-bold uppercase tracking-wider text-[var(--viridian)]">
                  {lang === 'zh' ? '安全替代 · ' : 'SAFE · '}
                </span>
                {t(item.alternative, lang)}
              </div>
            </article>
          ))}
        </div>

        {/* Low-Value Care & Taper Required */}
        <div className="mt-12 grid gap-8 border-t border-[var(--rule-strong)] pt-10 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <div className="flex items-center gap-2 font-mono text-[11px] font-semibold uppercase tracking-wider text-[var(--ochre)]">
              <Ban className="h-4 w-4" />
              {lang === 'zh' ? '默认应排除的低价值医疗 (7)' : 'Low-Value Care to Omit (7)'}
            </div>
            <ul className="mt-4 divide-y divide-[var(--rule)] text-sm text-[var(--ink-2)]">
              {LOW_VALUE_CARE.map((item) => (
                <li key={item.en} className="py-2.5 leading-relaxed">
                  {t(item, lang)}
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-6">
            <div className="flex items-center gap-2 font-mono text-[11px] font-semibold uppercase tracking-wider text-[var(--viridian)]">
              <TrendingDown className="h-4 w-4" />
              {lang === 'zh'
                ? '必须渐减、禁止骤停的药物类别 (9)'
                : 'Taper Required — Never Stop Abruptly'}
            </div>
            <p className="mt-3 text-xs leading-relaxed text-[var(--ink-muted)]">
              {lang === 'zh'
                ? '减量速度取决于剂量、疗程与戒断症状；长期阿片类（≥1 年）通常每步约 10%/月或更慢（除非过量危在旦夕）。'
                : 'Taper speed depends on dose, duration, and symptoms. Long-term opioids (≥1 yr): ~10% per month or slower unless overdose is imminent.'}
            </p>
            <div className="mt-4 flex flex-wrap gap-2">
              {TAPER_CLASSES.map((cls) => (
                <span key={cls.en} className="stamp-neutral px-3 py-1.5 text-xs font-medium">
                  {t(cls, lang)}
                </span>
              ))}
            </div>
            <p className="mt-5 border-l-2 border-[var(--rule-strong)] pl-4 text-xs leading-relaxed text-[var(--ink-muted)]">
              {lang === 'zh'
                ? '抗凝药中断前须明确停/复启方案；STOPP/START v3（133 STOPP / 57 START）与 Beers 2023+2025 仅为审阅提示而非强制指令。'
                : 'Anticoagulants need a clear interruption plan; STOPP/START v3 (133/57) and Beers 2023+2025 are review prompts, not orders.'}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
