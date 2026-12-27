import { useState } from 'react';
import { Menu, Moon, Sun, X } from 'lucide-react';
import { GitHubIcon } from './GitHubIcon';
import type { Lang, Theme } from '../types/i18n';

interface NavbarProps {
  lang: Lang;
  theme: Theme;
  onLangChange: (lang: Lang) => void;
  onThemeToggle: () => void;
}

const NAV_ITEMS = [
  { href: '#rules', zh: '核心规则', en: 'Rules' },
  { href: '#workflow', zh: '7 步流程', en: 'Workflow' },
  { href: '#guidelines', zh: '指南基线', en: 'Guidelines' },
  { href: '#workbench', zh: '交互工作台', en: 'Workbench' },
  { href: '#safety', zh: '安全边界', en: 'Safety' },
  { href: '#templates', zh: '模板源码', en: 'Templates' },
];

export function Navbar({ lang, theme, onLangChange, onThemeToggle }: NavbarProps) {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 nav-glass">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 px-5 sm:px-8">
        <a href="#top" className="flex shrink-0 items-center gap-2.5 text-[var(--fg)] no-underline">
          <span
            className="flex h-8 w-8 items-center justify-center rounded-lg border border-[var(--border-strong)] bg-[var(--accent-soft)] text-[var(--accent)]"
            aria-hidden="true"
          >
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
              <path
                d="M12 4v16M4 12h16"
                stroke="currentColor"
                strokeWidth="2.5"
                strokeLinecap="round"
              />
            </svg>
          </span>
          <span className="flex flex-col leading-none">
            <span className="text-sm font-bold tracking-tight">Clinical AI Agent</span>
            <span className="font-mono text-[10px] text-[var(--muted)]">
              treatment-plans v2.2.0
            </span>
          </span>
        </a>

        <nav className="hidden items-center gap-1 lg:flex" aria-label="Primary">
          {NAV_ITEMS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="rounded-md px-3 py-1.5 text-[13px] font-medium text-[var(--fg-secondary)] transition-colors hover:bg-[var(--bg-subtle)] hover:text-[var(--fg)]"
            >
              {lang === 'zh' ? item.zh : item.en}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <div
            className="inline-flex rounded-lg border border-[var(--border)] bg-[var(--surface)] p-0.5"
            role="group"
            aria-label={lang === 'zh' ? '语言切换' : 'Language switcher'}
          >
            <button
              id="lang-zh"
              type="button"
              onClick={() => onLangChange('zh')}
              className={`cursor-pointer rounded-md px-2.5 py-1 text-xs font-medium transition-colors ${
                lang === 'zh'
                  ? 'bg-[var(--accent-soft)] text-[var(--accent)]'
                  : 'text-[var(--muted)] hover:text-[var(--fg)]'
              }`}
              aria-pressed={lang === 'zh'}
            >
              中文
            </button>
            <button
              id="lang-en"
              type="button"
              onClick={() => onLangChange('en')}
              className={`cursor-pointer rounded-md px-2.5 py-1 text-xs font-medium transition-colors ${
                lang === 'en'
                  ? 'bg-[var(--accent-soft)] text-[var(--accent)]'
                  : 'text-[var(--muted)] hover:text-[var(--fg)]'
              }`}
              aria-pressed={lang === 'en'}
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
                ? theme === 'dark'
                  ? '切换为浅色模式'
                  : '切换为深色模式'
                : theme === 'dark'
                  ? 'Switch to light mode'
                  : 'Switch to dark mode'
            }
            className="flex h-8 w-8 cursor-pointer items-center justify-center rounded-lg border border-[var(--border)] bg-[var(--surface)] text-[var(--fg-secondary)] transition-colors hover:border-[var(--border-strong)] hover:text-[var(--fg)]"
          >
            {theme === 'dark' ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
          </button>

          <a
            href="https://github.com/bbylw/Clinical-AI-Agent"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub repository"
            className="hidden h-8 w-8 items-center justify-center rounded-lg border border-[var(--border)] bg-[var(--surface)] text-[var(--fg-secondary)] transition-colors hover:border-[var(--border-strong)] hover:text-[var(--fg)] sm:flex"
          >
            <GitHubIcon className="h-4 w-4" />
          </a>

          <button
            id="mobile-menu-toggle"
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-label={lang === 'zh' ? '切换导航菜单' : 'Toggle navigation menu'}
            aria-expanded={menuOpen}
            className="flex h-8 w-8 cursor-pointer items-center justify-center rounded-lg border border-[var(--border)] bg-[var(--surface)] text-[var(--fg-secondary)] lg:hidden"
          >
            {menuOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </div>

      {menuOpen && (
        <div className="border-t border-[var(--border)] bg-[var(--surface)] px-5 py-3 lg:hidden">
          <nav className="flex flex-col gap-1" aria-label="Mobile">
            {NAV_ITEMS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setMenuOpen(false)}
                className="rounded-md px-3 py-2 text-sm font-medium text-[var(--fg-secondary)] hover:bg-[var(--bg-subtle)] hover:text-[var(--fg)]"
              >
                {lang === 'zh' ? item.zh : item.en}
              </a>
            ))}
            <a
              href="https://github.com/bbylw/Clinical-AI-Agent"
              target="_blank"
              rel="noopener noreferrer"
              className="mt-1 flex items-center gap-2 rounded-md border-t border-[var(--border)] px-3 pt-3 pb-2 text-sm text-[var(--fg-secondary)]"
            >
              <GitHubIcon className="h-4 w-4" />
              GitHub
            </a>
          </nav>
        </div>
      )}
    </header>
  );
}
