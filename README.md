# Clinical AI Agent

An evidence-based clinical treatment-plan skill (**`treatment-plans` v2.2.0**) that drafts short, individualized, chart-ready Markdown plans for review by a licensed clinician.

Built on **Core GRADE (BMJ 2025) + GRADE Evidence-to-Decision + GRADE GPS (2026)** · Guideline baseline: **`2026-12-27`** · Live overview: <https://clinical.ndjp.net/>

> **Core formula:** Best available evidence × this patient's baseline risk, comorbidities, and organ function × what the patient wants.

---

## What Changed in v2.2.0

- **Ratings are quoted, not created**: ACC/AHA, ESC, ADA, USPSTF, and GRADE ratings remain strictly in their own systems; own appraisals are labelled `provisional (my appraisal)`.
- **Zero-tolerance critical gates**: Replaces percentage scoring so one unsafe order cannot be averaged away.
- **Corrected clinical safety content**: Day-of-surgery beta-blockers, anticoagulant bridging, RAAS inhibitors before surgery, type 1 diabetes basal insulin, heart failure sick days, opioid dose/taper rules, chronic spine procedures, suicide risk scores, valproate restrictions, and HIF-PHI use.
- **Corrected privacy & de-identification rules**: HIPAA Safe Harbor keeps the **year only** (no month+year; ages >89 written `90 or older`), plus **42 CFR Part 2** reflecting the 2024 final rule effective February 16, 2026.
- **Single source of truth**: `references/clinical_guidelines_baseline.md` holds guideline editions and disease targets; the other skill files link to it. Rows marked `†` were not re-checked on `2026-12-27` and must be verified live before use.

## 7 Rules That Decide Whether a Plan Is Safe and Honest

1. **Never invent a patient fact.** Missing eGFR, weight, allergies, pregnancy status, or current medicines go under **Missing inputs**, and dependent orders are written conditionally (`"if eGFR ≥30, …; if lower, …"`).
2. **Report ratings; do not create them.** Quote the source's own rating verbatim (ACC/AHA or ESC Class and Level, ADA A/B/C/E, USPSTF grade, or GRADE). Never convert across systems (`"Class 1"` is not `"Strong, High certainty"`). If none is published, write `"no published rating found"` or give **`provisional (my appraisal)`** with reasoning.
3. **Give absolute effects for real choices.** State baseline risk, timeframe, comparator, and events per 1,000 or NNT/NNH with 95% CI. If unavailable, say so rather than estimating silently.
4. **Treat outcomes that patients notice.** Label surrogate targets (`HbA1c`, `LDL-C`, bone density) as surrogates and name the clinical outcome each stands for.
5. **Use a threshold only with its own calculator.** `PREVENT-CVD`, `PREVENT-ASCVD`, `PCE`, and `SCORE2` give different numbers for the same person.
6. **Check benefit against time and burden.** Compare time-to-benefit with life expectancy, and consider doing less: watchful waiting, a simpler regimen, or stopping a drug.
7. **Resolve conflicts between guidelines in the plan.** Single-disease guidelines collide in multimorbidity. State which goal wins for this patient and why, and disclose disagreements between major guidelines.

### Source & Modality Policy (Owner Policy)

- **Eligible sources**: International guidelines, systematic reviews, peer-reviewed trials, and FDA/EMA/MHRA data (including international guidelines/reviews pooling trials conducted in China). Guidelines, journals, regulators, and registries of Chinese origin are excluded. When the exclusion leaves a gap, write `"no eligible international evidence found under this skill's source policy"`, not `"no evidence exists"`.
- **Excluded as treatments**: Herbal formulas, acupuncture, cupping, moxibustion, homeopathy, detox/naturopathic regimens, subluxation-based chiropractic, energy healing, and supplements without a proven indication or documented deficiency. Always record any the patient uses to screen interactions and delayed care.

## Evidence-Based Framework

