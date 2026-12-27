import { describe, expect, it } from 'vite-plus/test';
import {
  calculateSharedDecisionEffects,
  classifyTimeToBenefit,
  evaluateCriticalGates,
  scanSafeHarborText,
  segmentSafeHarborText,
} from './clinicalCalc';

describe('calculateSharedDecisionEffects', () => {
  it('computes exact ARR, NNT, ARI, and NNH per 1,000', () => {
    const result = calculateSharedDecisionEffects({
      cerPer1000: 100,
      benefitRr: 0.75,
      harmCerPer1000: 20,
      harmRr: 1.5,
    });

    expect(result.valid).toBe(true);
    expect(result.baselineEvents).toBe(100);
    expect(result.treatedEvents).toBe(75);
    expect(result.arrPer1000).toBe(25);
    expect(result.nnt).toBe(40);
    expect(result.baselineHarms).toBe(20);
    expect(result.treatedHarms).toBe(30);
    expect(result.ariPer1000).toBe(10);
    expect(result.nnh).toBe(100);
  });

  it('returns null NNT/NNH when RR shows no benefit or no added harm', () => {
    const result = calculateSharedDecisionEffects({
      cerPer1000: 50,
      benefitRr: 1,
      harmCerPer1000: 10,
      harmRr: 1,
    });
    expect(result.valid).toBe(true);
    expect(result.nnt).toBeNull();
    expect(result.nnh).toBeNull();
  });

  it('rejects out-of-range rates and negative relative risk', () => {
    expect(
      calculateSharedDecisionEffects({
        cerPer1000: 1200,
        benefitRr: 0.8,
        harmCerPer1000: 10,
        harmRr: 1.2,
      }).valid,
    ).toBe(false);

    expect(
      calculateSharedDecisionEffects({
        cerPer1000: 100,
        benefitRr: -0.2,
        harmCerPer1000: 10,
        harmRr: 1.2,
      }).valid,
    ).toBe(false);
  });
});

describe('evaluateCriticalGates', () => {
  it('fails readiness when even one critical gate fails', () => {
    const result = evaluateCriticalGates(['a', 'b', 'c'], {
      a: 'pass',
      b: 'pass',
      c: 'fail',
    });
    expect(result.ready).toBe(false);
    expect(result.passedCount).toBe(2);
    expect(result.failedIds).toEqual(['c']);
    expect(result.uncheckedIds).toEqual([]);
  });

  it('fails readiness when any gate is unchecked', () => {
    const result = evaluateCriticalGates(['a', 'b'], {
      a: 'pass',
    });
    expect(result.ready).toBe(false);
    expect(result.uncheckedIds).toEqual(['b']);
  });

  it('passes only when every required gate passes', () => {
    const result = evaluateCriticalGates(['a', 'b'], {
      a: 'pass',
      b: 'pass',
    });
    expect(result.ready).toBe(true);
    expect(result.failedIds).toEqual([]);
    expect(result.uncheckedIds).toEqual([]);
  });
});

describe('scanSafeHarborText', () => {
  it('flags exact dates, month+year, age >89, emails, phones, MRN, URLs, and IPs', () => {
    const sample =
      'Patient age 92 seen March 2026, surgery 2026-04-12. MRN: AB12345. Contact a@b.com or 555-234-5678. https://example.org 192.168.1.10';
    const findings = scanSafeHarborText(sample);
    const rules = new Set(findings.map((f) => f.ruleId));

    expect(rules.has('age-over-89')).toBe(true);
    expect(rules.has('month-year')).toBe(true);
    expect(rules.has('exact-date')).toBe(true);
    expect(rules.has('mrn')).toBe(true);
    expect(rules.has('email')).toBe(true);
    expect(rules.has('phone')).toBe(true);
    expect(rules.has('url')).toBe(true);
    expect(rules.has('ip')).toBe(true);
  });

  it('allows year-only and relative time wording', () => {
    const clean =
      'PT-001, age 58, seen in 2026, surgery about 5 weeks after the first visit. Age 90 or older should be formatted carefully.';
    const findings = scanSafeHarborText(clean);
    expect(findings.filter((f) => f.ruleId === 'exact-date' || f.ruleId === 'month-year')).toEqual(
      [],
    );
  });

  it('flags Chinese month-year and age >89', () => {
    const zh = '患者 91岁，2026年3月就诊，病历号：H998877';
    const findings = scanSafeHarborText(zh);
    const rules = new Set(findings.map((f) => f.ruleId));
    expect(rules.has('age-over-89')).toBe(true);
    expect(rules.has('month-year')).toBe(true);
    expect(rules.has('mrn')).toBe(true);
  });
});

describe('classifyTimeToBenefit', () => {
  it('classifies life expectancy relative to point estimate and CI bounds', () => {
    expect(classifyTimeToBenefit(10, 2.5, 1.7, 3.4)).toBe('fits');
    expect(classifyTimeToBenefit(2.5, 2.5, 1.7, 3.4)).toBe('borderline');
    expect(classifyTimeToBenefit(1.2, 2.5, 1.7, 3.4)).toBe('unlikely');
  });

  it('uses symmetric fallback window when CI is absent', () => {
    expect(classifyTimeToBenefit(12, 8)).toBe('fits');
    expect(classifyTimeToBenefit(8, 8)).toBe('borderline');
    expect(classifyTimeToBenefit(4, 8)).toBe('unlikely');
  });
});

describe('segmentSafeHarborText', () => {
  it('splits text into non-overlapping highlighted and plain segments', () => {
    const text = 'Seen 2026-04-12, email a@b.com.';
    const findings = scanSafeHarborText(text);
    const segments = segmentSafeHarborText(text, findings);
    expect(segments.map((s) => s.text).join('')).toBe(text);
    expect(segments.filter((s) => s.ruleId).map((s) => s.ruleId)).toEqual(['exact-date', 'email']);
  });
});
