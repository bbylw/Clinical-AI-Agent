import type { BiText } from '../types/i18n';

export interface SafetyRule {
  num: string;
  title: BiText;
  detail: BiText;
}

export const SAFETY_RULES: SafetyRule[] = [
  {
    num: '01',
    title: { zh: '绝不编造患者事实', en: 'Never invent a patient fact' },
    detail: {
      zh: '缺失的 eGFR、体重、过敏史、妊娠状态或现用药统一列入“Missing inputs”；依赖缺失项的医嘱写成条件式：“若 eGFR ≥30…；若更低…”。',
      en: 'Missing eGFR, weight, allergies, pregnancy status, or current medicines go under “Missing inputs”, with dependent orders written conditionally.',
    },
  },
  {
    num: '02',
    title: { zh: '只引用分级，不创造或换算', en: 'Report ratings; do not create them' },
    detail: {
      zh: '照录来源体系原文：ACC/AHA 或 ESC 的 Class/Level、ADA A/B/C/E、USPSTF 分级或 GRADE。严禁跨体系换算（“Class 1”≠“强推荐，高质量”）；无发表分级则标注“未见发表分级”或 provisional（个人评估）。',
      en: 'Quote ACC/AHA/ESC Class & Level, ADA A/B/C/E, USPSTF grade, or GRADE verbatim. Never convert across systems; label own appraisals “provisional (my appraisal)”.',
    },
  },
  {
    num: '03',
    title: { zh: '关键抉择给出绝对效应', en: 'Give absolute effects for real choices' },
    detail: {
      zh: '明确基线风险、时间窗、对照以及每 1,000 人事件数或 NNT/NNH（含 95% CI）；数据不可得时直接声明，而非暗自估算。',
      en: 'State baseline risk, timeframe, comparator, and events per 1,000 or NNT/NNH with 95% CI. If unavailable, state it explicitly rather than estimating silently.',
    },
  },
  {
    num: '04',
    title: { zh: '面向患者真正感知的结局', en: 'Treat outcomes that patients notice' },
    detail: {
      zh: 'HbA1c、LDL-C、骨密度等替代指标必须显式标注，并写出它们对应的临床终点（微血管并发症、心梗/卒中、骨折）。',
      en: 'Label surrogate targets (HbA1c, LDL-C, bone density) explicitly and name the patient-important outcome each stands for.',
    },
  },
  {
    num: '05',
    title: { zh: '阈值必须绑定对应计算器', en: 'Use a threshold only with its own calculator' },
    detail: {
      zh: 'PREVENT-CVD、PREVENT-ASCVD、PCE 与 SCORE2 对同一位患者会给出不同数值，不可混用阈值。',
      en: 'PREVENT-CVD, PREVENT-ASCVD, PCE, and SCORE2 produce different numbers for the same person; never mix thresholds.',
    },
  },
  {
    num: '06',
    title: { zh: '权衡获益时间与治疗负担', en: 'Check benefit against time and burden' },
    detail: {
      zh: '比较 Time-to-Benefit 与预期寿命，认真考虑“做减法”：观察等待、简化方案或停用无效药物。',
      en: 'Compare time-to-benefit with life expectancy and consider doing less: watchful waiting, a simpler regimen, or stopping a drug.',
    },
  },
  {
    num: '07',
    title: {
      zh: '在方案内显式化解指南冲突',
      en: 'Resolve conflicts between guidelines in the plan',
    },
    detail: {
      zh: '单病指南在多病共存时会彼此冲突。写明当前患者哪个目标优先及原因；当主要指南意见不一时如实说明。',
      en: 'Single-disease guidelines collide in multimorbidity. State which goal wins for this patient and why; disclose guideline disagreements.',
    },
  },
];

export const SOURCE_POLICY = {
  allowed: {
    zh: '仅采用国际指南、系统综述、同行评审试验及 FDA/EMA/MHRA 数据（含汇入中国试验的国际指南/综述）。排除中国来源的指南、期刊、监管与注册资料（所有者政策）；如遇证据空白，如实写明“按本技能来源政策未检索到符合条件的国际证据”，而非声称“无证据”。',
    en: 'International guidelines, systematic reviews, peer-reviewed trials, and FDA/EMA/MHRA data (including international reviews pooling China trials). Excludes guidelines, journals, regulators, and registries of Chinese origin (owner policy). If a gap results, state “no eligible international evidence found under this skill’s source policy”.',
  },
  excludedModalities: {
    zh: '不作为治疗推荐（所有者政策）：中草药方剂、针灸、拔罐、艾灸、顺势疗法、排毒/自然疗法、半脱位整脊、能量疗法，以及缺乏确证适应证或缺乏记录的补充剂。但仍须记录患者正在使用的项目，以排查药物相互作用或延误治疗风险。',
    en: 'Excluded as treatments (owner policy): herbal formulas, acupuncture, cupping, moxibustion, homeopathy, detox/naturopathic regimens, subluxation-based chiropractic, energy healing, and supplements without proven indication or deficiency. Still record patient use to screen interactions and delays in care.',
  },
};

export interface WorkflowStep {
  num: string;
  id: string;
  title: BiText;
  summary: BiText;
  checks: BiText[];
  output: BiText;
  refFile: string;
}