- **Certainty (Core GRADE, BMJ 2025)**: Certainty (`High`, `Moderate`, `Low`, `Very low`) belongs to a body of evidence for **one outcome**, not to a drug or guideline. RCTs start High; non-randomized studies start Low; rate down for risk of bias, inconsistency, indirectness, imprecision, and publication bias; rate up only non-randomized evidence without serious issues for a large effect or dose-response gradient.
- **Strength (GRADE EtD)**: Rests on benefit-harm balance, certainty, and patient values, then cost, equity, acceptability, and feasibility. Reserve `"strong"` for choices almost all informed patients would make.
- **Good practice statements (GRADE GPS 2026)**: Quote one only when a guideline issued it as such; never attach the label to your own advice.
- **Shared decisions & absolute effects**: Show benefits and harms per 1,000 people over the same timeframe including **no change**, using `ARR = CER × (1 − RR)` and `NNT = 1 / ARR`. Do not treat odds ratios or hazard ratios as risk ratios when events are common.
- **Time-to-benefit vs. life expectancy**: Reference validated prognosis tools (e.g., ePrognosis) alongside clinical judgment—not age alone—for preventive care such as statins (2.5 yr), intensive BP lowering (34.4 mo), bisphosphonates (12.4 mo), stool-blood colorectal screening (10.3 yr), mammography (10.7 yr), and tight A1C (`~8 yr`, UKPDS).

## 7-Step Clinical Workflow

1. **Check for an Emergency**: Screen for ACS, stroke, sepsis, severe hypoxia, anaphylaxis, major bleeding, ketoacidosis, overdose, active suicidal intent, cauda equina syndrome, and obstetric emergencies. Put emergency action first using localized numbers (`120 / 911 / 999`).
2. **Collect the Case**: Gather diagnoses, demographics, pregnancy/lactation, vitals, renal/hepatic labs, full medication list (incl. OTC/supplements), allergies with reactions, frailty/function, cost/access barriers, and patient priorities. Ask at most 3 plan-changing questions and still deliver a conditional draft. Tailor tone to the reader: **clinician** (orders for review) vs. **patient/family** (plain-language draft framing changes as questions to raise).
3. **Verify Live**: Use `references/clinical_guidelines_baseline.md` to know what to look up, then open the original guideline or label—search snippets are not enough. Link major sources with the check date once and mark unconfirmed claims `"not verified live"`.
4. **Set Risk and Goals**: Name the calculator, inputs, and result (never print a score if an input is missing). Set 3–5 `baseline → target` goals, at least one in the patient's own terms.
5. **Choose Interventions**: Compare realistic options including no new treatment, prefer multi-indication agents and single-pill combinations when supported, specify dose/route/frequency/titration/stop or review date, run the **whole-list medication review** (old + new, Beers 2023 + 2025 Alternatives, STOPP/START v3), and load specialty modules as needed.
6. **Plan Monitoring and Follow-Up**: Pair every active treatment with both a benefit check and a harm check (parameter, timing, threshold, action, owner). Add a named written sick-day plan where applicable, red flags, and next steps if goals are not met.
7. **Write and Check**: Default to `one_page_treatment_plan.md` (use `standard_treatment_plan.md` for complex 3–4 page plans). Run all **critical gates** in `assets/quality_checklist.md` and de-identify any copy leaving the care team.

## Guideline Baseline (`2026-12-27`)

`references/clinical_guidelines_baseline.md` is a **lookup index, not a citable source**. Items marked `†` were not re-checked on `2026-12-27` and must be verified live.

