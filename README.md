# Clinical AI Agent (`treatment-plans` v2.2.0)

Short, individualized, evidence-based treatment-plan drafts for clinician review—paired with an interactive web showcase built with **Vite+ (`vite-plus`) + pnpm + React 19 + TypeScript 7 + Tailwind CSS v4**.

Live site: **<https://clinical.ndjp.net/>**

---

## What Changed in v2.2.0

- **Framework**: `Core GRADE (BMJ 2025) + GRADE Evidence-to-Decision + GRADE GPS (2026)`
- **Guideline baseline**: `2026-12-27` (rows marked `†` in reference files were not re-checked and must be verified live before use)
- **Ratings are quoted, not created**: ACC/AHA, ESC, ADA, USPSTF, and GRADE ratings remain in their own systems; own appraisals are labelled `provisional (my appraisal)`.
- **Zero-tolerance critical gates**: Replaced percentage scoring so one unsafe order cannot be averaged away.
- **Corrected safety content**: Day-of-surgery beta-blockers, anticoagulant bridging, RAAS inhibitors before surgery, type 1 diabetes basal insulin, heart failure sick days, opioid dose/taper guidance, chronic spine procedures, suicide risk scores, valproate restrictions, and HIF-PHI use.
- **Corrected privacy rules**: HIPAA Safe Harbor keeps the **year only** (no month+year; ages >89 written `90 or older`), plus **42 CFR Part 2** reflecting the 2024 final rule effective February 16, 2026.
- **Single source of truth**: `clinical_guidelines_baseline.md` holds disease targets and editions; the other files link to it. The website imports all 10 Markdown files directly at build time (`?raw`) to guarantee zero drift.

## Skill Architecture (`treatment-plans/`)

```text
treatment-plans/
├── SKILL.md                                  # 7 rules, 7-step workflow, 9 harmful mistakes, limits
├── README.md                                 # v2.2 changelog and bilingual overview
├── assets/
│   ├── one_page_treatment_plan.md            # Default 1-page clinical card
│   ├── standard_treatment_plan.md            # 3–4 page plan for complex cases
│   └── quality_checklist.md                  # 10 universal + 7 plan-type critical gates
└── references/
    ├── clinical_guidelines_baseline.md       # 10-domain baseline (2026-12-27), † markers, release calendar
    ├── intervention_guidelines.md            # Certainty, med review, sick days, non-drug dosing, low-value care
    ├── specialty_specific_guidelines.md      # Perioperative, pain, mental health, rehab, multimorbidity
    ├── goal_setting_frameworks.md            # Patient-centered goals, shared decisions, time-to-benefit
    └── regulatory_compliance.md              # HIPAA Safe Harbor & 42 CFR Part 2
```

## Web Stack & Local Development

- **Toolchain**: `vite-plus@1.12.0` (Vite 8.4.5, Rolldown 1.5.1, Vitest 5.1.2, Oxlint 1.99.0, Oxfmt 0.84.0, tsrs 7.1.0) + `pnpm@12.31.0` + Node.js `26` LTS (`.nvmrc`)
- **UI**: React 19.3 + TypeScript 7.1 + Tailwind CSS 4.3 + `lucide-react` 1.96
- **Interactive workbench (100% browser-local)**:
  1. Zero-tolerance Critical Gates auditor (no % score) with plan-type toggles & Markdown copy
  2. Absolute Effects (`ARR` / `NNT` / `ARI` / `NNH`) shared-decision calculator with 10×10 icon array
  3. Named Sick-Day Plan card builder with heart failure & type 1 diabetes alerts
  4. Perioperative medication table (14 classes), NeuPSIG 2025 NNT/NNH chart, and Time-to-Benefit visual chart
  5. Local synthetic HIPAA Safe Harbor regex helper, 18-identifier list, and 42 CFR Part 2 summary
- **Single-source skill browser**: Live rendered preview & raw Markdown download for all 10 files in `treatment-plans/`.

```bash
pnpm install
pnpm dev       # Start Vite+ dev server (vp dev)
pnpm check     # Format + lint + type checks (vp check)
pnpm test      # Run Vitest unit tests (vp test run)
pnpm build     # Production build to dist/ (vp build)
pnpm verify    # Run vp check && tsc --noEmit && vp test run && vp build
```

