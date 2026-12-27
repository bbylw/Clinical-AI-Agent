import { useEffect, useState } from 'react';
import { Footer } from './components/Footer';
import { GuidelinesSection } from './components/GuidelinesSection';
import { Hero } from './components/Hero';
import { Navbar } from './components/Navbar';
import { RulesSection } from './components/RulesSection';
import { SafetySection } from './components/SafetySection';
import { TemplatesSection } from './components/TemplatesSection';
import { WorkbenchSection } from './components/WorkbenchSection';
import { WorkflowSection } from './components/WorkflowSection';
import type { Lang, Theme } from './types/i18n';

function getInitialLang(): Lang {
  try {
    const saved = localStorage.getItem('caa-lang') || localStorage.getItem('lang');
    if (saved === 'en' || saved === 'zh') return saved;
  } catch {
    // Ignore storage access errors
  }
  return 'zh';
}

function getInitialTheme(): Theme {
  const attr = document.documentElement.getAttribute('data-theme');
  if (attr === 'light' || attr === 'dark') return attr;
  return 'dark';
}

export function App() {
  const [lang, setLang] = useState<Lang>(getInitialLang);
  const [theme, setTheme] = useState<Theme>(getInitialTheme);

  useEffect(() => {
    document.documentElement.lang = lang === 'zh' ? 'zh-CN' : 'en';
    document.title =
      lang === 'zh'
        ? 'Clinical AI Agent v2.2 — 循证治疗方案工作流与安全门槛'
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
    if (meta) {
      meta.setAttribute('content', theme === 'dark' ? '#080d0b' : '#f6f8f7');
    }
    try {
      localStorage.setItem('caa-theme', theme);
    } catch {
      // Ignore
    }
  }, [theme]);

  return (
    <div className="min-h-screen bg-[var(--bg)] text-[var(--fg)]">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[60] focus:rounded-lg focus:bg-[var(--accent)] focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-[var(--accent-ink)]"
      >
        {lang === 'zh' ? '跳至正文' : 'Skip to content'}
      </a>
      <Navbar
        lang={lang}
        theme={theme}
        onLangChange={setLang}
        onThemeToggle={() => setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'))}
      />
      <main id="main-content">
        <Hero lang={lang} />
        <RulesSection lang={lang} />
        <WorkflowSection lang={lang} />
        <GuidelinesSection lang={lang} />
        <WorkbenchSection lang={lang} />
        <SafetySection lang={lang} />
        <TemplatesSection lang={lang} />
      </main>
      <Footer lang={lang} />
    </div>
  );
}
export default App;