| Domain | Baseline Editions | Key Distinctions / Notes |
|---|---|---|
| **Diabetes** | ADA Standards of Care 2027 | Older-adult A1C goals (healthy `<7.0–7.5%`, complex `<8.0%`, poor health avoid relying on A1C); condition-driven drug selection (`†`); preconception `<6.5%`, pregnancy `<6%` |
| **CV Prevention, BP, Lipids, Aspirin** | ACC/AHA 2026 · AHA/ACC 2025 · USPSTF 2022 (`†`) · ESC/EAS 2025 (`†`) | BP uses `PREVENT-CVD`; lipids use `PREVENT-ASCVD`; Lp(a) once in every adult (Class 1); very-high-risk ASCVD LDL-C `<55 mg/dL` (Class 1) |
| **HF, ACS, AFib, Stroke** | ESC 2026 · ACC/AHA/HFSA 2022 · ACC/AHA 2025 (`†`) · ESC 2024 (`†`) · AHA/ASA 2026 | ESC 2026 defines HFrEF `<50%` / HFpEF `≥50%` (no HFmrEF) vs. US `≤40 / 41–49 / ≥50`—state which definition is used |
| **Kidney, Anemia, Contrast** | KDIGO 2024 (`†`) / 2026 · ACR 2026 · ESUR 2025 | Anemia: iron first; ESA over HIF-PHI first line (`2D`), **never combine**; contrast + metformin differs from stricter FDA label |
| **COPD & Asthma** | GOLD 2027 · GINA 2026 | GOLD A=LAMA, B/E=LABA+LAMA (+ICS in E by eosinophils); GINA: no SABA-only, ICS-formoterol preferred `≥12 yr`, O2 only if `SpO2 <92%` |
| **Infection & Sepsis** | SSC 2026 · IDSA 2025 · ATS 2025 (`†`) · IDSA/PIDS 2026 | Sepsis `30 mL/kg` in 3 h conditional/low certainty; complicated UTI `~7 days` if improving |
| **Rheumatology** | ACR 2025 · EULAR 2025 · ACR 2020 (`†`) | Lupus: HCQ for all, prednisone `≤5 mg/d` within 6 mo; RA: MTX + short-term steroid → bDMARD, weigh JAKi risks |
| **Mental Health & Sleep** | CANMAT 2023 · NICE NG222 / NG225 · AASM 2021 | No routine antidepressant first for `PHQ-9 <16` (NG222); no suicide risk scores to predict/triage (NG225); CBT-I first for insomnia |
| **Oncology & Screening** | NCCN/ESMO/ASCO (`†`) · ACS 2026 · ACOG 2026 · USPSTF 2018/2024 (`†`) | Colorectal starts at 45 (blood tests only if declining/unable to do stool or visual); self-collected HPV added |
| **Children, Pregnancy, Older Adults** | AAP 2026 · ESC 2025 (`†`) · UK MHRA · Beers 2023 + 2025 Alternatives · STOPP/START v3 | Valproate: MHRA restricts first start `<55 yr` (any sex); **no 2026 Beers edition** |

> **2025–2026 US Federal Independence Alert**: HHS appointed eight new USPSTF members in September 2026, and a court stayed the January 2026 childhood vaccine schedule and reconstituted ACIP votes in March 2026 (appeal pending). Verify legal status for newer statements and cross-check AAP, AAFP, ACOG, IDSA, NICE, or WHO.

## Critical Gates & Safety Guardrails

There is **no percentage score**: one failed critical gate blocks delivery.

- **10 universal critical gates**: Emergency · No invented facts · Doses verified · Contraindications & boxed warnings · Whole-list interactions · Safe stopping/never-stop drugs · Ratings quoted verbatim · Benefit + harm monitoring w/ thresholds · No conflicts · Privacy/de-identification.
- **7 plan-type critical gates**: Perioperative · Opioid · Mental health · Pregnancy/potential · Age `≥65`/frailty · Child · Oncology.
- **9 mistakes that cause harm**:
  1. Starting a beta-blocker on the day of surgery, or stopping a long-term one.
  2. Stopping basal insulin in type 1 diabetes for fasting, surgery, or illness.
  3. Telling heart failure patients to pause diuretics on their own without calling the clinic.
  4. Combining an ESA with a HIF-PHI, or an ACE inhibitor with an ARB.
  5. Starting an ACEi, ARB, SGLT2i, GLP-1 RA, or valproate without checking pregnancy potential.
  6. Stopping opioids, benzodiazepines, beta-blockers, corticosteroids, antiepileptics, or antidepressants abruptly.
  7. Using a suicide risk score to predict suicide or decide who gets care.
  8. Offering routine spinal injections or radiofrequency ablation for chronic non-cancer spine pain (BMJ 2025 strong against).
  9. Ordering emergency treatment for high BP without symptoms or organ damage.

