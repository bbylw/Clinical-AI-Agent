export interface SharedDecisionInput {
  /** Baseline event rate per 1,000 people over the timeframe (CER * 1000). */
  cerPer1000: number;
  /** Relative risk (RR) for primary benefit outcome (e.g. 0.75 means 25% RRR). */
  benefitRr: number;
  /** Baseline harm rate per 1,000 people over the same timeframe. */
  harmCerPer1000: number;
  /** Relative risk (RR) for main harm outcome (e.g. 1.50 means 50% higher risk). */
  harmRr: number;
}

export interface SharedDecisionResult {
  valid: boolean;
  error?: string;
  baselineEvents: number;
  treatedEvents: number;
  arrPer1000: number;
  /** Positive = benefit (events prevented); negative = added events. */
  netBenefitPer1000: number;
  nnt: number | null;
  baselineHarms: number;
  treatedHarms: number;
  ariPer1000: number;
  nnh: number | null;
}

export function calculateSharedDecisionEffects(input: SharedDecisionInput): SharedDecisionResult {
  const { cerPer1000, benefitRr, harmCerPer1000, harmRr } = input;

  if (
    !Number.isFinite(cerPer1000) ||
    !Number.isFinite(benefitRr) ||
    !Number.isFinite(harmCerPer1000) ||
    !Number.isFinite(harmRr) ||
    cerPer1000 < 0 ||
    cerPer1000 > 1000 ||
    harmCerPer1000 < 0 ||
    harmCerPer1000 > 1000 ||
    benefitRr < 0 ||
    harmRr < 0
  ) {
    return {
      valid: false,
      error: 'Rates must be between 0 and 1,000 and relative risks must be non-negative.',
      baselineEvents: 0,
      treatedEvents: 0,
      arrPer1000: 0,
      netBenefitPer1000: 0,
      nnt: null,
      baselineHarms: 0,
      treatedHarms: 0,
      ariPer1000: 0,
      nnh: null,
    };
  }

  const cer = cerPer1000 / 1000;
  const harmCer = harmCerPer1000 / 1000;

  const treatedEvents = Math.min(1000, Math.max(0, cerPer1000 * benefitRr));
  const arr = cer * (1 - benefitRr);
  const arrPer1000 = cerPer1000 - treatedEvents;
  const nnt = arr > 0 ? 1 / arr : null;

  const treatedHarms = Math.min(1000, Math.max(0, harmCerPer1000 * harmRr));
  const ari = harmCer * (harmRr - 1);
  const ariPer1000 = treatedHarms - harmCerPer1000;
  const nnh = ari > 0 ? 1 / ari : null;

  return {
    valid: true,
    baselineEvents: Number(cerPer1000.toFixed(1)),
    treatedEvents: Number(treatedEvents.toFixed(1)),
    arrPer1000: Number(arrPer1000.toFixed(1)),
    netBenefitPer1000: Number(arrPer1000.toFixed(1)),
    nnt: nnt !== null ? Number(nnt.toFixed(1)) : null,
    baselineHarms: Number(harmCerPer1000.toFixed(1)),
    treatedHarms: Number(treatedHarms.toFixed(1)),
    ariPer1000: Number(ariPer1000.toFixed(1)),
    nnh: nnh !== null ? Number(nnh.toFixed(1)) : null,
  };
}

export type GateStatus = 'pass' | 'fail' | 'unchecked';

export interface GateEvaluation {
  ready: boolean;
  passedCount: number;
  failedIds: string[];
  uncheckedIds: string[];
  totalRequired: number;
}

/**
 * Enforces v2.2.0 critical-gate policy: NO percentage score.
 * One failed or unchecked critical gate means the plan is not ready.
 */
export function evaluateCriticalGates(
  requiredIds: string[],
  statuses: Record<string, GateStatus>,
): GateEvaluation {
  let passedCount = 0;
  const failedIds: string[] = [];
  const uncheckedIds: string[] = [];

  for (const id of requiredIds) {
    const status = statuses[id] ?? 'unchecked';
    if (status === 'pass') {
      passedCount += 1;
    } else if (status === 'fail') {
      failedIds.push(id);
    } else {
      uncheckedIds.push(id);
    }
  }

  return {
    ready: requiredIds.length > 0 && failedIds.length === 0 && uncheckedIds.length === 0,
    passedCount,
    failedIds,
    uncheckedIds,
    totalRequired: requiredIds.length,
  };
}

export type SafeHarborRuleId =
  | 'exact-date'
  | 'month-year'
  | 'age-over-89'
  | 'email'
  | 'phone'
  | 'ssn'
  | 'mrn'
  | 'url'
  | 'ip';

export interface SafeHarborFinding {
  ruleId: SafeHarborRuleId;
  match: string;
  index: number;
}

interface SafeHarborPattern {
  ruleId: SafeHarborRuleId;
  regex: RegExp;
}

