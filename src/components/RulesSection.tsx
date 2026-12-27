import { useState } from 'react';
import { Check, Scale, ShieldAlert, X } from 'lucide-react';
import { RULE_CONTRASTS } from '../data/editorialData';
import { UPGRADE_DIFF } from '../data/guidelinesData';
import { SAFETY_RULES, SOURCE_POLICY } from '../data/workflowData';
import type { Lang } from '../types/i18n';
import { t } from '../types/i18n';

interface RulesSectionProps {
  lang: Lang;
}

export function RulesSection({ lang }: RulesSectionProps) {
  const [selectedRule, setSelectedRule] = useState(0);
  const [showLegacyDiff, setShowLegacyDiff] = useState(false);
  const activeRule = SAFETY_RULES[selectedRule] ?? SAFETY_RULES[0]!;
  const activeContrast = RULE_CONTRASTS[selectedRule] ?? RULE_CONTRASTS[0]!;

  return (
    <section id="rules" className="hairline-t py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="max-w-3xl">
            <span className="chapter-kicker">
              {lang === 'zh' ? 'Chapter I · 诚实与安全铁律' : 'Chapter I · Safe & Honest Rules'}
            </span>
            <h2 className="font-display mt-4 text-3xl font-medium tracking-[-0.02em] text-[var(--ink)] sm:text-5xl">
              {lang === 'zh' ? (
                <>
                  决定一份方案是否可信的{' '}
                  <span className="italic text-[var(--viridian)]">7 条底线</span>
                </>
              ) : (
                <>
                  Seven rules that decide if a plan is{' '}
                  <span className="italic text-[var(--viridian)]">safe &amp; honest</span>
                </>
              )}
            </h2>
          </div>

          <button
            type="button"
            onClick={() => setShowLegacyDiff((v) => !v)}
            className="btn-outline self-start lg:self-auto"
          >
            <Scale className="h-4 w-4" />
            {showLegacyDiff
              ? lang === 'zh'
                ? '收起 v1 → v2.2 对照'
                : 'Hide v1 → v2.2 diff'
              : lang === 'zh'
                ? '查看 v1 → v2.2 范式变更'
                : 'Compare v1 → v2.2'}
          </button>
        </div>

        {/* Collapsible v1 -> v2.2 Paradigm Shift Sheet */}
        {showLegacyDiff && (
          <div className="folio-card folio-enter mt-8 overflow-hidden rounded-2xl">
            <div className="overflow-x-auto">
              <table className="monograph-table">
                <thead>
                  <tr>
                    <th className="w-36">{lang === 'zh' ? '维度' : 'Dimension'}</th>
                    <th>{lang === 'zh' ? '旧版静态提示词局限' : 'Legacy Static Prompt'}</th>
                    <th>{lang === 'zh' ? 'v2.2.0 新规范' : 'v2.2.0 Standard'}</th>
                  </tr>
                </thead>
                <tbody>
                  {UPGRADE_DIFF.map((row) => (
                    <tr key={row.topic.en}>
                      <td className="font-semibold whitespace-nowrap text-[var(--ink)]">
                        {t(row.topic, lang)}
                      </td>
                      <td className="text-[var(--ink-muted)]">{t(row.before, lang)}</td>
                      <td className="text-[var(--ink)]">{t(row.after, lang)}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* Interactive Truth Matrix */}
        <div className="mt-12 grid gap-8 lg:grid-cols-12">
          <ol className="divide-y divide-[var(--rule)] border-y border-[var(--rule-strong)] lg:col-span-7">
            {SAFETY_RULES.map((rule, idx) => {
              const isSelected = idx === selectedRule;
              return (
                <li key={rule.num}>
                  <button
                    id={`rule-btn-${rule.num}`}
                    type="button"
                    onClick={() => setSelectedRule(idx)}
                    aria-pressed={isSelected}
                    className={`group flex w-full cursor-pointer items-baseline gap-4 px-2 py-4 text-left transition-colors sm:px-3 ${
                      isSelected ? 'bg-[var(--folio)]' : 'hover:bg-[var(--folio)]/60'
                    }`}
                  >
                    <span
                      className={`font-display text-2xl italic tabular-nums transition-colors ${
                        isSelected ? 'text-[var(--viridian)]' : 'text-[var(--ink-muted)]'
                      }`}
                    >
                      {rule.num}
                    </span>
                    <div className="min-w-0 flex-1">
                      <div className="text-base font-semibold text-[var(--ink)]">
                        {t(rule.title, lang)}
                      </div>
                      <p className="mt-1 text-xs leading-relaxed text-[var(--ink-muted)] sm:text-[13px]">
                        {t(rule.detail, lang)}
                      </p>
                    </div>
                  </button>
                </li>
              );
            })}
          </ol>

          {/* Right: Live Wrong vs Right Clinical Phrasing Specimen */}
          <div className="lg:col-span-5">
            <div className="folio-card sticky top-24 rounded-2xl p-6 sm:p-7">
              <div className="flex items-center justify-between gap-2">
                <span className="font-mono text-[10px] uppercase tracking-[0.12em] text-[var(--ink-muted)]">
                  {lang === 'zh' ? '临床表述对照标本' : 'Clinical Phrasing Specimen'}
                </span>
                <span className="font-display text-xl italic text-[var(--viridian)]">
                  Rule {activeRule.num}
                </span>
              </div>
              <h3 className="font-display mt-2 text-2xl font-medium text-[var(--ink)]">
                {t(activeRule.title, lang)}
              </h3>
              <div className="editorial-rule mt-4 opacity-85" />

              <div className="mt-5 space-y-4">
                <div className="rounded-xl border border-[var(--vermilion)]/30 bg-[var(--vermilion-soft)] p-4">
                  <div className="flex items-center gap-1.5 font-mono text-[11px] font-semibold uppercase text-[var(--vermilion)]">
                    <X className="h-3.5 w-3.5" />
                    {lang === 'zh' ? '避免写法' : 'Unsafe / Misleading'}
                  </div>
                  <p className="mt-2 text-sm leading-relaxed text-[var(--ink)]">
                    {t(activeContrast.avoid, lang)}
                  </p>
                </div>

                <div className="rounded-xl border border-[var(--viridian)]/35 bg-[var(--viridian-soft)] p-4">
                  <div className="flex items-center gap-1.5 font-mono text-[11px] font-semibold uppercase text-[var(--viridian)]">
                    <Check className="h-3.5 w-3.5" />
                    {lang === 'zh' ? 'v2.2.0 规范写法' : 'v2.2.0 Standard'}
                  </div>
                  <p className="mt-2 text-sm leading-relaxed text-[var(--ink)]">
                    {t(activeContrast.prefer, lang)}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Owner Source & Excluded Modalities Advisory Strip */}
        <div className="mt-12 grid gap-6 border-t border-[var(--rule)] pt-8 md:grid-cols-2">
          <div className="border-l-2 border-[var(--slate)] pl-5">
            <div className="flex items-center gap-2 font-mono text-[11px] font-semibold uppercase tracking-wider text-[var(--slate)]">
              <ShieldAlert className="h-3.5 w-3.5" />
              {lang === 'zh' ? '证据来源政策（所有者政策）' : 'Source Policy (Owner Policy)'}
            </div>
            <p className="mt-2 text-xs leading-relaxed text-[var(--ink-2)]">
              {t(SOURCE_POLICY.allowed, lang)}
            </p>
          </div>
          <div className="border-l-2 border-[var(--ochre)] pl-5">
            <div className="flex items-center gap-2 font-mono text-[11px] font-semibold uppercase tracking-wider text-[var(--ochre)]">
              <ShieldAlert className="h-3.5 w-3.5" />
              {lang === 'zh'
                ? '排除作为治疗的干预（所有者政策）'
                : 'Excluded as Treatments (Owner Policy)'}
            </div>
            <p className="mt-2 text-xs leading-relaxed text-[var(--ink-2)]">
              {t(SOURCE_POLICY.excludedModalities, lang)}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