## Privacy & De-Identification

- **Care-team copies** keep exact dates/identifiers inside the record system.
- **Shared copies** (teaching, publication, external tools) follow **HIPAA Safe Harbor**: remove all 18 identifiers, keep the **year only** (month+year is **not** allowed), write ages `>89` as `90 or older`, use relative times (`day 0`, `week 6`) and synthetic codes (`PT-001`).
- **42 CFR Part 2 (2024 final rule, full effect Feb 16, 2026)**: one consent can cover all future TPO; separate SUD counseling notes require separate consent; records still cannot be used against the patient in legal proceedings without specific consent or court order.
- Never claim a plan is `"HIPAA compliant"`, `"meets medical necessity"`, or satisfies billing/accreditation standards.

## Skill File Structure

```text
treatment-plans/
├── SKILL.md                                  # Core rules, 7-step workflow, 9 harmful mistakes, limits
├── README.md                                 # v2.2 overview and changelog
├── assets/
│   ├── one_page_treatment_plan.md            # Default 1-page clinical card
│   ├── standard_treatment_plan.md            # 3–4 page plan for complex/multimorbidity cases
│   └── quality_checklist.md                  # 10 universal + 7 plan-type critical gates + 6 quality points
└── references/
    ├── clinical_guidelines_baseline.md       # 10-domain lookup baseline (2026-12-27) & † markers
    ├── intervention_guidelines.md            # Core GRADE, med review, sick-day table, non-drug dosing, low-value care
    ├── specialty_specific_guidelines.md      # Perioperative, pain (NeuPSIG 2025 / BMJ 2025 / CDC 2022), mental health, rehab, multimorbidity
    ├── goal_setting_frameworks.md            # Patient-centered goals, shared decisions (ARR/NNT), time-to-benefit
    └── regulatory_compliance.md              # HIPAA Safe Harbor & 42 CFR Part 2
```

## Using the Skill

Copy the `treatment-plans/` directory into your agent's skills directory (for example, `~/.agents/skills/treatment-plans/` or `.claude/skills/treatment-plans/`). No scripts or external packages are required—the skill operates directly on its structured Markdown rules, templates, and reference files (using live web/label lookup when available).

**Related skill note:** For general medical questions, symptom triage, test interpretation, or study appraisal without a treatment plan, use `medical-consultation` instead.

## Disclaimer

AI-assisted drafts for review by a licensed clinician. The treating clinician confirms the diagnosis, real-time labs, allergies, and local drug labels, and makes the final prescribing decision.

---

# Clinical AI Agent 中文说明

面向循证医学的临床治疗方案技能（**`treatment-plans` v2.2.0**）：用于起草简短、个体化、可直接入病历、供执业医师审核的 Markdown 治疗方案（默认单页临床卡片，复杂病例 3–4 页）。

循证框架：**Core GRADE (BMJ 2025) + GRADE Evidence-to-Decision + GRADE GPS (2026)** · 指南基线：**`2026-12-27`** · 在线预览：<https://clinical.ndjp.net/>

> **核心公式**：最佳可得证据 × 当前患者基线风险、合并症与肝肾功能 × 患者真正诉求。

## v2.2.0 核心更新

