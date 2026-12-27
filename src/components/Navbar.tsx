import { useEffect, useState } from 'react';
import { Menu, Moon, Search, Sun, X } from 'lucide-react';
import type { Lang, Theme } from '../types/i18n';
import { GitHubIcon } from './GitHubIcon';

interface NavbarProps {
  lang: Lang;
  theme: Theme;
  activeSection: string;
  onLangChange: (lang: Lang) => void;
  onThemeToggle: () => void;
  onOpenPalette: () => void;
}

const CHAPTERS = [
  { href: '#rules', id: 'rules', roman: 'I', zh: '铁律', en: 'Rules' },
  { href: '#workflow', id: 'workflow', roman: 'II', zh: '流程', en: 'Pathway' },
  { href: '#guidelines', id: 'guidelines', roman: 'III', zh: '基线', en: 'Baseline' },
  { href: '#workbench', id: 'workbench', roman: 'IV', zh: '仪器', en: 'Instruments' },
  { href: '#safety', id: 'safety', roman: 'V', zh: '护栏', en: 'Guardrails' },
  { href: '#templates', id: 'templates', roman: 'VI', zh: '手稿', en: 'Archive' },
];

export function Navbar({
  lang,
  theme,
  activeSection,
  onLangChange,
  onThemeToggle,
  onOpenPalette,
}: NavbarProps) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const onScroll = () => {
      const doc = document.documentElement;
      const total = doc.scrollHeight - window.innerHeight;
      setProgress(total > 0 ? Math.min(100, Math.max(0, (window.scrollY / total) * 100)) : 0);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header className="sticky top-0 z-50 nav-solid no-print">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 px-5 sm:px-8">
        <a href="#top" className="flex shrink-0 items-center gap-3 text-[var(--ink)] no-underline">
          <span
            className="flex h-8 w-8 items-center justify-center rounded-full border border-[var(--ink)] bg-[var(--ink)] text-[var(--folio)]"
            aria-hidden="true"
          >
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none">
              <path
                d="M12 4v16M4 12h16"
                stroke="currentColor"
                strokeWidth="2.8"
                strokeLinecap="round"
              />
            </svg>
          </span>
          <span className="flex flex-col leading-tight">
            <span className="font-display text-base font-medium tracking-tight">
              Clinical AI Agent
            </span>
            <span className="font-mono text-[10px] tracking-wider uppercase text-[var(--ink-muted)]">
              v2.2.0 · Monograph
            </span>
          </span>
        </a>

        <nav className="hidden items-center gap-1 lg:flex" aria-label="Chapters">
          {CHAPTERS.map((ch) => {
            const isActive = activeSection === ch.id;
            return (
              <a
                key={ch.href}
                href={ch.href}
                className={`inline-flex items-baseline gap-1.5 rounded-full px-3 py-1.5 text-[13px] transition-colors ${
                  isActive
                    ? 'bg-[var(--folio)] font-semibold text-[var(--ink)] ring-1 ring-[var(--rule-strong)]'
                    : 'font-medium text-[var(--ink-muted)] hover:text-[var(--ink)]'
                }`}
              >
                <span className="font-display text-[11px] italic opacity-75">{ch.roman}.</span>
                <span>{lang === 'zh' ? ch.zh : ch.en}</span>
              </a>
            );
          })}
        </nav>

        <div className="flex items-center gap-2">
          <button
            id="cmd-palette-btn"
            type="button"
            onClick={onOpenPalette}
            aria-label={lang === 'zh' ? '快速检索' : 'Quick search'}
            className="hidden cursor-pointer items-center gap-2 rounded-full border border-[var(--rule-strong)] bg-[var(--folio)] px-3 py-1.5 text-xs text-[var(--ink-muted)] transition-colors hover:border-[var(--ink)] hover:text-[var(--ink)] sm:inline-flex"
          >
            <Search className="h-3.5 w-3.5" />
            <span>{lang === 'zh' ? '检索' : 'Search'}</span>
            <kbd className="rounded border border-[var(--rule)] bg-[var(--paper)] px-1.5 py-0.5 font-mono text-[10px]">
              ⌘K
            </kbd>
          </button>

          <div
            className="inline-flex rounded-full border border-[var(--rule-strong)] bg-[var(--folio)] p-0.5"
            role="group"
            aria-label={lang === 'zh' ? '语言切换' : 'Language switcher'}
          >
            <button
              id="lang-zh"
              type="button"
              onClick={() => onLangChange('zh')}
              aria-pressed={lang === 'zh'}
              className={`cursor-pointer rounded-full px-2.5 py-1 text-[11px] font-semibold transition-colors ${
                lang === 'zh'
                  ? 'bg-[var(--ink)] text-[var(--folio)]'
                  : 'text-[var(--ink-muted)] hover:text-[var(--ink)]'
              }`}
            >
              中
            </button>
            <button
              id="lang-en"
              type="button"
              onClick={() => onLangChange('en')}
              aria-pressed={lang === 'en'}
              className={`cursor-pointer rounded-full px-2.5 py-1 text-[11px] font-semibold transition-colors ${
                lang === 'en'
                  ? 'bg-[var(--ink)] text-[var(--folio)]'
                  : 'text-[var(--ink-muted)] hover:text-[var(--ink)]'
              }`}
            >
              EN
            </button>
          </div>

          <button
            id="theme-toggle"
            type="button"
            onClick={onThemeToggle}
            aria-label={
              lang === 'zh'
                ? theme === 'light'
                  ? '切换深色仪器模式'
                  : '切换浅色手稿模式'
                : theme === 'light'
                  ? 'Switch to dark mode'
                  : 'Switch to light mode'
            }
            className="flex h-8 w-8 cursor-pointer items-center justify-center rounded-full border border-[var(--rule-strong)] bg-[var(--folio)] text-[var(--ink-2)] transition-colors hover:border-[var(--ink)] hover:text-[var(--ink)]"
          >
            {theme === 'light' ? <Moon className="h-3.5 w-3.5" /> : <Sun className="h-3.5 w-3.5" />}
          </button>

          <a
            href="https://github.com/bbylw/Clinical-AI-Agent"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub repository"
            className="hidden h-8 w-8 items-center justify-center rounded-full border border-[var(--rule-strong)] bg-[var(--folio)] text-[var(--ink-2)] transition-colors hover:border-[var(--ink)] hover:text-[var(--ink)] md:flex"
          >
            <GitHubIcon className="h-3.5 w-3.5" />
          </a>

          <button
            id="mobile-menu-toggle"
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-label={lang === 'zh' ? '切换导航菜单' : 'Toggle menu'}
            aria-expanded={menuOpen}
            className="flex h-8 w-8 cursor-pointer items-center justify-center rounded-full border border-[var(--rule-strong)] bg-[var(--folio)] text-[var(--ink)] lg:hidden"
          >
            {menuOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </div>

      {/* Scroll reading progress hairline */}
      <div className="h-[2px] w-full bg-transparent">
        <div
          className="h-full bg-[var(--viridian)] transition-[width] duration-75"
          style={{ width: `${progress}%` }}
        />
      </div>

      {menuOpen && (
        <div className="border-t border-[var(--rule)] bg-[var(--folio)] px-5 py-4 lg:hidden">
          <div className="mb-3 sm:hidden">
            <button
              type="button"
              onClick={() => {
                setMenuOpen(false);
                onOpenPalette();
              }}
              className="flex w-full items-center gap-2 rounded-full border border-[var(--rule-strong)] bg-[var(--paper)] px-4 py-2 text-xs text-[var(--ink-muted)]"
            >
              <Search className="h-3.5 w-3.5" />
              {lang === 'zh' ? '快速检索指南与安全规则…' : 'Search guidelines & rules…'}
            </button>
          </div>
          <nav className="grid grid-cols-2 gap-1.5" aria-label="Mobile chapters">
            {CHAPTERS.map((ch) => (
              <a
                key={ch.href}
                href={ch.href}
                onClick={() => setMenuOpen(false)}
                className="flex items-baseline gap-1.5 rounded-lg px-3 py-2 text-sm font-medium text-[var(--ink-2)] hover:bg-[var(--paper)]"
              >
                <span className="font-display text-xs italic text-[var(--viridian)]">
                  {ch.roman}.
                </span>
                {lang === 'zh' ? ch.zh : ch.en}
              </a>
            ))}
          </nav>
        </div>
      )}
    </header>
  );
}
