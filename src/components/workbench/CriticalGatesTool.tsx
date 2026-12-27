import { useMemo, useState } from 'react';
import { Check, CheckCircle2, Copy, RotateCcw, ShieldAlert, XCircle } from 'lucide-react';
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

  const requiredIds = useMemo(
    () => [...UNIVERSAL_GATES.map((g) => g.id), ...activePlanGates.map((g) => g.id)],
    [activePlanGates],
  );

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

    const allGates = [...UNIVERSAL_GATES, ...activePlanGates];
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
      // Clipboard unavailable
    }
  };

  return (
    <div className="space-y-6">
      {/* Status Banner (Strictly NO percentage score!) */}
      <div
        className={`flex flex-wrap items-center justify-between gap-4 rounded-xl border p-4 sm:p-5 ${
          evaluation.ready
            ? 'border-[var(--accent)]/40 bg-[var(--accent-soft)]'
            : evaluation.failedIds.length > 0
              ? 'border-[var(--danger)]/40 bg-[var(--danger-soft)]'
              : 'border-[var(--border-strong)] bg-[var(--bg-subtle)]'
        }`}
        role="status"
        aria-live="polite"
      >
        <div className="flex items-start gap-3">
          {evaluation.ready ? (
            <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-[var(--accent)]" />
          ) : evaluation.failedIds.length > 0 ? (
            <XCircle className="mt-0.5 h-5 w-5 shrink-0 text-[var(--danger)]" />
          ) : (
            <ShieldAlert className="mt-0.5 h-5 w-5 shrink-0 text-[var(--amber)]" />
          )}
          <div>
            <p className="text-sm font-bold text-[var(--fg)]">
              {evaluation.ready
                ? lang === 'zh'
                  ? '全部关键门槛已通过 — 可提交执业医师审核'
                  : 'All critical gates passed — ready for clinician review'
                : evaluation.failedIds.length > 0
                  ? lang === 'zh'
                    ? `不可交付：存在 ${evaluation.failedIds.length} 项未通过门槛`
                    : `NOT READY: ${evaluation.failedIds.length} critical gate(s) failed`
                  : lang === 'zh'
                    ? `待完成核验（已通过 ${evaluation.passedCount} / ${evaluation.totalRequired}，无百分比评分）`
                    : `Review in progress (${evaluation.passedCount} / ${evaluation.totalRequired} passed · no % score)`}
            </p>
            <p className="mt-0.5 text-xs text-[var(--fg-secondary)]">
              {lang === 'zh'
                ? 'v2.2 原则：没有“90 分合格”。任何 1 项不安全项即阻断交付，必须修复或在文首显式注明缺口。'
                : 'v2.2 rule: There is no score. One failed critical gate blocks delivery regardless of how good the rest is.'}
            </p>
          </div>
        </div>

        <div className="flex flex-wrap gap-2">
          <button type="button" onClick={markAllPass} className="btn-secondary px-3 py-1.5 text-xs">
            {lang === 'zh' ? '模拟全部通过' : 'Mark all pass'}
          </button>
          <button type="button" onClick={resetAll} className="btn-secondary px-3 py-1.5 text-xs">
            <RotateCcw className="h-3.5 w-3.5" />
            {lang === 'zh' ? '重置' : 'Reset'}
          </button>
          <button type="button" onClick={copyAudit} className="btn-primary px-3 py-1.5 text-xs">
            {copied ? <Check className="h-3.5 w-3.5" /> : <Copy className="h-3.5 w-3.5" />}
            {copied
              ? lang === 'zh'
                ? '已复制'
                : 'Copied'
              : lang === 'zh'
                ? '复制核查摘要'
                : 'Copy summary'}
          </button>
        </div>
      </div>

      {/* Plan type selectors */}
      <div>
        <p className="text-xs font-semibold uppercase tracking-wide text-[var(--muted)]">
          {lang === 'zh' ? '按方案类型附加门槛（可多选）' : 'Add plan-type specific gates'}
        </p>
        <div className="mt-2.5 flex flex-wrap gap-2">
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
                    ? 'border-[var(--accent)] bg-[var(--accent-soft)] text-[var(--accent)]'
                    : 'border-[var(--border)] bg-[var(--bg-subtle)] text-[var(--fg-secondary)] hover:text-[var(--fg)]'
                }`}
              >
                {t(g.typeLabel, lang)}
              </button>
            );
          })}
        </div>
      </div>

      {/* Universal & Active Plan-Type Gates */}
      <div className="divide-y divide-[var(--border)] rounded-xl border border-[var(--border)] bg-[var(--surface)]">
        {[...UNIVERSAL_GATES, ...activePlanGates].map((gate) => {
          const status = statuses[gate.id] ?? 'unchecked';
          return (
            <div
              key={gate.id}
              className="flex flex-col justify-between gap-3 px-4 py-3.5 sm:flex-row sm:items-center sm:px-5"
            >
              <div className="min-w-0">
                <div className="text-sm font-semibold text-[var(--fg)]">{t(gate.label, lang)}</div>
                <div className="mt-0.5 text-xs text-[var(--muted)]">{t(gate.hint, lang)}</div>
              </div>
              <div className="flex shrink-0 gap-1.5">
                <button
                  type="button"
                  onClick={() => setGateStatus(gate.id, 'pass')}
                  aria-pressed={status === 'pass'}
                  className={`cursor-pointer rounded-lg border px-3 py-1.5 text-xs font-semibold transition-colors ${
                    status === 'pass'
                      ? 'border-[var(--accent)] bg-[var(--accent-soft)] text-[var(--accent)]'
                      : 'border-[var(--border)] text-[var(--muted)] hover:text-[var(--fg)]'
                  }`}
                >
                  {lang === 'zh' ? '通过' : 'Pass'}
                </button>
                <button
                  type="button"
                  onClick={() => setGateStatus(gate.id, 'fail')}
                  aria-pressed={status === 'fail'}
                  className={`cursor-pointer rounded-lg border px-3 py-1.5 text-xs font-semibold transition-colors ${
                    status === 'fail'
                      ? 'border-[var(--danger)] bg-[var(--danger-soft)] text-[var(--danger)]'
                      : 'border-[var(--border)] text-[var(--muted)] hover:text-[var(--fg)]'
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
      <div className="rounded-xl border border-[var(--border)] bg-[var(--bg-subtle)] p-5">
        <h3 className="text-xs font-semibold uppercase tracking-wide text-[var(--muted)]">
          {lang === 'zh' ? '附加质量要点（6 项）' : 'Quality Points (6)'}
        </h3>
        <div className="mt-3 grid gap-2.5 sm:grid-cols-2">
          {QUALITY_POINTS.map((point, idx) => {
            const checked = Boolean(qualityChecked[idx]);
            return (
              <label
                key={point.en}
                className="flex cursor-pointer items-start gap-2.5 text-xs leading-relaxed text-[var(--fg-secondary)]"
              >
                <input
                  type="checkbox"
                  checked={checked}
                  onChange={() => setQualityChecked((prev) => ({ ...prev, [idx]: !prev[idx] }))}
                  className="mt-0.5 accent-[var(--accent)]"
                />
                <span className={checked ? 'text-[var(--fg)] line-through opacity-75' : ''}>
                  {t(point, lang)}
                </span>
              </label>
            );
          })}
        </div>
      </div>
    </div>
  );
}
