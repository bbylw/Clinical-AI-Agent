import { useEffect, useMemo, useRef, useState } from 'react';
import { ArrowUpRight, BookOpen, FileText, Search, ShieldAlert, X } from 'lucide-react';
import { GUIDELINE_DOMAINS } from '../data/guidelinesData';
import { SKILL_DOCUMENTS } from '../data/skillContent';
import { HARMFUL_MISTAKES, SAFETY_RULES, SICK_DAY_RULES } from '../data/workflowData';
import type { Lang } from '../types/i18n';
import { t } from '../types/i18n';

interface CommandPaletteProps {
  open: boolean;
  lang: Lang;
  onClose: () => void;
  onNavigate: (href: string, opts?: { docId?: string; wbTab?: string }) => void;
}

interface PaletteEntry {
  id: string;
  group: 'guideline' | 'rule' | 'safety' | 'doc';
  title: string;
  subtitle: string;
  href: string;
  docId?: string;
  wbTab?: string;
}

export function CommandPalette({ open, lang, onClose, onNavigate }: CommandPaletteProps) {
  const [query, setQuery] = useState('');
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (open) {
      setQuery('');
      setTimeout(() => inputRef.current?.focus(), 20);
    }
  }, [open]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, onClose]);

  const entries = useMemo<PaletteEntry[]>(() => {
    const guidelines: PaletteEntry[] = GUIDELINE_DOMAINS.map((d) => ({
      id: `gl-${d.id}`,
      group: 'guideline',
      title: t(d.title, lang),
      subtitle: d.editions,
      href: '#guidelines',
    }));
    const rules: PaletteEntry[] = SAFETY_RULES.map((r) => ({
      id: `rule-${r.num}`,
      group: 'rule',
      title: `${r.num} · ${t(r.title, lang)}`,
      subtitle: t(r.detail, lang).slice(0, 88),
      href: '#rules',
    }));
    const sickDays: PaletteEntry[] = SICK_DAY_RULES.map((s) => ({
      id: `sd-${s.id}`,
      group: 'safety',
      title: `${lang === 'zh' ? '病日' : 'Sick-Day'}: ${t(s.drug, lang)}`,
      subtitle: t(s.guidance, lang).slice(0, 88),
      href: '#workbench',
      wbTab: 'sickday',
    }));
    const mistakes: PaletteEntry[] = HARMFUL_MISTAKES.map((m, i) => ({
      id: `hm-${i}`,
      group: 'safety',
      title: t(m.mistake, lang),
      subtitle: t(m.alternative, lang),
      href: '#safety',
    }));
    const docs: PaletteEntry[] = SKILL_DOCUMENTS.map((doc) => ({
      id: `doc-${doc.id}`,
      group: 'doc',
      title: t(doc.title, lang),
      subtitle: doc.path,
      href: '#templates',
      docId: doc.id,
    }));
    return [...guidelines, ...docs, ...rules, ...sickDays, ...mistakes];
  }, [lang]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return entries.slice(0, 14);
    return entries.filter((e) => `${e.title} ${e.subtitle}`.toLowerCase().includes(q)).slice(0, 18);
  }, [entries, query]);

  if (!open) return null;

  const groupMeta = {
    guideline: { icon: BookOpen, label: lang === 'zh' ? '指南' : 'Guideline' },
    rule: { icon: ShieldAlert, label: lang === 'zh' ? '铁律' : 'Rule' },
    safety: { icon: ShieldAlert, label: lang === 'zh' ? '安全' : 'Safety' },
    doc: { icon: FileText, label: lang === 'zh' ? '手稿' : 'Manuscript' },
  };

  return (
    <div
      className="fixed inset-0 z-[70] flex items-start justify-center bg-black/45 px-4 pt-20 backdrop-blur-[3px]"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label={lang === 'zh' ? '全站快速检索' : 'Quick search'}
    >
      <div
        className="folio-card folio-enter w-full max-w-2xl overflow-hidden rounded-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center gap-3 border-b border-[var(--rule)] px-5 py-3.5">
          <Search className="h-4 w-4 shrink-0 text-[var(--ink-muted)]" />
          <input
            ref={inputRef}
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={
              lang === 'zh'
                ? '检索指南、药物（如 SGLT2、丙戊酸、β 阻滞剂）、铁律或模板…'
                : 'Jump to guideline, drug (SGLT2, valproate, β-blocker), rule, or doc…'
            }
            className="w-full bg-transparent text-sm text-[var(--ink)] placeholder:text-[var(--ink-muted)] focus:outline-none"
          />
          <button
            type="button"
            onClick={onClose}
            aria-label={lang === 'zh' ? '关闭检索' : 'Close search'}
            className="cursor-pointer rounded-md p-1 text-[var(--ink-muted)] hover:text-[var(--ink)]"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="max-h-[24rem] overflow-y-auto p-2">
          {filtered.length === 0 ? (
            <div className="px-4 py-10 text-center text-sm text-[var(--ink-muted)]">
              {lang === 'zh' ? '未找到匹配条目' : 'No matching entries'}
            </div>
          ) : (
            <ul className="space-y-0.5">
              {filtered.map((item) => {
                const Icon = groupMeta[item.group].icon;
                return (
                  <li key={item.id}>
                    <button
                      type="button"
                      onClick={() => {
                        onNavigate(item.href, { docId: item.docId, wbTab: item.wbTab });
                        onClose();
                      }}
                      className="flex w-full cursor-pointer items-start justify-between gap-3 rounded-xl px-3.5 py-2.5 text-left transition-colors hover:bg-[var(--folio-tint)]"
                    >
                      <div className="flex min-w-0 items-start gap-3">
                        <Icon className="mt-0.5 h-4 w-4 shrink-0 text-[var(--viridian)]" />
                        <div className="min-w-0">
                          <div className="truncate text-sm font-semibold text-[var(--ink)]">
                            {item.title}
                          </div>
                          <div className="mt-0.5 truncate font-mono text-[11px] text-[var(--ink-muted)]">
                            {item.subtitle}
                          </div>
                        </div>
                      </div>
                      <span className="mt-0.5 inline-flex shrink-0 items-center gap-1 font-mono text-[10px] uppercase text-[var(--ink-muted)]">
                        {groupMeta[item.group].label}
                        <ArrowUpRight className="h-3 w-3" />
                      </span>
                    </button>
                  </li>
                );
              })}
            </ul>
          )}
        </div>

        <div className="flex items-center justify-between border-t border-[var(--rule)] bg-[var(--folio-tint)] px-5 py-2 font-mono text-[10px] text-[var(--ink-muted)]">
          <span>
            {lang === 'zh' ? 'Esc 关闭 · 全部数据本地索引' : 'Esc to close · Indexed locally'}
          </span>
          <span>treatment-plans v2.2.0</span>
        </div>
      </div>
    </div>
  );
}
