import { useMemo, useState } from 'react';
import { AlertTriangle, ExternalLink, Search } from 'lucide-react';
import { CALENDAR_ANCHORS } from '../data/editorialData';
import {
  FEDERAL_INDEPENDENCE_ALERT,
  GUIDELINE_DOMAINS,
  LDL_GOAL_TABLE,
  type GuidelineDomain,
} from '../data/guidelinesData';
import type { Lang } from '../types/i18n';
import { t } from '../types/i18n';

interface GuidelinesSectionProps {
  lang: Lang;
}

type CategoryFilter = 'all' | GuidelineDomain['category'];

const CATEGORY_TABS: Array<{ key: CategoryFilter; zh: string; en: string }> = [
  { key: 'all', zh: '全部 (10)', en: 'All (10)' },
  { key: 'cardiometabolic', zh: '代谢与心血管', en: 'Cardiometabolic' },
  { key: 'acute-organ', zh: '肾脏/呼吸/感染', en: 'Organ & Acute' },
  { key: 'specialty', zh: '风湿/精神/肿瘤', en: 'Specialty' },
  { key: 'lifespan', zh: '儿童/妊娠/老年', en: 'Lifespan' },
];

const MONTHS = ['J', 'F', 'M', 'A', 'M', 'J', 'J', 'A', 'S', 'O', 'N', 'D'];

