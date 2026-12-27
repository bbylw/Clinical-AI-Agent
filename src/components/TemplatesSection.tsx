import { useState } from 'react';
import { Check, Code2, Copy, Download, Eye, FileText } from 'lucide-react';
import { SKILL_DOCUMENTS, type SkillDocument } from '../data/skillContent';
import type { Lang } from '../types/i18n';
import { t } from '../types/i18n';
import { SafeMarkdown } from './SafeMarkdown';

interface TemplatesSectionProps {
  lang: Lang;
}

const GROUP_LABELS: Record<SkillDocument['category'], { zh: string; en: string }> = {
  asset: { zh: '模板与门槛 (assets/)', en: 'Templates & Gates (assets/)' },
  core: { zh: '核心定义 (root)', en: 'Core Skill (root)' },
  reference: { zh: '参考文档 (references/)', en: 'References (references/)' },
};

export function TemplatesSection({ lang }: TemplatesSectionProps) {
  const [selectedId, setSelectedId] = useState(SKILL_DOCUMENTS[0]!.id);
  const [mode, setMode] = useState<'preview' | 'raw'>('preview');
  const [copied, setCopied] = useState(false);

  const doc = SKILL_DOCUMENTS.find((d) => d.id === selectedId) ?? SKILL_DOCUMENTS[0]!;

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(doc.content);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      // Ignore
    }
  };

  const handleDownload = () => {
    const filename = doc.path.split('/').pop() ?? `${doc.id}.md`;
    const blob = new Blob([doc.content], { type: 'text/markdown;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  const grouped: SkillDocument['category'][] = ['asset', 'core', 'reference'];

  return (
    <section id="templates" className="hairline-t bg-[var(--bg-subtle)] py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="max-w-2xl">
          <p className="font-mono text-xs font-medium uppercase tracking-wider text-[var(--accent)]">
            {lang === 'zh' ? '06 · 单一真相源浏览器' : '06 · Single-Source Skill Browser'}
          </p>
          <h2 className="mt-3 text-3xl font-bold tracking-tight text-[var(--fg)] sm:text-4xl">
            {lang === 'zh'
              ? '直连 treatment-plans v2.2.0 全部 10 份源文件'
              : 'Live preview of all 10 treatment-plans v2.2.0 files'}
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-[var(--muted)] sm:text-base">
            {lang === 'zh'
              ? '本站点通过 Vite+ 在构建期直接导入仓库中的 Markdown 源文件，确保网页展示与您本地安装使用的 skill 完全一致、零漂移。'
              : 'Imported directly from the repository Markdown files at build time via Vite+, guaranteeing zero drift between the docs site and the installable skill.'}
          </p>
        </div>

        <div className="mt-10 grid gap-6 lg:grid-cols-12">
          {/* File tree */}
          <aside className="space-y-5 lg:col-span-4">
            {grouped.map((cat) => (
              <div key={cat}>
                <h3 className="mb-2 px-2 font-mono text-[11px] font-semibold uppercase tracking-wider text-[var(--muted)]">
                  {lang === 'zh' ? GROUP_LABELS[cat].zh : GROUP_LABELS[cat].en}
                </h3>
                <div className="space-y-1">
                  {SKILL_DOCUMENTS.filter((d) => d.category === cat).map((item) => {
                    const active = item.id === selectedId;
                    return (
                      <button
                        key={item.id}
                        id={`doc-${item.id}`}
                        type="button"
                        onClick={() => setSelectedId(item.id)}
                        className={`flex w-full cursor-pointer items-start gap-2.5 rounded-xl border px-3.5 py-2.5 text-left transition-colors ${
                          active
                            ? 'border-[var(--accent)] bg-[var(--surface)] text-[var(--fg)]'
                            : 'border-transparent text-[var(--fg-secondary)] hover:bg-[var(--surface)]/60 hover:text-[var(--fg)]'
                        }`}
                      >
                        <FileText
                          className={`mt-0.5 h-4 w-4 shrink-0 ${
                            active ? 'text-[var(--accent)]' : 'text-[var(--muted)]'
                          }`}
                        />
                        <div className="min-w-0">
                          <div className="truncate text-xs font-semibold sm:text-[13px]">
                            {t(item.title, lang)}
                          </div>
                          <div className="mt-0.5 truncate font-mono text-[10px] text-[var(--muted)]">
                            {item.path.replace('treatment-plans/', '')}
                          </div>
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>
            ))}
          </aside>

          {/* Document viewer */}
          <div className="surface-panel flex flex-col overflow-hidden rounded-2xl lg:col-span-8">
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[var(--border)] bg-[var(--bg-subtle)] px-5 py-3.5">
              <div className="min-w-0">
                <div className="truncate font-mono text-xs font-semibold text-[var(--fg)]">
                  {doc.path}
                </div>
                <p className="mt-0.5 text-xs text-[var(--muted)]">{t(doc.description, lang)}</p>
              </div>
              <div className="flex flex-wrap items-center gap-2">
                <div className="inline-flex rounded-lg border border-[var(--border)] bg-[var(--surface)] p-0.5">
                  <button
                    type="button"
                    onClick={() => setMode('preview')}
                    className={`inline-flex cursor-pointer items-center gap-1 rounded-md px-2.5 py-1 text-xs font-medium ${
                      mode === 'preview'
                        ? 'bg-[var(--accent-soft)] text-[var(--accent)]'
                        : 'text-[var(--muted)]'
                    }`}
                  >
                    <Eye className="h-3.5 w-3.5" />
                    {lang === 'zh' ? '渲染' : 'Preview'}
                  </button>
                  <button
                    type="button"
                    onClick={() => setMode('raw')}
                    className={`inline-flex cursor-pointer items-center gap-1 rounded-md px-2.5 py-1 text-xs font-medium ${
                      mode === 'raw'
                        ? 'bg-[var(--accent-soft)] text-[var(--accent)]'
                        : 'text-[var(--muted)]'
                    }`}
                  >
                    <Code2 className="h-3.5 w-3.5" />
                    Markdown
                  </button>
                </div>
                <button
                  type="button"
                  onClick={handleCopy}
                  className="btn-secondary px-2.5 py-1.5 text-xs"
                >
                  {copied ? <Check className="h-3.5 w-3.5" /> : <Copy className="h-3.5 w-3.5" />}
                  {copied ? (lang === 'zh' ? '已复制' : 'Copied') : lang === 'zh' ? '复制' : 'Copy'}
                </button>
                <button
                  type="button"
                  onClick={handleDownload}
                  className="btn-primary px-2.5 py-1.5 text-xs"
                >
                  <Download className="h-3.5 w-3.5" />
                  {lang === 'zh' ? '下载' : 'Download'}
                </button>
              </div>
            </div>

            <div className="max-h-[38rem] overflow-y-auto p-5 sm:p-7">
              {mode === 'preview' ? (
                <SafeMarkdown content={doc.content} />
              ) : (
                <pre className="whitespace-pre-wrap break-words font-mono text-xs leading-relaxed text-[var(--fg-secondary)]">
                  {doc.content}
                </pre>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
