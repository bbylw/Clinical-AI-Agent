import { useCallback, useEffect, useState } from 'react';
import { CommandPalette } from './components/CommandPalette';
import { Footer } from './components/Footer';
import { GuidelinesSection } from './components/GuidelinesSection';
import { Hero } from './components/Hero';
import { Navbar } from './components/Navbar';
import { RulesSection } from './components/RulesSection';
import { SafetySection } from './components/SafetySection';
import { TemplatesSection } from './components/TemplatesSection';
import { WorkbenchSection, type WorkbenchTabKey } from './components/WorkbenchSection';
import { WorkflowSection } from './components/WorkflowSection';
import { SKILL_DOCUMENTS } from './data/skillContent';
import type { Lang, Theme } from './types/i18n';

const CHAPTER_IDS = ['rules', 'workflow', 'guidelines', 'workbench', 'safety', 'templates'];

function getInitialLang(): Lang {
  try {
    const saved = localStorage.getItem('caa-lang') || localStorage.getItem('lang');
    if (saved === 'en' || saved === 'zh') return saved;
  } catch {
    // Ignore
  }
  return 'zh';
}

function getInitialTheme(): Theme {
  const attr = document.documentElement.getAttribute('data-theme');
  if (attr === 'dark' || attr === 'light') return attr;
  return 'light';
}

export function App() {
  const [lang, setLang] = useState<Lang>(getInitialLang);
  const [theme, setTheme] = useState<Theme>(getInitialTheme);
  const [paletteOpen, setPaletteOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('');
  const [wbTab, setWbTab] = useState<WorkbenchTabKey>('gates');
  const [docId, setDocId] = useState(SKILL_DOCUMENTS[0]!.id);

  useEffect(() => {
    document.documentElement.lang = lang === 'zh' ? 'zh-CN' : 'en';
    document.title =
      lang === 'zh'
        ? 'Clinical AI Agent v2.2 — 循证治疗方案精密手稿与临床工作台'
        : 'Clinical AI Agent v2.2 — Evidence-Based Treatment Plans';
    try {
      localStorage.setItem('caa-lang', lang);
    } catch {
      // Ignore
    }
  }, [lang]);

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    const meta = document.querySelector('meta[name="theme-color"]');
    if (meta) meta.setAttribute('content', theme === 'dark' ? '#0a100e' : '#f4f1ea');
    try {
      localStorage.setItem('caa-theme', theme);
    } catch {
      // Ignore
    }
  }, [theme]);

  // Global Cmd/Ctrl+K shortcut for Command Palette
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setPaletteOpen((prev) => !prev);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  // Track active chapter in header nav
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        }
      },
      { rootMargin: '-25% 0px -60% 0px', threshold: 0.01 },
    );

    for (const id of CHAPTER_IDS) {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    }
    return () => observer.disconnect();
  }, []);

  const handlePaletteNavigate = useCallback(
    (href: string, opts?: { docId?: string; wbTab?: string }) => {
      if (opts?.docId) setDocId(opts.docId);
      if (opts?.wbTab) setWbTab(opts.wbTab as WorkbenchTabKey);
      const target = document.querySelector(href);
      if (target) target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    },
    [],
  );

  return (
    <div className="min-h-screen bg-[var(--paper)] text-[var(--ink)]">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[80] focus:rounded-full focus:bg-[var(--ink)] focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-[var(--folio)]"
      >
        {lang === 'zh' ? '跳至正文' : 'Skip to content'}
      </a>
      <Navbar
        lang={lang}
        theme={theme}
        activeSection={activeSection}
        onLangChange={setLang}
        onThemeToggle={() => setTheme((prev) => (prev === 'light' ? 'dark' : 'light'))}
        onOpenPalette={() => setPaletteOpen(true)}
      />
      <main id="main-content">
        <Hero lang={lang} />
        <RulesSection lang={lang} />
        <WorkflowSection lang={lang} />
        <GuidelinesSection lang={lang} />
        <WorkbenchSection lang={lang} activeTab={wbTab} onTabChange={setWbTab} />
        <SafetySection lang={lang} />
        <TemplatesSection lang={lang} selectedId={docId} onSelectId={setDocId} />
      </main>
      <Footer lang={lang} />
      <CommandPalette
        open={paletteOpen}
        lang={lang}
        onClose={() => setPaletteOpen(false)}
        onNavigate={handlePaletteNavigate}
      />
    </div>
  );
}

export default App;
