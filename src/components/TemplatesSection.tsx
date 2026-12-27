import { useState } from 'react';
import { Check, Code2, Copy, Download, Eye, FileText } from 'lucide-react';
import { SKILL_DOCUMENTS, type SkillDocument } from '../data/skillContent';
import type { Lang } from '../types/i18n';
import { t } from '../types/i18n';
import { SafeMarkdown } from './SafeMarkdown';

interface TemplatesSectionProps {
  lang: Lang;
  selectedId: string;
  onSelectId: (id: string) => void;
}

const GROUP_LABELS: Record<SkillDocument['category'], { zh: string; en: string }> = {
  asset: { zh: '模板与门槛 (assets/)', en: 'Templates & Gates' },
  core: { zh: '核心定义 (root)', en: 'Core Skill' },
  reference: { zh: '参考文档 (references/)', en: 'References' },
};

export function TemplatesSection({ lang, selectedId, onSelectId }: TemplatesSectionProps) {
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
    <section id="templates" className="hairline-t bg-[var(--paper-deep)]/55 py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="max-w-3xl">
          <span className="chapter-kicker">
            {lang === 'zh' ? 'Chapter VI · 原始手稿档案馆' : 'Chapter VI · Manuscript Archive'}
          </span>
          <h2 className="font-display mt-4 text-3xl font-medium tracking-[-0.02em] text-[var(--ink)] sm:text-5xl">
            {lang === 'zh' ? (
              <>
                直连全部 <span className="italic text-[var(--viridian)]">10 份源文件</span>，零漂移
              </>
            ) : (
              <>
                All <span className="italic text-[var(--viridian)]">10 skill manuscripts</span>,
                zero drift
              </>
            )}
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-[var(--ink-muted)] sm:text-base">
            {lang === 'zh' ? (
              <>
                构建期通过 Vite+{' '}
                <code className="rounded bg-[var(--paper-deep)] px-1.5 py-0.5 font-mono text-[0.9em] text-[var(--viridian)]">
                  ?raw
                </code>{' '}
                直接读取仓库 Markdown 源文件，网页阅览与本地安装完全一致。
              </>
            ) : (
              'Imported straight from the repository Markdown files at build time so the archive never drifts from the installable skill.'
            )}
          </p>
        </div>

        <div className="mt-10 grid gap-6 lg:grid-cols-12">
          <aside className="space-y-5 lg:col-span-4">
            {grouped.map((cat) => (
              <div key={cat}>
                <h3 className="mb-2 px-2 font-mono text-[10px] font-semibold uppercase tracking-[0.12em] text-[var(--ink-muted)]">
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
                        onClick={() => onSelectId(item.id)}
                        className={`flex w-full cursor-pointer items-start gap-2.5 rounded-xl border px-3.5 py-2.5 text-left transition-colors ${
                          active
                            ? 'border-[var(--ink)] bg-[var(--folio)] text-[var(--ink)] shadow-sm'
                            : 'border-transparent text-[var(--ink-2)] hover:bg-[var(--folio)]/60'
                        }`}
                      >
                        <FileText
                          className={`mt-0.5 h-4 w-4 shrink-0 ${
                            active ? 'text-[var(--viridian)]' : 'text-[var(--ink-muted)]'
                          }`}
                        />
                        <div className="min-w-0">
                          <div className="truncate text-xs font-semibold sm:text-[13px]">
                            {t(item.title, lang)}
                          </div>
                          <div className="mt-0.5 truncate font-mono text-[10px] text-[var(--ink-muted)]">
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

          {/* Bound Folio Sheet */}
          <div className="folio-card flex flex-col overflow-hidden rounded-2xl lg:col-span-8">
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[var(--rule)] bg-[var(--folio-tint)] px-5 py-3.5">
              <div className="min-w-0">
                <div className="truncate font-mono text-xs font-semibold text-[var(--ink)]">
                  {doc.path}
                </div>
                <p className="mt-0.5 text-xs text-[var(--ink-muted)]">{t(doc.description, lang)}</p>
              </div>
              <div className="flex flex-wrap items-center gap-2">
                <div className="inline-flex rounded-full border border-[var(--rule-strong)] bg-[var(--folio)] p-0.5">
                  <button
                    type="button"
                    onClick={() => setMode('preview')}
                    className={`inline-flex cursor-pointer items-center gap-1 rounded-full px-3 py-1 text-xs font-semibold ${
                      mode === 'preview'
                        ? 'bg-[var(--ink)] text-[var(--folio)]'
                        : 'text-[var(--ink-muted)]'
                    }`}
                  >
                    <Eye className="h-3.5 w-3.5" />
                    {lang === 'zh' ? '手稿' : 'Read'}
                  </button>
                  <button
                    type="button"
                    onClick={() => setMode('raw')}
                    className={`inline-flex cursor-pointer items-center gap-1 rounded-full px-3 py-1 text-xs font-semibold ${
                      mode === 'raw'
                        ? 'bg-[var(--ink)] text-[var(--folio)]'
                        : 'text-[var(--ink-muted)]'
                    }`}
                  >
                    <Code2 className="h-3.5 w-3.5" />
                    Raw
                  </button>
                </div>
                <button
                  type="button"
                  onClick={handleCopy}
                  className="btn-outline px-3 py-1.5 text-xs"
                >
                  {copied ? <Check className="h-3.5 w-3.5" /> : <Copy className="h-3.5 w-3.5" />}
                  {copied ? (lang === 'zh' ? '已复制' : 'Copied') : lang === 'zh' ? '复制' : 'Copy'}
                </button>
                <button
                  type="button"
                  onClick={handleDownload}
                  className="btn-viridian px-3.5 py-1.5 text-xs"
                >
                  <Download className="h-3.5 w-3.5" />
                  {lang === 'zh' ? '下载 .md' : 'Download'}
                </button>
              </div>
            </div>

            <div className="max-h-[40rem] overflow-y-auto p-6 sm:p-8">
              {mode === 'preview' ? (
                <SafeMarkdown content={doc.content} />
              ) : (
                <pre className="whitespace-pre-wrap break-words font-mono text-xs leading-relaxed text-[var(--ink-2)]">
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
