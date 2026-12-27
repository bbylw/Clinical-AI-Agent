import type { BiText } from '../types/i18n';

export interface RuleContrastExample {
  num: string;
  avoid: BiText;
  prefer: BiText;
}

export const RULE_CONTRASTS: RuleContrastExample[] = [
  {
    num: '01',
    avoid: {
      zh: '假设 eGFR 正常并直接开具全剂量二甲双胍。',
      en: 'Assume normal eGFR and prescribe full-dose metformin.',
    },
    prefer: {
      zh: 'Missing inputs 列入 eGFR；写“若 eGFR ≥30 则…；若 <30 则停用/禁用”。',
      en: 'List eGFR under Missing inputs: “if eGFR ≥30, …; if <30, avoid/stop.”',
    },
  },
  {
    num: '02',
    avoid: {
      zh: '将 ACC/AHA Class 1 擅自改写为“GRADE 强推荐，高质量证据”。',
      en: 'Convert ACC/AHA Class 1 into “GRADE Strong, High certainty.”',
    },
    prefer: {
      zh: '照录原文“ACC/AHA 2026: Class 1”；无分级则标 provisional (my appraisal)。',
      en: 'Quote verbatim “ACC/AHA 2026: Class 1”; else label provisional (my appraisal).',
    },
  },
  {
    num: '03',
    avoid: {
      zh: '仅写“该药可显著降低 25% 相对风险”。',
      en: 'Write only “reduces relative risk by 25%.”',
    },
    prefer: {
      zh: '写明“5 年内每 1,000 人中由 100 例降至 75 例（ARR 25，NNT 40）”。',
      en: 'State “over 5 yr, 100 → 75 per 1,000 (ARR 25, NNT 40) with 95% CI.”',
    },
  },
  {
    num: '04',
    avoid: {
      zh: '目标写“把 HbA1c 降到 <7%”。',
      en: 'Goal: “Get HbA1c below 7%.”',
    },
    prefer: {
      zh: '写“HbA1c <7%（替代指标；主要对应眼、肾与神经微血管并发症）”。',
      en: '“HbA1c <7% (surrogate for eye, kidney & nerve outcomes).”',
    },
  },
  {
    num: '05',
    avoid: {
      zh: '用 PCE 风险分直接套用 PREVENT-CVD 的 7.5% 降压阈值。',
      en: 'Apply PREVENT-CVD 7.5% BP threshold to a PCE risk score.',
    },
    prefer: {
      zh: '降压阈值仅配 PREVENT-CVD；血脂阈值仅配 PREVENT-ASCVD。',
      en: 'Pair BP threshold with PREVENT-CVD; lipids with PREVENT-ASCVD only.',
    },
  },
  {
    num: '06',
    avoid: {
      zh: '为预期寿命 1–2 年的衰弱老人常规新增 10 年获益期筛查。',
      en: 'Add 10-year-benefit screening for a frail elder with 1–2 yr life expectancy.',
    },
    prefer: {
      zh: '对比 Time-to-Benefit，优先讨论减处方、观察等待或简化方案。',
      en: 'Compare time-to-benefit; discuss deprescribing or watchful waiting.',
    },
  },
  {
    num: '07',
    avoid: {
      zh: '同时照抄骨关节炎指南开 NSAID 与 CKD/心衰指南禁 NSAID。',
      en: 'Copy NSAID from OA guideline alongside CKD/HF contraindication.',
    },
    prefer: {
      zh: '在方案内裁决冲突目标：“优先护肾与防心衰失代偿，避用口服 NSAID”。',
      en: 'Resolve explicitly: “kidney/HF protection wins—avoid oral NSAID.”',
    },
  },
];

export interface CalendarMonthItem {
  monthIndex: number; // 0-11
  shortLabel: string;
  org: string;
  note: BiText;
  colorVar: string;
}

