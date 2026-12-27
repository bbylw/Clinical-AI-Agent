import onePageRaw from '../../treatment-plans/assets/one_page_treatment_plan.md?raw';
import standardPlanRaw from '../../treatment-plans/assets/standard_treatment_plan.md?raw';
import qualityChecklistRaw from '../../treatment-plans/assets/quality_checklist.md?raw';
import skillRaw from '../../treatment-plans/SKILL.md?raw';
import skillReadmeRaw from '../../treatment-plans/README.md?raw';
import baselineRaw from '../../treatment-plans/references/clinical_guidelines_baseline.md?raw';
import interventionRaw from '../../treatment-plans/references/intervention_guidelines.md?raw';
import specialtyRaw from '../../treatment-plans/references/specialty_specific_guidelines.md?raw';
import goalsRaw from '../../treatment-plans/references/goal_setting_frameworks.md?raw';
import regulatoryRaw from '../../treatment-plans/references/regulatory_compliance.md?raw';
import type { BiText } from '../types/i18n';

export interface SkillDocument {
  id: string;
  path: string;
  category: 'asset' | 'core' | 'reference';
  title: BiText;
  description: BiText;
  content: string;
  defaultOpen?: boolean;
}

export const SKILL_DOCUMENTS: SkillDocument[] = [
  {
    id: 'one-page',
    path: 'treatment-plans/assets/one_page_treatment_plan.md',
    category: 'asset',
    title: {
      zh: '单页治疗方案模板（默认首选）',
      en: 'One-Page Treatment Plan (Default)',
    },
    description: {
      zh: '简洁可核验的临床卡片模板：风险、缺失输入、目标、方案、共同决策、安全与病日、监测阈值及求助红线。',
      en: 'Compact, verifiable clinical card: risk, missing inputs, goals, plan, shared decision, sick days, monitoring thresholds, and red flags.',
    },
    content: onePageRaw,
    defaultOpen: true,
  },
  {
    id: 'standard',
    path: 'treatment-plans/assets/standard_treatment_plan.md',
    category: 'asset',
    title: {
      zh: '完整版治疗方案模板（3–4 页）',
      en: 'Standard Treatment Plan (3–4 Pages)',
    },
    description: {
      zh: '适用于多病共存、围手术期、康复、精神健康或多学科协作的复杂病例，包含执行摘要与药物核对表。',
      en: 'For multimorbidity, perioperative, rehabilitation, mental health, or team-based care with executive summary and med reconciliation.',
    },
    content: standardPlanRaw,
  },
  {
    id: 'checklist',
    path: 'treatment-plans/assets/quality_checklist.md',
    category: 'asset',
    title: {
      zh: '关键安全门槛清单',
      en: 'Critical Gates Checklist',
    },
    description: {
      zh: '以零容忍“关键安全门槛”取代百分比评分：任何一项未通过即不得交付。',
      en: 'Replaces percentage scoring with zero-tolerance critical gates: one failed gate blocks delivery.',
    },
    content: qualityChecklistRaw,
  },
  {
    id: 'skill',
    path: 'treatment-plans/SKILL.md',
    category: 'core',
    title: {
      zh: 'SKILL.md 核心规范（v2.2.0）',
      en: 'SKILL.md Core Spec (v2.2.0)',
    },
    description: {
      zh: '7 条安全与诚实规则、来源政策、7 步工作流、9 类致害误区与适用边界。',
      en: '7 rules for safe and honest plans, source policy, 7-step workflow, 9 harmful mistakes, and limits.',
    },
    content: skillRaw,
  },
  {
    id: 'readme',
    path: 'treatment-plans/README.md',
    category: 'core',
    title: {
      zh: 'Skill 说明与 v2.2 变更日志',
      en: 'Skill README & v2.2 Changelog',
    },
    description: {
      zh: 'treatment-plans v2.2 更新要点、文件索引与免责声明。',
      en: 'Key changes in v2.2, file index, and disclaimer.',
    },
    content: skillReadmeRaw,
  },
  {
    id: 'baseline',
    path: 'treatment-plans/references/clinical_guidelines_baseline.md',
    category: 'reference',
    title: {
      zh: '指南基线表（2026-12-27）',
      en: 'Guideline Baseline (2026-12-27)',
    },
    description: {
      zh: '10 大临床专科指南版本与核心目标值，标记 † 为待联网重新核查条目，含独立性警示。',
      en: '10 specialty domains with versions and targets, † unverified markers, and federal independence alert.',
    },
    content: baselineRaw,
  },
  {
    id: 'intervention',
    path: 'treatment-plans/references/intervention_guidelines.md',
    category: 'reference',
    title: {
      zh: '干预选择、用药审查与病日计划',
      en: 'Interventions, Med Review & Sick Days',
    },
    description: {
      zh: 'Core GRADE 证据确定性评估、全清单用药审查、病日用药暂停/不停规则、非药物处方与低价值医疗。',
      en: 'Core GRADE certainty, whole-list medication review, sick-day rules, non-drug dosing, and low-value care.',
    },
    content: interventionRaw,
  },
  {
    id: 'specialty',
    path: 'treatment-plans/references/specialty_specific_guidelines.md',
    category: 'reference',
    title: {
      zh: '专科方案（围术期/疼痛/精神/康复/多病）',
      en: 'Specialty Plans Reference',
    },
    description: {
      zh: 'AHA/ACC 2024 围手术期、NeuPSIG 2025 与 BMJ 2025 疼痛管理、CDC 2022 阿片类、精神健康、康复及多病共存。',
      en: 'Perioperative AHA/ACC 2024, NeuPSIG 2025 & BMJ 2025 pain, CDC 2022 opioids, mental health, rehab, and multimorbidity.',
    },
    content: specialtyRaw,
  },
  {
    id: 'goals',
    path: 'treatment-plans/references/goal_setting_frameworks.md',
    category: 'reference',
    title: {
      zh: '目标设定、共同决策与获益时间',
      en: 'Goals, Shared Decisions & Time-to-Benefit',
    },
    description: {
      zh: '以患者为核心的基线→目标格式、替代终点说明、ARR/NNT 计算公式及 Time-to-Benefit 参照表。',
      en: 'Baseline-to-target patient goals, surrogate framing, ARR/NNT formulas, and Time-to-Benefit evidence table.',
    },
    content: goalsRaw,
  },
  {
    id: 'regulatory',
    path: 'treatment-plans/references/regulatory_compliance.md',
    category: 'reference',
    title: {
      zh: '隐私与合规文档指南',
      en: 'Privacy & Documentation Guide',
    },
    description: {
      zh: 'HIPAA Safe Harbor 18 项去标识化（日期仅保留年份）与 2026 年全面生效的 42 CFR Part 2 新规。',
      en: 'HIPAA Safe Harbor 18 identifiers (year only) and 42 CFR Part 2 (2024 rule effective Feb 2026).',
    },
    content: regulatoryRaw,
  },
];
