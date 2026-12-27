import { useState } from 'react';
import { Calculator, CalendarClock, Lock, ShieldCheck, Thermometer } from 'lucide-react';
import type { Lang } from '../types/i18n';
import { AbsoluteEffectsTool } from './workbench/AbsoluteEffectsTool';
import { CriticalGatesTool } from './workbench/CriticalGatesTool';
import { SafeHarborTool } from './workbench/SafeHarborTool';
import { SickDayTool } from './workbench/SickDayTool';
import { SpecialtyReferenceTool } from './workbench/SpecialtyReferenceTool';

interface WorkbenchSectionProps {
  lang: Lang;
}

type ToolKey = 'gates' | 'effects' | 'sickday' | 'specialty' | 'privacy';

const TABS: Array<{ key: ToolKey; zh: string; en: string; icon: typeof ShieldCheck }> = [
  { key: 'gates', zh: '关键安全门槛', en: 'Critical Gates', icon: ShieldCheck },
  { key: 'effects', zh: 'ARR / NNT 计算器', en: 'Absolute Effects', icon: Calculator },
  { key: 'sickday', zh: '病日用药卡', en: 'Sick-Day Card', icon: Thermometer },
  { key: 'specialty', zh: '围术期 / 疼痛 / 获益时间', en: 'Specialty & TTB', icon: CalendarClock },
  { key: 'privacy', zh: 'Safe Harbor 自检', en: 'Safe Harbor', icon: Lock },
];

export function WorkbenchSection({ lang }: WorkbenchSectionProps) {
  const [active, setActive] = useState<ToolKey>('gates');

  return (
    <section id="workbench" className="hairline-t bg-[var(--bg-subtle)] py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="max-w-2xl">
          <p className="font-mono text-xs font-medium uppercase tracking-wider text-[var(--accent)]">
            {lang === 'zh' ? '04 · 交互式临床工作台' : '04 · Interactive Workbench'}
          </p>
          <h2 className="mt-3 text-3xl font-bold tracking-tight text-[var(--fg)] sm:text-4xl">
            {lang === 'zh'
              ? '纯浏览器端运行，直接落地 v2.2.0 规范'
              : 'Client-side tools built directly from v2.2.0'}
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-[var(--muted)] sm:text-base">
            {lang === 'zh'
              ? '所有计算与文本检查均在您的浏览器本地完成，不发送任何数据。仅用于合成示例演练与起草辅助，不替代临床判断或隐私审核。'
              : 'Every calculator and scanner runs locally in your browser with zero network calls. Intended for synthetic examples and drafting support only.'}
          </p>
        </div>

        <div className="surface-panel mt-10 overflow-hidden rounded-2xl">
          <div
            className="flex gap-1 overflow-x-auto border-b border-[var(--border)] bg-[var(--bg-subtle)] p-2"
            role="tablist"
            aria-label={lang === 'zh' ? '交互式工具' : 'Interactive tools'}
          >
            {TABS.map((tab) => {
              const Icon = tab.icon;
              const isActive = active === tab.key;
              return (
                <button
                  key={tab.key}
                  id={`wb-tab-${tab.key}`}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  aria-controls={`wb-panel-${tab.key}`}
                  onClick={() => setActive(tab.key)}
                  className={`inline-flex shrink-0 cursor-pointer items-center gap-2 rounded-lg px-3.5 py-2.5 text-xs font-semibold whitespace-nowrap transition-colors sm:text-[13px] ${
                    isActive
                      ? 'bg-[var(--surface)] text-[var(--accent)] shadow-sm ring-1 ring-[var(--border-strong)]'
                      : 'text-[var(--muted)] hover:bg-[var(--surface)]/50 hover:text-[var(--fg)]'
                  }`}
                >
                  <Icon className="h-4 w-4 shrink-0" />
                  {lang === 'zh' ? tab.zh : tab.en}
                </button>
              );
            })}
          </div>

          <div
            id={`wb-panel-${active}`}
            role="tabpanel"
            aria-labelledby={`wb-tab-${active}`}
            className="p-5 sm:p-8"
          >
            {active === 'gates' && <CriticalGatesTool lang={lang} />}
            {active === 'effects' && <AbsoluteEffectsTool lang={lang} />}
            {active === 'sickday' && <SickDayTool lang={lang} />}
            {active === 'specialty' && <SpecialtyReferenceTool lang={lang} />}
            {active === 'privacy' && <SafeHarborTool lang={lang} />}
          </div>
        </div>
      </div>
    </section>
  );
}