- **证据等级只引用原文，不自行编造**：ACC/AHA、ESC、ADA、USPSTF 与 GRADE 各自保持原体系，绝不跨体系换算；自评必须标注 `provisional (my appraisal)`。
- **用“关键安全门槛”取代百分比评分**：只要有 1 项不安全项未通过即不可交付，杜绝高风险医嘱被平均分掩盖。
- **全面更正高危安全内容**：手术当日 β 阻滞剂、抗凝桥接、术前 RAASi、1 型糖尿病基础胰岛素、心衰病日用药、阿片剂量与渐减、脊柱介入、自杀风险评分、丙戊酸限制与 HIF-PHI 使用。
- **更正去标识化与隐私规则**：HIPAA Safe Harbor 共享副本日期**仅允许保留年份**（禁“月+年”，>89 岁写 `90 or older`），同步 2026 年 2 月 16 日全面生效的 **42 CFR Part 2** 新规。
- **单一真相源**：疾病目标值与指南版本统一收口于 `references/clinical_guidelines_baseline.md`，其余文件仅互链引用；标 `†` 的条目在 `2026-12-27` 未重新复核，使用前必须联网核实原文。

## 决定方案安全与诚实的 7 条铁律

1. **绝不编造患者事实**：缺失的 eGFR、体重、过敏史、妊娠状态或现用药统一列入 **Missing inputs**，相关医嘱必须写成条件式（“若 eGFR ≥30…；若更低…”）。
2. **只引用分级，不创造或换算**：照录来源原文体系，不把 `Class 1` 等同于“强推荐，高质量”；无发表分级时写“未见发表分级”或标 `provisional (my appraisal)` 并说明理由。
3. **真实抉择给出绝对效应**：写明基线风险、时间窗、对照、每 1,000 人事件数或 NNT/NNH（含 95% CI）；无数据时如实声明，不静默估算。
4. **面向患者真正感知的结局**：将 `HbA1c`、`LDL-C`、骨密度等明确标注为替代指标，并写出对应的真实临床终点。
5. **阈值必须绑定对应计算器**：`PREVENT-CVD`、`PREVENT-ASCVD`、`PCE` 与 `SCORE2` 结果各不相同，禁止混用阈值。
6. **权衡获益时间与治疗负担**：对比 Time-to-Benefit 与预期寿命，认真评估“做减法”（观察等待、简化方案、停用无效药物）。
7. **在方案内显式化解指南冲突**：多病共存下说明当前哪个目标优先及原因；当主要指南存在分歧时如实写出。

### 来源与排除政策（所有者政策）

- **证据来源**：仅采用国际指南、系统综述、同行评审试验及 FDA/EMA/MHRA 数据（含汇入中国试验的国际指南或综述）；排除中国来源的指南、期刊、监管与注册资料。如因此出现证据空白，应写明“按本技能来源政策未检索到符合条件的国际证据”，而非“无证据”。
- **不作为治疗推荐**：中草药方剂、针灸、拔罐、艾灸、顺势疗法、排毒/自然疗法、半脱位整脊、能量疗法，以及无确证适应证或缺乏记录的补充剂。但仍须记录患者正在使用的项目，用于排查相互作用或延误治疗风险。

## 循证框架要点

- **确定性（Core GRADE, BMJ 2025）**：`High / Moderate / Low / Very low` 针对的是**单一结局**的证据体，而非某个药物或整部指南。RCT 起始 High、非随机治疗研究起始 Low，按偏倚风险、不一致性、间接性、不精确性与发表偏倚降级；仅无严重问题的非随机研究可因大效应或剂量-反应关系升级。
- **推荐强度（GRADE EtD）**：先看利弊平衡、确定性与患者价值观，再看成本、公平、可接受性与可行性；“强推荐”仅用于几乎所有知情患者都会接受的抉择。
- **良好实践声明（GRADE GPS 2026）**：仅在指南明确以此标签发布时引用，不给自己的建议贴此标签。
- **共同决策与绝对效应**：在同一时间窗下用每 1,000 人展示选项与“不改变”，按 `ARR = CER × (1 − RR)`、`NNT = 1 / ARR` 计算；常见事件下勿将 OR 或 HR 当作 RR 直接代入。
- **获益时间（Time-to-Benefit）**：借助 ePrognosis 等工具结合临床判断评估预期寿命，对比预防性治疗获益时间（如他汀一级预防 2.5 年、强化降压 34.4 个月、双膦酸盐 12.4 个月、粪便潜血结直肠筛查 10.3 年、乳腺钼靶 10.7 年、A1C `<7%` 微血管获益约 8 年）。

