import { useState } from 'react';
import { AlertTriangle, Check, Copy, Printer } from 'lucide-react';
import { SICK_DAY_RULES, type SickDayAction } from '../../data/workflowData';
import type { Lang } from '../../types/i18n';
import { t } from '../../types/i18n';

interface SickDayToolProps {
  lang: Lang;
}

const ACTION_STAMP: Record<SickDayAction, { cls: string; zh: string; en: string }> = {
  pause: { cls: 'stamp-ochre', zh: '暂停', en: 'PAUSE' },
  stop: { cls: 'stamp-vermilion', zh: '停用', en: 'STOP' },
  'conditional-hold': { cls: 'stamp-slate', zh: '条件暂停', en: 'HOLD IF DEPLETED' },
  'call-first': { cls: 'stamp-vermilion', zh: '当日致电', en: 'CALL SAME DAY' },
  'never-stop': { cls: 'stamp-viridian', zh: '绝不停用', en: 'NEVER STOP' },
};

export function SickDayTool({ lang }: SickDayToolProps) {
  const [selected, setSelected] = useState<string[]>([
    'sglt2i',
    'metformin',
    'diuretic',
    'insulin',
  ]);
  const [hasHf, setHasHf] = useState(true);
  const [hasT1d, setHasT1d] = useState(true);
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
        ? '触发条件：呕吐/腹泻伴明显体液丢失，或进食饮水显著减少（轻微感冒或单次稀便不触发）。'
        : 'Trigger: vomiting/diarrhea with real fluid loss, or eating/drinking much less than usual.',
      '',
      ...activeRules.map((r) => {
        const badge = ACTION_STAMP[r.action];
        const extra =
          r.hfOverride && hasHf
            ? lang === 'zh'
              ? ' [心衰：务必先致电诊所！]'
              : ' [HEART FAILURE: CALL CLINIC FIRST!]'
            : r.t1dCritical && hasT1d
              ? lang === 'zh'
                ? ' [1型糖尿病：绝不停用基础胰岛素！]'
                : ' [T1D: NEVER STOP BASAL INSULIN!]'
              : '';
        return `- **${t(r.drug, lang)}** (${lang === 'zh' ? badge.zh : badge.en}): ${t(r.guidance, lang)}${extra}`;
      }),
      '',
      lang === 'zh'
        ? '恢复重启：正常进食饮水 24–48 小时后（须指定日期与联系人；重症病后复查肾功能与血钾）。'
        : 'Restart: 24–48 h after eating/drinking normally (put a date and named person on it).',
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
      <div className="grid gap-8 lg:grid-cols-12">
        <div className="space-y-5 lg:col-span-5 no-print">
          <div>
            <div className="font-mono text-[10px] font-semibold uppercase tracking-wider text-[var(--ink-muted)]">
              {lang === 'zh' ? '选择当前在用药物' : 'Active medications'}
            </div>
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
                        ? 'border-[var(--ink)] bg-[var(--ink)] text-[var(--folio)]'
                        : 'border-[var(--rule)] bg-[var(--folio-tint)] text-[var(--ink-2)] hover:border-[var(--ink)]'
                    }`}
                  >
                    {t(rule.drug, lang)}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="space-y-2.5 rounded-2xl bg-[var(--folio-tint)] p-4 text-xs">
            <div className="font-mono text-[10px] font-semibold uppercase tracking-wider text-[var(--ink-muted)]">
              {lang === 'zh' ? '高危安全语境' : 'Safety context'}
            </div>
            <label className="flex cursor-pointer items-center gap-2.5 text-[var(--ink)]">
              <input
                type="checkbox"
                checked={hasHf}
                onChange={(e) => setHasHf(e.target.checked)}
                className="accent-[var(--vermilion)]"
              />
              {lang === 'zh' ? '心力衰竭（触发“先致电诊所”）' : 'Heart failure (call clinic first)'}
            </label>
            <label className="flex cursor-pointer items-center gap-2.5 text-[var(--ink)]">
              <input
                type="checkbox"
                checked={hasT1d}
                onChange={(e) => setHasT1d(e.target.checked)}
                className="accent-[var(--viridian)]"
              />
              {lang === 'zh'
                ? '1 型糖尿病（基础胰岛素绝不停）'
                : 'Type 1 diabetes (never stop basal)'}
            </label>
          </div>

          <div className="flex gap-2">
            <button
              type="button"
              disabled={activeRules.length === 0}
              onClick={copyCard}
              className="btn-ink flex-1 text-xs disabled:opacity-40"
            >
              {copied ? <Check className="h-3.5 w-3.5" /> : <Copy className="h-3.5 w-3.5" />}
              {copied
                ? lang === 'zh'
                  ? '已复制'
                  : 'Copied'
                : lang === 'zh'
                  ? '复制 Markdown'
                  : 'Copy MD'}
            </button>
            <button type="button" onClick={() => window.print()} className="btn-outline text-xs">
              <Printer className="h-3.5 w-3.5" />
              {lang === 'zh' ? '打印卡片' : 'Print'}
            </button>
          </div>
          <p className="text-[11px] leading-relaxed text-[var(--ink-muted)]">
            {lang === 'zh'
              ? 'KDIGO 2024 指出“病日法则”预防 AKI 证据较弱，必须出具具名书面计划并写明重启日期，绝不使用空洞缩写。'
              : 'KDIGO 2024 notes limited evidence for sick-day rules. Issue a named written plan with restart date—not a generic acronym.'}
          </p>
        </div>

        {/* Printable Fridge / Wallet Action Card Mockup */}
        <div className="lg:col-span-7">
          <div className="printable-card folio-card overflow-hidden rounded-2xl border-2 border-[var(--ink)]">
            <div className="flex flex-wrap items-center justify-between gap-2 bg-[var(--ink)] px-5 py-3.5 text-[var(--folio)]">
              <div>
                <div className="font-mono text-[10px] uppercase tracking-[0.14em] opacity-75">
                  {lang === 'zh'
                    ? '可打印书面病日卡草稿 · 需医师签核'
                    : 'PRINTABLE SICK-DAY CARD DRAFT'}
                </div>
                <h3 className="font-display text-xl font-medium">
                  {lang === 'zh'
                    ? '急性呕吐 / 腹泻 / 进食显著减少时'
                    : 'When Vomiting, Diarrhea, or Poor Intake'}
                </h3>
              </div>
              <span className="font-mono text-[10px] opacity-75">PT-001</span>
            </div>

            {activeRules.length === 0 ? (
              <div className="p-10 text-center text-sm text-[var(--ink-muted)]">
                {lang === 'zh' ? '请勾选左侧药物以生成卡片' : 'Select medications to populate card'}
              </div>
            ) : (
              <div className="divide-y divide-[var(--rule)]">
                {activeRules.map((rule) => {
                  const badge = ACTION_STAMP[rule.action];
                  const showHfBanner = rule.hfOverride && hasHf;
                  const showT1dBanner = rule.t1dCritical && hasT1d;
                  return (
                    <div key={rule.id} className="px-5 py-3.5">
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <span className="text-sm font-bold text-[var(--ink)]">
                          {t(rule.drug, lang)}
                        </span>
                        <span className={badge.cls}>{lang === 'zh' ? badge.zh : badge.en}</span>
                      </div>
                      <p className="mt-1 text-xs leading-relaxed text-[var(--ink-2)]">
                        {t(rule.guidance, lang)}
                      </p>
                      {(showHfBanner || showT1dBanner) && (
                        <div className="mt-2 inline-flex items-center gap-1.5 rounded bg-[var(--vermilion-soft)] px-2 py-0.5 font-mono text-[11px] font-semibold text-[var(--vermilion)]">
                          <AlertTriangle className="h-3 w-3 shrink-0" />
                          {showHfBanner
                            ? lang === 'zh'
                              ? '心衰：先致电诊所，勿自行停利尿剂/RAASi'
                              : 'HF: Call clinic first before pausing'
                            : lang === 'zh'
                              ? 'T1D：绝不停用基础胰岛素'
                              : 'T1D: NEVER stop basal insulin'}
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            )}

            <div className="grid gap-3 border-t border-[var(--rule-strong)] bg-[var(--folio-tint)] p-4 text-xs sm:grid-cols-2">
              <div>
                <div className="font-mono text-[10px] font-bold uppercase text-[var(--vermilion)]">
                  {lang === 'zh' ? '立即联系诊所' : 'Call clinic now'}
                </div>
                <p className="mt-1 text-[var(--ink-2)]">
                  {lang === 'zh'
                    ? '12h 呕吐 >4 次/无法进水、意识混乱、晕厥、低血压或中重度酮体。'
                    : '>4 vomits/12h, unable to keep fluids, confusion, fainting, low BP, or mod/high ketones.'}
                </p>
              </div>
              <div>
                <div className="font-mono text-[10px] font-bold uppercase text-[var(--viridian)]">
                  {lang === 'zh' ? '恢复重启（最易遗漏）' : 'Restart rule'}
                </div>
                <p className="mt-1 text-[var(--ink-2)]">
                  {lang === 'zh'
                    ? '恢复正常进食饮水 24–48h 后重启，注明日期与责任人；重症后复查肾功能/血钾。'
                    : '24–48h after normal intake. Write a date & owner; recheck renal/K+ if severe.'}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