export const CALENDAR_ANCHORS: CalendarMonthItem[] = [
  {
    monthIndex: 4,
    shortLabel: 'MAY',
    org: 'GINA',
    note: { zh: '哮喘全球倡议年度更新', en: 'Annual asthma update' },
    colorVar: 'var(--viridian)',
  },
  {
    monthIndex: 7,
    shortLabel: 'AUG',
    org: 'ESC',
    note: { zh: '欧洲心脏病学会（8 月下旬）', en: 'European cardiology (late Aug)' },
    colorVar: 'var(--slate)',
  },
  {
    monthIndex: 10,
    shortLabel: 'NOV',
    org: 'GOLD',
    note: { zh: 'COPD 指南（标注次年）', en: 'COPD report (dated next year)' },
    colorVar: 'var(--ochre)',
  },
  {
    monthIndex: 11,
    shortLabel: 'DEC',
    org: 'ADA',
    note: { zh: '糖尿病标准（标注次年）', en: 'Diabetes Standards (dated next year)' },
    colorVar: 'var(--vermilion)',
  },
];

export interface PeriopTimelineTrack {
  label: BiText;
  /** Offset in days relative to surgery day (0). -5 = 5 days prior, 1 = post-op */
  segments: Array<{
    from: number; // -5..1
    to: number; // -4..2
    state: 'continue' | 'hold' | 'caution' | 'never';
  }>;
  note: BiText;
}

export const PERIOP_TIMELINE_TRACKS: PeriopTimelineTrack[] = [
  {
    label: { zh: '长期 β 阻滞剂', en: 'Long-term β-blocker' },
    segments: [{ from: -5, to: 2, state: 'continue' }],
    note: { zh: '全程继续 (Class 1)', en: 'Continue throughout (Class 1)' },
  },
  {
    label: { zh: '新启 β 阻滞剂', en: 'New β-blocker' },
    segments: [{ from: 0, to: 1, state: 'never' }],
    note: { zh: '手术当日严禁新启 (3: Harm)', en: 'Never start Day 0 (3: Harm)' },
  },
  {
    label: { zh: '华法林 (†)', en: 'Warfarin (†)' },
    segments: [
      { from: -5, to: 1, state: 'hold' },
      { from: 1, to: 2, state: 'caution' },
    ],
    note: { zh: '通常术前停 5 天，多数不桥接', en: 'Hold ~5d; no bridging for most' },
  },
  {
    label: { zh: 'SGLT2 抑制剂', en: 'SGLT2 inhibitor' },
    segments: [
      { from: -5, to: -3, state: 'continue' },
      { from: -3, to: 1, state: 'hold' },
      { from: 1, to: 2, state: 'caution' },
    ],
    note: { zh: '停 3 天（ertugliflozin 停 4 天）', en: 'Hold 3d (4d ertugliflozin); UK 2025: 1d' },
  },
  {
    label: { zh: 'DOAC（高出血风险 †）', en: 'DOAC (high bleed †)' },
    segments: [
      { from: -5, to: -2, state: 'continue' },
      { from: -2, to: 1, state: 'hold' },
      { from: 1, to: 2, state: 'caution' },
    ],
    note: { zh: '低/中风险停 1 天，高风险停 2 天', en: 'Hold 1d (low/mod) or 2d (high)' },
  },
  {
    label: { zh: 'ACEi/ARB（高血压）', en: 'ACEi/ARB (HTN)' },
    segments: [
      { from: -5, to: -1, state: 'continue' },
      { from: -1, to: 1, state: 'caution' },
      { from: 1, to: 2, state: 'continue' },
    ],
    note: { zh: '部分患者术前 24h 可停（心衰合理继续）', en: 'May hold 24h (HFrEF: continue 2a)' },
  },
  {
    label: { zh: '二甲双胍 (†)', en: 'Metformin (†)' },
    segments: [
      { from: -5, to: 0, state: 'continue' },
      { from: 0, to: 1, state: 'hold' },
      { from: 1, to: 2, state: 'caution' },
    ],
    note: { zh: '手术当日停，进食且肾稳后重启', en: 'Hold Day 0; restart when eating & stable' },
  },
  {
    label: { zh: '基础胰岛素 (T1D)', en: 'Basal insulin (T1D)' },
    segments: [{ from: -5, to: 2, state: 'continue' }],
    note: { zh: '绝不停用（按 ADA 2027 酌情减量）', en: 'Never stop in T1D (adjust dose)' },
  },
];
