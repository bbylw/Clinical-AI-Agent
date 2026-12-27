import { useState } from 'react';
import { AlertTriangle, Check, Copy } from 'lucide-react';
import { SICK_DAY_RULES, type SickDayAction } from '../../data/workflowData';
import type { Lang } from '../../types/i18n';
import { t } from '../../types/i18n';

interface SickDayToolProps {
  lang: Lang;
}

const ACTION_BADGE: Record<SickDayAction, { className: string; zh: string; en: string }> = {
  pause: { className: 'badge-amber', zh: '暂停', en: 'Pause' },
  stop: { className: 'badge-danger', zh: '停用', en: 'Stop' },
  'conditional-hold': { className: 'badge-info', zh: '有条件暂停', en: 'Conditional hold' },
  'call-first': { className: 'badge-danger', zh: '当日联系诊所', en: 'Same-day call' },
  'never-stop': { className: 'badge-accent', zh: '绝不停用', en: 'Never stop' },
};

export function SickDayTool({ lang }: SickDayToolProps) {
  const [selected, setSelected] = useState<string[]>([
    'sglt2i',
    'metformin',
    'diuretic',
    'insulin',
  ]);
  const [hasHf, setHasHf] = useState(true);
  const [hasT1d, setHasT1d] = useState(false);
  const [copied, setCopied] = useState(false);

  const toggle = (id: string) => {
    setSelected((prev) => (prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]));
  };

  const activeRules = SICK_DAY_RULES.filter((r) => selected.includes(r.id));

  const copyCard = async () => {
    const lines = [
      lang === 'zh'
        ? '## 病日用药计划草稿（需执业医师核准，证据较弱）'
        : '## Sick-Day Plan Draft (Clinician review required; weak evidence)',
      lang === 'zh'
        ? '触发条件：呕吐/腹泻伴明显体液丢失，或进食饮水较平时显著减少（轻微感冒或一次稀便不触发）。'
        : 'Trigger: vomiting/diarrhea with real fluid loss, or eating/drinking much less than usual.',
      '',
      ...activeRules.map((r) => {
        const badge = ACTION_BADGE[r.action];
        const extra =
          r.hfOverride && hasHf
            ? lang === 'zh'
              ? ' [心衰患者务必先致电诊所！]'
              : ' [HEART FAILURE: CALL CLINIC FIRST!]'
            : r.t1dCritical && hasT1d
              ? lang === 'zh'
                ? ' [1型糖尿病绝不停用基础胰岛素！]'
                : ' [T1D: NEVER STOP BASAL INSULIN!]'
              : '';
        return `- **${t(r.drug, lang)}** (${lang === 'zh' ? badge.zh : badge.en}): ${t(r.guidance, lang)}${extra}`;
      }),
      '',
      lang === 'zh'
        ? '恢复重启：正常进食饮水 24–48 小时后（须指定日期与联系人；重症病后复查肾功能与血钾）。'
        : 'Restart: 24–48 hours after eating and drinking normally (put a date and named person on it).',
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
      <div className="rounded-xl border border-[var(--border)] bg-[var(--bg-subtle)] p-4 text-xs leading-relaxed text-[var(--fg-secondary)]">
        <strong className="text-[var(--fg)]">
          {lang === 'zh' ? '证据透明度说明：' : 'Evidence note: '}
        </strong>
        {lang === 'zh'
          ? 'KDIGO 2024 指出尚缺乏充分证据证明“病日法则”能预防 AKI，且误判病情或忘记重启可能带来危害。因此必须为能遵循的患者出具具名书面卡，绝不使用空洞缩写。'
          : 'KDIGO 2024 notes limited evidence that sick-day rules prevent AKI, and possible harm from misjudging illness or failing to restart. Provide a named, written plan—not a generic acronym.'}
      </div>

      <div className="grid gap-6 lg:grid-cols-12">
        <div className="space-y-5 lg:col-span-5">
          <div>
            <p className="text-xs font-semibold uppercase tracking-wide text-[var(--muted)]">
              {lang === 'zh' ? '勾选当前用药' : 'Select active medications'}
            </p>
            <div className="mt-2.5 flex flex-wrap gap-2">
              {SICK_DAY_RULES.map((rule) => {
                const active = selected.includes(rule.id);
                return (
                  <button
                    key={rule.id}
                    type="button"
                    aria-pressed={active}
                    onClick={() => toggle(rule.id)}
                    className={`cursor-pointer rounded-full border px-3 py-1.5 text-xs font-medium transition-colors ${
                      active
                        ? 'border-[var(--accent)] bg-[var(--accent-soft)] text-[var(--accent)]'
                        : 'border-[var(--border)] bg-[var(--surface)] text-[var(--fg-secondary)] hover:text-[var(--fg)]'
                    }`}
                  >
                    {t(rule.drug, lang)}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="space-y-2 rounded-xl border border-[var(--border)] bg-[var(--surface)] p-4">
            <p className="text-xs font-semibold text-[var(--fg)]">
              {lang === 'zh' ? '高危安全语境开关' : 'High-risk clinical context'}
            </p>
            <label className="flex cursor-pointer items-center gap-2.5 text-xs text-[var(--fg-secondary)]">
              <input
                type="checkbox"
                checked={hasHf}
                onChange={(e) => setHasHf(e.target.checked)}
                className="accent-[var(--danger)]"
              />
              {lang === 'zh'
                ? '合并心力衰竭（触发“先致电诊所”警告）'
                : 'Heart failure (call clinic before pausing)'}
            </label>
            <label className="flex cursor-pointer items-center gap-2.5 text-xs text-[var(--fg-secondary)]">
              <input
                type="checkbox"
                checked={hasT1d}
                onChange={(e) => setHasT1d(e.target.checked)}
                className="accent-[var(--accent)]"
              />
              {lang === 'zh'
                ? '1 型糖尿病（基础胰岛素绝不停用）'
                : 'Type 1 diabetes (never stop basal insulin)'}
            </label>
          </div>

          <button
            type="button"
            disabled={activeRules.length === 0}
            onClick={copyCard}
            className="btn-primary w-full text-xs disabled:opacity-40"
          >
            {copied ? <Check className="h-3.5 w-3.5" /> : <Copy className="h-3.5 w-3.5" />}
            {copied
              ? lang === 'zh'
                ? '已复制病日计划卡'
                : 'Copied sick-day card'
              : lang === 'zh'
                ? '复制具名书面病日卡（Markdown）'
                : 'Copy sick-day plan (Markdown)'}
          </button>
        </div>

        <div className="space-y-3 lg:col-span-7">
          {activeRules.length === 0 ? (
            <div className="surface-subtle rounded-xl p-8 text-center text-sm text-[var(--muted)]">
              {lang === 'zh'
                ? '请至少选择一种药物生成病日提示卡。'
                : 'Select at least one medication to build the card.'}
            </div>
          ) : (
            <div className="divide-y divide-[var(--border)] rounded-xl border border-[var(--border)] bg-[var(--surface)]">
              {activeRules.map((rule) => {
                const badge = ACTION_BADGE[rule.action];
                const showHfBanner = rule.hfOverride && hasHf;
                const showT1dBanner = rule.t1dCritical && hasT1d;
                return (
                  <div key={rule.id} className="p-4">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="text-sm font-semibold text-[var(--fg)]">
                        {t(rule.drug, lang)}
                      </span>
                      <span className={badge.className}>{lang === 'zh' ? badge.zh : badge.en}</span>
                    </div>
                    <p className="mt-1.5 text-xs leading-relaxed text-[var(--fg-secondary)]">
                      {t(rule.guidance, lang)}
                    </p>
                    {(showHfBanner || showT1dBanner) && (
                      <div className="mt-2 inline-flex items-center gap-1.5 rounded-md bg-[var(--danger-soft)] px-2.5 py-1 text-xs font-semibold text-[var(--danger)]">
                        <AlertTriangle className="h-3.5 w-3.5 shrink-0" />
                        {showHfBanner
                          ? lang === 'zh'
                            ? '心衰警戒：未致电诊所前切勿自行停用！'
                            : 'Heart failure: call clinic first before pausing!'
                          : lang === 'zh'
                            ? '1 型糖尿病警戒：绝不停用基础胰岛素！'
                            : 'T1D: NEVER stop basal insulin!'}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          )}

          <div className="grid gap-3 text-xs sm:grid-cols-2">
            <div className="rounded-xl border border-[var(--danger)]/30 bg-[var(--danger-soft)] p-3.5 text-[var(--fg)]">
              <strong className="text-[var(--danger)]">
                {lang === 'zh' ? '立即联系诊所：' : 'Call the clinic now: '}
              </strong>
              {lang === 'zh'
                ? '无法进水或 12 小时呕吐 >4 次、意识混乱、晕厥、低血压或中重度酮体。'
                : 'Cannot keep fluids down or >4 vomits in 12 h, confusion, fainting, low BP, or moderate/high ketones.'}
            </div>
            <div className="rounded-xl border border-[var(--accent)]/30 bg-[var(--accent-soft)] p-3.5 text-[var(--fg)]">
              <strong className="text-[var(--accent)]">
                {lang === 'zh' ? '重启法则（最易漏项）：' : 'Restart rule: '}
              </strong>
              {lang === 'zh'
                ? '恢复正常进食饮水 24–48h 后重启；注明日期与联系人，重症病后复查肾功能与血钾。'
                : '24–48 h after eating/drinking normally. Put a date & named person on it; recheck renal/K+ after severe illness.'}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
