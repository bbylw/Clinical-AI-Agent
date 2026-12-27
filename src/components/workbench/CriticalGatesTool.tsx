import { useMemo, useState } from 'react';
import { Check, CheckCircle2, Copy, Lock, LockOpen, RotateCcw, XCircle } from 'lucide-react';
import {
  PLAN_TYPE_GATES,
  QUALITY_POINTS,
  UNIVERSAL_GATES,
  type PlanTypeKey,
} from '../../data/workflowData';
import { evaluateCriticalGates, type GateStatus } from '../../lib/clinicalCalc';
import type { Lang } from '../../types/i18n';
import { t } from '../../types/i18n';

interface CriticalGatesToolProps {
  lang: Lang;
}

export function CriticalGatesTool({ lang }: CriticalGatesToolProps) {
  const [selectedTypes, setSelectedTypes] = useState<PlanTypeKey[]>([]);
  const [statuses, setStatuses] = useState<Record<string, GateStatus>>({});
  const [qualityChecked, setQualityChecked] = useState<Record<number, boolean>>({});
  const [copied, setCopied] = useState(false);

  const activePlanGates = useMemo(
    () => PLAN_TYPE_GATES.filter((g) => selectedTypes.includes(g.type)),
    [selectedTypes],
  );

  const allGates = useMemo(() => [...UNIVERSAL_GATES, ...activePlanGates], [activePlanGates]);
  const requiredIds = useMemo(() => allGates.map((g) => g.id), [allGates]);

  const evaluation = useMemo(
    () => evaluateCriticalGates(requiredIds, statuses),
    [requiredIds, statuses],
  );

  const toggleType = (key: PlanTypeKey) => {
    setSelectedTypes((prev) =>
      prev.includes(key) ? prev.filter((item) => item !== key) : [...prev, key],
    );
  };

  const setGateStatus = (id: string, status: GateStatus) => {
    setStatuses((prev) => ({
      ...prev,
      [id]: prev[id] === status ? 'unchecked' : status,
    }));
  };

  const markAllPass = () => {
    const next: Record<string, GateStatus> = { ...statuses };
    for (const id of requiredIds) next[id] = 'pass';
    setStatuses(next);
  };

  const resetAll = () => {
    setStatuses({});
    setQualityChecked({});
  };

  const copyAudit = async () => {
    const statusText = evaluation.ready
      ? lang === 'zh'
        ? '状态：全部关键门槛通过（仍需执业医师签核）'
        : 'Status: All critical gates passed (clinician sign-off still required)'
      : evaluation.failedIds.length > 0
        ? lang === 'zh'
          ? `状态：未就绪 — ${evaluation.failedIds.length} 项关键门槛未通过（不得用百分比掩盖）`
          : `Status: NOT READY — ${evaluation.failedIds.length} critical gate(s) failed (no percentage averaging)`
        : lang === 'zh'
          ? `状态：待核验 — 仍有 ${evaluation.uncheckedIds.length} 项关键门槛未勾选`
          : `Status: Incomplete — ${evaluation.uncheckedIds.length} gate(s) unchecked`;

    const lines = [
      lang === 'zh' ? '## 关键安全门槛核查结果' : '## Critical Gates Check',
      statusText,
      '',
      ...allGates.map((g) => {
        const s = statuses[g.id] ?? 'unchecked';
        const mark = s === 'pass' ? '[PASS]' : s === 'fail' ? '[FAIL]' : '[ ]';
        return `- ${mark} ${t(g.label, lang)}`;
      }),
    ];
    try {
      await navigator.clipboard.writeText(lines.join('\n'));
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      // Ignore
    }
  };

  return (
    <div className="space-y-6">
      {/* Visual Interlocking Safety Barrier */}
      <div
        className={`rounded-2xl border p-5 transition-colors ${
          evaluation.ready
            ? 'border-[var(--viridian)]/45 bg-[var(--viridian-soft)]'
            : evaluation.failedIds.length > 0
              ? 'border-[var(--vermilion)]/45 bg-[var(--vermilion-soft)]'
              : 'border-[var(--rule-strong)] bg-[var(--folio-tint)]'
        }`}
        role="status"
        aria-live="polite"
      >
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-start gap-3">
            {evaluation.ready ? (
              <Lock className="mt-0.5 h-5 w-5 shrink-0 text-[var(--viridian)]" />
            ) : evaluation.failedIds.length > 0 ? (
              <XCircle className="mt-0.5 h-5 w-5 shrink-0 text-[var(--vermilion)]" />
            ) : (
              <LockOpen className="mt-0.5 h-5 w-5 shrink-0 text-[var(--ochre)]" />
            )}
            <div>
              <p className="font-display text-xl font-medium text-[var(--ink)]">
                {evaluation.ready
                  ? lang === 'zh'
                    ? '安全闸门全数闭锁 — 可呈送执业医师审核'
                    : 'All gates cleared — ready for clinician review'
                  : evaluation.failedIds.length > 0
                    ? lang === 'zh'
                      ? `阻断交付：${evaluation.failedIds.length} 项门槛未通过`
                      : `RELEASE BLOCKED: ${evaluation.failedIds.length} critical gate(s) failed`
                    : lang === 'zh'
                      ? `核验中 · 已过 ${evaluation.passedCount} / ${evaluation.totalRequired}（无百分比得分）`
                      : `Review open · ${evaluation.passedCount} / ${evaluation.totalRequired} cleared (no % score)`}
              </p>
              <p className="mt-0.5 text-xs text-[var(--ink-2)]">
                {lang === 'zh'
                  ? '没有“90 分及格”。任何 1 项红色未通过即切断整条发布回路。'
                  : 'No percentage score exists here. A single failed gate blocks release.'}
              </p>
            </div>
          </div>

          <div className="flex flex-wrap gap-2">
            <button type="button" onClick={markAllPass} className="btn-outline px-3 py-1.5 text-xs">
              <CheckCircle2 className="h-3.5 w-3.5" />
              {lang === 'zh' ? '模拟全部通过' : 'Pass all'}
            </button>
            <button type="button" onClick={resetAll} className="btn-outline px-3 py-1.5 text-xs">
              <RotateCcw className="h-3.5 w-3.5" />
              {lang === 'zh' ? '重置' : 'Reset'}
            </button>
            <button type="button" onClick={copyAudit} className="btn-ink px-3.5 py-1.5 text-xs">
              {copied ? <Check className="h-3.5 w-3.5" /> : <Copy className="h-3.5 w-3.5" />}
              {copied ? (lang === 'zh' ? '已复制' : 'Copied') : lang === 'zh' ? '复制摘要' : 'Copy'}
            </button>
          </div>
        </div>

        {/* Interlocking gate strip */}
        <div
          className="mt-5 grid gap-1.5"
          style={{ gridTemplateColumns: `repeat(${allGates.length}, minmax(0, 1fr))` }}
          aria-hidden="true"
        >
          {allGates.map((g) => {
            const st = statuses[g.id] ?? 'unchecked';
            return (
              <div
                key={g.id}
                title={t(g.label, lang)}
                className={`h-2.5 rounded-full transition-all duration-200 ${
                  st === 'pass'
                    ? 'bg-[var(--viridian)]'
                    : st === 'fail'
                      ? 'bg-[var(--vermilion)]'
                      : 'bg-[var(--rule-strong)]'
                }`}
              />
            );
          })}
        </div>
      </div>

      {/* Plan type chips */}
      <div className="flex flex-wrap items-center gap-2">
        <span className="mr-1 font-mono text-[10px] font-semibold uppercase tracking-wider text-[var(--ink-muted)]">
          {lang === 'zh' ? '附加专项门槛：' : 'Plan-type gates:'}
        </span>
        {PLAN_TYPE_GATES.map((g) => {
          const active = selectedTypes.includes(g.type);
          return (
            <button
              key={g.type}
              type="button"
              aria-pressed={active}
              onClick={() => toggleType(g.type)}
              className={`cursor-pointer rounded-full border px-3 py-1 text-xs font-medium transition-colors ${
                active
                  ? 'border-[var(--ink)] bg-[var(--ink)] text-[var(--folio)]'
                  : 'border-[var(--rule)] bg-[var(--folio-tint)] text-[var(--ink-2)] hover:border-[var(--ink)]'
              }`}
            >
              + {t(g.typeLabel, lang)}
            </button>
          );
        })}
      </div>

      {/* Gate Switches */}
      <div className="divide-y divide-[var(--rule)] border-y border-[var(--rule-strong)]">
        {allGates.map((gate) => {
          const status = statuses[gate.id] ?? 'unchecked';
          return (
            <div
              key={gate.id}
              className="flex flex-col justify-between gap-3 py-3.5 sm:flex-row sm:items-center"
            >
              <div className="min-w-0">
                <div className="text-sm font-semibold text-[var(--ink)]">{t(gate.label, lang)}</div>
                <div className="mt-0.5 text-xs text-[var(--ink-muted)]">{t(gate.hint, lang)}</div>
              </div>
              <div className="flex shrink-0 gap-1.5">
                <button
                  type="button"
                  onClick={() => setGateStatus(gate.id, 'pass')}
                  aria-pressed={status === 'pass'}
                  className={`cursor-pointer rounded-full border px-3.5 py-1 text-xs font-semibold transition-colors ${
                    status === 'pass'
                      ? 'border-[var(--viridian)] bg-[var(--viridian)] text-[var(--viridian-ink)]'
                      : 'border-[var(--rule)] text-[var(--ink-muted)] hover:border-[var(--viridian)] hover:text-[var(--viridian)]'
                  }`}
                >
                  {lang === 'zh' ? '通过' : 'Pass'}
                </button>
                <button
                  type="button"
                  onClick={() => setGateStatus(gate.id, 'fail')}
                  aria-pressed={status === 'fail'}
                  className={`cursor-pointer rounded-full border px-3.5 py-1 text-xs font-semibold transition-colors ${
                    status === 'fail'
                      ? 'border-[var(--vermilion)] bg-[var(--vermilion)] text-white'
                      : 'border-[var(--rule)] text-[var(--ink-muted)] hover:border-[var(--vermilion)] hover:text-[var(--vermilion)]'
                  }`}
                >
                  {lang === 'zh' ? '未过' : 'Fail'}
                </button>
              </div>
            </div>
          );
        })}
      </div>

      {/* Quality Points */}
      <div className="rounded-xl bg-[var(--folio-tint)] p-5">
        <div className="font-mono text-[10px] font-semibold uppercase tracking-wider text-[var(--ink-muted)]">
          {lang === 'zh' ? '附加质量要点（6 项）' : 'Quality Points (6)'}
        </div>
        <div className="mt-3 grid gap-2.5 sm:grid-cols-2">
          {QUALITY_POINTS.map((point, idx) => {
            const checked = Boolean(qualityChecked[idx]);
            return (
              <label
                key={point.en}
                className="flex cursor-pointer items-start gap-2.5 text-xs leading-relaxed text-[var(--ink-2)]"
              >
                <input
                  type="checkbox"
                  checked={checked}
                  onChange={() => setQualityChecked((prev) => ({ ...prev, [idx]: !prev[idx] }))}
                  className="mt-0.5 accent-[var(--viridian)]"
                />
                <span className={checked ? 'line-through opacity-60' : ''}>{t(point, lang)}</span>
              </label>
            );
          })}
        </div>
      </div>
    </div>
  );
}
