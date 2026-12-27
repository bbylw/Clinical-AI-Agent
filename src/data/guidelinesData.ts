import type { BiText } from '../types/i18n';

export interface GuidelineLink {
  label: string;
  url: string;
}

export interface GuidelineBullet {
  text: BiText;
  unverified?: boolean; // marked † in clinical_guidelines_baseline.md
  rating?: string;
}

export interface GuidelineDomain {
  id: string;
  number: string;
  category: 'cardiometabolic' | 'acute-organ' | 'specialty' | 'lifespan';
  title: BiText;
  editions: string;
  hasUnverified: boolean;
  bullets: GuidelineBullet[];
  links: GuidelineLink[];
  note?: BiText;
}

export interface LdlGoalRow {
  group: BiText;
  goal: string;
  cls: string;
}

export const LDL_GOAL_TABLE: LdlGoalRow[] = [
  {
    group: {
      zh: '临界或中危（已启动他汀）',
      en: 'Borderline or intermediate risk, statin started',
    },
    goal: '<100 mg/dL (2.6 mmol/L)',
    cls: 'Class 2a',
  },
  {
    group: {
      zh: '一级预防高危',
      en: 'High risk, primary prevention',
    },
    goal: '<70 mg/dL (1.8 mmol/L)',
    cls: 'Class 2a (≥50% reduction: Class 1)',
  },
  {
    group: {
      zh: 'ASCVD（非极高危）',
      en: 'ASCVD, not very high risk',
    },
    goal: '<70; <55 reasonable w/ non-statin',
    cls: 'Class 2a',
  },
  {
    group: {
      zh: 'ASCVD（极高危，多数既往事件）',
      en: 'ASCVD, very high risk (most prior events)',
    },
    goal: '<55 mg/dL (1.4 mmol/L)',
    cls: 'Class 1',
  },
];

