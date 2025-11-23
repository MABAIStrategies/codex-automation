import { describe, expect, it } from 'vitest';
import { calculateAnnualValue, calculateMultiYearRoi, calculatePaybackWeeks } from '../src/utils/roi';

describe('ROI calculations', () => {
  const baseInputs = {
    avgHourlyCost: 80,
    hoursSavedPerWeek: 10,
    automationUptakeRate: 75,
  } as Record<string, number>;

  it('computes annual value with adoption', () => {
    expect(calculateAnnualValue(baseInputs)).toBeCloseTo(80 * 10 * 48 * 0.75);
  });

  it('returns finite payback weeks', () => {
    expect(calculatePaybackWeeks(8000, baseInputs)).toBeCloseTo(8000 / (80 * 10));
  });

  it('returns multi-year ROI sequence', () => {
    const roi = calculateMultiYearRoi(8000, baseInputs);
    expect(roi[0]).toBeCloseTo(calculateAnnualValue(baseInputs) - 8000);
    expect(roi[2]).toBeCloseTo(calculateAnnualValue(baseInputs) * 3 - 8000);
  });
});