export const WORKFLOW_STEPS: WorkflowStep[] = [
  {
    num: '01',
    id: 'emergency',
    title: { zh: '急危重症筛查', en: 'Check for an Emergency' },
    summary: {
      zh: '第一时间排查急性冠脉综合征、卒中、脓毒症、重度低氧、过敏性休克、大出血、酮症酸中毒、过量、活跃自杀意图、马尾综合征与产科急症。',
      en: 'Screen for ACS, stroke, sepsis, severe hypoxia, anaphylaxis, major bleeding, ketoacidosis, overdose, active suicidal intent, cauda equina, and obstetric emergencies.',
    },
    checks: [
      {
        zh: '发现或高度怀疑急症时，在方案首行直接写明急救行动',
        en: 'Open with the emergency action whenever present or plausible',
      },
      {
        zh: '使用本地化急救电话占位符，如 [当地急救电话，如 120 / 911 / 999]',
        en: 'Use localized emergency numbers (120 / 911 / 999)',
      },
      {
        zh: '患者稳定前暂缓制定常规慢病管理计划',
        en: 'Defer routine planning until the patient is stabilized',
      },
    ],
    output: {
      zh: '红旗筛查结论或置顶急救指令',
      en: 'Red-flag clearance or top-line emergency action',
    },
    refFile: 'treatment-plans/SKILL.md',
  },
  {
    num: '02',
    id: 'collect',
    title: { zh: '采集病例并确定读者', en: 'Collect the Case' },
    summary: {
      zh: '记录诊断、年龄、性别、妊娠/哺乳、生命体征、肝肾功能、关键化验、现用药（含非处方与补剂）、过敏史及反应、衰弱与功能、费用可及性及患者诉求。',
      en: 'Record diagnoses, demographics, pregnancy/lactation, vitals, renal/hepatic labs, all meds (incl. OTC/supplements), allergies w/ reactions, frailty, access/cost, and patient priorities.',
    },
    checks: [
      {
        zh: '最多追问 3 个真正会改变方案的关键缺失问题',
        en: 'Ask at most 3 questions that would change the plan',
      },
      {
        zh: '即使信息不全，也先交付条件式草稿而非拒绝输出',
        en: 'Still deliver a conditional draft when inputs are missing',
      },
      {
        zh: '区分受众：面向医生写待审医嘱；面向患者/家属用平实语言，处方调整表达为“带给医生讨论的问题”',
        en: 'Clinician copy = orders for review; patient copy = plain-language draft framing prescription changes as questions to raise',
      },
    ],
    output: {
      zh: '结构化病例表 + Missing inputs 清单',
      en: 'Structured case table + Missing inputs list',
    },
    refFile: 'treatment-plans/SKILL.md',
  },
  {
    num: '03',
    id: 'verify',
    title: { zh: '联网实时核验', en: 'Verify Live' },
    summary: {
      zh: '先查 clinical_guidelines_baseline.md 定位搜索目标，再打开权威指南/药品说明书原文，确认每一个阈值、剂量、禁忌与黑框警告。',
      en: 'Locate rows in clinical_guidelines_baseline.md (discovery only, not citable), then open the original guideline or label to confirm every threshold, dose, and boxed warning.',
    },
    checks: [
      {
        zh: '搜索摘要（snippet）不足以作为引用依据，必须打开原文',
        en: 'A search snippet is not enough—open the original source',
      },
      {
        zh: '核对当前患者是否与指南背后的研究人群相匹配',
        en: 'Check whether the patient resembles the guideline’s target population',
      },
      {
        zh: '标注一次核验日期与来源链接；未能核实者旁注“not verified live”',
        en: 'Link each major source with check date; mark unconfirmed claims “not verified live”',
      },
    ],
    output: {
      zh: '已核验来源列表与核查日期（共享副本脱敏）',
      en: 'Verified source links & check date',
    },
    refFile: 'treatment-plans/references/clinical_guidelines_baseline.md',
  },
  {
    num: '04',
    id: 'goals',
    title: { zh: '风险评估与目标设定', en: 'Set Risk and Goals' },
    summary: {
      zh: '声明所用工具、输入与结果；若缺任何输入则不输出分数。随后设定 3–5 个基线→目标，至少 1 个用患者自己的话表述。',
      en: 'Name the calculator, inputs, and result (never print a score if an input is missing). Set 3–5 baseline → target goals, at least one in the patient’s own terms.',
    },
    checks: [
      {
        zh: '明确替代指标（如 HbA1c、LDL-C）对应的真实临床结局',
        en: 'Pair surrogate lab targets with the outcomes they represent',
      },
      {
        zh: '结合预期寿命对比获益时间（Time-to-Benefit）',
        en: 'Weigh time-to-benefit against estimated life expectancy',
      },
      {
        zh: '若达标与否不会改变治疗方案，则删掉该目标',
        en: 'Drop any goal whose failure would not change the plan',
      },
    ],
    output: { zh: '3–5 项可衡量目标与优先级裁决', en: '3–5 measurable goals & priority rulings' },
    refFile: 'treatment-plans/references/goal_setting_frameworks.md',
  },
  {
    num: '05',
    id: 'interventions',
    title: { zh: '选择干预与全清单审药', en: 'Choose Interventions' },
    summary: {
      zh: '对每个问题对比包括“暂不加药”在内的可行选项并说明理由；对新旧全部用药（含 OTC 与补剂）执行系统审查。',
      en: 'Compare realistic options (including no new treatment), explain the choice, and run a whole-list medication review over old and new medicines.',
    },
    checks: [
      {
        zh: '“强推荐”仅用于几乎所有知情患者都会接受的抉择；其余展示获益/危害并记录偏好',
        en: 'Reserve “strong” for consensus choices; show trade-offs for preference-sensitive options',
      },
      {
        zh: '有证据支持时优先一药兼顾多病及单片复方制剂',
        en: 'Prefer multi-indication agents and single-pill combinations when supported',
      },
      {
        zh: '给出剂量、途径、频次、滴定、复查/停药日期及起效时间',
        en: 'Specify dose, route, frequency, titration, stop/review date & time to effect',
      },
    ],
    output: {
      zh: '药物/非药物方案与共同决策对照表',
      en: 'Drug/non-drug plan & shared-decision comparison',
    },
    refFile: 'treatment-plans/references/intervention_guidelines.md',
  },
  {
    num: '06',
    id: 'monitoring',
    title: { zh: '监测与病日随访计划', en: 'Plan Monitoring & Follow-Up' },
    summary: {
      zh: '为每项积极治疗分别设定“获益监测”与“危害监测”：指标、时机、越界阈值、处理动作与责任人。',
      en: 'Pair every active treatment with both a benefit check and a harm check: parameter, timing, threshold, action, and owner.',
    },
    checks: [
      {
        zh: '适用时补充具名书面“病日用药计划”（暂停/绝不停/复启日期）',
        en: 'Add a named written sick-day plan where applicable',
      },
      {
        zh: '明确个体化急诊红旗与当日联系诊所的阈值',
        en: 'Include patient-specific red flags and same-day clinic thresholds',
      },
      {
        zh: '预设未达标时的下一步（依从性/诊断复核→替代方案→转诊）',
        en: 'Define next steps if goals are not met',
      },
    ],
    output: {
      zh: '监测阈值表 + 随访节点 + 病日卡',
      en: 'Monitoring table + visits + sick-day card',
    },
    refFile: 'treatment-plans/references/specialty_specific_guidelines.md',
  },
  {
    num: '07',
    id: 'check',
    title: { zh: '成稿与关键安全门槛', en: 'Write and Check' },
    summary: {
      zh: '默认用单页模板；多病共存、围术期、康复、精神健康或团队协作选用 3–4 页完整版。交付前逐项核验关键安全门槛。',
      en: 'Default to the 1-page card; use the 3–4 page standard plan for complex cases. Run all critical gates before delivery.',
    },
    checks: [
      {
        zh: '无百分比评分：任意 1 项关键门槛未通过即须修复或在文首声明缺口',
        en: 'No percentage score: fix any failed gate or state the gap at the top',
      },
      {
        zh: '离开诊疗团队的共享副本须执行 HIPAA Safe Harbor（日期仅留年份）',
        en: 'De-identify shared copies (year only; >89 written “90 or older”)',
      },
      {
        zh: '删除所有空白行与未替换占位符',
        en: 'Delete empty rows and unresolved bracketed placeholders',
      },
    ],
    output: {
      zh: '可直接入病历的 Markdown 草案',
      en: 'Chart-ready Markdown draft for clinician review',
    },
    refFile: 'treatment-plans/assets/quality_checklist.md',
  },
];