export const GUIDELINE_DOMAINS: GuidelineDomain[] = [
  {
    id: 'diabetes',
    number: '01',
    category: 'cardiometabolic',
    title: { zh: '糖尿病', en: 'Diabetes' },
    editions: 'ADA Standards of Care 2027',
    hasUnverified: true,
    bullets: [
      {
        text: {
          zh: '老年患者 A1C 目标：健康 <7.0–7.5%；复杂/中等健康 <8.0%；极复杂/健康状况差避免依赖 A1C，重点预防低血糖与症状性高血糖。',
          en: 'Older adults A1C goals: healthy <7.0–7.5%; complex/intermediate <8.0%; very complex/poor health: avoid relying on A1C, prevent hypoglycemia and symptomatic hyperglycemia.',
        },
        rating: 'ADA C',
      },
      {
        text: {
          zh: '其他非妊娠成人 A1C 目标：多数 <7%，需个体化。',
          en: 'Other non-pregnant adults A1C: <7% for many, individualized.',
        },
        unverified: true,
      },
      {
        text: {
          zh: '血压目标：多数 <130/80 mmHg（安全时含老年人）；虚弱/预期寿命有限/高不良反应风险 <140/90。≥140/90 起始双药；部分高危人群安全时鼓励收缩压 <120。',
          en: 'BP goals: <130/80 for most incl. older adults when safe; <140/90 for poor health, limited life expectancy, or high AE risk. Two drugs at ≥140/90; SBP <120 encouraged in selected high-risk patients if safe.',
        },
        rating: 'ADA A / E',
      },
      {
        text: {
          zh: '按合并症选药而非仅看 A1C：心衰/CKD 选 SGLT2i；ASCVD/CKD 选有获益证据的 GLP-1 RA；肥胖选双激动剂 GIP/GLP-1 RA 或 GLP-1 RA；eGFR <30 禁用二甲双胍。',
          en: 'Drug choice by condition, not A1C alone: SGLT2i for HF/CKD; proven GLP-1 RA for ASCVD/CKD; dual GIP/GLP-1 RA or GLP-1 RA for obesity. Metformin contraindicated at eGFR <30.',
        },
        unverified: true,
      },
      {
        text: {
          zh: '发病初期即可考虑 CGM；GMI 仅在 A1C 不可用或不可靠时替代，妊娠期禁止替代。',
          en: 'CGM considered from onset. GMI substitutes for A1C only when unavailable or unreliable, never in pregnancy.',
        },
      },
      {
        text: {
          zh: 'AID 与每周一次基础胰岛素：AID 优先用于成人 1 型糖尿病，并扩展至部分 2 型与妊娠患者；每周一次基础胰岛素为可选方案。',
          en: 'AID preferred for adults with T1D and expanded to selected T2D and pregnancy; once-weekly basal insulin is a clinical option.',
        },
        unverified: true,
      },
      {
        text: {
          zh: 'MASH F2–F3 期：可考虑 resmetirom。',
          en: 'MASH F2–F3: resmetirom may be considered.',
        },
      },
      {
        text: {
          zh: '妊娠管理：备孕 A1C <6.5%，孕期 <6%（均以不引起显著低血糖为前提）。备孕前评估 GLP-1 RA、SGLT2i、ACEi、ARB 与他汀，完成换药前维持避孕。',
          en: 'Pregnancy: preconception A1C <6.5%, during pregnancy <6% (if achievable without significant hypoglycemia). Review GLP-1 RAs, SGLT2i, ACEi, ARBs & statins before conception and maintain contraception until switched.',
        },
        rating: 'ADA A / B',
      },
    ],
    links: [
      {
        label: 'ADA 2027 Section 13 (Older Adults)',
        url: 'https://diabetesjournals.org/care/article/50/Supplement_1/S311/173026/13-Older-Adults-Standards-of-Care-in-Diabetes-2027',
      },
      {
        label: 'ADA 2027 Section 15 (Pregnancy)',
        url: 'https://diabetesjournals.org/care/article/50/Supplement_1/S362/173030/15-Management-of-Diabetes-in-Pregnancy-Standards',
      },
    ],
  },
  {
    id: 'cv-prevention',
    number: '02',
    category: 'cardiometabolic',
    title: { zh: '心血管预防、血压、血脂与阿司匹林', en: 'CV Prevention, BP, Lipids & Aspirin' },
    editions: 'ACC/AHA 2026 · AHA/ACC 2025 · USPSTF 2022 · ESC/EAS 2025',
    hasUnverified: true,
    note: {
      zh: '阈值必须匹配对应计算器：血压用 PREVENT-CVD，血脂用 PREVENT-ASCVD；USPSTF 阿司匹林与他汀阈值并非基于 PREVENT 建立。',
      en: 'Match threshold to its equation: BP uses PREVENT-CVD; lipids use PREVENT-ASCVD. USPSTF aspirin and statin cut-offs were not built on PREVENT.',
    },
    bullets: [
      {
        text: {
          zh: '一级预防（ACC/AHA 2026）：采用全生命周期路径，向所有成人询问生殖史；不推荐仅出于心血管预防目的使用激素治疗。',
          en: 'Primary prevention (ACC/AHA 2026): Life-course approach; ask all adults for reproductive history; hormone therapy is not recommended solely for CV prevention.',
        },
      },
      {
        text: {
          zh: '高血压（AHA/ACC 2025）：≥140/90 启动药物治疗，或 ≥130/80 伴 CVD/糖尿病/CKD/PREVENT-CVD ≥7.5% 时启动。仅较低危 1 期可先尝试 3–6 个月生活方式干预；一线为 ACEi/ARB、长效二氢吡啶 CCB、噻嗪类利尿剂；需诊室外血压确认。',
          en: 'Hypertension (AHA/ACC 2025): Drug therapy at ≥140/90, or ≥130/80 with CVD, diabetes, CKD, or PREVENT-CVD ≥7.5%. Only lower-risk stage 1 gets a 3–6 month lifestyle trial first. First-line: ACEi/ARB, long-acting DHP CCB, thiazide-type diuretic. Confirm out-of-office.',
        },
      },
      {
        text: {
          zh: '2 期高血压两药联合（优选单片复方制剂）；无症状或无靶器官损害的重度血压升高（>180/120）不属于急症：复测、排查漏服/疼痛、调整口服治疗并尽早随访。',
          en: 'Two drugs for stage 2, preferably single-pill combination; severe hypertension (>180/120) without symptoms or organ damage is not an emergency: recheck, assess missed doses/pain, adjust oral therapy, early follow-up.',
        },
        unverified: true,
      },
      {
        text: {
          zh: '血脂（ACC/AHA 2026）：PREVENT-ASCVD 临界 3–<5%、中危 5–<10%、高危 ≥10%。每位成人一生至少检测一次 Lp(a)（Class 1）。',
          en: 'Lipids (ACC/AHA 2026): PREVENT-ASCVD borderline 3–<5%, intermediate 5–<10%, high ≥10%. Measure Lp(a) once in every adult (Class 1).',
        },
        rating: 'ACC/AHA Class 1',
      },
      {
        text: {
          zh: 'ESC/EAS 2025 使用 SCORE2 及不同风险分层体系。',
          en: 'ESC/EAS 2025 uses SCORE2 and different risk categories.',
        },
        unverified: true,
      },
      {
        text: {
          zh: '阿司匹林一级预防（USPSTF 2022）：≥60 岁不起始（D）；40–59 岁且 10 年 CVD ≥10%、无出血高危者个体化决策（C）。此为“起始”推荐，停用既有处方需另行讨论。',
          en: 'Aspirin primary prevention (USPSTF 2022): do not start at ≥60 (D); individual decision at 40–59 with 10-year CVD risk ≥10% and no raised bleeding risk (C). Applies to starting; stopping requires a separate discussion.',
        },
        unverified: true,
        rating: 'USPSTF C / D',
      },
    ],
    links: [
      {
        label: 'ACC/AHA 2026 Lipid Guideline (JACC)',
        url: 'https://www.jacc.org/doi/10.1016/j.jacc.2025.11.016',
      },
    ],
  },
  {
    id: 'hf-cad-af-stroke',
    number: '03',
    category: 'cardiometabolic',
    title: { zh: '心力衰竭、冠心病、房颤与卒中', en: 'HF, CAD, Atrial Fibrillation & Stroke' },
    editions: 'ESC 2026 · ACC/AHA 2025 · ESC 2024 · AHA/ASA 2026',
    hasUnverified: true,
    bullets: [
      {
        text: {
          zh: '心力衰竭分型分歧：ESC 2026 将 LVEF <50% 定义为 HFrEF、≥50% 为 HFpEF（取消 HFmrEF），全 LVEF 谱系推荐 MRA（Class I），伴肥胖 HFpEF 可用司美格鲁肽或替尔泊肽（Class IIa）。ACC/AHA/HFSA 2022 仍保留 ≤40 / 41–49 / ≥50。方案中必须声明采用哪套定义。',
          en: 'HF definition divergence: ESC 2026 defines HFrEF <50% and HFpEF ≥50% (no HFmrEF); MRA is Class I across LVEF; semaglutide/tirzepatide Class IIa for HFpEF + obesity. ACC/AHA/HFSA 2022 keeps ≤40/41–49/≥50. State which definition the plan uses.',
        },
        rating: 'ESC Class I / IIa',
      },
      {
        text: {
          zh: 'HFrEF 四支柱（ARNI/ACEi/ARB、循证 β 阻滞剂、MRA、SGLT2i）；ACEi 与 ARNI 切换须间隔 36 小时；袢利尿剂缓解淤血。',
          en: 'HFrEF pillars: ARNI/ACEi/ARB, evidence-based beta-blocker, MRA, SGLT2i. Leave 36 hours between ACEi and ARNI. Loop diuretics relieve congestion.',
        },
        unverified: true,
      },
      {
        text: {
          zh: '急性冠脉综合征参考 ACC/AHA 2025。',
          en: 'Acute coronary syndrome: ACC/AHA 2025.',
        },
        unverified: true,
      },
      {
        text: {
          zh: '房颤：ESC 2024 用 CHA2DS2-VA，美国 2023 用 CHA2DS2-VASc。除机械瓣或中重度二尖瓣狭窄外优选 DOAC；出血评分用于纠正可逆因素，不得仅凭评分停用抗凝。',
          en: 'AFib: ESC 2024 uses CHA2DS2-VA; US 2023 uses CHA2DS2-VASc. DOAC over warfarin except mechanical valve or moderate-severe mitral stenosis. Bleeding scores identify fixable factors, not grounds to withhold.',
        },
        unverified: true,
      },
      {
        text: {
          zh: '急性缺血性卒中（AHA/ASA 2026）：属于急诊处置而非日常方案；非致残性缺损优选双抗而非溶栓。',
          en: 'Acute ischemic stroke (AHA/ASA 2026): emergency care, not a routine plan. For non-disabling deficits, DAPT is preferred over thrombolysis.',
        },
      },
    ],
    links: [],
  },
  {
    id: 'kidney-anemia-contrast',
    number: '04',
    category: 'acute-organ',
    title: { zh: '肾脏病、贫血与造影剂', en: 'Kidney Disease, Anemia & Contrast' },
    editions: 'KDIGO 2024 / 2026 · ACR 2026 · ESUR 2025',
    hasUnverified: true,
    bullets: [
      {
        text: {
          zh: 'CKD（KDIGO 2024）：按 GFR + 白蛋白尿分期，影响决策时加测胱抑素 C；广泛使用 SGLT2i，T2D 伴 CKD 主用非奈利酮与 GLP-1 RA，配他汀。启动 RAAS 抑制剂后接受肌酐升高 ≤30%，停药前先管理血钾。',
          en: 'CKD (KDIGO 2024): stage by GFR + albuminuria; add cystatin C when decision-changing. SGLT2i broadly; finerenone & GLP-1 RA mainly in T2D + CKD; statin. Accept ≤30% creatinine rise post-RAASi and manage K+ before stopping.',
        },
        unverified: true,
      },
      {
        text: {
          zh: 'CKD 贫血（KDIGO 2026）：先纠正缺铁（严重缺铁须排查失血）；一线建议 ESA 优于 HIF-PHI（2D），绝不联合使用。ESA 维持 Hb <11.5 g/dL；HIF-PHI 无应答 3–4 个月后停用，活动性肿瘤或近期心脑血管/血栓事件避免使用。',
          en: 'Anemia in CKD (KDIGO 2026): correct iron first (search for blood loss if severe). ESA suggested over HIF-PHI first-line (2D). Never combine them. Maintain Hb <11.5 g/dL on ESA; stop HIF-PHI after 3–4 months without response; avoid with active cancer or recent CV/thrombotic event.',
        },
        rating: 'KDIGO 2D',
      },
      {
        text: {
          zh: '二甲双胍与碘对比剂：ACR 2026、KDIGO 2024 与 ESUR 2025 允许 eGFR ≥30 且无 AKI 时继续静脉造影；eGFR <30、AKI 或动脉首过肾脏时暂停 48 小时并复查肾功能。FDA 说明书更严格（涵盖 eGFR 30–60、肝病、酗酒及心衰），方案须说明遵循哪个标准。',
          en: 'Metformin & iodinated contrast: ACR 2026, KDIGO 2024 & ESUR 2025 allow continuation at eGFR ≥30 without AKI for IV contrast; pause 48 h and recheck if eGFR <30, AKI, or first-pass arterial renal contrast. FDA label is stricter; state which the plan follows.',
        },
      },
    ],
    links: [
      {
        label: 'CCJM Metformin & Contrast Review (Dec 2026)',
        url: 'http://www.ccjm.org/content/93/12/715',
      },
    ],
  },
  {
    id: 'copd-asthma',
    number: '05',
    category: 'acute-organ',
    title: { zh: 'COPD 与哮喘', en: 'COPD & Asthma' },
    editions: 'GOLD 2027 · GINA 2026',
    hasUnverified: false,
    bullets: [
      {
        text: {
          zh: 'COPD（GOLD 2027）：A 组用 LAMA；B/E 组用 LABA+LAMA，E 组按嗜酸性粒细胞决定加用 ICS，B/E 组配肺康复。初次评估考虑至少一次胸部 CT；升阶梯前核查吸入技术。',
          en: 'COPD (GOLD 2027): Group A: LAMA. Groups B & E: LABA+LAMA, ICS for E guided by eosinophils; pulmonary rehab for B & E. Consider chest CT once at initial evaluation; verify inhaler technique before stepping up.',
        },
      },
      {
        text: {
          zh: '哮喘（GINA 2026）：禁止单用 SABA。≥12 岁首选 ICS-福莫特罗缓解药（6–11 岁可选）。仅血氧饱和度 <92% 时吸氧；每份方案须附书面哮喘行动计划。',
          en: 'Asthma (GINA 2026): No SABA-only therapy. ICS-formoterol reliever preferred from age 12 (option at 6–11). Oxygen only if SpO2 <92%. Every plan includes a written asthma action plan.',
        },
      },
    ],
    links: [],
  },
  {
    id: 'infection-sepsis',
    number: '06',
    category: 'acute-organ',
    title: { zh: '感染与脓毒症', en: 'Infection & Sepsis' },
    editions: 'SSC 2026 · IDSA 2025 · ATS 2025 · IDSA/PIDS 2026',
    hasUnverified: true,
    bullets: [
      {
        text: {
          zh: '脓毒症（SSC 2026）：3 小时内 30 mL/kg 补液为低确定性条件推荐，需个体化；MAP 目标 65 mmHg（≥65 岁可为 60–65）。',
          en: 'Sepsis (SSC 2026): 30 mL/kg in 3 h is conditional with low certainty—individualize. MAP 65, or 60–65 at age ≥65.',
        },
        rating: 'Conditional, Low',
      },
      {
        text: {
          zh: '复杂性尿路感染（IDSA 2025）：好转后总疗程约 7 天。',
          en: 'Complicated UTI (IDSA 2025): about 7 days if improving.',
        },
      },
      {
        text: {
          zh: '成人肺炎（ATS 2025）：对于病毒阳性非重症患者是否用抗生素，ATS 与 IDSA 存在分歧。',
          en: 'Adult pneumonia (ATS 2025): differs from IDSA on antibiotics for virus-positive non-severe disease.',
        },
        unverified: true,
      },
      {
        text: {
          zh: '儿童肺炎：IDSA/PIDS 2026 更新仅涵盖肺炎旁胸腔积液与脓胸。',
          en: 'Pediatric pneumonia: IDSA/PIDS 2026 update covers parapneumonic effusion and empyema only.',
        },
      },
      {
        text: {
          zh: 'HIV：参考 DHHS 或 EACS，使用利物浦相互作用查询工具。',
          en: 'HIV: DHHS or EACS; use the Liverpool interaction checker.',
        },
        unverified: true,
      },
    ],
    links: [],
  },
  {
    id: 'rheumatology',
    number: '07',
    category: 'specialty',
    title: { zh: '风湿免疫', en: 'Rheumatology' },
    editions: 'ACR 2025 · EULAR 2025 · ACR 2020',
    hasUnverified: true,
    bullets: [
      {
        text: {
          zh: '系统性红斑狼疮（ACR 2025）：除禁忌外所有患者使用羟氯喹并监测眼底；6 个月内泼尼松减至 ≤5 mg/d；狼疮肾炎参照 EULAR 2025。',
          en: 'Lupus (ACR 2025): hydroxychloroquine for all unless contraindicated, with eye monitoring; prednisone ≤5 mg/day within 6 months. Kidney disease: EULAR 2025.',
        },
      },
      {
        text: {
          zh: '类风湿关节炎（EULAR 2025）：甲氨蝶呤联合短期糖皮质激素一线，随后 bDMARD；JAK 抑制剂须权衡心血管、肿瘤与血栓风险后使用。',
          en: 'Rheumatoid arthritis (EULAR 2025): methotrexate first with short-term glucocorticoid, then bDMARD; JAK inhibitor only after weighing CV, cancer, and clot risk.',
        },
      },
      {
        text: {
          zh: '痛风（ACR 2020）：达标血尿酸 <6 mg/dL 并预防急性发作；高危祖源人群使用别嘌醇前检测 HLA-B*58:01。',
          en: 'Gout (ACR 2020): treat to urate <6 mg/dL with flare prophylaxis; test HLA-B*58:01 in higher-risk ancestries before allopurinol.',
        },
        unverified: true,
      },
    ],
    links: [],
  },
  {
    id: 'mental-sleep',
    number: '08',
    category: 'specialty',
    title: { zh: '精神健康与睡眠', en: 'Mental Health & Sleep' },
    editions: 'CANMAT 2023 · NICE NG222 / NG225 · AASM 2021',
    hasUnverified: false,
    bullets: [
      {
        text: {
          zh: '抑郁症：CANMAT 2023 轻度发作可及情况下首选心理治疗；NICE NG222 指出较轻抑郁（PHQ-9 <16）不常规一线开具抗抑郁药。',
          en: 'Depression: CANMAT 2023 prefers psychotherapy for mild episodes when available. NICE NG222: do not routinely offer an antidepressant first for less severe depression (PHQ-9 <16).',
        },
      },
      {
        text: {
          zh: '双相障碍：采用 CANMAT/ISBD 2018 及其 2023 循证更新；除非能够直接打开原文，否则不得引用所谓“2025 更新”。',
          en: 'Bipolar disorder: CANMAT/ISBD 2018 + 2023 evidence update. Do not cite a 2025 update unless you can open it.',
        },
      },
      {
        text: {
          zh: '自伤与自杀风险（NICE NG225）：禁止使用评分量表或低/中/高分层去预测自杀或决定诊疗去向。',
          en: 'Self-harm (NICE NG225): do not use scales or low/medium/high categories to predict suicide or decide treatment.',
        },
      },
      {
        text: {
          zh: '慢性失眠：CBT-I 为一线（AASM 2021 强推荐；欧洲 2023 指南 A 级）；单独睡眠卫生不作为治疗（AASM 条件不推荐）。',
          en: 'Chronic insomnia: CBT-I first (AASM 2021 strong; European 2023 A). Sleep hygiene alone is not a treatment (AASM conditional against).',
        },
        rating: 'AASM Strong / EU A',
      },
    ],
    links: [
      {
        label: 'CANMAT 2023 Depression',
        url: 'https://www.canmat.org/?download_id=1190&sdm_process_download=1',
      },
      {
        label: 'NICE NG222 Recommendations',
        url: 'https://www.nice.org.uk/guidance/ng222/chapter/Recommendations',
      },
      {
        label: 'NICE NG225 Self-Harm',
        url: 'https://www.nice.org.uk/guidance/ng225/chapter/Recommendations',
      },
      {
        label: 'AASM 2021 CBT-I',
        url: 'https://doi.org/10.5664/jcsm.8986',
      },
    ],
  },
  {
    id: 'oncology-screening',
    number: '09',
    category: 'specialty',
    title: { zh: '肿瘤与筛查', en: 'Oncology & Screening' },
    editions: 'NCCN / ESMO / ASCO · ACS 2026 · ACOG 2026 · USPSTF',
    hasUnverified: true,
    bullets: [
      {
        text: {
          zh: '肿瘤方案（NCCN/ESMO/ASCO 年内持续更新）：必须核验版本、生物标志物要求与方案，具体剂量交由肿瘤团队决定。',
          en: 'Oncology (NCCN/ESMO/ASCO update continuously): verify version, biomarker requirements, and regimen; leave doses to the oncology team.',
        },
        unverified: true,
      },
      {
        text: {
          zh: '结直肠癌筛查（ACS 2026 / NCCN 2026）：45 岁起筛；血液检测仅适用于拒绝或无法完成粪便或内镜检查的人群。',
          en: 'Colorectal (ACS 2026, NCCN 2026): start at 45. Blood tests only for people who decline or cannot complete stool or visual tests.',
        },
      },
      {
        text: {
          zh: '宫颈癌筛查：USPSTF 2018 仍为最终版；ACS（2025.12）与 ACOG（2026.04）新增自采 HPV 检测。',
          en: 'Cervical: USPSTF 2018 remains final. ACS (Dec 2025) and ACOG (Apr 2026) add self-collected HPV testing.',
        },
      },
      {
        text: {
          zh: '乳腺癌筛查（USPSTF 2024）：40–74 岁每 2 年一次（B 级）。',
          en: 'Breast (USPSTF 2024): every 2 years, ages 40–74 (B).',
        },
        unverified: true,
        rating: 'USPSTF B',
      },
    ],
    links: [],
  },
  {
    id: 'lifespan',
    number: '10',
    category: 'lifespan',
    title: { zh: '儿童、妊娠与老年人', en: 'Children, Pregnancy & Older Adults' },
    editions: 'AAP 2026 · ESC 2025 · MHRA · Beers 2023+2025 · STOPP/START v3',
    hasUnverified: true,
    bullets: [
      {
        text: {
          zh: '儿童：遵循 AAP 2026 免疫程序、体重增长缓慢及缺铁指导。',
          en: 'Children: AAP 2026 immunization schedule, faltering weight, and iron deficiency guidance.',
        },
      },
      {
        text: {
          zh: '妊娠：核查最新药品说明书及 ESC 2025 妊娠心脏病指南；严禁 ACEi 与 ARB。',
          en: 'Pregnancy: check current label and ESC 2025 heart disease guidance. ACEi and ARBs are contraindicated.',
        },
        unverified: true,
      },
      {
        text: {
          zh: '丙戊酸（UK MHRA）：<55 岁任何性别禁止首次启用，除非 2 名专科医生书面记录无其他替代方案或生殖风险不适用；并须遵守妊娠预防计划及男性防护要求。',
          en: 'Valproate (UK MHRA): no first start under age 55 (any sex) unless 2 specialists document no alternatives or reproductive risks do not apply; pregnancy prevention programme and male precautions apply.',
        },
      },
      {
        text: {
          zh: '老年人：AGS Beers 2023 配合 2025 替代方案论文；STOPP/START v3（2023）。注意：不存在“2026 版 Beers”。',
          en: 'Older adults: AGS Beers 2023 + 2025 Alternatives paper; STOPP/START v3 (2023). There is no 2026 Beers edition.',
        },
      },
    ],
    links: [
      {
        label: 'NICE NG217 (Valproate)',
        url: 'https://www.nice.org.uk/guidance/NG217/chapter/treating-epileptic-seizures-in-children-young-people-and-adults',
      },
      {
        label: 'AGS Beers 2025 Alternatives',
        url: 'https://agsjournals.onlinelibrary.wiley.com/doi/full/10.1111/jgs.19500',
      },
      {
        label: 'STOPP/START v3 (2023)',
        url: 'https://link.springer.com/article/10.1007/s41999-023-00777-y',
      },
    ],
  },
];

