import { useMemo, useState } from 'react';
import { AlertCircle, Check, Copy } from 'lucide-react';
import { calculateSharedDecisionEffects } from '../../lib/clinicalCalc';
import type { Lang } from '../../types/i18n';

interface AbsoluteEffectsToolProps {
  lang: Lang;
}

const PRESETS = [
  {
    id: 'synthetic-cv',
    label: { zh: '中危预防演示（100/1000, RR 0.75）', en: 'Mod. risk demo (100/1000, RR 0.75)' },
    years: 5,
    cer: 100,
    rr: 0.75,
    harmCer: 20,
    harmRr: 1.5,
  },
  {
    id: 'synthetic-low',
    label: { zh: '低危有限获益（20/1000, RR 0.80）', en: 'Low risk demo (20/1000, RR 0.80)' },
    years: 5,
    cer: 20,
    rr: 0.8,
    harmCer: 15,
    harmRr: 1.4,
  },
  {
    id: 'synthetic-high',
    label: { zh: '高危明显获益（240/1000, RR 0.70）', en: 'High risk demo (240/1000, RR 0.70)' },
    years: 5,
    cer: 240,
    rr: 0.7,
    harmCer: 18,
    harmRr: 1.3,
  },
];

function DotMatrix({
  eventsPer1000,
  preventedPer1000 = 0,
  addedHarmsPer1000 = 0,
  label,
}: {
  eventsPer1000: number;
  preventedPer1000?: number;
  addedHarmsPer1000?: number;
  label: string;
}) {
  const events = Math.round(eventsPer1000 / 10);
  const prevented = Math.round(Math.max(0, preventedPer1000) / 10);
  const harms = Math.round(Math.max(0, addedHarmsPer1000) / 10);

  return (
    <div className="rounded-2xl border border-[var(--rule)] bg-[var(--folio-tint)] p-4 sm:p-5">
      <div className="mb-3 flex items-baseline justify-between gap-2">
        <span className="font-display text-lg font-medium text-[var(--ink)]">{label}</span>
        <span className="font-mono text-[10px] text-[var(--ink-muted)]">1 ● = 10 / 1,000</span>
      </div>
      <div
        className="grid grid-cols-10 gap-1.5"
        role="img"
        aria-label={`${label}: ${eventsPer1000} events per 1,000`}
      >
        {Array.from({ length: 100 }, (_, i) => {
          const isEvent = i < events;
          const isPrevented = !isEvent && i < events + prevented;
          const isHarm = !isEvent && !isPrevented && i >= 100 - harms;
          return (
            <span
              key={i}
              className={`aspect-square rounded-full transition-colors duration-200 ${
                isEvent
                  ? 'bg-[var(--vermilion)]'
                  : isPrevented
                    ? 'bg-[var(--viridian)]'
                    : isHarm
                      ? 'bg-[var(--ochre)]'
                      : 'bg-[var(--rule-strong)]/60'
              }`}
            />
          );
        })}
      </div>
    </div>
  );
}