## Deployment (GitHub Pages)

This repository deploys `./dist` via `.github/workflows/deploy.yml` using `actions/checkout@v7`, `pnpm/action-setup@v6`, `actions/setup-node@v7` (Node.js 26 LTS via `.nvmrc`), `actions/upload-pages-artifact@v5`, and `actions/deploy-pages@v5`.
GitHub Pages is configured to build from **GitHub Actions** (`build_type: "workflow"`), with custom domain `clinical.ndjp.net` preserved in both `CNAME` and `public/CNAME`.

---

# Clinical AI Agent 中文说明（`treatment-plans` v2.2.0）

基于最新本地 `treatment-plans` v2.2.0 技能全面升级：起草简短、个体化、供执业医师审核的循证治疗方案（默认单页临床卡片，复杂病例 3–4 页）。配套交互式文档站已迁移至 **Vite+ (`vite-plus`) + pnpm + React 19 + TypeScript 7 + Tailwind CSS v4**。

在线访问：**<https://clinical.ndjp.net/>**

## v2.2.0 核心更新

- **循证框架**：`Core GRADE (BMJ 2025) + GRADE Evidence-to-Decision + GRADE GPS (2026)`
- **指南基线日期**：`2026-12-27`（标 `†` 的条目尚未于该日期重新核查，使用前须联网核实原文）
- **证据等级原样引用**：只引用来源自身体系（ACC/AHA、ESC、ADA、USPSTF、GRADE），不跨体系换算；自评须标注 `provisional (my appraisal)`。
- **关键安全门槛取代百分比评分**：任何 1 项关键门槛未通过即不得交付，防止单一致害医嘱被平均分掩盖。
- **安全内容全面纠偏**：手术当日 β 阻滞剂、抗凝桥接、术前 RAASi、1 型糖尿病基础胰岛素、心衰病日用药、阿片减量、慢性脊柱介入、自杀风险评分、丙戊酸限制及 HIF-PHI 使用。
- **隐私去标识化纠偏**：Safe Harbor 共享副本日期**仅保留年份**（禁“月+年”，>89 岁写 `90 or older`），同步 2026 年 2 月全面生效的 42 CFR Part 2 新规，且不自称“HIPAA 合规”。
- **来源与排除政策**：遵循技能所有者政策，仅采用国际指南、系统综述、同行评审试验及 FDA/EMA/MHRA 数据，不使用中国来源指南/期刊/监管资料；非循证疗法不作为治疗推荐。

## 网站技术栈与常用命令

- **构建工具链**：`vite-plus@1.12.0`（Vite 8.4.5 / Rolldown 1.5.1 / Vitest 5.1.2 / Oxlint 1.99.0 / Oxfmt 0.84.0 / tsrs 7.1.0）+ `pnpm@12.31.0` + Node.js `26` LTS（`.nvmrc`）
- **前端框架**：React 19.3 + TypeScript 7.1 + Tailwind CSS 4.3 + `lucide-react` 1.96
- **CI/CD Actions**：`checkout@v7`、`pnpm/action-setup@v6`、`setup-node@v7`、`upload-pages-artifact@v5`、`deploy-pages@v5`
- **特性**：中英双语切换、深色/浅色临床阅读主题、10 大专科基线检索与 `†` 待复核筛选、5 大纯浏览器端交互式临床工作台、直连仓库 10 份 Markdown 源文件的实时预览与下载。

```bash
pnpm install
pnpm dev       # 启动开发服务器
pnpm verify    # 执行 vp check、tsc --noEmit、单元测试与生产构建
```

## Disclaimer / 免责声明

AI-assisted drafts for review by a licensed clinician. The treating clinician confirms the diagnosis, real-time labs, allergies, and local drug labels, and makes the final prescribing decision.

本技能与网站生成及展示的内容均为供执业医师审核的 AI 辅助草稿，不构成医疗建议。最终诊断、实时化验、过敏史、当地药品说明书核查及处方决策均由执业医师负责。

## License

MIT License · bbylw