export interface ReleaseCalendarItem {
  org: string;
  timing: BiText;
}

export const RELEASE_CALENDAR: ReleaseCalendarItem[] = [
  { org: 'ADA', timing: { zh: '每年 12 月（标注次年）', en: 'December (dated next year)' } },
  { org: 'GOLD', timing: { zh: '每年 11 月（标注次年）', en: 'November (dated next year)' } },
  { org: 'GINA', timing: { zh: '每年 5 月', en: 'May' } },
  { org: 'ESC', timing: { zh: '每年 8 月下旬', en: 'Late August' } },
  { org: 'NCCN', timing: { zh: '全年持续滚动更新', en: 'Continuous' } },
  { org: 'Others', timing: { zh: '不定期滚动发布', en: 'Rolling' } },
];

export const FEDERAL_INDEPENDENCE_ALERT: BiText = {
  zh: '2025–2026 美国联邦机构独立性警示：HHS 于 2026 年 9 月任命了 8 名新 USPSTF 成员；法院于 2026 年 3 月暂缓了 2026 年 1 月儿童免疫程序与重组后 ACIP 的投票（上诉审理中）。引用较新声明时须核查法律状态，并与 AAP、AAFP、ACOG、IDSA、NICE 或 WHO 交叉比对；2025 年 6 月前定稿的 USPSTF 推荐来自原流程。',
  en: '2025–2026 US Federal Independence Alert: HHS appointed eight new USPSTF members in September 2026, and a court stayed the January 2026 childhood vaccine schedule and reconstituted ACIP votes in March 2026 (appeal pending). For newer statements, verify legal status and cross-check AAP, AAFP, ACOG, IDSA, NICE, or WHO. USPSTF recommendations finalized through June 2025 came from the earlier process.',
};

