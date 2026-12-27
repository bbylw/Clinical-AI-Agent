import { useMemo, useState } from 'react';
import { AlertTriangle, CheckCircle2, Lock } from 'lucide-react';
import { SAFE_HARBOR_IDENTIFIERS } from '../../data/workflowData';
import {
  scanSafeHarborText,
  segmentSafeHarborText,
  type SafeHarborRuleId,
} from '../../lib/clinicalCalc';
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
  'month-year': { zh: '月 + 年（Safe Harbor 禁止）', en: 'Month + year (not allowed)' },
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
  const segments = useMemo(() => segmentSafeHarborText(text, findings), [findings, text]);

  return (
    <div className="space-y-6">
      <div className="flex items-start gap-2.5 border-l-2 border-[var(--viridian)] bg-[var(--viridian-soft)] px-4 py-3 text-xs leading-relaxed text-[var(--ink)]">
        <Lock className="mt-0.5 h-4 w-4 shrink-0 text-[var(--viridian)]" />
        <span>
          <strong>{lang === 'zh' ? '仅限本地虚构示例：' : 'Local synthetic demo only: '}</strong>
          {lang === 'zh'
            ? '所有正则检测 100% 运行在浏览器本地，零数据上传。请勿粘贴真实患者 PHI。此工具绝不构成“HIPAA 合规”证明。'
            : 'Runs 100% in your browser with zero transmission. Never paste real PHI. Does not claim “HIPAA compliance.”'}
        </span>
      </div>

      <div className="grid gap-8 lg:grid-cols-12">
        <div className="space-y-4 lg:col-span-7">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <label
              htmlFor="safe-harbor-input"
              className="font-mono text-[11px] font-semibold uppercase tracking-wider text-[var(--ink-muted)]"
            >
              {lang === 'zh' ? '输入合成文本' : 'Synthetic text input'}
            </label>
            <div className="flex gap-2">
              <button
                type="button"
                onClick={() => setText(lang === 'zh' ? SAMPLE_BAD.zh : SAMPLE_BAD.en)}
                className="cursor-pointer rounded-full border border-[var(--rule)] px-3 py-1 text-[11px] text-[var(--ink-2)] hover:border-[var(--ink)]"
              >
                {lang === 'zh' ? '违规示例' : 'Flagged demo'}
              </button>
              <button
                type="button"
                onClick={() => setText(lang === 'zh' ? SAMPLE_GOOD.zh : SAMPLE_GOOD.en)}
                className="cursor-pointer rounded-full border border-[var(--rule)] px-3 py-1 text-[11px] text-[var(--ink-2)] hover:border-[var(--ink)]"
              >
                {lang === 'zh' ? '脱敏示例' : 'Clean demo'}
              </button>
            </div>
          </div>

          <textarea
            id="safe-harbor-input"
            rows={4}
            value={text}
            onChange={(e) => setText(e.target.value)}
            className="w-full rounded-xl border border-[var(--rule-strong)] bg-[var(--paper)] p-3.5 font-mono text-xs leading-relaxed text-[var(--ink)]"
          />

          {/* Live Inline Highlighted Mirror */}
          <div className="rounded-xl border border-[var(--rule)] bg-[var(--folio-tint)] p-4">
            <div className="mb-2 flex items-center justify-between font-mono text-[10px] uppercase tracking-wider text-[var(--ink-muted)]">
              <span>{lang === 'zh' ? '实时透视标记' : 'Live Highlight Mirror'}</span>
              <span>
                {findings.length === 0
                  ? lang === 'zh'
                    ? '0 命中'
                    : '0 matches'
                  : lang === 'zh'
                    ? `${findings.length} 处标记`
                    : `${findings.length} flagged`}
              </span>
            </div>
            <p className="font-mono text-xs leading-7 whitespace-pre-wrap break-words text-[var(--ink)]">
              {segments.map((seg, i) =>
                seg.ruleId ? (
                  <mark
                    key={i}
                    title={lang === 'zh' ? RULE_LABELS[seg.ruleId].zh : RULE_LABELS[seg.ruleId].en}
                    className="mx-0.5 rounded bg-[var(--vermilion-soft)] px-1.5 py-0.5 text-[var(--vermilion)] underline decoration-[var(--vermilion)] decoration-wavy underline-offset-4"
                  >
                    {seg.text}
                  </mark>
                ) : (
                  <span key={i}>{seg.text}</span>
                ),
              )}
            </p>
          </div>

          {findings.length === 0 ? (
            <div className="flex items-center gap-2 text-xs font-medium text-[var(--viridian)]">
              <CheckCircle2 className="h-4 w-4 shrink-0" />
              {lang === 'zh'
                ? '未命中常见正则模式（姓名、小城镇与罕见病仍需人工核查）。'
                : 'No common regex matches (still verify names, small towns & rare conditions manually).'}
            </div>
          ) : (
            <ul className="space-y-1.5 text-xs">
              {findings.map((f, i) => (
                <li
                  key={`${f.ruleId}-${f.index}-${i}`}
                  className="flex flex-wrap items-center gap-2"
                >
                  <AlertTriangle className="h-3.5 w-3.5 text-[var(--vermilion)]" />
                  <code className="font-mono font-semibold text-[var(--vermilion)]">{f.match}</code>
                  <span className="text-[var(--ink-2)]">
                    {lang === 'zh' ? RULE_LABELS[f.ruleId].zh : RULE_LABELS[f.ruleId].en}
                  </span>
                </li>
              ))}
            </ul>
          )}
        </div>

        <div className="space-y-4 lg:col-span-5">
          <div className="rounded-2xl border border-[var(--rule)] bg-[var(--folio-tint)] p-5">
            <h3 className="font-display text-lg font-medium text-[var(--ink)]">
              42 CFR Part 2 · {lang === 'zh' ? '2026-02-16 全面生效' : 'Full Effect Feb 16, 2026'}
            </h3>
            <ul className="mt-3 space-y-2 text-xs leading-relaxed text-[var(--ink-2)]">
              <li>
                •{' '}
                {lang === 'zh'
                  ? '单次同意可覆盖未来全部治疗、支付与运营（TPO），再披露按 HIPAA 规则执行。'
                  : 'One consent can cover all future TPO; redisclosure follows HIPAA.'}
              </li>
              <li>
                •{' '}
                {lang === 'zh'
                  ? '未经特定同意或法院命令，不得用于针对患者的法律程序。'
                  : 'Still barred from legal proceedings against the patient without specific consent or court order.'}
              </li>
              <li>
                •{' '}
                {lang === 'zh'
                  ? '独立保存的 SUD 咨询笔记仍须单独同意；罚则与泄密通知已对齐 HIPAA。'
                  : 'Separate SUD counseling notes need separate consent; penalties align with HIPAA.'}
              </li>
            </ul>
          </div>

          <div className="rounded-2xl border border-[var(--rule)] bg-[var(--folio)] p-5">
            <button
              type="button"
              onClick={() => setShowAll18((v) => !v)}
              className="flex w-full cursor-pointer items-center justify-between text-left text-xs font-semibold text-[var(--ink)]"
            >
              <span>
                {lang === 'zh' ? '展开 Safe Harbor 18 项清单' : 'Safe Harbor 18 Identifiers'}
              </span>
              <span className="font-mono text-base text-[var(--viridian)]">
                {showAll18 ? '−' : '+'}
              </span>
            </button>
            {showAll18 && (
              <ul className="mt-3 max-h-56 space-y-1.5 overflow-y-auto pr-1 text-[11px] leading-relaxed text-[var(--ink-2)]">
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