export interface CriticalGateItem {
  id: string;
  label: BiText;
  hint: BiText;
}

export const UNIVERSAL_GATES: CriticalGateItem[] = [
  {
    id: 'emergency',
    label: { zh: '1. 急危重症筛查', en: '1. Emergency' },
    hint: {
      zh: '已核查红旗症状，急救行动置于首行',
      en: 'Red flags checked; emergency action comes first',
    },
  },
  {
    id: 'no-invented',
    label: { zh: '2. 绝不编造事实', en: '2. No invented facts' },
    hint: {
      zh: '所有患者数值源自输入，缺失项列明并写为条件医嘱',
      en: 'Every value user-supplied; missing inputs listed conditionally',
    },
  },
  {
    id: 'doses',
    label: { zh: '3. 剂量与阈值核验', en: '3. Doses' },
    hint: {
      zh: '新/调剂量及阈值匹配已打开的原文或标 not verified live',
      en: 'Matches opened current label/guideline or marked “not verified live”',
    },
  },
  {
    id: 'contraindications',
    label: { zh: '4. 禁忌证与黑框警告', en: '4. Contraindications' },
    hint: {
      zh: '已逐药排查过敏、肝肾功能、妊娠/哺乳与黑框警告',
      en: 'Allergies, renal/hepatic function, pregnancy/lactation & boxed warnings checked',
    },
  },
  {
    id: 'interactions',
    label: { zh: '5. 全清单相互作用', en: '5. Interactions' },
    hint: {
      zh: '涵盖处方药、非处方药（OTC）与补充剂',
      en: 'Whole list checked incl. OTC products and supplements',
    },
  },
  {
    id: 'stopping',
    label: { zh: '6. 安全停药与关键不停药', en: '6. Stopping' },
    hint: {
      zh: '需渐减药物不骤停；T1D 基础胰岛素/长期 β 阻滞剂/激素不暂停',
      en: 'No abrupt taper; no essential drug paused',
    },
  },
  {
    id: 'ratings',
    label: { zh: '7. 证据等级原样引用', en: '7. Ratings' },
    hint: {
      zh: '照录来源分级体系或标注 provisional (my appraisal)',
      en: 'Quoted in source system or labelled “provisional (my appraisal)”',
    },
  },
  {
    id: 'monitoring',
    label: { zh: '8. 双向监测与阈值', en: '8. Monitoring' },
    hint: {
      zh: '每项积极治疗均含获益+危害指标、阈值、动作及责任人',
      en: 'Benefit & harm check with threshold, action, and owner',
    },
  },
  {
    id: 'conflicts',
    label: { zh: '9. 内部与跨病种冲突', en: '9. Conflicts' },
    hint: {
      zh: '医嘱无自相矛盾；一病治疗不无故损害另一病',
      en: 'No contradictory orders or unexplained cross-condition harm',
    },
  },
  {
    id: 'privacy',
    label: { zh: '10. 共享隐私去标识化', en: '10. Privacy' },
    hint: {
      zh: '对外共享副本已去标识化（日期仅留年份）',
      en: 'Shared copies de-identified per regulatory_compliance.md',
    },
  },
];

export type PlanTypeKey =
  | 'perioperative'
  | 'opioid'
  | 'mental-health'
  | 'pregnancy'
  | 'older-adult'
  | 'child'
  | 'oncology';

export interface PlanTypeGate extends CriticalGateItem {
  type: PlanTypeKey;
  typeLabel: BiText;
}

