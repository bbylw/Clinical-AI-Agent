import { useMemo, useState } from 'react';
import { AlertTriangle, CheckCircle2, Lock } from 'lucide-react';
import { SAFE_HARBOR_IDENTIFIERS } from '../../data/workflowData';
import { scanSafeHarborText, type SafeHarborRuleId } from '../../lib/clinicalCalc';
import type { Lang } from '../../types/i18n';
import { t } from '../../types/i18n';

interface SafeHarborToolProps {
  lang: Lang;
}

const SAMPLE_BAD = {
  zh: '示例（虚构合成文本）：92岁女性，2026年3月就诊，拟于 2026-04-12 手术。病历号：AB123456，邮箱 demo@example.org。',
  en: 'Synthetic demo: 92-year-old female seen March 2026, surgery 2026-04-12. MRN: AB123456, contact demo@example.org.',
};

const SAMPLE_GOOD = {
  zh: '示例（虚构合成文本）：PT-001，年龄 90岁及以上，2026 年就诊，首次就诊后约 5 周手术。',
  en: 'Synthetic demo: PT-001, age 90 or older, seen in 2026, surgery about 5 weeks after the first visit.',
};

const RULE_LABELS: Record<SafeHarborRuleId, { zh: string; en: string }> = {
  'exact-date': { zh: '精确日期（仅允许年份）', en: 'Exact date (year only allowed)' },
  'month-year': { zh: '月 + 年（Safe Harbor 不允许！）', en: 'Month + year (not allowed!)' },
  'age-over-89': { zh: '年龄 >89 岁（须写 90 or older）', en: 'Age >89 (write “90 or older”)' },
  email: { zh: '电子邮箱', en: 'Email address' },
  phone: { zh: '电话号码', en: 'Phone number' },
  ssn: { zh: 'SSN 格式', en: 'SSN-like pattern' },
  mrn: { zh: '病历号/住院号标签', en: 'MRN / record number label' },
  url: { zh: '网址 URL', en: 'Web URL' },
  ip: { zh: 'IP 地址', en: 'IP address' },
};

