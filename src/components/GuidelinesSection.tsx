import { useMemo, useState } from 'react';
import { AlertTriangle, Calendar, ExternalLink, Search } from 'lucide-react';
import {
  FEDERAL_INDEPENDENCE_ALERT,
  GUIDELINE_DOMAINS,
  LDL_GOAL_TABLE,
  RELEASE_CALENDAR,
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
      const haystack = [
        d.title.zh,
        d.title.en,
        d.editions,
        ...d.bullets.map((b) => `${b.text.zh} ${b.text.en} ${b.rating ?? ''}`),
      ]
        .join(' ')
        .toLowerCase();
      return haystack.includes(q);
    });
  }, [category, onlyUnverified, query]);

  return (
    <section id="guidelines" className="hairline-t py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <p className="font-mono text-xs font-medium uppercase tracking-wider text-[var(--accent)]">
              {lang === 'zh' ? '03 · 指南基线（非直接引用源）' : '03 · Guideline Baseline'}
            </p>
            <h2 className="mt-3 text-3xl font-bold tracking-tight text-[var(--fg)] sm:text-4xl">
              {lang === 'zh'
                ? '10 大专科指南检索基线（2026-12-27）'
                : '10-domain verification baseline (2026-12-27)'}
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-[var(--muted)] sm:text-base">
              {lang === 'zh'
                ? '此表仅用于指示“应当去检索核对哪份原文”，绝不替代原文引用。标有 † 的条目在 2026-12-27 未重新复核，打印剂量/阈值前须联网打开原文确认。'
                : 'Use this baseline to know what to look up—then open and cite the original. Items marked † were not re-checked on 2026-12-27 and require live verification.'}
            </p>
          </div>

          <div className="flex w-full flex-col gap-3 sm:flex-row lg:w-auto">
            <label className="relative flex-1 sm:w-64">
              <Search className="pointer-events-none absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-[var(--muted)]" />
              <input
                id="guideline-search"
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder={lang === 'zh' ? '检索指南、药物、ESC、ADA…' : 'Search ESC, ADA, drug…'}
                className="w-full rounded-lg border border-[var(--border-strong)] bg-[var(--surface)] py-2 pr-3 pl-9 text-sm text-[var(--fg)] placeholder:text-[var(--muted)]"
              />
            </label>
            <button
              id="toggle-unverified"
              type="button"
              onClick={() => setOnlyUnverified((prev) => !prev)}
              aria-pressed={onlyUnverified}
              className={`inline-flex cursor-pointer items-center justify-center gap-1.5 rounded-lg border px-3 py-2 text-xs font-medium whitespace-nowrap transition-colors ${
                onlyUnverified
                  ? 'border-[var(--amber)] bg-[var(--amber-soft)] text-[var(--amber)]'
                  : 'border-[var(--border-strong)] bg-[var(--surface)] text-[var(--fg-secondary)] hover:text-[var(--fg)]'
              }`}
            >
              <span>†</span>
              {lang === 'zh' ? '仅看待复核项' : '† Unverified only'}
            </button>
          </div>
        </div>

        {/* Category tabs */}
        <div
          className="mt-7 flex flex-wrap gap-2"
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
                className={`cursor-pointer rounded-full px-3.5 py-1.5 text-xs font-medium transition-colors ${
                  active
                    ? 'bg-[var(--accent)] text-[var(--accent-ink)]'
                    : 'border border-[var(--border)] bg-[var(--surface)] text-[var(--fg-secondary)] hover:border-[var(--border-strong)] hover:text-[var(--fg)]'
                }`}
              >
                {lang === 'zh' ? tab.zh : tab.en}
              </button>
            );
          })}
        </div>

        {/* Domain cards */}
        {filteredDomains.length === 0 ? (
          <div className="surface-flat mt-8 rounded-2xl p-10 text-center text-sm text-[var(--muted)]">
            {lang === 'zh'
              ? '未匹配到符合条件的指南条目。'
              : 'No guideline entries match your filter.'}
          </div>
        ) : (
          <div className="mt-8 grid gap-5 lg:grid-cols-2">
            {filteredDomains.map((domain) => (
              <article
                key={domain.id}
                className="surface-flat flex flex-col justify-between rounded-2xl p-6 transition-colors hover:border-[var(--border-strong)]"
              >
                <div>
                  <div className="flex flex-wrap items-start justify-between gap-2">
                    <div>
                      <div className="flex items-center gap-2">
                        <span className="font-mono text-xs font-semibold text-[var(--accent)]">
                          {domain.number}
                        </span>
                        <h3 className="text-lg font-bold tracking-tight text-[var(--fg)]">
                          {t(domain.title, lang)}
                        </h3>
                      </div>
                      <p className="mt-1 font-mono text-xs text-[var(--muted)]">
                        {domain.editions}
                      </p>
                    </div>
                    {domain.hasUnverified && (
                      <span className="badge-amber">
                        † {lang === 'zh' ? '含待复核条目' : 'Contains †'}
                      </span>
                    )}
                  </div>

                  {domain.note && (
                    <div className="mt-4 rounded-lg border border-[var(--border)] bg-[var(--bg-subtle)] px-3.5 py-2.5 text-xs leading-relaxed text-[var(--fg)]">
                      {t(domain.note, lang)}
                    </div>
                  )}

                  <ul className="mt-4 space-y-2.5 text-sm leading-relaxed text-[var(--fg-secondary)]">
                    {domain.bullets
                      .filter((b) => !onlyUnverified || b.unverified)
                      .map((bullet, idx) => (
                        <li key={idx} className="flex items-start gap-2.5">
                          <span
                            className={`mt-2 h-1.5 w-1.5 shrink-0 rounded-full ${
                              bullet.unverified ? 'bg-[var(--amber)]' : 'bg-[var(--accent)]'
                            }`}
                            aria-hidden="true"
                          />
                          <span>
                            {t(bullet.text, lang)}
                            {bullet.rating && (
                              <span className="ml-1.5 inline-block rounded bg-[var(--bg-subtle)] px-1.5 py-0.5 font-mono text-[11px] font-medium text-[var(--fg)]">
                                {bullet.rating}
                              </span>
                            )}
                            {bullet.unverified && (
                              <span
                                className="ml-1.5 font-mono text-xs font-semibold text-[var(--amber)]"
                                title={
                                  lang === 'zh'
                                    ? '2026-12-27 未重新复核'
                                    : 'Not re-checked on 2026-12-27'
                                }
                              >
                                †
                              </span>
                            )}
                          </span>
                        </li>
                      ))}
                  </ul>

                  {/* ACC/AHA 2026 LDL-C table inside CV Prevention domain */}
                  {domain.id === 'cv-prevention' && !onlyUnverified && (
                    <div className="mt-5 overflow-x-auto rounded-xl border border-[var(--border)] bg-[var(--bg-subtle)]">
                      <table className="clinical-table text-xs">
                        <thead>
                          <tr>
                            <th>
                              {lang === 'zh' ? '分层人群（ACC/AHA 2026）' : 'Group (ACC/AHA 2026)'}
                            </th>
                            <th>LDL-C</th>
                            <th>{lang === 'zh' ? '原分级' : 'Class'}</th>
                          </tr>
                        </thead>
                        <tbody>
                          {LDL_GOAL_TABLE.map((row) => (
                            <tr key={row.group.en}>
                              <td className="text-[var(--fg)]">{t(row.group, lang)}</td>
                              <td className="font-mono whitespace-nowrap text-[var(--fg)]">
                                {row.goal}
                              </td>
                              <td className="font-mono text-[var(--accent)]">{row.cls}</td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  )}
                </div>

                {domain.links.length > 0 && (
                  <div className="mt-5 flex flex-wrap gap-x-4 gap-y-2 border-t border-[var(--border)] pt-4">
                    {domain.links.map((link) => (
                      <a
                        key={link.url}
                        href={link.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 text-xs font-medium text-[var(--accent)] hover:underline"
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

        {/* Release Calendar & Federal Independence Alert */}
        <div className="mt-10 grid gap-5 lg:grid-cols-12">
          <div className="surface-flat rounded-2xl p-6 lg:col-span-5">
            <div className="flex items-center gap-2 text-sm font-semibold text-[var(--fg)]">
              <Calendar className="h-4 w-4 text-[var(--accent)]" />
              {lang === 'zh' ? '指南常规发布周期' : 'Guideline Release Calendar'}
            </div>
            <dl className="mt-4 divide-y divide-[var(--border)] text-sm">
              {RELEASE_CALENDAR.map((item) => (
                <div key={item.org} className="flex items-center justify-between gap-4 py-2.5">
                  <dt className="font-mono text-xs font-semibold text-[var(--fg)]">{item.org}</dt>
                  <dd className="text-right text-xs text-[var(--fg-secondary)]">
                    {t(item.timing, lang)}
                  </dd>
                </div>
              ))}
            </dl>
          </div>

          <div className="rounded-2xl border border-[var(--amber)]/35 bg-[var(--amber-soft)] p-6 lg:col-span-7">
            <div className="flex items-center gap-2 text-sm font-semibold text-[var(--amber)]">
              <AlertTriangle className="h-4 w-4 shrink-0" />
              {lang === 'zh' ? '独立性与法律状态核查警示' : 'Independence & Legal Status Alert'}
            </div>
            <p className="mt-3 text-sm leading-relaxed text-[var(--fg)]">
              {t(FEDERAL_INDEPENDENCE_ALERT, lang)}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
