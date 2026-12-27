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
    label: {
      zh: '合成示例：中危预防（100/1000, RR 0.75）',
      en: 'Synthetic: Mod. risk (100/1000, RR 0.75)',
    },
    years: 5,
    cer: 100,
    rr: 0.75,
    harmCer: 20,
    harmRr: 1.5,
  },
  {
    id: 'synthetic-low',
    label: {
      zh: '合成示例：低危获益有限（20/1000, RR 0.80）',
      en: 'Synthetic: Low risk (20/1000, RR 0.80)',
    },
    years: 5,
    cer: 20,
    rr: 0.8,
    harmCer: 15,
    harmRr: 1.4,
  },
];

/**
 * Renders a 10x10 icon array where each square represents 10 people (100 x 10 = 1,000).
 */
function IconArray({
  eventsPer1000,
  preventedPer1000 = 0,
  label,
}: {
  eventsPer1000: number;
  preventedPer1000?: number;
  label: string;
}) {
  const filledCount = Math.round(eventsPer1000 / 10);
  const preventedCount = Math.round(Math.max(0, preventedPer1000) / 10);

  return (
    <div className="rounded-xl border border-[var(--border)] bg-[var(--bg-subtle)] p-4">
      <div className="mb-3 flex items-center justify-between gap-2 text-xs">
        <span className="font-semibold text-[var(--fg)]">{label}</span>
        <span className="font-mono text-[var(--muted)] tabular-nums">1 ■ = 10 / 1,000</span>
      </div>
      <div
        className="grid grid-cols-10 gap-1"
        role="img"
        aria-label={`${label}: ${eventsPer1000} events per 1,000`}
      >
        {Array.from({ length: 100 }, (_, i) => {
          const isEvent = i < filledCount;
          const isPrevented = !isEvent && i < filledCount + preventedCount;
          return (
            <span
              key={i}
              className={`aspect-square rounded-[3px] transition-colors ${
                isEvent
                  ? 'bg-[var(--danger)]'
                  : isPrevented
                    ? 'bg-[var(--accent)]'
                    : 'bg-[var(--border-strong)]/60'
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

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-start justify-between gap-3 rounded-xl border border-[var(--amber)]/35 bg-[var(--amber-soft)] px-4 py-3 text-xs leading-relaxed text-[var(--fg)]">
        <div className="flex items-start gap-2">
          <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-[var(--amber)]" />
          <span>
            {lang === 'zh'
              ? '使用 ARR = CER × (1 − RR) 与 NNT = 1 / ARR。常见事件下切勿把 OR 或 HR 直接当作 RR 代入；下方默认数值仅为公式演示，非临床处方数据。'
              : 'Uses ARR = CER × (1 − RR) and NNT = 1 / ARR. Do not plug odds ratios or hazard ratios in as RR when events are common. Default values are synthetic demonstrations only.'}
          </span>
        </div>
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
            className="cursor-pointer rounded-full border border-[var(--border)] bg-[var(--bg-subtle)] px-3 py-1 text-xs font-medium text-[var(--fg-secondary)] hover:border-[var(--accent)] hover:text-[var(--fg)]"
          >
            {lang === 'zh' ? p.label.zh : p.label.en}
          </button>
        ))}
      </div>

      <div className="grid gap-6 lg:grid-cols-12">
        <div className="space-y-4 lg:col-span-5">
          <div className="grid grid-cols-2 gap-3">
            <label className="block">
              <span className="text-xs font-medium text-[var(--muted)]">
                {lang === 'zh' ? '时间窗（年）' : 'Timeframe (years)'}
              </span>
              <input
                type="number"
                min={1}
                max={30}
                value={years}
                onChange={(e) => setYears(Number(e.target.value))}
                className="mt-1 w-full rounded-lg border border-[var(--border-strong)] bg-[var(--surface)] px-3 py-2 font-mono text-sm text-[var(--fg)] tabular-nums"
              />
            </label>
            <label className="block">
              <span className="text-xs font-medium text-[var(--muted)]">
                {lang === 'zh' ? '基线事件（/1,000）' : 'Baseline events / 1,000'}
              </span>
              <input
                type="number"
                min={0}
                max={1000}
                value={cerPer1000}
                onChange={(e) => setCerPer1000(Number(e.target.value))}
                className="mt-1 w-full rounded-lg border border-[var(--border-strong)] bg-[var(--surface)] px-3 py-2 font-mono text-sm text-[var(--fg)] tabular-nums"
              />
            </label>
            <label className="block">
              <span className="text-xs font-medium text-[var(--muted)]">
                {lang === 'zh' ? '主要结局 RR' : 'Benefit RR'}
              </span>
              <input
                type="number"
                min={0}
                max={5}
                step={0.01}
                value={benefitRr}
                onChange={(e) => setBenefitRr(Number(e.target.value))}
                className="mt-1 w-full rounded-lg border border-[var(--border-strong)] bg-[var(--surface)] px-3 py-2 font-mono text-sm text-[var(--fg)] tabular-nums"
              />
            </label>
            <label className="block">
              <span className="text-xs font-medium text-[var(--muted)]">
                {lang === 'zh' ? '基线不良事件（/1,000）' : 'Baseline harm / 1,000'}
              </span>
              <input
                type="number"
                min={0}
                max={1000}
                value={harmCerPer1000}
                onChange={(e) => setHarmCerPer1000(Number(e.target.value))}
                className="mt-1 w-full rounded-lg border border-[var(--border-strong)] bg-[var(--surface)] px-3 py-2 font-mono text-sm text-[var(--fg)] tabular-nums"
              />
            </label>
          </div>
          <label className="block">
            <span className="text-xs font-medium text-[var(--muted)]">
              {lang === 'zh' ? '不良事件 RR' : 'Harm RR'}
            </span>
            <input
              type="number"
              min={0}
              max={10}
              step={0.05}
              value={harmRr}
              onChange={(e) => setHarmRr(Number(e.target.value))}
              className="mt-1 w-full rounded-lg border border-[var(--border-strong)] bg-[var(--surface)] px-3 py-2 font-mono text-sm text-[var(--fg)] tabular-nums"
            />
          </label>

          {res.valid ? (
            <div className="grid grid-cols-2 gap-3 pt-2">
              <div className="rounded-xl border border-[var(--border)] bg-[var(--bg-subtle)] p-4">
                <div className="text-xs text-[var(--muted)]">
                  {lang === 'zh' ? '减少事件 / 1,000' : 'Events prevented / 1k'}
                </div>
                <div className="mt-1 font-mono text-2xl font-bold text-[var(--accent)] tabular-nums">
                  {res.arrPer1000 >= 0 ? res.arrPer1000 : `+${Math.abs(res.arrPer1000)}`}
                </div>
                <div className="mt-1 font-mono text-xs text-[var(--fg-secondary)]">
                  NNT: {res.nnt ?? '—'}
                </div>
              </div>
              <div className="rounded-xl border border-[var(--border)] bg-[var(--bg-subtle)] p-4">
                <div className="text-xs text-[var(--muted)]">
                  {lang === 'zh' ? '新增不良 / 1,000' : 'Added harms / 1k'}
                </div>
                <div className="mt-1 font-mono text-2xl font-bold text-[var(--danger)] tabular-nums">
                  {res.ariPer1000 >= 0 ? `+${res.ariPer1000}` : res.ariPer1000}
                </div>
                <div className="mt-1 font-mono text-xs text-[var(--fg-secondary)]">
                  NNH: {res.nnh ?? '—'}
                </div>
              </div>
            </div>
          ) : (
            <p className="text-xs text-[var(--danger)]">{res.error}</p>
          )}

          <button type="button" onClick={copyTable} className="btn-primary w-full text-xs">
            {copied ? <Check className="h-3.5 w-3.5" /> : <Copy className="h-3.5 w-3.5" />}
            {copied
              ? lang === 'zh'
                ? '已复制共同决策 Markdown 表'
                : 'Copied shared-decision table'
              : lang === 'zh'
                ? '复制共同决策对照表（Markdown）'
                : 'Copy shared-decision table'}
          </button>
        </div>

        <div className="space-y-4 lg:col-span-7">
          <div className="grid gap-4 sm:grid-cols-2">
            <IconArray
              eventsPer1000={res.baselineEvents}
              label={
                lang === 'zh'
                  ? `不改变方案（${res.baselineEvents}/1,000）`
                  : `No change (${res.baselineEvents}/1,000)`
              }
            />
            <IconArray
              eventsPer1000={res.treatedEvents}
              preventedPer1000={res.arrPer1000}
              label={
                lang === 'zh'
                  ? `选项 A（${res.treatedEvents}/1,000）`
                  : `Option A (${res.treatedEvents}/1,000)`
              }
            />
          </div>
          <div className="flex flex-wrap gap-4 text-xs text-[var(--muted)]">
            <span className="inline-flex items-center gap-1.5">
              <span className="h-2.5 w-2.5 rounded-[2px] bg-[var(--danger)]" />
              {lang === 'zh' ? '仍发生结局事件' : 'Event occurs'}
            </span>
            <span className="inline-flex items-center gap-1.5">
              <span className="h-2.5 w-2.5 rounded-[2px] bg-[var(--accent)]" />
              {lang === 'zh' ? '被预防的事件' : 'Event prevented'}
            </span>
            <span className="inline-flex items-center gap-1.5">
              <span className="h-2.5 w-2.5 rounded-[2px] bg-[var(--border-strong)]/70" />
              {lang === 'zh' ? '未发生事件' : 'No event'}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