export function GuidelinesSection({ lang }: GuidelinesSectionProps) {
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState<CategoryFilter>('all');
  const [onlyUnverified, setOnlyUnverified] = useState(false);

  const filteredDomains = useMemo(() => {
    const q = query.trim().toLowerCase();
    return GUIDELINE_DOMAINS.filter((d) => {
      if (category !== 'all' && d.category !== category) return false;
      if (onlyUnverified && !d.hasUnverified) return false;
      if (!q) return true;
      const hay = [
        d.title.zh,
        d.title.en,
        d.editions,
        ...d.bullets.map((b) => `${b.text.zh} ${b.text.en} ${b.rating ?? ''}`),
      ]
        .join(' ')
        .toLowerCase();
      return hay.includes(q);
    });
  }, [category, onlyUnverified, query]);

  return (
    <section id="guidelines" className="hairline-t py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="max-w-3xl">
            <span className="chapter-kicker">
              {lang === 'zh' ? 'Chapter III · 指南观测站' : 'Chapter III · Guideline Observatory'}
            </span>
            <h2 className="font-display mt-4 text-3xl font-medium tracking-[-0.02em] text-[var(--ink)] sm:text-5xl">
              {lang === 'zh' ? (
                <>
                  10 大专科检索基线 <span className="italic text-[var(--ochre)]">(2026-12-27)</span>
                </>
              ) : (
                <>
                  Ten-domain baseline{' '}
                  <span className="italic text-[var(--ochre)]">(2026-12-27)</span>
                </>
              )}
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-[var(--ink-muted)] sm:text-base">
              {lang === 'zh'
                ? '仅作为“去哪里核验原文”的导航索引，绝不直接替代引用源。标 † 的条目未在基线日重新复核，打印剂量或阈值前必须联网确认原文。'
                : 'A lookup index—never a citable source. Rows marked † were not re-checked on 2026-12-27 and require live original-source verification.'}
            </p>
          </div>

          <div className="flex w-full flex-col gap-2.5 sm:flex-row lg:w-auto">
            <label className="relative flex-1 sm:w-64">
              <Search className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-[var(--ink-muted)]" />
              <input
                id="guideline-search"
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder={lang === 'zh' ? '检索 ESC、ADA、药物…' : 'Search ESC, ADA, drug…'}
                className="w-full rounded-full border border-[var(--rule-strong)] bg-[var(--folio)] py-2 pr-4 pl-10 text-sm text-[var(--ink)] placeholder:text-[var(--ink-muted)]"
              />
            </label>
            <button
              id="toggle-unverified"
              type="button"
              onClick={() => setOnlyUnverified((prev) => !prev)}
              aria-pressed={onlyUnverified}
              className={`inline-flex cursor-pointer items-center justify-center gap-1.5 rounded-full border px-4 py-2 text-xs font-semibold whitespace-nowrap transition-colors ${
                onlyUnverified
                  ? 'border-[var(--ochre)] bg-[var(--ochre-soft)] text-[var(--ochre)]'
                  : 'border-[var(--rule-strong)] bg-[var(--folio)] text-[var(--ink-2)] hover:border-[var(--ink)]'
              }`}
            >
              <span>†</span>
              {lang === 'zh' ? '仅看待复核项' : '† Unverified lens'}
            </button>
          </div>
        </div>

        {/* Visual Annual Guideline Release Strip */}
        <div className="instrument-plate mt-10 rounded-2xl p-6">
          <div className="flex flex-wrap items-center justify-between gap-2 pb-4">
            <div className="font-mono text-[11px] font-semibold uppercase tracking-wider text-[var(--ink)]">
              {lang === 'zh' ? '年度指南发布节律轴' : 'Annual Guideline Release Rhythm'}
            </div>
            <div className="font-mono text-[11px] text-[var(--ink-muted)]">
              NCCN: {lang === 'zh' ? '全年持续' : 'Continuous'} ·{' '}
              {lang === 'zh' ? '其余' : 'Others'}: {lang === 'zh' ? '滚动发布' : 'Rolling'}
            </div>
          </div>

          <div className="grid grid-cols-12 gap-1 border-t border-[var(--rule)] pt-4">
            {MONTHS.map((m, idx) => {
              const anchor = CALENDAR_ANCHORS.find((a) => a.monthIndex === idx);
              return (
                <div key={`${m}-${idx}`} className="flex flex-col items-center gap-2">
                  <div className="relative flex h-12 w-full items-center justify-center rounded-lg bg-[var(--folio-tint)]">
                    {anchor ? (
                      <span
                        className="rounded px-1.5 py-0.5 font-mono text-[10px] font-bold text-white sm:text-[11px]"
                        style={{ backgroundColor: anchor.colorVar }}
                        title={t(anchor.note, lang)}
                      >
                        {anchor.org}
                      </span>
                    ) : (
                      <span className="h-1.5 w-1.5 rounded-full bg-[var(--rule-strong)]" />
                    )}
                    {idx === 11 && (
                      <span
                        className="absolute -top-1.5 -right-1 h-3 w-3 rounded-full border-2 border-[var(--folio)] bg-[var(--vermilion)]"
                        title="Baseline 2026-12-27"
                      />
                    )}
                  </div>
                  <span className="font-mono text-[10px] text-[var(--ink-muted)]">{m}</span>
                </div>
              );
            })}
          </div>
        </div>

        {/* Lancet-style Federal Independence Advisory */}
        <div className="mt-6 border-l-[3px] border-[var(--ochre)] bg-[var(--ochre-soft)] px-5 py-4">
          <div className="flex items-center gap-2 font-mono text-[11px] font-semibold uppercase tracking-wider text-[var(--ochre)]">
            <AlertTriangle className="h-3.5 w-3.5 shrink-0" />
            {lang === 'zh'
              ? '编辑部警示 · 独立性与法律状态核查'
              : 'Editorial Advisory · Federal Independence Alert'}
          </div>
          <p className="mt-1.5 text-xs leading-relaxed text-[var(--ink)] sm:text-[13px]">
            {t(FEDERAL_INDEPENDENCE_ALERT, lang)}
          </p>
        </div>

        {/* Filter tabs */}
        <div
          className="mt-8 flex flex-wrap gap-2"
          role="tablist"
          aria-label={lang === 'zh' ? '专科筛选' : 'Specialty filter'}
        >
          {CATEGORY_TABS.map((tab) => {
            const active = category === tab.key;
            return (
              <button
                key={tab.key}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setCategory(tab.key)}
                className={`cursor-pointer rounded-full px-4 py-1.5 text-xs font-semibold transition-colors ${
                  active
                    ? 'bg-[var(--ink)] text-[var(--folio)]'
                    : 'border border-[var(--rule)] bg-[var(--folio)] text-[var(--ink-2)] hover:border-[var(--ink)]'
                }`}
              >
                {lang === 'zh' ? tab.zh : tab.en}
              </button>
            );
          })}
        </div>

        {/* 10-domain editorial grid */}
        {filteredDomains.length === 0 ? (
          <div className="instrument-plate mt-8 rounded-2xl p-10 text-center text-sm text-[var(--ink-muted)]">
            {lang === 'zh'
              ? '未匹配到符合条件的指南条目。'
              : 'No guideline entries match your filter.'}
          </div>
        ) : (
          <div className="mt-8 grid gap-5 lg:grid-cols-2">
            {filteredDomains.map((domain) => (
              <article
                key={domain.id}
                className={`folio-card flex flex-col justify-between rounded-2xl p-6 transition-colors ${
                  onlyUnverified ? 'ring-1 ring-[var(--ochre)]/45' : ''
                }`}
              >
                <div>
                  <div className="flex flex-wrap items-start justify-between gap-3 border-b border-[var(--rule)] pb-4">
                    <div>
                      <div className="flex items-baseline gap-2.5">
                        <span className="font-display text-2xl italic text-[var(--viridian)]">
                          {domain.number}
                        </span>
                        <h3 className="font-display text-2xl font-medium tracking-tight text-[var(--ink)]">
                          {t(domain.title, lang)}
                        </h3>
                      </div>
                      <p className="mt-1 font-mono text-[11px] text-[var(--ink-muted)]">
                        {domain.editions}
                      </p>
                    </div>
                    {domain.hasUnverified && (
                      <span className="stamp-ochre">
                        † {lang === 'zh' ? '含待复核' : 'Unverified'}
                      </span>
                    )}
                  </div>

                  {domain.note && (
                    <p className="mt-4 border-l-2 border-[var(--viridian)] bg-[var(--folio-tint)] py-2.5 pr-3 pl-3.5 text-xs leading-relaxed text-[var(--ink)]">
                      {t(domain.note, lang)}
                    </p>
                  )}

                  <ul className="mt-4 space-y-2.5 text-sm leading-relaxed text-[var(--ink-2)]">
                    {domain.bullets
                      .filter((b) => !onlyUnverified || b.unverified)
                      .map((bullet, idx) => (
                        <li key={idx} className="flex items-start gap-2.5">
                          <span
                            className={`mt-2 h-1.5 w-1.5 shrink-0 rounded-full ${
                              bullet.unverified ? 'bg-[var(--ochre)]' : 'bg-[var(--viridian)]'
                            }`}
                            aria-hidden="true"
                          />
                          <span>
                            {t(bullet.text, lang)}
                            {bullet.rating && (
                              <span className="stamp-neutral ml-1.5 align-baseline text-[10px]">
                                {bullet.rating}
                              </span>
                            )}
                            {bullet.unverified && (
                              <span className="ml-1 font-mono text-xs font-bold text-[var(--ochre)]">
                                †
                              </span>
                            )}
                          </span>
                        </li>
                      ))}
                  </ul>

                  {/* ACC/AHA 2026 LDL-C Step Staircase */}
                  {domain.id === 'cv-prevention' && !onlyUnverified && (
                    <div className="mt-5 rounded-xl bg-[var(--folio-tint)] p-4">
                      <div className="mb-3 font-mono text-[10px] font-semibold uppercase tracking-wider text-[var(--ink-muted)]">
                        {lang === 'zh'
                          ? 'ACC/AHA 2026 LDL-C 目标阶梯'
                          : 'ACC/AHA 2026 LDL-C Staircase'}
                      </div>
                      <div className="space-y-2">
                        {LDL_GOAL_TABLE.map((row, i) => {
                          const widths = ['100%', '74%', '74%', '55%'];
                          return (
                            <div key={row.group.en} className="text-xs">
                              <div className="mb-1 flex flex-wrap justify-between gap-2">
                                <span className="font-medium text-[var(--ink)]">
                                  {t(row.group, lang)}
                                </span>
                                <span className="font-mono text-[11px] text-[var(--viridian)]">
                                  {row.goal} · {row.cls}
                                </span>
                              </div>
                              <div className="h-1.5 w-full overflow-hidden rounded-full bg-[var(--rule)]">
                                <div
                                  className="h-full rounded-full bg-[var(--viridian)]"
                                  style={{
                                    width: widths[i] ?? '60%',
                                    opacity: 0.45 + i * 0.18,
                                  }}
                                />
                              </div>
                            </div>
                          );
                        })}
                      </div>
                    </div>
                  )}
                </div>

                {domain.links.length > 0 && (
                  <div className="mt-5 flex flex-wrap gap-x-4 gap-y-2 border-t border-[var(--rule)] pt-4">
                    {domain.links.map((link) => (
                      <a
                        key={link.url}
                        href={link.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 font-mono text-[11px] font-medium text-[var(--viridian)] underline decoration-[var(--viridian)]/35 underline-offset-2 hover:decoration-[var(--viridian)]"
                      >
                        {link.label}
                        <ExternalLink className="h-3 w-3" />
                      </a>
                    ))}
                  </div>
                )}
              </article>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
