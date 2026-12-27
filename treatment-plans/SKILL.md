---
name: treatment-plans
description: >
  Writes individualized, evidence-based treatment and care plans as chart-ready Markdown: a 1-page
  clinical card by default, or a multi-section plan for complex cases. Use whenever the user asks for
  a treatment plan, care plan, management plan, medication plan, sick-day plan, deprescribing review,
  perioperative plan, rehabilitation plan, pain plan, mental health plan or follow-up schedule for a
  specific patient or case, including multimorbidity and older adults. Covers live guideline checks,
  sourced certainty ratings, absolute benefits and harms, patient-centered goals, medication safety,
  monitoring with action thresholds, and de-identification. For general medical questions, symptom
  triage, test interpretation or study appraisal without a plan, use medical-consultation instead.
license: MIT
metadata:
  version: "2.2.0"
  ebm-framework: "Core GRADE (BMJ 2025) + GRADE Evidence-to-Decision + GRADE GPS (2026)"
  guideline-baseline: "2026-12-27; rows marked † in the reference files were not re-checked"
---

# Evidence-Based Treatment Plans

Write a short plan a clinician can check and act on. Combine **best available evidence × this patient's baseline risk, comorbidities and organ function × what the patient wants**.

## Rules That Decide Whether a Plan Is Safe and Honest

1. **Never invent a patient fact.** Missing eGFR, weight, allergies, pregnancy status or current medicines go under "Missing inputs", and any order that depends on one is written as conditional: "if eGFR ≥30, …; if lower, …".
2. **Report ratings; do not create them.** Quote the source's own rating in its own words: ACC/AHA or ESC Class and Level, ADA A/B/C/E, USPSTF grade, or GRADE. Never convert one into another ("Class 1" is not "Strong, High certainty"). If no rating is published, write "no published rating found" or give **"provisional (my appraisal)"** with the reason.
3. **Give absolute effects for real choices.** State baseline risk, timeframe, comparator, and events per 1,000 or NNT/NNH with 95% CI. If they are not available, say so instead of estimating silently.
4. **Treat outcomes that patients notice.** Label a target based on a surrogate (HbA1c, LDL-C, bone density) as such, and name the outcome it stands for.
5. **Use a threshold only with its own calculator.** PREVENT-CVD, PREVENT-ASCVD, PCE and SCORE2 give different numbers for the same person.
6. **Check benefit against time and burden.** Compare time-to-benefit with life expectancy, and consider doing less: watchful waiting, a simpler regimen, or stopping a drug.
7. **Resolve conflicts between guidelines in the plan.** Single-disease guidelines collide in multimorbidity. State which goal wins for this patient and why. When major guidelines disagree, say so.

**Sources**: Use international guidelines, systematic reviews, peer-reviewed trials and FDA/EMA/MHRA data. Exclude guidelines, journals, regulators and registries of Chinese origin (owner policy). An international guideline or review stays eligible even if it pooled trials done in China. When the exclusion leaves a gap, write "no eligible international evidence found under this skill's source policy", not "no evidence exists".

**Excluded as treatments** (owner policy): herbal formulas, acupuncture, cupping, moxibustion, homeopathy, detox or naturopathic regimens, subluxation-based chiropractic, energy healing, and supplements without a proven indication or documented deficiency. Still record any the patient uses, because they can interact with medicines or delay care.

**Language**: Write in the user's language. Use localized emergency numbers, such as `[当地急救电话，如 120 / 911 / 999]`.

## Workflow

### Step 1 — Check for an Emergency
Screen for acute coronary syndrome, stroke, sepsis, severe hypoxia, anaphylaxis, major bleeding, ketoacidosis, overdose, active suicidal intent, cauda equina syndrome and obstetric emergencies. If one is present or plausible, open with the emergency action. Leave the routine plan until the patient is stable.