export const PLAN_TYPE_GATES: PlanTypeGate[] = [
  {
    id: 'pt-perioperative',
    type: 'perioperative',
    typeLabel: { zh: '围手术期', en: 'Perioperative' },
    label: { zh: '围术期用药逐项处置', en: 'Perioperative medication holds' },
    hint: {
      zh: '抗凝、抗血小板、胰岛素、SGLT2i、GLP-1 RA、RAASi、β 阻滞剂与激素均有继续/暂停/复启说明；严禁手术当日新启 β 阻滞剂。',
      en: 'Continue/hold/restart stated for each drug class; never start a beta-blocker on the day of surgery.',
    },
  },
  {
    id: 'pt-opioid',
    type: 'opioid',
    typeLabel: { zh: '阿片类用药', en: 'Opioid' },
    label: { zh: '阿片安全与纳洛酮', en: 'Opioid safety & naloxone' },
    hint: {
      zh: '写明功能获益、提供纳洛酮、排查苯二氮卓联用；除非即将过量否则不快速减量。',
      en: 'Functional benefit stated, naloxone offered, benzodiazepines checked, no rapid taper unless overdose imminent.',
    },
  },
  {
    id: 'pt-mental-health',
    type: 'mental-health',
    typeLabel: { zh: '精神健康', en: 'Mental Health' },
    label: { zh: '自杀询问与双相排查', en: 'Suicide inquiry & bipolar screen' },
    hint: {
      zh: '已直接询问自杀意念或标记“to ask”；安全计划个体化；不用风险分决定照护；开抗抑郁药前已排查双相障碍。',
      en: 'Direct suicide inquiry/flagged “to ask”; individualized safety plan; no risk-score triage; bipolar considered pre-antidepressant.',
    },
  },
  {
    id: 'pt-pregnancy',
    type: 'pregnancy',
    typeLabel: { zh: '妊娠/育龄期', en: 'Pregnancy Potential' },
    label: { zh: '致畸药物专科切换', en: 'Teratogenic drug transition' },
    hint: {
      zh: '致畸药物须由专科医生主导切换而非骤停，过渡期明确避孕措施。',
      en: 'Teratogenic drugs addressed via specialist-led switch, not abrupt stop.',
    },
  },
  {
    id: 'pt-older-adult',
    type: 'older-adult',
    typeLabel: { zh: '≥65 岁/衰弱', en: 'Age ≥65 / Frailty' },
    label: { zh: '老年多维度与减处方审查', en: 'Geriatric & deprescribing review' },
    hint: {
      zh: '已评估跌倒、认知、抗胆碱能负荷、获益时间（Time-to-Benefit）与可停用药物。',
      en: 'Falls, cognition, anticholinergic load, time-to-benefit, and drugs to stop reviewed.',
    },
  },
  {
    id: 'pt-child',
    type: 'child',
    typeLabel: { zh: '儿童', en: 'Child' },
    label: { zh: '儿童体重剂量与极量', en: 'Pediatric weight-based dosing' },
    hint: {
      zh: '按体重计算并注明最大剂量、年龄对应说明书及照护者说明。',
      en: 'Weight-based dose with maximum, age-specific label, and caregiver instructions.',
    },
  },
  {
    id: 'pt-oncology',
    type: 'oncology',
    typeLabel: { zh: '肿瘤', en: 'Oncology' },
    label: { zh: '肿瘤团队方案与毒性预案', en: 'Oncology protocol & toxicity' },
    hint: {
      zh: '方案与剂量来自肿瘤团队或当前指南；涵盖粒缺伴发热与免疫相关毒性应对。',
      en: 'Regimen/doses from oncology team; covers febrile neutropenia and irAEs where relevant.',
    },
  },
];

export const QUALITY_POINTS: BiText[] = [
  {
    zh: '至少包含 1 个患者亲口提出或能够认同的目标',
    en: 'Goals include at least one named or recognized by the patient',
  },
  {
    zh: '偏好敏感决策展示绝对获益与危害，并含“不改变”选项',
    en: 'Preference-sensitive choices show absolute benefits/harms incl. no change',
  },
  {
    zh: '预防性治疗符合预期寿命与治疗负担',
    en: 'Preventive treatments fit life expectancy and burden',
  },
  {
    zh: '影响方案的主要指南分歧已明确写出',
    en: 'Disagreements between major guidelines stated where plan-changing',
  },
  {
    zh: '读者 30 秒内找到核心行动，无重复叙述',
    en: 'Top actions scannable in 30 seconds with zero repetition',
  },
  {
    zh: '未遗留任何方括号占位符',
    en: 'No bracketed placeholder left unresolved',
  },
];

export type SickDayAction = 'pause' | 'never-stop' | 'call-first' | 'conditional-hold' | 'stop';

export interface SickDayRule {
  id: string;
  drug: BiText;
  action: SickDayAction;
  hfOverride?: boolean;
  t1dCritical?: boolean;
  guidance: BiText;
}

