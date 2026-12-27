import { AlertTriangle } from 'lucide-react';
import type { Lang } from '../types/i18n';

interface FooterProps {
  lang: Lang;
}

export function Footer({ lang }: FooterProps) {
  return (
    <footer className="hairline-t py-14 sm:py-16">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="mb-10 rounded-2xl border border-[var(--amber)]/35 bg-[var(--amber-soft)] p-6 sm:p-7">
          <div className="flex items-center gap-2.5 text-sm font-bold text-[var(--amber)]">
            <AlertTriangle className="h-5 w-5 shrink-0" />
            {lang === 'zh' ? '重要临床免责声明' : 'Important Clinical Disclaimer'}
          </div>
          <p className="mt-3 text-sm leading-relaxed text-[var(--fg)]">
            {lang === 'zh'
              ? '本技能与站点展示的所有内容均为供执业临床医师审核的 AI 辅助草稿，不构成医疗建议，也不替代医生的临床判断。最终诊断确认、实时肝肾功能/过敏史/当地药品说明书核查、剂量调整及处方权均由执业医师决定。'
              : 'All output from this skill and site represents AI-assisted drafts for clinician review—not medical advice and not a substitute for clinical judgment. The treating clinician confirms the diagnosis, real-time labs, allergies, and local drug labels, and makes the final prescribing decision.'}
          </p>
        </div>

        <div className="flex flex-col items-start justify-between gap-4 border-t border-[var(--border)] pt-8 text-xs text-[var(--muted)] sm:flex-row sm:items-center">
          <div className="flex flex-col gap-1">
            <span className="font-semibold text-[var(--fg)]">
              Clinical AI Agent · treatment-plans v2.2.0
            </span>
            <span className="font-mono text-[11px]">
              Baseline 2026-12-27: ADA 2027 · ACC/AHA 2026 · AHA/ACC 2025 · ESC 2026 · AHA/ASA 2026
              · KDIGO 2026 · GOLD 2027 · GINA 2026 · SSC 2026
            </span>
          </div>
          <div className="flex items-center gap-3 font-mono text-[11px]">
            <span>Vite+ · pnpm · React 19</span>
            <span>·</span>
            <a
              href="https://github.com/bbylw/Clinical-AI-Agent"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-[var(--fg)]"
            >
              MIT License · bbylw
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
