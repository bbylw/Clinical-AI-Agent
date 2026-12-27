import { Calculator, CalendarClock, Lock, ShieldCheck, Thermometer } from 'lucide-react';
import type { Lang } from '../types/i18n';
import { AbsoluteEffectsTool } from './workbench/AbsoluteEffectsTool';
import { CriticalGatesTool } from './workbench/CriticalGatesTool';
import { SafeHarborTool } from './workbench/SafeHarborTool';
import { SickDayTool } from './workbench/SickDayTool';
import { SpecialtyReferenceTool } from './workbench/SpecialtyReferenceTool';

export type WorkbenchTabKey = 'gates' | 'effects' | 'sickday' | 'specialty' | 'privacy';

interface WorkbenchSectionProps {
  lang: Lang;
  activeTab: WorkbenchTabKey;
  onTabChange: (tab: WorkbenchTabKey) => void;
}

const TABS: Array<{
  key: WorkbenchTabKey;
  num: string;
  zh: string;
  en: string;
  icon: typeof ShieldCheck;
}> = [
  { key: 'gates', num: '01', zh: '关键安全闸门', en: 'Gate Barrier', icon: ShieldCheck },
  { key: 'effects', num: '02', zh: '绝对效应阵列', en: 'ARR / NNT Studio', icon: Calculator },
  { key: 'sickday', num: '03', zh: '可打印病日卡', en: 'Sick-Day Card', icon: Thermometer },
  {
    key: 'specialty',
    num: '04',
    zh: '围术期 / 森林图 / 获益期',
    en: 'Specialty Lab',
    icon: CalendarClock,
  },
  { key: 'privacy', num: '05', zh: '脱敏透视镜', en: 'Privacy Lens', icon: Lock },
];

export function WorkbenchSection({ lang, activeTab, onTabChange }: WorkbenchSectionProps) {
  return (
    <section id="workbench" className="hairline-t bg-[var(--paper-deep)]/55 py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="max-w-3xl">
          <span className="chapter-kicker">
            {lang === 'zh' ? 'Chapter IV · 交互式临床仪器台' : 'Chapter IV · Clinical Instruments'}
          </span>
          <h2 className="font-display mt-4 text-3xl font-medium tracking-[-0.02em] text-[var(--ink)] sm:text-5xl">
            {lang === 'zh' ? (
              <>
                把规范变成<span className="italic text-[var(--viridian)]">可操作、可打印</span>
                的桌面仪器
              </>
            ) : (
              <>
                Five tactile instruments built from{' '}
                <span className="italic text-[var(--viridian)]">v2.2.0 evidence</span>
              </>
            )}
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-[var(--ink-muted)] sm:text-base">
            {lang === 'zh'
              ? '全部在浏览器本地运行，零外部网络上传。用于合成示例演练、医患沟通草稿与起草核查。'
              : 'All five instruments execute 100% locally in your browser with zero data transmission.'}
          </p>
        </div>

        <div className="instrument-plate mt-10 overflow-hidden rounded-2xl">
          <div
            className="flex gap-1 overflow-x-auto border-b border-[var(--rule)] bg-[var(--folio-tint)] p-2 no-print"
            role="tablist"
            aria-label={lang === 'zh' ? '临床仪器' : 'Clinical instruments'}
          >
            {TABS.map((tab) => {
              const Icon = tab.icon;
              const isActive = activeTab === tab.key;
              return (
                <button
                  key={tab.key}
                  id={`wb-tab-${tab.key}`}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  aria-controls={`wb-panel-${tab.key}`}
                  onClick={() => onTabChange(tab.key)}
                  className={`inline-flex shrink-0 cursor-pointer items-center gap-2 rounded-xl px-4 py-2.5 text-xs font-semibold whitespace-nowrap transition-all sm:text-[13px] ${
                    isActive
                      ? 'bg-[var(--ink)] text-[var(--folio)] shadow-sm'
                      : 'text-[var(--ink-muted)] hover:bg-[var(--folio)] hover:text-[var(--ink)]'
                  }`}
                >
                  <span className="font-mono text-[10px] opacity-65">{tab.num}</span>
                  <Icon className="h-3.5 w-3.5 shrink-0" />
                  {lang === 'zh' ? tab.zh : tab.en}
                </button>
              );
            })}
          </div>

          <div
            key={activeTab}
            id={`wb-panel-${activeTab}`}
            role="tabpanel"
            aria-labelledby={`wb-tab-${activeTab}`}
            className="folio-enter p-5 sm:p-8"
          >
            {activeTab === 'gates' && <CriticalGatesTool lang={lang} />}
            {activeTab === 'effects' && <AbsoluteEffectsTool lang={lang} />}
            {activeTab === 'sickday' && <SickDayTool lang={lang} />}
            {activeTab === 'specialty' && <SpecialtyReferenceTool lang={lang} />}
            {activeTab === 'privacy' && <SafeHarborTool lang={lang} />}
          </div>
        </div>
      </div>
    </section>
  );
}