export function AbsoluteEffectsTool({ lang }: AbsoluteEffectsToolProps) {
  const [years, setYears] = useState(5);
  const [cerPer1000, setCerPer1000] = useState(100);
  const [benefitRr, setBenefitRr] = useState(0.75);
  const [harmCerPer1000, setHarmCerPer1000] = useState(20);
  const [harmRr, setHarmRr] = useState(1.5);
  const [copied, setCopied] = useState(false);

  const res = useMemo(
    () =>
      calculateSharedDecisionEffects({
        cerPer1000,
        benefitRr,
        harmCerPer1000,
        harmRr,
      }),
    [benefitRr, cerPer1000, harmCerPer1000, harmRr],
  );

  const copyTable = async () => {
    if (!res.valid) return;
    const md =
      lang === 'zh'
        ? [
            `*(合成演示数值，非真实患者推荐；请替换为核实过的工具/指南数据)*`,
            `| 每 1,000 名类似患者（${years} 年内） | 不改变方案 | 选项 A |`,
            `|---|---|---|`,
            `| 发生主要结局事件 | ${res.baselineEvents} | ${res.treatedEvents}（净变动 ${res.arrPer1000 >= 0 ? `减少 ${res.arrPer1000}` : `增加 ${Math.abs(res.arrPer1000)}`}${res.nnt ? `，NNT ${res.nnt}` : ''}） |`,
            `| 发生主要不良事件 | ${res.baselineHarms} | ${res.treatedHarms}（${res.ariPer1000 >= 0 ? `增加 ${res.ariPer1000}` : `减少 ${Math.abs(res.ariPer1000)}`}${res.nnh ? `，NNH ${res.nnh}` : ''}） |`,
          ].join('\n')
        : [
            `*(Illustrative synthetic values only; replace with verified source figures)*`,
            `| Over ${years} years, per 1,000 people like you | No change | Option A |`,
            `|---|---|---|`,
            `| Have the event | ${res.baselineEvents} | ${res.treatedEvents} (${res.arrPer1000 >= 0 ? `${res.arrPer1000} fewer` : `${Math.abs(res.arrPer1000)} more`}${res.nnt ? `, NNT ${res.nnt}` : ''}) |`,
            `| Have the main harm | ${res.baselineHarms} | ${res.treatedHarms} (${res.ariPer1000 >= 0 ? `${res.ariPer1000} more` : `${Math.abs(res.ariPer1000)} fewer`}${res.nnh ? `, NNH ${res.nnh}` : ''}) |`,
          ].join('\n');
    try {
      await navigator.clipboard.writeText(md);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      // Ignore
    }
  };

  const maxBalance = Math.max(10, Math.abs(res.arrPer1000), Math.abs(res.ariPer1000));

  return (
    <div className="space-y-6">
      <div className="flex items-start gap-2.5 border-l-2 border-[var(--ochre)] bg-[var(--ochre-soft)] px-4 py-3 text-xs leading-relaxed text-[var(--ink)]">
        <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-[var(--ochre)]" />
        <span>
          {lang === 'zh'
            ? '公式：ARR = CER × (1 − RR)，NNT = 1 / ARR。常见事件下严禁把 OR 或 HR 直接当作 RR 代入；默认值为合成演示数据。'
            : 'Uses ARR = CER × (1 − RR) and NNT = 1 / ARR. Never plug OR or HR in as RR when events are common. Default values are synthetic.'}
        </span>
      </div>

      <div className="flex flex-wrap gap-2">
        {PRESETS.map((p) => (
          <button
            key={p.id}
            type="button"
            onClick={() => {
              setYears(p.years);
              setCerPer1000(p.cer);
              setBenefitRr(p.rr);
              setHarmCerPer1000(p.harmCer);
              setHarmRr(p.harmRr);
            }}
            className="cursor-pointer rounded-full border border-[var(--rule)] bg-[var(--folio-tint)] px-3.5 py-1 text-xs font-medium text-[var(--ink-2)] hover:border-[var(--ink)] hover:text-[var(--ink)]"
          >
            {lang === 'zh' ? p.label.zh : p.label.en}
          </button>
        ))}
      </div>

      <div className="grid gap-8 lg:grid-cols-12">
        <div className="space-y-4 lg:col-span-5">
          <div className="grid grid-cols-2 gap-3">
            <label className="block">
              <span className="font-mono text-[10px] uppercase text-[var(--ink-muted)]">
                {lang === 'zh' ? '时间窗 (年)' : 'Timeframe (yr)'}
              </span>
              <input
                type="number"
                min={1}
                max={30}
                value={years}
                onChange={(e) => setYears(Number(e.target.value))}
                className="mt-1 w-full rounded-xl border border-[var(--rule-strong)] bg-[var(--paper)] px-3 py-2 font-mono text-sm text-[var(--ink)] tabular-nums"
              />
            </label>
            <label className="block">
              <span className="font-mono text-[10px] uppercase text-[var(--ink-muted)]">
                {lang === 'zh' ? '基线事件 / 1k' : 'Baseline / 1k'}
              </span>
              <input
                type="number"
                min={0}
                max={1000}
                value={cerPer1000}
                onChange={(e) => setCerPer1000(Number(e.target.value))}
                className="mt-1 w-full rounded-xl border border-[var(--rule-strong)] bg-[var(--paper)] px-3 py-2 font-mono text-sm text-[var(--ink)] tabular-nums"
              />
            </label>
            <label className="block">
              <span className="font-mono text-[10px] uppercase text-[var(--ink-muted)]">
                {lang === 'zh' ? '获益 RR' : 'Benefit RR'}
              </span>
              <input
                type="number"
                min={0}
                max={5}
                step={0.01}
                value={benefitRr}
                onChange={(e) => setBenefitRr(Number(e.target.value))}
                className="mt-1 w-full rounded-xl border border-[var(--rule-strong)] bg-[var(--paper)] px-3 py-2 font-mono text-sm text-[var(--ink)] tabular-nums"
              />
            </label>
            <label className="block">
              <span className="font-mono text-[10px] uppercase text-[var(--ink-muted)]">
                {lang === 'zh' ? '基线危害 / 1k' : 'Baseline harm / 1k'}
              </span>
              <input
                type="number"
                min={0}
                max={1000}
                value={harmCerPer1000}
                onChange={(e) => setHarmCerPer1000(Number(e.target.value))}
                className="mt-1 w-full rounded-xl border border-[var(--rule-strong)] bg-[var(--paper)] px-3 py-2 font-mono text-sm text-[var(--ink)] tabular-nums"
              />
            </label>
          </div>

          <label className="block">
            <span className="font-mono text-[10px] uppercase text-[var(--ink-muted)]">
              {lang === 'zh' ? '危害 RR' : 'Harm RR'}
            </span>
            <input
              type="number"
              min={0}
              max={10}
              step={0.05}
              value={harmRr}
              onChange={(e) => setHarmRr(Number(e.target.value))}
              className="mt-1 w-full rounded-xl border border-[var(--rule-strong)] bg-[var(--paper)] px-3 py-2 font-mono text-sm text-[var(--ink)] tabular-nums"
            />
          </label>

          {/* Dual Balance Gauge */}
          {res.valid ? (
            <div className="space-y-3 rounded-2xl bg-[var(--folio-tint)] p-4">
              <div className="flex justify-between font-mono text-[11px]">
                <span className="text-[var(--viridian)]">
                  {lang === 'zh' ? '预防事件' : 'Prevented'}:{' '}
                  <strong>
                    {res.arrPer1000 >= 0 ? res.arrPer1000 : `+${Math.abs(res.arrPer1000)}`}
                  </strong>{' '}
                  (NNT {res.nnt ?? '—'})
                </span>
                <span className="text-[var(--ochre)]">
                  {lang === 'zh' ? '新增危害' : 'Added harm'}:{' '}
                  <strong>{res.ariPer1000 >= 0 ? `+${res.ariPer1000}` : res.ariPer1000}</strong>{' '}
                  (NNH {res.nnh ?? '—'})
                </span>
              </div>
              <div className="grid grid-cols-2 gap-1">
                <div className="flex justify-end overflow-hidden rounded-l-full bg-[var(--rule)]">
                  <div
                    className="h-3 rounded-l-full bg-[var(--viridian)] transition-all duration-300"
                    style={{
                      width: `${Math.min(100, (Math.max(0, res.arrPer1000) / maxBalance) * 100)}%`,
                    }}
                  />
                </div>
                <div className="overflow-hidden rounded-r-full bg-[var(--rule)]">
                  <div
                    className="h-3 rounded-r-full bg-[var(--ochre)] transition-all duration-300"
                    style={{
                      width: `${Math.min(100, (Math.max(0, res.ariPer1000) / maxBalance) * 100)}%`,
                    }}
                  />
                </div>
              </div>
            </div>
          ) : (
            <p className="text-xs text-[var(--vermilion)]">{res.error}</p>
          )}

          <button type="button" onClick={copyTable} className="btn-ink w-full text-xs">
            {copied ? <Check className="h-3.5 w-3.5" /> : <Copy className="h-3.5 w-3.5" />}
            {copied
              ? lang === 'zh'
                ? '已复制共同决策 Markdown 表'
                : 'Copied Markdown table'
              : lang === 'zh'
                ? '复制共同决策对照表'
                : 'Copy shared-decision table'}
          </button>
        </div>

        <div className="space-y-4 lg:col-span-7">
          <div className="grid gap-4 sm:grid-cols-2">
            <DotMatrix
              eventsPer1000={res.baselineEvents}
              label={
                lang === 'zh'
                  ? `不改变方案 (${res.baselineEvents}/1k)`
                  : `No change (${res.baselineEvents}/1k)`
              }
            />
            <DotMatrix
              eventsPer1000={res.treatedEvents}
              preventedPer1000={res.arrPer1000}
              addedHarmsPer1000={res.ariPer1000}
              label={
                lang === 'zh'
                  ? `选项 A (${res.treatedEvents}/1k)`
                  : `Option A (${res.treatedEvents}/1k)`
              }
            />
          </div>
          <div className="flex flex-wrap gap-4 font-mono text-[11px] text-[var(--ink-muted)]">
            <span className="inline-flex items-center gap-1.5">
              <span className="h-2.5 w-2.5 rounded-full bg-[var(--vermilion)]" />
              {lang === 'zh' ? '仍发生结局事件' : 'Event occurs'}
            </span>
            <span className="inline-flex items-center gap-1.5">
              <span className="h-2.5 w-2.5 rounded-full bg-[var(--viridian)]" />
              {lang === 'zh' ? '被预防的事件' : 'Event prevented'}
            </span>
            <span className="inline-flex items-center gap-1.5">
              <span className="h-2.5 w-2.5 rounded-full bg-[var(--ochre)]" />
              {lang === 'zh' ? '新增不良事件' : 'Added harm'}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