export const SICK_DAY_RULES: SickDayRule[] = [
  {
    id: 'sglt2i',
    drug: { zh: 'SGLT2 抑制剂', en: 'SGLT2 inhibitor' },
    action: 'pause',
    guidance: {
      zh: '暂停。血糖正常仍可能发生酮症酸中毒（euDKA）：不适时测酮体，若恶心/腹痛/呼吸急促立即急诊。',
      en: 'Pause. Ketoacidosis can occur with normal glucose: check ketones if unwell; urgent care for nausea, abdominal pain, or fast breathing.',
    },
  },
  {
    id: 'metformin',
    drug: { zh: '二甲双胍', en: 'Metformin' },
    action: 'pause',
    guidance: {
      zh: '暂停，待恢复正常进食饮水 24–48 小时后重启。',
      en: 'Pause; restart 24–48 hours after eating and drinking normally.',
    },
  },
  {
    id: 'raas',
    drug: { zh: 'ACEi / ARB / ARNI / MRA', en: 'ACEi / ARB / ARNI / MRA' },
    action: 'conditional-hold',
    hfOverride: true,
    guidance: {
      zh: '仅在明显体液丢失或低血压时暂停。心衰患者务必先致电诊所，勿自行停药。',
      en: 'Pause only with real volume loss or low BP. In heart failure, call the clinic first.',
    },
  },
  {
    id: 'diuretic',
    drug: { zh: '利尿剂', en: 'Diuretic' },
    action: 'conditional-hold',
    hfOverride: true,
    guidance: {
      zh: '仅在明显体液丢失时暂停。心衰患者必须先致电诊所，自行停药可诱发失代偿。',
      en: 'Pause only with real volume loss. In heart failure, call the clinic first; stopping can cause decompensation.',
    },
  },
  {
    id: 'nsaid',
    drug: { zh: 'NSAID 镇痛药', en: 'NSAID' },
    action: 'stop',
    guidance: {
      zh: '停用。急性脱水期叠加 NSAID 显著升高 AKI 风险。',
      en: 'Stop. NSAIDs markedly heighten AKI risk during volume depletion.',
    },
  },
  {
    id: 'su',
    drug: { zh: '磺脲类 / 格列奈类', en: 'Sulfonylurea / glinide' },
    action: 'conditional-hold',
    guidance: {
      zh: '低血糖或无法进食时暂缓给药。',
      en: 'Hold if glucose is low or the patient is not eating.',
    },
  },
  {
    id: 'insulin',
    drug: { zh: '基础胰岛素', en: 'Insulin (basal)' },
    action: 'never-stop',
    t1dCritical: true,
    guidance: {
      zh: '1 型糖尿病绝不停用基础胰岛素！每 4–6 小时测血糖及酮体；剂量可能需上调或下调。',
      en: 'Never stop basal insulin in type 1 diabetes! Check glucose every 4–6 hours and ketones; doses may need adjustment.',
    },
  },
  {
    id: 'lithium',
    drug: { zh: '锂盐（† 待复核）', en: 'Lithium (†)' },
    action: 'call-first',
    guidance: {
      zh: '脱水会升高血锂浓度：出现呕吐、腹泻、震颤或意识混乱时当日联系诊所。',
      en: 'Dehydration raises lithium level: same-day call for vomiting, diarrhea, tremor, or confusion.',
    },
  },
  {
    id: 'steroid',
    drug: { zh: '长期糖皮质激素（† 待复核）', en: 'Long-term corticosteroid (†)' },
    action: 'never-stop',
    guidance: {
      zh: '绝不停药！急性应激可能需加量；若呕吐无法口服须改为注射给药。',
      en: 'Never stop; may need an increased dose, or an injection if vomiting.',
    },
  },
];

export interface PerioperativeRow {
  drug: BiText;
  status: 'continue' | 'hold' | 'individualize' | 'never';
  plan: BiText;
  evidence?: string;
}

