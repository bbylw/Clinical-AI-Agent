# Treatment Plans (v2.2)

An agent skill that drafts short, individualized treatment plans for clinician review. It checks current international guidelines, quotes each source's own rating, shows absolute benefits and harms, and reviews medicines for safety.

## What Changed in v2.2

- **Ratings are quoted, not created.** ACC/AHA, ESC, ADA, USPSTF and GRADE ratings stay in their own systems. Own appraisals are labelled provisional.
- **Corrected safety content**: day-of-surgery beta-blockers, anticoagulant bridging, RAAS inhibitors before surgery, type 1 diabetes insulin, heart failure on sick days, opioid dose and taper advice, spinal procedures, suicide risk scores, valproate, and HIF-PHI use.
- **Corrected privacy content**: Safe Harbor allows the year only, and 42 CFR Part 2 reflects the 2024 rule.
- **Critical gates replace the percentage score**, so one unsafe order cannot be averaged away.
- **Each fact has one home.** The baseline file holds disease targets; the other files link to it.

## Files

| File | Purpose |
|---|---|
| `SKILL.md` | Rules, 7-step workflow, common harmful mistakes |
| `assets/one_page_treatment_plan.md` | Default 1-page plan |
| `assets/standard_treatment_plan.md` | Longer plan for complex cases |
| `assets/quality_checklist.md` | Critical gates before delivery |
| `references/clinical_guidelines_baseline.md` | Guideline editions and targets to verify live |
| `references/intervention_guidelines.md` | Certainty, medication review, sick days, non-drug care |
| `references/specialty_specific_guidelines.md` | Perioperative, pain, mental health, rehabilitation, multimorbidity |
| `references/goal_setting_frameworks.md` | Goals, shared decisions, time-to-benefit |
| `references/regulatory_compliance.md` | De-identification and documentation |

Items marked † were not re-checked on 2026-12-27.

## 中文说明

本技能用于起草简短、个体化、供临床医生审核的治疗方案，默认单页，复杂病例用完整版。

**v2.2 要点**

- 证据等级只引用来源原文，不自行编造，也不在不同分级体系之间换算
- 更正围手术期、阿片类药物、脊柱介入、病日用药、自杀风险评估、丙戊酸和 HIF-PHI 等安全内容
- 更正去标识化规则：日期只能保留年份
- 用“关键安全门槛”取代百分比评分
- 不使用中国来源的指南、期刊和监管资料；非循证疗法不作为治疗推荐
- 标 † 的条目在 2026-12-27 未重新核查，使用前须联网核实

一般医学问答、症状分诊或研究评价请用 `medical-consultation`。

## Disclaimer

AI-assisted drafts for clinician review. The treating clinician confirms the diagnosis, labs, allergies and local labels, and makes the prescribing decision. / 本技能生成的内容为草稿，最终诊断与处方由执业医师决定。

MIT License