## 7 步临床工作流

1. **急危重症筛查**：排查 ACS、卒中、脓毒症、重度低氧、过敏性休克、大出血、酮症酸中毒、过量、活跃自杀意图、马尾综合征与产科急症；若有则首行置顶急救行动（如 `[当地急救电话，如 120 / 911 / 999]`）。
2. **采集病例与确定读者**：记录诊断、年龄、性别、妊娠/哺乳、体征、肝肾功能、全用药（含 OTC 与补剂）、过敏及反应、衰弱与功能、费用可及性及患者诉求。最多追问 3 个关键问题，仍先输出条件式草稿；医生版写待审医嘱，患者版用平实语言将处方调整写成供沟通的问题。
3. **联网实时核验**：先查 `clinical_guidelines_baseline.md` 定位来源，再**打开原文**核实每个阈值、剂量、禁忌与黑框警告（搜索摘要不算）；注明核验日期与链接，未核实者标 `not verified live`。
4. **风险评估与目标设定**：写明计算工具、输入与结果（缺输入则不出分）；设 3–5 个 `基线 → 目标`，至少 1 个用患者自己的话表述。
5. **选择干预与全清单审药**：对比含“暂不加药”在内的选项，优先一药兼顾多病及单片复方制剂，写清剂量/途径/频次/滴定/停查日期；对新旧全部用药执行审查（Beers 2023+2025 替代方案、STOPP/START v3），按需加载围术期/疼痛/精神/康复/多病共存模块。
6. **监测与病日随访**：每项积极治疗均配获益+危害监测（指标、时机、阈值、动作、责任人），适用时附具名书面病日计划（强调心衰患者先致电诊所、T1D 基础胰岛素绝不停用）、急诊红旗与未达标下一步。
7. **成稿与关键门槛验收**：默认采用单页卡片 `one_page_treatment_plan.md`（复杂病例用 3–4 页 `standard_treatment_plan.md`），逐项核验 `quality_checklist.md` 关键安全门槛；对外共享副本完成去标识化。

## 10 大专科指南基线（`2026-12-27`）

完整条目、等级与原文链接见 [clinical_guidelines_baseline.md](treatment-plans/references/clinical_guidelines_baseline.md)（该文件仅用于检索指引，不可直接作为引用源；标 `†` 为待复核项）：