const SAFE_HARBOR_PATTERNS: SafeHarborPattern[] = [
  {
    ruleId: 'exact-date',
    // YYYY-MM-DD, YYYY/MM/DD, MM/DD/YYYY, YYYY年M月D日
    regex:
      /\b(?:\d{4}[-/]\d{1,2}[-/]\d{1,2}|\d{1,2}[-/]\d{1,2}[-/]\d{4})\b|\d{4}\s*年\s*\d{1,2}\s*月\s*\d{1,2}\s*日|\b(?:Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Sept|Oct|Nov|Dec)[a-z]*\.?\s+\d{1,2},?\s+\d{4}\b|\b\d{1,2}\s+(?:Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Sept|Oct|Nov|Dec)[a-z]*\.?\s+\d{4}\b/gi,
  },
  {
    ruleId: 'month-year',
    // Month name + year (explicitly disallowed under Safe Harbor!)
    regex:
      /\b(?:January|February|March|April|May|June|July|August|September|October|November|December|Jan|Feb|Mar|Apr|Jun|Jul|Aug|Sep|Sept|Oct|Nov|Dec)\.?\s+\d{4}\b|\d{4}\s*年\s*\d{1,2}\s*月(?!\s*\d{1,2}\s*日)/gi,
  },
  {
    ruleId: 'age-over-89',
    // Matches 90..129 years old / 90岁..129岁 / age 92 (exempting “90 or older”)
    regex:
      /(?:\b(?:age(?:d)?\s*)?(9\d|1[0-2]\d)\s*(?:years?(?:\s*old)?|y\/o|yo|yr|yrs)\b|\b(?:age(?:d)?)\s*[:=]?\s*(9\d|1[0-2]\d)(?!\s*or\s+older)\b|(9\d|1[0-2]\d)\s*岁(?!\s*(?:及以上|或以上)))/gi,
  },
  {
    ruleId: 'email',
    regex: /\b[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}\b/g,
  },
  {
    ruleId: 'phone',
    regex:
      /(?:\+?\d{1,3}[\s.-]?)?\(?\d{3}\)?[\s.-]\d{3}[\s.-]\d{4}\b|\b1[3-9]\d{9}\b|\b\d{3,4}-\d{7,8}\b/g,
  },
  {
    ruleId: 'ssn',
    regex: /\b\d{3}-\d{2}-\d{4}\b/g,
  },
  {
    ruleId: 'mrn',
    regex: /(?:\bMRN|病历号|住院号|门诊号|就诊卡号)\s*[:：#]?\s*[A-Za-z0-9-]{4,}/gi,
  },
  {
    ruleId: 'url',
    regex: /\bhttps?:\/\/[^\s)>"']+/gi,
  },
  {
    ruleId: 'ip',
    regex: /\b(?:(?:25[0-5]|2[0-4]\d|1\d\d|[1-9]?\d)\.){3}(?:25[0-5]|2[0-4]\d|1\d\d|[1-9]?\d)\b/g,
  },
];

/**
 * Local, client-side heuristic scanner for common HIPAA Safe Harbor identifier patterns.
 * This does NOT replace qualified privacy review and does NOT guarantee compliance.
 */
export function scanSafeHarborText(text: string): SafeHarborFinding[] {
  const findings: SafeHarborFinding[] = [];
  const exactDateRanges: Array<[number, number]> = [];

  for (const { ruleId, regex } of SAFE_HARBOR_PATTERNS) {
    const fresh = new RegExp(regex.source, regex.flags);
    let match: RegExpExecArray | null;
    while ((match = fresh.exec(text)) !== null) {
      const start = match.index;
      const end = start + match[0].length;
      if (ruleId === 'exact-date') {
        exactDateRanges.push([start, end]);
      }
      if (ruleId === 'month-year' && exactDateRanges.some(([s, e]) => start >= s && end <= e)) {
        continue;
      }
      findings.push({
        ruleId,
        match: match[0],
        index: start,
      });
    }
  }

  return findings.sort((a, b) => a.index - b.index);
}

export type HorizonFit = 'fits' | 'borderline' | 'unlikely';

/**
 * Compares estimated life expectancy against a treatment's time-to-benefit (and 95% CI when available).
 */
export function classifyTimeToBenefit(
  lifeExpectancyYears: number,
  pointYears: number,
  ciLowYears?: number,
  ciHighYears?: number,
): HorizonFit {
  const low = ciLowYears ?? pointYears * 0.75;
  const high = ciHighYears ?? pointYears * 1.25;
  if (lifeExpectancyYears >= high) return 'fits';
  if (lifeExpectancyYears <= low) return 'unlikely';
  return 'borderline';
}

export interface SafeHarborSegment {
  text: string;
  ruleId?: SafeHarborRuleId;
}

/**
 * Splits text into plain and highlighted segments for non-overlapping inline preview.
 */
export function segmentSafeHarborText(
  text: string,
  findings: SafeHarborFinding[],
): SafeHarborSegment[] {
  if (findings.length === 0) return [{ text }];
  const sorted = [...findings].sort((a, b) => a.index - b.index || b.match.length - a.match.length);
  const segments: SafeHarborSegment[] = [];
  let cursor = 0;

  for (const f of sorted) {
    if (f.index < cursor) continue;
    if (f.index > cursor) {
      segments.push({ text: text.slice(cursor, f.index) });
    }
    segments.push({ text: f.match, ruleId: f.ruleId });
    cursor = f.index + f.match.length;
  }

  if (cursor < text.length) {
    segments.push({ text: text.slice(cursor) });
  }
  return segments;
}
