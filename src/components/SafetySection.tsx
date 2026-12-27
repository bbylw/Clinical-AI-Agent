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
          <p className="font-mono text-xs font-medium uppercase tracking-wider text-[var(--danger)]">
            {lang === 'zh' ? '05 · 高危安全护栏' : '05 · Clinical Safety Guardrails'}
          </p>
          <h2 className="mt-3 text-3xl font-bold tracking-tight text-[var(--fg)] sm:text-4xl">
            {lang === 'zh'
              ? '9 类可能致害的常见误区与安全替代方案'
              : '9 mistakes that cause harm—and the safe alternative'}
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-[var(--muted)] sm:text-base">
            {lang === 'zh'
              ? '源自 SKILL.md 的硬性安全纠偏清单：从手术当日 β 阻滞剂到 1 型糖尿病基础胰岛素与脊柱介入。'
              : 'Directly from SKILL.md: high-stakes safety corrections spanning perioperative care, insulin, opioids, spine procedures, and suicide triage.'}
          </p>
        </div>

        <div className="surface-flat mt-10 overflow-hidden rounded-2xl">
          <div className="overflow-x-auto">
            <table className="clinical-table">
              <thead>
                <tr>
                  <th className="w-12">#</th>
                  <th className="min-w-64">
                    {lang === 'zh' ? '避免的致害做法' : 'Mistake to Avoid'}
                  </th>
                  <th className="min-w-64">
                    {lang === 'zh' ? '安全替代处理' : 'Safe Alternative'}
                  </th>
                </tr>
              </thead>
              <tbody>
                {HARMFUL_MISTAKES.map((item, idx) => (
                  <tr key={item.mistake.en}>
                    <td className="font-mono text-xs text-[var(--danger)] tabular-nums">
                      {String(idx + 1).padStart(2, '0')}
                    </td>
                    <td className="font-medium text-[var(--fg)]">
                      <span className="inline-flex items-start gap-2">
                        <AlertOctagon className="mt-0.5 h-4 w-4 shrink-0 text-[var(--danger)]" />
                        <span>{t(item.mistake, lang)}</span>
                      </span>
                    </td>
                    <td className="text-[var(--fg-secondary)]">{t(item.alternative, lang)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        <div className="mt-8 grid gap-5 lg:grid-cols-2">
          <div className="surface-flat rounded-2xl p-6">
            <div className="flex items-center gap-2 text-sm font-semibold text-[var(--fg)]">
              <Ban className="h-4 w-4 text-[var(--amber)]" />
              {lang === 'zh' ? '默认应排除的低价值医疗（7 项）' : 'Low-Value Care to Omit (7)'}
            </div>
            <ul className="mt-4 space-y-2.5 text-sm leading-relaxed text-[var(--fg-secondary)]">
              {LOW_VALUE_CARE.map((item) => (
                <li key={item.en} className="flex items-start gap-2.5">
                  <span
                    className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--amber)]"
                    aria-hidden="true"
                  />
                  <span>{t(item, lang)}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="surface-flat rounded-2xl p-6">
            <div className="flex items-center gap-2 text-sm font-semibold text-[var(--fg)]">
              <TrendingDown className="h-4 w-4 text-[var(--accent)]" />
              {lang === 'zh'
                ? '必须渐减、禁止骤停的药物类别'
                : 'Taper Required — Never Stop Abruptly'}
            </div>
            <p className="mt-2 text-xs leading-relaxed text-[var(--muted)]">
              {lang === 'zh'
                ? '减量速度取决于剂量、疗程与戒断症状；长期阿片类（≥1 年）通常每步约 10%/月或更慢（除非过量危在旦夕）。'
                : 'Taper speed depends on dose, duration, and symptoms. Long-term opioids (≥1 yr): ~10% per month or slower unless overdose is imminent.'}
            </p>
            <div className="mt-4 flex flex-wrap gap-2">
              {TAPER_CLASSES.map((cls) => (
                <span key={cls.en} className="badge-neutral py-1.5 text-xs">
                  {t(cls, lang)}
                </span>
              ))}
            </div>
            <p className="mt-4 border-t border-[var(--border)] pt-3 text-xs text-[var(--muted)]">
              {lang === 'zh'
                ? '抗凝药中断前须制定明确停/复启方案；STOPP/START v3（133 STOPP / 57 START）与 Beers 2023+2025 仅作为审阅提示而非强制指令。'
                : 'Anticoagulants need a clear plan before interruption. STOPP/START v3 (133/57) and Beers 2023+2025 are review prompts, not orders.'}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