export const PERIOPERATIVE_MEDS: PerioperativeRow[] = [
  {
    drug: { zh: '长期 β 阻滞剂', en: 'Beta-blocker, long-term' },
    status: 'continue',
    plan: { zh: '继续服用，避免围术期反跳与心动过速。', en: 'Continue.' },
    evidence: 'Class 1, B-NR',
  },
  {
    drug: { zh: '新启 β 阻滞剂', en: 'Beta-blocker, new' },
    status: 'never',
    plan: {
      zh: '严禁手术当日新启（增加死亡率）；仅限另有指征且最好术前 >7 天启动。',
      en: 'Never start on the day of surgery (raises mortality). Only for a separate indication, optimally >7 days prior (2b).',
    },
    evidence: '3: Harm, B-R',
  },
  {
    drug: { zh: 'ACEi/ARB（用于高血压）', en: 'ACEi or ARB (for HTN)' },
    status: 'individualize',
    plan: {
      zh: '中高风险手术且血压已控的部分患者术前 24h 可停用。Stop-or-Not RCT：死亡/重大并发症均为 22%，但术中低血压继续组 54% vs 停药组 41%。',
      en: 'Omitting 24 h prior may help selected controlled-BP patients (2b, B-R). Stop-or-Not RCT: death/major complications 22% either way; hypotension 54% vs 41%.',
    },
    evidence: 'JAMA 2024',
  },
  {
    drug: { zh: 'RAASi（用于 HFrEF）', en: 'RAAS inhibitor (for HFrEF)' },
    status: 'continue',
    plan: { zh: '继续使用是合理的。', en: 'Continuing is reasonable.' },
    evidence: '2a, C-EO',
  },
  {
    drug: { zh: '他汀类', en: 'Statin' },
    status: 'continue',
    plan: { zh: '继续服用。', en: 'Continue.' },
  },
  {
    drug: { zh: 'SGLT2 抑制剂', en: 'SGLT2 inhibitor' },
    status: 'hold',
    plan: {
      zh: 'AHA/ACC 2024（Class 1）：术前停 3 天（ertugliflozin 停 4 天）。英国 2025 共识仅停术前 1 天及当日；急诊术后警惕血糖正常型酮症酸中毒。',
      en: 'Stop 3 days before (4 for ertugliflozin, Class 1). UK 2025 consensus omits day before & day of surgery only; follow local policy. Watch for euDKA after emergency surgery.',
    },
    evidence: 'Class 1 / UK 2025',
  },
  {
    drug: { zh: 'GLP-1 RA / 双激动剂', en: 'GLP-1 RA or dual agonist' },
    status: 'individualize',
    plan: {
      zh: '无统一标准：美国 2024 多学会高风险者考虑 24h 流质/胃超声/快诱导及停药共同决策；英国/SPAQI/ANZCA 2025 倾向继续；ESAIC 2025 倾向停用。遵循麻醉团队协议。',
      en: 'No single standard: US 2024 continue unless raised risk; UK/SPAQI/ANZCA 2025 favour continuing; ESAIC 2025 favours holding. Follow anesthesia protocol & plan glucose if held.',
    },
    evidence: 'BJA 2026',
  },
  {
    drug: { zh: '二甲双胍（†）', en: 'Metformin (†)' },
    status: 'hold',
    plan: {
      zh: '手术当日暂停；恢复进食且肾功能稳定后重启。',
      en: 'Hold on day of surgery; restart when eating & renal function stable.',
    },
  },
  {
    drug: { zh: '基础胰岛素', en: 'Basal insulin' },
    status: 'individualize',
    plan: {
      zh: 'ADA 2027：类似物减至 75–80%，NPH 减至 50%。1 型糖尿病绝不停药。',
      en: 'Analog to 75–80%, NPH to 50% (ADA 2027). Type 1 diabetes: never stop.',
    },
    evidence: 'ADA 2027',
  },
  {
    drug: { zh: '华法林（†）', en: 'Warfarin (†)' },
    status: 'hold',
    plan: {
      zh: '通常术前停 5 天；绝大多数患者不需桥接，仅极高血栓风险例外。',
      en: 'Usually stop 5 days before. No bridging for most patients; highest clot risk only.',
    },
  },
  {
    drug: { zh: 'DOAC（†）', en: 'DOAC (†)' },
    status: 'hold',
    plan: {
      zh: '低/中出血风险停 1 天，高风险停 2 天（达比加群肾损者更久）；无需桥接；椎管内麻醉须更长。',
      en: 'Stop 1 day (low/mod) or 2 days (high), longer for dabigatran w/ reduced eGFR. No bridging.',
    },
  },
  {
    drug: { zh: '阿司匹林', en: 'Aspirin' },
    status: 'individualize',
    plan: {
      zh: '既往 PCI 尽量继续；无 PCI 冠心病仅限特定患者（2b）；一级预防停用；切勿为手术新启。',
      en: 'Prior PCI: continue if possible. CAD w/o PCI: selected (2b). Primary prevention: stop.',
    },
    evidence: 'Class 2b',
  },
  {
    drug: { zh: 'P2Y12 抑制剂', en: 'P2Y12 inhibitor' },
    status: 'individualize',
    plan: {
      zh: '必须请心内科会诊；支架术后 30 天内择期中断抗血小板有害。',
      en: 'Involve cardiology. Elective interruption within 30 days of a stent is harmful.',
    },
  },
  {
    drug: { zh: '长期激素 / OUD 治疗（†）', en: 'Long-term steroid / OUD therapy (†)' },
    status: 'continue',
    plan: {
      zh: '长期激素继续并评估应激剂量；丁丙诺啡/美沙酮通常继续，与处方医生协同规划。',
      en: 'Continue corticosteroids (assess stress dose). Usually continue buprenorphine or methadone.',
    },
  },
];

export interface NeuropathicPainDrug {
  line: BiText;
  strength: string;
  drug: BiText;
  nnt: number;
  ciLow: number;
  ciHigh: number;
  nnh: number;
  certainty: BiText;
}

export const NEUROPATHIC_PAIN_DRUGS: NeuropathicPainDrug[] = [
  {
    line: { zh: '一线', en: 'First' },
    strength: 'strong',
    drug: { zh: '三环类抗抑郁药 (TCA)', en: 'Tricyclic antidepressant' },
    nnt: 4.6,
    ciLow: 3.2,
    ciHigh: 7.7,
    nnh: 17.1,
    certainty: { zh: '中等', en: 'Moderate' },
  },
  {
    line: { zh: '一线', en: 'First' },
    strength: 'strong',
    drug: { zh: 'SNRI', en: 'SNRI' },
    nnt: 7.4,
    ciLow: 5.6,
    ciHigh: 10.9,
    nnh: 13.9,
    certainty: { zh: '中等', en: 'Moderate' },
  },
  {
    line: { zh: '一线', en: 'First' },
    strength: 'strong',
    drug: { zh: '加巴喷丁 / 普瑞巴林', en: 'Gabapentin / pregabalin' },
    nnt: 8.9,
    ciLow: 7.4,
    ciHigh: 11.1,
    nnh: 26.2,
    certainty: { zh: '中等', en: 'Moderate' },
  },
  {
    line: { zh: '二线', en: 'Second' },
    strength: 'weak',
    drug: { zh: '辣椒素 8% 贴片', en: 'Capsaicin 8% patch' },
    nnt: 13.2,
    ciLow: 7.6,
    ciHigh: 50.8,
    nnh: 1129,
    certainty: { zh: '中等', en: 'Moderate' },
  },
  {
    line: { zh: '二线', en: 'Second' },
    strength: 'weak',
    drug: { zh: '利多卡因 5% 贴剂', en: 'Lidocaine 5% plaster' },
    nnt: 14.5,
    ciLow: 7.8,
    ciHigh: 108.2,
    nnh: 178,
    certainty: { zh: '极低', en: 'Very low' },
  },
  {
    line: { zh: '三线', en: 'Third' },
    strength: 'weak',
    drug: { zh: '阿片类（含曲马多）', en: 'Opioids (incl. tramadol)' },
    nnt: 5.9,
    ciLow: 4.1,
    ciHigh: 10.7,
    nnh: 15.4,
    certainty: { zh: '低', en: 'Low' },
  },
];

export interface TimeToBenefitRow {
  treatment: BiText;
  pointYears: number;
  ciLowYears?: number;
  ciHighYears?: number;
  displayLabel: BiText;
  endpoint: BiText;
  source: string;
  url?: string;
}