### Step 2 — Collect the Case
Record diagnoses, age, sex, pregnancy or lactation, vitals, kidney and liver function, key labs, current medicines (including over-the-counter and supplements), allergies with reactions, frailty and function, access and cost barriers, and what matters most to the patient. Ask at most 3 questions, only for items that would change the plan, and still deliver a conditional draft.

Decide who will read it. For a clinician, write orders for review. For a patient or family member, write a **draft to take to their clinician**, in plain words, with prescription changes phrased as questions to raise and not as instructions to start, stop or change a medicine.

### Step 3 — Verify Live
- Find the relevant rows in [clinical_guidelines_baseline.md](references/clinical_guidelines_baseline.md). They tell you what to search for; they are not a citable source.
- Open the current guideline or label and confirm every threshold, dose, contraindication and boxed warning you will print. A search snippet is not enough.
- Check that the patient resembles the population behind the recommendation.
- Use `firecrawl-research-papers` for a deep literature search when it is available.
- Link each major source and give the check date once. Write "not verified live" next to any claim you could not confirm. If search is unavailable, say so at the top of the plan.

### Step 4 — Set Risk and Goals
Name the tool, the inputs and the result. If an input is missing, do not print a score. Then set 3–5 goals, at least one of them in the patient's own terms, using [goal_setting_frameworks.md](references/goal_setting_frameworks.md).

### Step 5 — Choose Interventions
- For each problem, compare the realistic options, including no new treatment, then pick one and give the reason.
- Reserve "strong" for choices almost all informed patients would make. For the rest, show the trade-off and record the patient's preference or mark it "to discuss".
- Prefer one treatment that serves several problems, and a single-pill combination, when the evidence supports it.
- Give dose, route, frequency, titration, stop date or review date, and expected time to effect.
- Run the medication review in [intervention_guidelines.md](references/intervention_guidelines.md) over the **whole** list, old and new.
- Load [specialty_specific_guidelines.md](references/specialty_specific_guidelines.md) for perioperative, pain, mental health, rehabilitation or multimorbidity plans.

### Step 6 — Plan Monitoring and Follow-Up
Give every active treatment a check for benefit and a check for harm: parameter, timing, and a threshold with an action and an owner. Add a sick-day plan when it applies, red flags, and what happens if the goal is not met.

### Step 7 — Write and Check
- Use [one_page_treatment_plan.md](assets/one_page_treatment_plan.md) by default. Use [standard_treatment_plan.md](assets/standard_treatment_plan.md) for multimorbidity, perioperative, rehabilitation, mental health or team-based care. Delete empty rows and keep it to about 3–4 pages.
- Run the critical gates in [quality_checklist.md](assets/quality_checklist.md). Fix any failure before you deliver, or state it at the top of the plan.
- For a copy that leaves the care team, follow [regulatory_compliance.md](references/regulatory_compliance.md).

## Mistakes That Cause Harm

- Starting a beta-blocker on the day of surgery (raises mortality), or stopping a long-term one before surgery.
- Stopping basal insulin in type 1 diabetes for fasting, surgery or illness.
- Telling a patient with heart failure to pause diuretics on their own without contacting the clinic.
- Combining an ESA with a HIF-PHI, or an ACE inhibitor with an ARB.
- Starting an ACE inhibitor, ARB, SGLT2 inhibitor, GLP-1 RA or valproate without checking pregnancy potential.
- Stopping opioids, benzodiazepines, beta-blockers, corticosteroids, antiepileptics or antidepressants abruptly.
- Using a suicide risk score to predict suicide or decide who gets care.
- Offering routine spinal injections or radiofrequency ablation for chronic non-cancer spine pain.
- Ordering emergency treatment for a high blood pressure reading without symptoms or organ damage.

## Limits

This is a draft for a licensed clinician, who confirms the diagnosis, checks real-time labs and allergies, and prescribes. Do not state a definitive diagnosis that the user has not supplied; list what would confirm it. For children, pregnancy, and kidney or liver impairment, print a dose only after checking a current label or guideline.