- **糖尿病**：ADA Standards of Care 2027（老年分层 A1C、妊娠前 `<6.5%`/孕期 `<6%`、按合并症选药 `†`）
- **心血管预防/血压/血脂/阿司匹林**：ACC/AHA 2026、AHA/ACC 2025、USPSTF 2022（`†`）、ESC/EAS 2025（`†`）——血压绑定 `PREVENT-CVD`，血脂绑定 `PREVENT-ASCVD`
- **心衰/冠心病/房颤/卒中**：ESC 2026（HFrEF `<50%` / HFpEF `≥50%` 无 HFmrEF）vs ACC/AHA/HFSA 2022、ACC/AHA 2025（`†`）、ESC 2024（`†`）、AHA/ASA 2026
- **肾脏/贫血/造影剂**：KDIGO 2024（`†`）/ 2026（ESA 优先于 HIF-PHI `2D`，严禁联用）、ACR 2026 / ESUR 2025（对比更严格的 FDA 二甲双胍说明书）
- **COPD 与哮喘**：GOLD 2027、GINA 2026（禁止单用 SABA，≥12 岁首选 ICS-福莫特罗，仅 `SpO2 <92%` 吸氧）
- **感染与脓毒症**：SSC 2026（30 mL/kg 属低确定性条件推荐）、IDSA 2025、ATS 2025（`†`）、IDSA/PIDS 2026
- **风湿免疫**：ACR 2025（狼疮）、EULAR 2025（RA/狼疮肾炎）、ACR 2020（痛风 `†`）
- **精神健康与睡眠**：CANMAT 2023、NICE NG222（`PHQ-9 <16` 不常规一线抗抑郁药）、NICE NG225（禁自杀风险分预测/分诊）、AASM 2021（CBT-I 一线）
- **肿瘤与筛查**：NCCN/ESMO/ASCO（`†`）、ACS 2026、ACOG 2026、USPSTF 2018/2024（`†`）
- **儿童/妊娠/老年**：AAP 2026、ESC 2025（`†`）、UK MHRA（丙戊酸 `<55 岁`双专科限制）、Beers 2023 + 2025 替代方案（**无 2026 版**）、STOPP/START v3

## 关键安全门槛与 9 类致害误区

- **无百分比评分**：10 项通用门槛 + 7 类专项门槛（围术期、阿片、精神健康、妊娠/育龄、`≥65`/衰弱、儿童、肿瘤），任意 1 项未过即阻断交付。
- **9 类严防误区**：手术当日新启或停用长期 β 阻滞剂；禁食/手术/生病停用 1 型糖尿病基础胰岛素；心衰患者自行病日停利尿剂；联用 ESA+HIF-PHI 或 ACEi+ARB；未查妊娠即启 ACEi/ARB/SGLT2i/GLP-1 RA/丙戊酸；骤停阿片/苯二氮卓/β 阻滞剂/激素/抗癫痫/抗抑郁药；用自杀风险分决定照护；慢性非癌性脊柱痛常规椎管内注射或射频消融（BMJ 2025 强不推荐）；对无症状、无靶器官损害的高血压读数启动急诊降压。

## 技能文件结构

```text
treatment-plans/
├── SKILL.md                                  # 7 条铁律、7 步工作流、9 类致害误区、适用边界
├── README.md                                 # v2.2 更新要点与中英文说明
├── assets/
│   ├── one_page_treatment_plan.md            # 默认单页临床卡片模板
│   ├── standard_treatment_plan.md            # 复杂病例 3–4 页完整版模板
│   └── quality_checklist.md                  # 关键安全门槛清单（10 通用 + 7 专项 + 6 质量要点）
└── references/
    ├── clinical_guidelines_baseline.md       # 10 大专科指南检索基线（2026-12-27，含 † 标记）
    ├── intervention_guidelines.md            # Core GRADE、全清单审药、病日用药、非药物剂量、低价值医疗
    ├── specialty_specific_guidelines.md      # 围术期、疼痛、精神健康、康复与多病共存
    ├── goal_setting_frameworks.md            # 目标设定、共同决策（ARR/NNT）与获益时间
    └── regulatory_compliance.md              # HIPAA Safe Harbor 去标识化与 42 CFR Part 2
```

## 安装与使用

将 `treatment-plans/` 目录复制到您的 Agent Skills 目录（如 `~/.agents/skills/treatment-plans/` 或 `.claude/skills/treatment-plans/`）即可直接使用，无需额外脚本或第三方依赖。

*提示：一般医学问答、症状分诊、化验解读或文献评价（无需制定治疗方案）请使用 `medical-consultation`。*

## 免责声明 / Disclaimer

AI 辅助生成的内容均为供执业临床医师审核的**草稿**，不构成医疗建议。最终诊断、实时肝肾功能指标、过敏史、当地药品说明书核查及处方决策均由执业医师决定。

## License

MIT License · bbylw
