import { useState } from 'react';
import { ExternalLink } from 'lucide-react';
import {
  NEUROPATHIC_PAIN_DRUGS,
  PERIOPERATIVE_MEDS,
  TIME_TO_BENEFIT,
  type PerioperativeRow,
} from '../../data/workflowData';
import type { Lang } from '../../types/i18n';
import { t } from '../../types/i18n';

interface SpecialtyReferenceToolProps {
  lang: Lang;
}

type PeriopFilter = 'all' | PerioperativeRow['status'];

const STATUS_BADGE: Record<PerioperativeRow['status'], { cls: string; zh: string; en: string }> = {
  continue: { cls: 'badge-accent', zh: '继续', en: 'Continue' },
  hold: { cls: 'badge-amber', zh: '暂停', en: 'Hold' },
  individualize: { cls: 'badge-info', zh: '个体化', en: 'Individualize' },
  never: { cls: 'badge-danger', zh: '严禁当日新启', en: 'Never day-of' },
};

export function SpecialtyReferenceTool({ lang }: SpecialtyReferenceToolProps) {
  const [subTab, setSubTab] = useState<'periop' | 'pain' | 'ttb'>('periop');
  const [periopFilter, setPeriopFilter] = useState<PeriopFilter>('all');

  const rows =
    periopFilter === 'all'
      ? PERIOPERATIVE_MEDS
      : PERIOPERATIVE_MEDS.filter((r) => r.status === periopFilter);

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap gap-2">
        {[
          { key: 'periop' as const, zh: '围手术期用药表 (14)', en: 'Perioperative Meds (14)' },
          { key: 'pain' as const, zh: 'NeuPSIG 2025 神经病理痛 NNT', en: 'NeuPSIG 2025 Pain NNT' },
          { key: 'ttb' as const, zh: '获益时间 Time-to-Benefit', en: 'Time-to-Benefit Chart' },
        ].map((item) => (
          <button
            key={item.key}
            type="button"
            onClick={() => setSubTab(item.key)}
            className={`cursor-pointer rounded-lg border px-3.5 py-2 text-xs font-semibold transition-colors ${
              subTab === item.key
                ? 'border-[var(--accent)] bg-[var(--accent-soft)] text-[var(--accent)]'
                : 'border-[var(--border)] bg-[var(--bg-subtle)] text-[var(--fg-secondary)] hover:text-[var(--fg)]'
            }`}
          >
            {lang === 'zh' ? item.zh : item.en}
          </button>
        ))}
      </div>

      {subTab === 'periop' && (
        <div className="space-y-4">
          <div className="flex flex-wrap items-center gap-2">
            {(
              [
                { key: 'all', zh: '全部', en: 'All' },
                { key: 'continue', zh: '继续', en: 'Continue' },
                { key: 'hold', zh: '暂停', en: 'Hold' },
                { key: 'individualize', zh: '个体化', en: 'Individualize' },
                { key: 'never', zh: '禁当日新启', en: 'Never' },
              ] as const
            ).map((f) => (
              <button
                key={f.key}
                type="button"
                onClick={() => setPeriopFilter(f.key)}
                className={`cursor-pointer rounded-full px-3 py-1 text-xs font-medium ${
                  periopFilter === f.key
                    ? 'bg-[var(--fg)] text-[var(--bg)]'
                    : 'border border-[var(--border)] text-[var(--muted)] hover:text-[var(--fg)]'
                }`}
              >
                {lang === 'zh' ? f.zh : f.en}
              </button>
            ))}
          </div>

          <div className="overflow-x-auto rounded-xl border border-[var(--border)] bg-[var(--surface)]">
            <table className="clinical-table">
              <thead>
                <tr>
                  <th className="min-w-44">{lang === 'zh' ? '药物类别' : 'Medicine'}</th>
                  <th className="w-28">{lang === 'zh' ? '处置' : 'Action'}</th>
                  <th>
                    {lang === 'zh' ? 'AHA/ACC 2024 及跨指南要点' : 'Guidance & Consensus Notes'}
                  </th>
                  <th className="w-28">{lang === 'zh' ? '原标注' : 'Evidence'}</th>
                </tr>
              </thead>
              <tbody>
                {rows.map((row) => {
                  const badge = STATUS_BADGE[row.status];
                  return (
                    <tr key={row.drug.en}>
                      <td className="font-semibold text-[var(--fg)]">{t(row.drug, lang)}</td>
                      <td>
                        <span className={badge.cls}>{lang === 'zh' ? badge.zh : badge.en}</span>
                      </td>
                      <td className="leading-relaxed">{t(row.plan, lang)}</td>
                      <td className="font-mono text-xs whitespace-nowrap text-[var(--muted)]">
                        {row.evidence ?? '—'}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
          <p className="text-xs text-[var(--muted)]">
            {lang === 'zh'
              ? '注：择期 A1C 目标 <8%（ADA 2027, C），但切勿仅凭 A1C 推迟手术；术期血糖维持 100–180 mg/dL（E）。'
              : 'Elective A1C goal <8% within 3 months (ADA 2027, C), but do not postpone surgery on A1C alone. Keep glucose 100–180 mg/dL (E).'}
          </p>
        </div>
      )}

      {subTab === 'pain' && (
        <div className="space-y-4">
          <div className="rounded-xl border border-[var(--border)] bg-[var(--bg-subtle)] p-4 text-xs leading-relaxed text-[var(--fg-secondary)]">
            <strong className="text-[var(--fg)]">NeuPSIG 2025 (Lancet Neurology): </strong>
            {lang === 'zh'
              ? '所有一线药物之间尚无确证头对头优劣，应按合并症选药。老年人与心脏传导疾病避免三环类；加巴喷丁类联用阿片类升高药物相关死亡风险。'
              : 'No first-line class is proven superior head-to-head; choose by comorbidity. Avoid TCAs in older adults and conduction disease. Gabapentinoid + opioid raises drug-related death risk.'}
          </div>

          <div className="divide-y divide-[var(--border)] rounded-xl border border-[var(--border)] bg-[var(--surface)]">
            {NEUROPATHIC_PAIN_DRUGS.map((item) => {
              const barPct = Math.min(100, (item.nnt / 16) * 100);
              return (
                <div key={item.drug.en} className="grid gap-3 p-4 sm:grid-cols-12 sm:items-center">
                  <div className="sm:col-span-4">
                    <div className="flex items-center gap-2">
                      <span
                        className={item.strength === 'strong' ? 'badge-accent' : 'badge-neutral'}
                      >
                        {t(item.line, lang)} · {item.strength}
                      </span>
                    </div>
                    <div className="mt-1.5 text-sm font-semibold text-[var(--fg)]">
                      {t(item.drug, lang)}
                    </div>
                  </div>
                  <div className="sm:col-span-5">
                    <div className="flex items-center justify-between text-[11px] font-mono text-[var(--muted)]">
                      <span>
                        NNT {item.nnt} ({item.ciLow}–{item.ciHigh})
                      </span>
                      <span>{lang === 'zh' ? '越小越强' : 'lower = stronger'}</span>
                    </div>
                    <div className="mt-1.5 h-2 w-full overflow-hidden rounded-full bg-[var(--bg-subtle)]">
                      <div
                        className="h-full rounded-full bg-[var(--accent)]"
                        style={{ width: `${barPct}%` }}
                      />
                    </div>
                  </div>
                  <div className="flex justify-between gap-4 font-mono text-xs sm:col-span-3 sm:flex-col sm:items-end sm:gap-1">
                    <span className="text-[var(--fg)]">NNH: {item.nnh}</span>
                    <span className="text-[var(--muted)]">
                      {lang === 'zh' ? '确定性' : 'Certainty'}: {t(item.certainty, lang)}
                    </span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {subTab === 'ttb' && (
        <div className="space-y-4">
          <div className="rounded-xl border border-[var(--border)] bg-[var(--bg-subtle)] p-4 text-xs leading-relaxed text-[var(--fg-secondary)]">
            {lang === 'zh'
              ? '使用经验证的预后指数（如 ePrognosis）估算预期寿命并与下表对比，切勿仅凭年龄判断。若预期寿命明显短于获益时间，通常不应启动并讨论停药（缓解症状类药物不适用此表）。'
              : 'Compare with life expectancy estimated via a validated index (e.g., ePrognosis), not age alone. If life expectancy is clearly shorter than time-to-benefit, usually do not start and discuss stopping.'}
          </div>

          <div className="space-y-3 rounded-xl border border-[var(--border)] bg-[var(--surface)] p-5">
            <div className="mb-2 flex items-center justify-between font-mono text-[11px] text-[var(--muted)]">
              <span>0 yr</span>
              <span>5 yr</span>
              <span>10 yr</span>
              <span>15 yr</span>
              <span>22 yr</span>
            </div>
            {TIME_TO_BENEFIT.map((row) => {
              const maxYr = 22;
              const pointPct = (row.pointYears / maxYr) * 100;
              const lowPct = row.ciLowYears !== undefined ? (row.ciLowYears / maxYr) * 100 : null;
              const highPct =
                row.ciHighYears !== undefined ? (row.ciHighYears / maxYr) * 100 : null;
              return (
                <div
                  key={row.treatment.en}
                  className="space-y-1.5 border-t border-[var(--border)] pt-3 first:border-t-0 first:pt-0"
                >
                  <div className="flex flex-wrap items-baseline justify-between gap-2 text-sm">
                    <span className="font-semibold text-[var(--fg)]">{t(row.treatment, lang)}</span>
                    <span className="font-mono text-xs text-[var(--accent)]">
                      {t(row.displayLabel, lang)}
                    </span>
                  </div>
                  <div className="relative h-4 w-full rounded bg-[var(--bg-subtle)]">
                    {lowPct !== null && highPct !== null && (
                      <div
                        className="absolute top-1.5 h-1 rounded-full bg-[var(--accent)]/45"
                        style={{
                          left: `${Math.min(100, lowPct)}%`,
                          width: `${Math.max(1.5, Math.min(100, highPct) - lowPct)}%`,
                        }}
                      />
                    )}
                    <div
                      className="absolute top-0.5 h-3 w-3 -translate-x-1/2 rounded-full border-2 border-[var(--surface)] bg-[var(--accent)]"
                      style={{ left: `${Math.min(99, pointPct)}%` }}
                    />
                  </div>
                  <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-[var(--muted)]">
                    <span>{t(row.endpoint, lang)}</span>
                    {row.url && (
                      <a
                        href={row.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 font-mono text-[11px] text-[var(--info)] hover:underline"
                      >
                        {row.source}
                        <ExternalLink className="h-3 w-3" />
                      </a>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
}