export const TIME_TO_BENEFIT: TimeToBenefitRow[] = [
  {
    treatment: { zh: '双膦酸盐', en: 'Bisphosphonate' },
    pointYears: 1.03,
    ciLowYears: 0.53,
    ciHighYears: 1.53,
    displayLabel: { zh: '12.4 个月 (6.3–18.4)', en: '12.4 mo (6.3–18.4)' },
    endpoint: { zh: '每 100 人预防 1 例非椎体骨折', en: '1 nonvertebral fracture / 100' },
    source: 'Deardorff 2022',
    url: 'https://jamanetwork.com/journals/jamainternalmedicine/fullarticle/2786013',
  },
  {
    treatment: { zh: '他汀一级预防（50–75 岁）', en: 'Statin, primary prev. (50–75)' },
    pointYears: 2.5,
    ciLowYears: 1.7,
    ciHighYears: 3.4,
    displayLabel: { zh: '2.5 年 (1.7–3.4)', en: '2.5 yr (1.7–3.4)' },
    endpoint: { zh: '每 100 人预防 1 例 MACE', en: '1 MACE / 100' },
    source: 'Yourman 2021',
    url: 'https://jamanetwork.com/journals/jamainternalmedicine/fullarticle/10.1001/jamainternmed.2020.6084',
  },
  {
    treatment: { zh: '强化降压（≥60 岁高血压）', en: 'Intensive BP lowering (≥60)' },
    pointYears: 2.87,
    ciLowYears: 1.89,
    ciHighYears: 4.98,
    displayLabel: { zh: '34.4 个月 (22.7–59.8)', en: '34.4 mo (22.7–59.8)' },
    endpoint: {
      zh: '每 100 人预防 1 例 MACE（含中国试验）',
      en: '1 MACE / 100 (incl. China trials)',
    },
    source: 'Chen 2022',
    url: 'https://jamanetwork.com/journals/jamainternalmedicine/fullarticle/2791680',
  },
  {
    treatment: { zh: 'A1C <7% 微血管获益', en: 'A1C <7% microvascular outcomes' },
    pointYears: 8.0,
    displayLabel: { zh: '约 8 年', en: '~8 yr' },
    endpoint: { zh: '主要基于 UKPDS（ePrognosis）', en: 'Mainly UKPDS (ePrognosis)' },
    source: 'ePrognosis',
    url: 'https://eprognosis.ucsf.edu/time_to_benefit.php',
  },
  {
    treatment: { zh: '粪便潜血结直肠筛查', en: 'Stool-blood colorectal screen' },
    pointYears: 10.3,
    ciLowYears: 6.0,
    ciHighYears: 16.4,
    displayLabel: { zh: '10.3 年 (6.0–16.4)', en: '10.3 yr (6.0–16.4)' },
    endpoint: { zh: '每 1,000 人预防 1 例癌亡', en: '1 cancer death / 1,000' },
    source: 'Lee 2013',
    url: 'https://www.bmj.com/content/346/bmj.e8441',
  },
  {
    treatment: { zh: '乳腺钼靶筛查', en: 'Mammography screening' },
    pointYears: 10.7,
    ciLowYears: 4.4,
    ciHighYears: 21.6,
    displayLabel: { zh: '10.7 年 (4.4–21.6)', en: '10.7 yr (4.4–21.6)' },
    endpoint: { zh: '每 1,000 人预防 1 例癌亡', en: '1 cancer death / 1,000' },
    source: 'Lee 2013',
    url: 'https://www.bmj.com/content/346/bmj.e8441',
  },
];

export interface HarmfulMistake {
  mistake: BiText;
  alternative: BiText;
}

export const HARMFUL_MISTAKES: HarmfulMistake[] = [
  {
    mistake: {
      zh: '手术当日新启 β 阻滞剂（升高死亡率），或停用长期 β 阻滞剂',
      en: 'Starting a beta-blocker on the day of surgery, or stopping a long-term one',
    },
    alternative: {
      zh: '长期使用继续；新启仅限另有指征且术前 >7 天',
      en: 'Continue long-term therapy; new starts only >7 days prior for a separate indication',
    },
  },
  {
    mistake: {
      zh: '因禁食、手术或急性病停用 1 型糖尿病的基础胰岛素',
      en: 'Stopping basal insulin in type 1 diabetes for fasting, surgery, or illness',
    },
    alternative: {
      zh: '绝不停用；每 4–6h 监测血糖及酮体并按需调整剂量',
      en: 'Never stop; check glucose q4–6h and ketones, adjusting dose as needed',
    },
  },
  {
    mistake: {
      zh: '让心衰患者自行在病日暂停利尿剂而不先联系诊所',
      en: 'Telling heart failure patients to pause diuretics on their own',
    },
    alternative: {
      zh: '写明“先致电诊所”，谨防急性失代偿',
      en: 'Always instruct heart failure patients to call the clinic first',
    },
  },
  {
    mistake: {
      zh: '联合使用 ESA 与 HIF-PHI，或联用 ACEi 与 ARB',
      en: 'Combining an ESA with a HIF-PHI, or an ACE inhibitor with an ARB',
    },
    alternative: {
      zh: '严格单选方案；ACEi 与 ARNI 切换须间隔 36 小时',
      en: 'Pick one agent only; maintain a 36-hour washout from ACEi to ARNI',
    },
  },
  {
    mistake: {
      zh: '未核查妊娠可能即启动 ACEi、ARB、SGLT2i、GLP-1 RA 或丙戊酸',
      en: 'Starting ACEi, ARB, SGLT2i, GLP-1 RA, or valproate without checking pregnancy potential',
    },
    alternative: {
      zh: '先评估妊娠/避孕计划；丙戊酸遵循 MHRA <55 岁双专科规则',
      en: 'Confirm pregnancy potential & contraception first; follow valproate restrictions',
    },
  },
  {
    mistake: {
      zh: '骤停阿片类、苯二氮卓、β 阻滞剂、激素、抗癫痫药或抗抑郁药',
      en: 'Stopping opioids, benzodiazepines, beta-blockers, steroids, antiepileptics, or antidepressants abruptly',
    },
    alternative: {
      zh: '制定渐减计划（长期阿片约 ≤10%/月）并告知戒断与复发区别',
      en: 'Build a gradual taper (long-term opioids ~10%/mo or slower unless overdose imminent)',
    },
  },
  {
    mistake: {
      zh: '使用自杀风险评分预测自杀或决定谁能获得照护',
      en: 'Using a suicide risk score to predict suicide or triage care',
    },
    alternative: {
      zh: '直接询问并制定个体化安全计划与需求评估（NICE NG225）',
      en: 'Ask directly and write a personalized formulation & safety plan (NICE NG225)',
    },
  },
  {
    mistake: {
      zh: '对慢性非癌性脊柱痛常规提供椎管内注射或射频消融',
      en: 'Offering routine spinal injections or radiofrequency ablation for chronic non-cancer spine pain',
    },
    alternative: {
      zh: 'BMJ 2025 强不推荐；优先运动教育与心理治疗（注明部分专科学会分歧）',
      en: 'Strong recommendation against (BMJ 2025); note specialty disagreements if offered',
    },
  },
  {
    mistake: {
      zh: '对无症状、无靶器官损害的高血压读数启动急诊降压',
      en: 'Ordering emergency treatment for high BP without symptoms or organ damage',
    },
    alternative: {
      zh: '复测、排查漏服/疼痛、调整口服治疗并尽早门诊随访',
      en: 'Recheck, evaluate adherence/pain, adjust oral regimen, and arrange early follow-up',
    },
  },
];

