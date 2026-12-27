import { ShieldAlert, Users } from 'lucide-react';
import { SAFETY_RULES, SOURCE_POLICY } from '../data/workflowData';
import type { Lang } from '../types/i18n';
import { t } from '../types/i18n';

interface RulesSectionProps {
  lang: Lang;
}

export function RulesSection({ lang }: RulesSectionProps) {
  return (
    <section id="rules" className="hairline-t py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="grid gap-10 lg:grid-cols-12 lg:gap-14">
          <div className="lg:col-span-4">
            <p className="font-mono text-xs font-medium uppercase tracking-wider text-[var(--accent)]">
              {lang === 'zh' ? '01 · 安全与诚实准则' : '01 · Safe & Honest Rules'}
            </p>
            <h2 className="mt-3 text-3xl font-bold tracking-tight text-[var(--fg)] sm:text-4xl">
              {lang === 'zh'
                ? '决定一份方案是否安全、诚实的 7 条铁律'
                : '7 rules that decide whether a plan is safe and honest'}
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-[var(--muted)] sm:text-base">
              {lang === 'zh'
                ? '任何临床 AI 草案若触碰这 7 条底线中的任何一条，即便篇幅工整也不具备临床可用性。'
                : 'A polished clinical draft is unusable if it breaches any of these seven foundational boundaries.'}
            </p>

            <div className="mt-8 rounded-xl border border-[var(--border)] bg-[var(--bg-subtle)] p-5">
              <div className="flex items-center gap-2 text-sm font-semibold text-[var(--fg)]">
                <Users className="h-4 w-4 text-[var(--accent)]" />
                {lang === 'zh' ? '双受众写作规范' : 'Audience-Aware Output'}
              </div>
              <p className="mt-2.5 text-xs leading-relaxed text-[var(--fg-secondary)]">
                {lang === 'zh'
                  ? '面向临床医生：输出供核准的待审医嘱。面向患者或家属：使用平实语言输出“带给医生讨论的草稿”，所有处方变更均写成供沟通的问题，绝不直接指令起停或改药。'
                  : 'For clinicians: orders for review. For patients/families: plain-language draft to bring to their clinician, framing prescription changes as questions to raise rather than instructions.'}
              </p>
            </div>
          </div>

          <div className="lg:col-span-8">
            <ol className="divide-y divide-[var(--border)] border-y border-[var(--border)]">
              {SAFETY_RULES.map((rule) => (
                <li
                  key={rule.num}
                  className="grid gap-2 py-5 sm:grid-cols-[3.5rem_1fr] sm:items-baseline sm:gap-4"
                >
                  <span className="font-mono text-sm font-semibold text-[var(--accent)] tabular-nums">
                    {rule.num}
                  </span>
                  <div>
                    <h3 className="text-base font-semibold text-[var(--fg)]">
                      {t(rule.title, lang)}
                    </h3>
                    <p className="mt-1.5 text-sm leading-relaxed text-[var(--fg-secondary)]">
                      {t(rule.detail, lang)}
                    </p>
                  </div>
                </li>
              ))}
            </ol>

            {/* Source & modality policy */}
            <div className="mt-8 grid gap-4 md:grid-cols-2">
              <div className="surface-flat rounded-xl p-5">
                <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wide text-[var(--info)]">
                  <ShieldAlert className="h-4 w-4" />
                  {lang === 'zh' ? '证据来源政策（所有者政策）' : 'Source Policy (Owner Policy)'}
                </div>
                <p className="mt-2.5 text-xs leading-relaxed text-[var(--fg-secondary)]">
                  {t(SOURCE_POLICY.allowed, lang)}
                </p>
              </div>
              <div className="surface-flat rounded-xl p-5">
                <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wide text-[var(--amber)]">
                  <ShieldAlert className="h-4 w-4" />
                  {lang === 'zh'
                    ? '排除作为治疗的干预（所有者政策）'
                    : 'Excluded as Treatments (Owner Policy)'}
                </div>
                <p className="mt-2.5 text-xs leading-relaxed text-[var(--fg-secondary)]">
                  {t(SOURCE_POLICY.excludedModalities, lang)}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