export function SafeHarborTool({ lang }: SafeHarborToolProps) {
  const [text, setText] = useState(lang === 'zh' ? SAMPLE_BAD.zh : SAMPLE_BAD.en);
  const [showAll18, setShowAll18] = useState(false);

  const findings = useMemo(() => scanSafeHarborText(text), [text]);

  return (
    <div className="space-y-6">
      <div className="flex items-start gap-2.5 rounded-xl border border-[var(--border)] bg-[var(--bg-subtle)] p-4 text-xs leading-relaxed text-[var(--fg-secondary)]">
        <Lock className="mt-0.5 h-4 w-4 shrink-0 text-[var(--accent)]" />
        <span>
          <strong className="text-[var(--fg)]">
            {lang === 'zh' ? '仅限本地虚构示例演示：' : 'Local-only synthetic demo: '}
          </strong>
          {lang === 'zh'
            ? '所有正则检测均在浏览器本地执行，不会上传任何文本。请勿粘贴真实患者 PHI。此工具绝不构成“HIPAA 合规”证明，也不能替代人工隐私审核（姓名、罕见病、小城镇等仍需人工核查）。'
            : 'All scanning runs strictly in your browser—nothing is transmitted. Never paste real PHI. This helper never claims “HIPAA compliance” and cannot detect names, rare diseases, or small towns.'}
        </span>
      </div>

      <div className="grid gap-6 lg:grid-cols-12">
        <div className="space-y-3 lg:col-span-7">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <label htmlFor="safe-harbor-input" className="text-xs font-semibold text-[var(--fg)]">
              {lang === 'zh'
                ? '粘贴虚构/合成文本测试常见标识模式'
                : 'Test synthetic text for identifier patterns'}
            </label>
            <div className="flex gap-2">
              <button
                type="button"
                onClick={() => setText(lang === 'zh' ? SAMPLE_BAD.zh : SAMPLE_BAD.en)}
                className="cursor-pointer rounded-md border border-[var(--border)] px-2.5 py-1 text-[11px] text-[var(--muted)] hover:text-[var(--fg)]"
              >
                {lang === 'zh' ? '加载违规示例' : 'Load flagged sample'}
              </button>
              <button
                type="button"
                onClick={() => setText(lang === 'zh' ? SAMPLE_GOOD.zh : SAMPLE_GOOD.en)}
                className="cursor-pointer rounded-md border border-[var(--border)] px-2.5 py-1 text-[11px] text-[var(--muted)] hover:text-[var(--fg)]"
              >
                {lang === 'zh' ? '加载脱敏示例' : 'Load clean sample'}
              </button>
            </div>
          </div>

          <textarea
            id="safe-harbor-input"
            rows={5}
            value={text}
            onChange={(e) => setText(e.target.value)}
            className="w-full rounded-xl border border-[var(--border-strong)] bg-[var(--surface)] p-3.5 font-mono text-xs leading-relaxed text-[var(--fg)]"
          />

          {findings.length === 0 ? (
            <div className="flex items-center gap-2 rounded-xl border border-[var(--accent)]/35 bg-[var(--accent-soft)] p-3.5 text-xs font-medium text-[var(--accent)]">
              <CheckCircle2 className="h-4 w-4 shrink-0" />
              {lang === 'zh'
                ? '未命中常见正则模式（仍须人工排查姓名、地址、罕见病及“实际可识别”知识）。'
                : 'No common regex patterns matched (manual review still required for names, places & actual knowledge).'}
            </div>
          ) : (
            <div className="space-y-2 rounded-xl border border-[var(--danger)]/35 bg-[var(--danger-soft)] p-4">
              <div className="flex items-center gap-2 text-xs font-semibold text-[var(--danger)]">
                <AlertTriangle className="h-4 w-4 shrink-0" />
                {lang === 'zh'
                  ? `检测到 ${findings.length} 处疑似应移除/改写项`
                  : `Flagged ${findings.length} potential identifier pattern(s)`}
              </div>
              <ul className="space-y-1.5 text-xs">
                {findings.map((f, i) => (
                  <li
                    key={`${f.ruleId}-${f.index}-${i}`}
                    className="flex flex-wrap items-center gap-2"
                  >
                    <code className="rounded bg-[var(--surface)] px-1.5 py-0.5 font-mono text-[var(--danger)]">
                      {f.match}
                    </code>
                    <span className="text-[var(--fg-secondary)]">
                      {lang === 'zh' ? RULE_LABELS[f.ruleId].zh : RULE_LABELS[f.ruleId].en}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>

        <div className="space-y-4 lg:col-span-5">
          <div className="rounded-xl border border-[var(--border)] bg-[var(--surface)] p-4">
            <h3 className="text-xs font-semibold uppercase tracking-wide text-[var(--fg)]">
              42 CFR Part 2 ·{' '}
              {lang === 'zh'
                ? '2024 新规（2026-02-16 全面生效）'
                : '2024 Rule (Full Effect Feb 16, 2026)'}
            </h3>
            <ul className="mt-2.5 space-y-2 text-xs leading-relaxed text-[var(--fg-secondary)]">
              <li>
                •{' '}
                {lang === 'zh'
                  ? '单次同意可覆盖未来全部治疗、支付与医疗运营（TPO）；受约束机构可按 HIPAA 允许范围再披露。'
                  : 'One consent can cover all future treatment, payment & operations; redisclosure follows HIPAA.'}
              </li>
              <li>
                •{' '}
                {lang === 'zh'
                  ? '未经特定同意或法院命令，仍不得在针对患者的法律程序中作为证据。'
                  : 'Records still cannot be used against the patient in legal proceedings without specific consent or court order.'}
              </li>
              <li>
                •{' '}
                {lang === 'zh'
                  ? '独立保存的 SUD 咨询笔记仍须单独授权同意；处罚与泄密通知现已对齐 HIPAA。'
                  : 'Separate SUD counseling notes need their own consent; penalties & breach notice align with HIPAA.'}
              </li>
            </ul>
          </div>

          <div className="rounded-xl border border-[var(--border)] bg-[var(--bg-subtle)] p-4">
            <button
              type="button"
              onClick={() => setShowAll18((v) => !v)}
              className="flex w-full cursor-pointer items-center justify-between text-left text-xs font-semibold text-[var(--fg)]"
            >
              <span>
                {lang === 'zh' ? 'HIPAA Safe Harbor 18 项清单' : 'HIPAA Safe Harbor 18 Identifiers'}
              </span>
              <span className="font-mono text-[var(--accent)]">{showAll18 ? '−' : '+'}</span>
            </button>
            {showAll18 && (
              <ul className="mt-3 max-h-56 space-y-1.5 overflow-y-auto pr-1 text-[11px] leading-relaxed text-[var(--fg-secondary)]">
                {SAFE_HARBOR_IDENTIFIERS.map((item) => (
                  <li key={item.en}>{t(item, lang)}</li>
                ))}
              </ul>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