export interface UpgradeDiffItem {
  topic: BiText;
  before: BiText;
  after: BiText;
}

export const UPGRADE_DIFF: UpgradeDiffItem[] = [
  {
    topic: { zh: '证据分级', en: 'Evidence Ratings' },
    before: {
      zh: '静态提示词易跨体系混用或编造等级',
      en: 'Static prompt risked mixing or inventing ratings',
    },
    after: {
      zh: '严格引用来源原文体系，绝不跨体系换算；自评标注 provisional',
      en: 'Quote source system verbatim; never convert; label own appraisals provisional',
    },
  },
  {
    topic: { zh: '质量验收', en: 'Quality Assurance' },
    before: {
      zh: '百分比/分项打分模式，单一致害项可被平均掩盖',
      en: 'Checklist/percentage framing could average away an unsafe order',
    },
    after: {
      zh: '零容忍“关键安全门槛”：任意 1 项未过即不可交付',
      en: 'Zero-tolerance Critical Gates: one failed gate blocks delivery',
    },
  },
  {
    topic: { zh: '安全核心', en: 'Clinical Safety' },
    before: {
      zh: '缺乏围术期/病日/阿片类/脊柱介入/丙戊酸精细纠偏',
      en: 'Coarse recommendations without fine perioperative/taper guardrails',
    },
    after: {
      zh: '全面更正 β 阻滞剂、T1D 胰岛素、心衰病日、50 MME/月减 10%、BMJ 2025 脊柱介入、NICE NG225 与 MHRA 丙戊酸',
      en: 'Corrected day-of-surgery BB, T1D insulin, HF sick days, opioid taper, spine procedures, suicide scores, valproate & HIF-PHI',
    },
  },
  {
    topic: { zh: '隐私脱敏', en: 'De-identification' },
    before: {
      zh: '泛化提及“HIPAA 合规”',
      en: 'Generic “HIPAA compliant” phrasing',
    },
    after: {
      zh: 'Safe Harbor 日期仅保留年份（禁月+年），>89 岁写 90+；同步 42 CFR Part 2（2026.02 全面生效）；不自称“合规”',
      en: 'Safe Harbor year-only dates (no month+year), age >89 as “90 or older”; 42 CFR Part 2 (Feb 2026); never claim “HIPAA compliant”',
    },
  },
  {
    topic: { zh: '知识结构', en: 'Architecture' },
    before: {
      zh: '包含庞杂 SYSTEM_PROMPT.md，多文件重复易冲突',
      en: 'Large SYSTEM_PROMPT.md with duplicated targets across files',
    },
    after: {
      zh: '单一真相源：基线表集中维护目标值，其余 9 份文件精简互链并标注 † 未复核项',
      en: 'Single source of truth: baseline holds targets, concise cross-linked files with † unverified markers',
    },
  },
];
