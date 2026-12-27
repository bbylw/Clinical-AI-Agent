import { AlertTriangle } from 'lucide-react';
import type { Lang } from '../types/i18n';

interface FooterProps {
  lang: Lang;
}

export function Footer({ lang }: FooterProps) {
  return (
    <footer className="hairline-t py-14 sm:py-20 no-print">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="border-l-[3px] border-[var(--ochre)] bg-[var(--ochre-soft)] px-6 py-5 sm:px-8 sm:py-6">
          <div className="flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-wider text-[var(--ochre)]">
            <AlertTriangle className="h-4 w-4 shrink-0" />
            {lang === 'zh' ? '重要临床免责声明' : 'Clinical Draft Disclaimer'}
          </div>
          <p className="mt-2.5 max-w-4xl text-sm leading-relaxed text-[var(--ink)]">
            {lang === 'zh'
              ? '本技能与站点展示的所有内容均为供执业临床医师审核的 AI 辅助草稿，不构成医疗建议，也不替代医生临床判断。最终诊断确认、实时肝肾功能/过敏史/当地药品说明书核查、剂量调整与处方权均由执业医师决定。'
              : 'All output from this skill and monograph represents AI-assisted drafts for clinician review—not medical advice. The treating clinician confirms the diagnosis, real-time labs, allergies, and local drug labels, and makes the final prescribing decision.'}
          </p>
        </div>

        <div className="editorial-double-rule mt-12" />

        <div className="mt-8 flex flex-col items-start justify-between gap-4 text-xs text-[var(--ink-muted)] sm:flex-row sm:items-center">
          <div>
            <div className="font-display text-lg font-medium text-[var(--ink)]">
              Clinical AI Agent · <span className="italic">treatment-plans v2.2.0</span>
            </div>
            <div className="mt-1 font-mono text-[11px]">
              Baseline 2026-12-27 · ADA 2027 · ACC/AHA 2026 · ESC 2026 · AHA/ASA 2026 · KDIGO 2026 ·
              GOLD 2027 · GINA 2026 · SSC 2026
            </div>
          </div>
          <div className="flex items-center gap-3 font-mono text-[11px]">
            <a
              href="https://github.com/bbylw/Clinical-AI-Agent"
              target="_blank"
              rel="noopener noreferrer"
              className="underline decoration-[var(--rule-strong)] underline-offset-2 hover:text-[var(--ink)]"
            >
              MIT License · bbylw
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
