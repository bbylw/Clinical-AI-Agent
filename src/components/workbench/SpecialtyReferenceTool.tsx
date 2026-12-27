import { useState } from 'react';
import { ExternalLink } from 'lucide-react';
import { PERIOP_TIMELINE_TRACKS } from '../../data/editorialData';
import {
  NEUROPATHIC_PAIN_DRUGS,
  PERIOPERATIVE_MEDS,
  TIME_TO_BENEFIT,
} from '../../data/workflowData';
import { classifyTimeToBenefit } from '../../lib/clinicalCalc';
import type { Lang } from '../../types/i18n';
import { t } from '../../types/i18n';

interface SpecialtyReferenceToolProps {
  lang: Lang;
}

const SEGMENT_COLOR = {
  continue: 'bg-[var(--viridian)]',
  hold: 'bg-[var(--ochre)]',
  caution: 'bg-[var(--slate)]',
  never: 'bg-[var(--vermilion)]',
};

const DAYS = ['-5d', '-4d', '-3d', '-2d', '-1d', 'Day 0', 'Post'];

export function SpecialtyReferenceTool({ lang }: SpecialtyReferenceToolProps) {
  const [subTab, setSubTab] = useState<'periop' | 'pain' | 'ttb'>('periop');
  const [showFullTable, setShowFullTable] = useState(false);
  const [lifeExp, setLifeExp] = useState(5);

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap gap-2">
        {[
          {
            key: 'periop' as const,
            zh: '围术期时间轴 (AHA/ACC 2024)',
            en: 'Perioperative Timeline',
          },
          { key: 'pain' as const, zh: 'NeuPSIG 2025 森林图', en: 'NeuPSIG 2025 Forest Plot' },
          { key: 'ttb' as const, zh: '获益时间 × 预期寿命滑块', en: 'Time-to-Benefit Horizon' },
        ].map((item) => (
          <button
            key={item.key}
            type="button"
            onClick={() => setSubTab(item.key)}
            className={`cursor-pointer rounded-full border px-4 py-1.5 text-xs font-semibold transition-colors ${
              subTab === item.key
                ? 'border-[var(--ink)] bg-[var(--ink)] text-[var(--folio)]'
                : 'border-[var(--rule)] bg-[var(--folio-tint)] text-[var(--ink-2)] hover:border-[var(--ink)]'
            }`}
          >
            {lang === 'zh' ? item.zh : item.en}
          </button>
        ))}
      </div>

      {/* 1. VISUAL SURGICAL TIMELINE */}
      {subTab === 'periop' && (
        <div className="space-y-5">
          <div className="overflow-x-auto rounded-2xl border border-[var(--rule)] bg-[var(--folio-tint)] p-5">
            <div className="min-w-[640px]">
              <div className="mb-3 grid grid-cols-[12rem_1fr_14rem] items-end gap-4 border-b border-[var(--rule-strong)] pb-2">
                <span className="font-mono text-[10px] font-semibold uppercase tracking-wider text-[var(--ink-muted)]">
                  {lang === 'zh' ? '药物类别' : 'Medication'}
                </span>
                <div className="grid grid-cols-7 text-center font-mono text-[10px] font-semibold text-[var(--ink-muted)]">
                  {DAYS.map((d) => (
                    <span
                      key={d}
                      className={
                        d === 'Day 0' ? 'rounded bg-[var(--ink)] px-1 text-[var(--folio)]' : ''
                      }
                    >
                      {d}
                    </span>
                  ))}
                </div>
                <span className="font-mono text-[10px] font-semibold uppercase tracking-wider text-[var(--ink-muted)]">
                  {lang === 'zh' ? '要点提示' : 'Guidance'}
                </span>
              </div>

              <div className="space-y-2.5">
                {PERIOP_TIMELINE_TRACKS.map((track) => (
                  <div
                    key={track.label.en}
                    className="grid grid-cols-[12rem_1fr_14rem] items-center gap-4 text-xs"
                  >
                    <span className="font-semibold text-[var(--ink)]">{t(track.label, lang)}</span>
                    <div className="relative h-5 rounded bg-[var(--rule)]/45">
                      {/* Day 0 vertical reference line */}
                      <div
                        className="absolute top-0 bottom-0 w-px bg-[var(--ink)]/35"
                        style={{ left: `${(5.5 / 7) * 100}%` }}
                      />
                      {track.segments.map((seg, i) => {
                        const leftPct = ((seg.from + 5) / 7) * 100;
                        const widthPct = ((seg.to - seg.from) / 7) * 100;
                        return (
                          <span
                            key={i}
                            className={`absolute top-1 h-3 rounded-full ${SEGMENT_COLOR[seg.state]}`}
                            style={{ left: `${leftPct}%`, width: `${widthPct}%` }}
                          />
                        );
                      })}
                    </div>
                    <span className="text-[11px] text-[var(--ink-2)]">{t(track.note, lang)}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="mt-5 flex flex-wrap gap-4 border-t border-[var(--rule)] pt-3 font-mono text-[10px] text-[var(--ink-muted)]">
              <span className="inline-flex items-center gap-1.5">
                <span className="h-2.5 w-2.5 rounded-full bg-[var(--viridian)]" />
                {lang === 'zh' ? '继续' : 'Continue'}
              </span>
              <span className="inline-flex items-center gap-1.5">
                <span className="h-2.5 w-2.5 rounded-full bg-[var(--ochre)]" />
                {lang === 'zh' ? '暂停' : 'Hold'}
              </span>
              <span className="inline-flex items-center gap-1.5">
                <span className="h-2.5 w-2.5 rounded-full bg-[var(--slate)]" />
                {lang === 'zh' ? '个体化/评估重启' : 'Individualize / restart'}
              </span>
              <span className="inline-flex items-center gap-1.5">
                <span className="h-2.5 w-2.5 rounded-full bg-[var(--vermilion)]" />
                {lang === 'zh' ? '严禁当日新启' : 'Never start Day 0'}
              </span>
            </div>
          </div>

          <button
            type="button"
            onClick={() => setShowFullTable((v) => !v)}
            className="btn-outline text-xs"
          >
            {showFullTable
              ? lang === 'zh'
                ? '收起完整 14 类药物对照表'
                : 'Hide full 14-class table'
              : lang === 'zh'
                ? '展开完整 14 类药物对照表（含 GLP-1 RA 各国共识）'
                : 'Show full 14-class table (incl. GLP-1 RA consensus)'}
          </button>

          {showFullTable && (
            <div className="overflow-x-auto rounded-xl border border-[var(--rule)] bg-[var(--folio)]">
              <table className="monograph-table text-xs">
                <thead>
                  <tr>
                    <th>{lang === 'zh' ? '药物' : 'Medicine'}</th>
                    <th>{lang === 'zh' ? '详细说明' : 'Plan'}</th>
                    <th>{lang === 'zh' ? '来源' : 'Ref'}</th>
                  </tr>
                </thead>
                <tbody>
                  {PERIOPERATIVE_MEDS.map((r) => (
                    <tr key={r.drug.en}>
                      <td className="font-semibold whitespace-nowrap text-[var(--ink)]">
                        {t(r.drug, lang)}
                      </td>
                      <td>{t(r.plan, lang)}</td>
                      <td className="font-mono whitespace-nowrap text-[var(--ink-muted)]">
                        {r.evidence ?? '—'}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      )}

      {/* 2. NEUPSIG 2025 REAL SVG FOREST PLOT */}
      {subTab === 'pain' && (
        <div className="space-y-4">
          <p className="text-xs leading-relaxed text-[var(--ink-2)]">
            <strong className="text-[var(--ink)]">NeuPSIG 2025 (Lancet Neurology): </strong>
            {lang === 'zh'
              ? '点代表 NNT，横线为 95% CI（横轴采用 0–30 截断可视化，大于 30 者右侧标箭头注明真实上限）。数值越靠左代表所需治疗人数越少。'
              : 'Dots = NNT; whiskers = 95% CI (x-axis clamped to 0–30 for legibility; arrows mark upper CI >30). Left = fewer patients needed to treat.'}
          </p>

          <div className="overflow-x-auto rounded-2xl border border-[var(--rule)] bg-[var(--folio-tint)] p-5">
            <div className="min-w-[600px] space-y-3">
              <div className="grid grid-cols-[12rem_1fr_9rem] gap-4 border-b border-[var(--rule-strong)] pb-2 font-mono text-[10px] text-[var(--ink-muted)]">
                <span>{lang === 'zh' ? '干预 / 推荐线' : 'Drug / Line'}</span>
                <div className="flex justify-between">
                  <span>0</span>
                  <span>5</span>
                  <span>10</span>
                  <span>15</span>
                  <span>20</span>
                  <span>25</span>
                  <span>30+</span>
                </div>
                <span className="text-right">NNH · {lang === 'zh' ? '确定性' : 'Certainty'}</span>
              </div>

              {NEUROPATHIC_PAIN_DRUGS.map((item) => {
                const maxAxis = 30;
                const pt = (item.nnt / maxAxis) * 100;
                const lo = (item.ciLow / maxAxis) * 100;
                const hi = (Math.min(maxAxis, item.ciHigh) / maxAxis) * 100;
                const clamped = item.ciHigh > maxAxis;
                return (
                  <div
                    key={item.drug.en}
                    className="grid grid-cols-[12rem_1fr_9rem] items-center gap-4 border-b border-[var(--rule)]/70 pb-3 last:border-b-0 last:pb-0"
                  >
                    <div>
                      <div className="text-sm font-semibold text-[var(--ink)]">
                        {t(item.drug, lang)}
                      </div>
                      <span
                        className={
                          item.strength === 'strong' ? 'stamp-viridian mt-1' : 'stamp-neutral mt-1'
                        }
                      >
                        {t(item.line, lang)} · {item.strength}
                      </span>
                    </div>

                    <div className="relative h-7">
                      <div className="absolute top-3.5 right-0 left-0 h-px bg-[var(--rule)]" />
                      <div
                        className="absolute top-3 h-1 rounded-full bg-[var(--viridian)]/45"
                        style={{ left: `${lo}%`, width: `${Math.max(1.5, hi - lo)}%` }}
                      />
                      {clamped && (
                        <span className="absolute top-1.5 right-0 font-mono text-[10px] text-[var(--ink-muted)]">
                          → {item.ciHigh}
                        </span>
                      )}
                      <div
                        className="absolute top-2 h-3.5 w-3.5 -translate-x-1/2 rounded-full border-2 border-[var(--folio)] bg-[var(--viridian)]"
                        style={{ left: `${pt}%` }}
                        title={`NNT ${item.nnt} (${item.ciLow}–${item.ciHigh})`}
                      />
                      <span
                        className="absolute -top-0.5 -translate-x-1/2 font-mono text-[10px] font-semibold text-[var(--ink)]"
                        style={{ left: `${Math.min(88, Math.max(8, pt))}%` }}
                      >
                        {item.nnt}
                      </span>
                    </div>

                    <div className="text-right font-mono text-xs">
                      <div className="font-semibold text-[var(--ink)]">NNH {item.nnh}</div>
                      <div className="text-[11px] text-[var(--ink-muted)]">
                        {t(item.certainty, lang)}
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      )}

      {/* 3. INTERACTIVE TIME-TO-BENEFIT × LIFE EXPECTANCY SLIDER */}
      {subTab === 'ttb' && (
        <div className="space-y-5">
          <div className="rounded-2xl border border-[var(--rule-strong)] bg-[var(--folio-tint)] p-5">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <div className="font-mono text-[10px] font-semibold uppercase tracking-wider text-[var(--ink-muted)]">
                  {lang === 'zh'
                    ? '拖动模拟预期寿命（仅供概念演示，须用 ePrognosis 等工具评估）'
                    : 'Drag estimated life expectancy (conceptual—use ePrognosis clinically)'}
                </div>
                <div className="font-display mt-1 text-2xl font-medium text-[var(--ink)] tabular-nums">
                  {lifeExp} {lang === 'zh' ? '年预期寿命' : 'years life expectancy'}
                </div>
              </div>
              <div className="flex flex-wrap gap-2 font-mono text-[10px]">
                <span className="stamp-viridian">
                  {lang === 'zh' ? '适合启动/继续' : 'Fits horizon'}
                </span>
                <span className="stamp-ochre">
                  {lang === 'zh' ? '边界/偏好决定' : 'Borderline'}
                </span>
                <span className="stamp-neutral">
                  {lang === 'zh' ? '难以获益/考虑停用' : 'Unlikely in time'}
                </span>
              </div>
            </div>
            <input
              id="life-expectancy-slider"
              type="range"
              min={1}
              max={20}
              step={0.5}
              value={lifeExp}
              onChange={(e) => setLifeExp(Number(e.target.value))}
              aria-label={lang === 'zh' ? '预期寿命（年）' : 'Estimated life expectancy (years)'}
              className="horizon-slider mt-4 w-full"
            />
          </div>

          <div className="relative rounded-2xl border border-[var(--rule)] bg-[var(--folio)] p-5 sm:p-6">
            <div className="mb-3 flex justify-between font-mono text-[10px] text-[var(--ink-muted)]">
              <span>0 yr</span>
              <span>5 yr</span>
              <span>10 yr</span>
              <span>15 yr</span>
              <span>22 yr</span>
            </div>

            <div className="relative space-y-4">
              {/* Vertical life expectancy horizon marker */}
              <div
                className="pointer-events-none absolute top-0 bottom-0 z-10 w-[2px] bg-[var(--ink)] transition-all duration-150"
                style={{ left: `${(lifeExp / 22) * 100}%` }}
              >
                <span className="absolute -top-6 -translate-x-1/2 rounded bg-[var(--ink)] px-1.5 py-0.5 font-mono text-[9px] whitespace-nowrap text-[var(--folio)]">
                  {lifeExp} yr
                </span>
              </div>

              {TIME_TO_BENEFIT.map((row) => {
                const maxYr = 22;
                const fit = classifyTimeToBenefit(
                  lifeExp,
                  row.pointYears,
                  row.ciLowYears,
                  row.ciHighYears,
                );
                const pointPct = (row.pointYears / maxYr) * 100;
                const lowPct = row.ciLowYears !== undefined ? (row.ciLowYears / maxYr) * 100 : null;
                const highPct =
                  row.ciHighYears !== undefined ? (row.ciHighYears / maxYr) * 100 : null;

                const tone =
                  fit === 'fits'
                    ? 'var(--viridian)'
                    : fit === 'borderline'
                      ? 'var(--ochre)'
                      : 'var(--ink-muted)';

                return (
                  <div
                    key={row.treatment.en}
                    className={`space-y-1.5 transition-opacity ${
                      fit === 'unlikely' ? 'opacity-55' : 'opacity-100'
                    }`}
                  >
                    <div className="flex flex-wrap items-baseline justify-between gap-2 text-xs">
                      <span className="font-semibold text-[var(--ink)]">
                        {t(row.treatment, lang)}
                      </span>
                      <div className="flex items-center gap-2">
                        <span className="font-mono text-[11px]" style={{ color: tone }}>
                          {t(row.displayLabel, lang)}
                        </span>
                        <span
                          className={
                            fit === 'fits'
                              ? 'stamp-viridian'
                              : fit === 'borderline'
                                ? 'stamp-ochre'
                                : 'stamp-neutral'
                          }
                        >
                          {fit === 'fits'
                            ? lang === 'zh'
                              ? '匹配'
                              : 'Fits'
                            : fit === 'borderline'
                              ? lang === 'zh'
                                ? '偏好决定'
                                : 'Discuss'
                              : lang === 'zh'
                                ? '短于获益期'
                                : 'Too short'}
                        </span>
                      </div>
                    </div>

                    <div className="relative h-3.5 rounded-full bg-[var(--paper-deep)]">
                      {lowPct !== null && highPct !== null && (
                        <div
                          className="absolute top-1 h-1.5 rounded-full opacity-45"
                          style={{
                            left: `${Math.min(100, lowPct)}%`,
                            width: `${Math.max(1.5, Math.min(100, highPct) - lowPct)}%`,
                            backgroundColor: tone,
                          }}
                        />
                      )}
                      <div
                        className="absolute top-0.5 h-2.5 w-2.5 -translate-x-1/2 rounded-full border border-[var(--folio)]"
                        style={{ left: `${Math.min(99, pointPct)}%`, backgroundColor: tone }}
                      />
                    </div>

                    <div className="flex flex-wrap justify-between gap-2 text-[11px] text-[var(--ink-muted)]">
                      <span>{t(row.endpoint, lang)}</span>
                      {row.url && (
                        <a
                          href={row.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1 font-mono text-[10px] text-[var(--slate)] hover:underline"
                        >
                          {row.source}
                          <ExternalLink className="h-2.5 w-2.5" />
                        </a>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