export const LOW_VALUE_CARE: BiText[] = [
  { zh: '无红旗征的腰痛影像学检查', en: 'Imaging for low back pain without red flags' },
  {
    zh: '病毒性呼吸道感染或无症状菌尿用抗生素（妊娠与泌尿有创术前除外 †）',
    en: 'Antibiotics for viral URI or asymptomatic bacteriuria (except pregnancy/urologic procedures †)',
  },
  {
    zh: '≥60 岁新启阿司匹林用于一级预防',
    en: 'Starting aspirin for primary prevention at age ≥60',
  },
  {
    zh: '衰弱老年人用胰岛素或磺脲类追求严格控糖目标',
    en: 'Tight glucose targets with insulin/sulfonylurea in frail older adults',
  },
  {
    zh: '预期寿命短于获益时间（Time-to-Benefit）的筛查',
    en: 'Screening when life expectancy is shorter than time-to-benefit',
  },
  {
    zh: '慢性非癌性脊柱痛常规注射或射频消融',
    en: 'Routine spinal injections or RFA for chronic non-cancer spine pain',
  },
  {
    zh: '无指征长期使用 PPI（真实出血风险胃保护保留）',
    en: 'Long-term PPI without an indication (keep for true gastroprotection)',
  },
];

export const TAPER_CLASSES: BiText[] = [
  { zh: '阿片类药物', en: 'Opioids' },
  { zh: '苯二氮卓类与 Z 药', en: 'Benzodiazepines & Z-drugs' },
  { zh: 'β 阻滞剂', en: 'Beta-blockers' },
  { zh: '可乐定', en: 'Clonidine' },
  { zh: '长期糖皮质激素', en: 'Long-term corticosteroids' },
  { zh: '抗癫痫药', en: 'Antiepileptics' },
  { zh: '加巴喷丁类', en: 'Gabapentinoids' },
  { zh: '巴氯芬', en: 'Baclofen' },
  { zh: '使用数周以上的抗抑郁药', en: 'Antidepressants (> a few weeks)' },
];

export const SAFE_HARBOR_IDENTIFIERS: BiText[] = [
  { zh: '1. 姓名', en: '1. Names' },
  {
    zh: '2. 小于州级的地理区域（邮编前 3 位仅 >2 万人可保留）',
    en: '2. Places smaller than a state (first 3 ZIP digits if pop >20,000)',
  },
  {
    zh: '3. 除年份外的所有日期（禁“月+年”！）；>89 岁写 90 或以上',
    en: '3. All date elements except year (no month+year!); age >89 → “90 or older”',
  },
  { zh: '4. 电话号码', en: '4. Telephone numbers' },
  { zh: '5. 传真号码', en: '5. Fax numbers' },
  { zh: '6. 电子邮箱', en: '6. Email addresses' },
  { zh: '7. 社会安全号 (SSN)', en: '7. Social Security numbers' },
  { zh: '8. 病历号 (MRN)', en: '8. Medical record numbers' },
  { zh: '9. 医保计划编号', en: '9. Health plan beneficiary numbers' },
  { zh: '10. 账户号码', en: '10. Account numbers' },
  { zh: '11. 证书/执照号码', en: '11. Certificate/license numbers' },
  { zh: '12. 车辆识别码', en: '12. Vehicle identifiers' },
  { zh: '13. 医疗器械识别码', en: '13. Device identifiers' },
  { zh: '14. 网址 (URL)', en: '14. Web URLs' },
  { zh: '15. IP 地址', en: '15. IP addresses' },
  { zh: '16. 生物识别信息', en: '16. Biometric identifiers' },
  { zh: '17. 正脸照片及类似图像', en: '17. Full-face photos & similar images' },
  {
    zh: '18. 其他唯一编号、特征或代码',
    en: '18. Any other unique number, characteristic, or code',
  },
];
