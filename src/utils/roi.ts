import { automationJourneyConfig } from '../automationJourneyConfig';

export type RoiInputs = Record<string, number>;

export const calculateAnnualValue = (inputs: RoiInputs) => {
  const hourly = inputs['avgHourlyCost'] ?? 0;
  const hours = inputs['hoursSavedPerWeek'] ?? 0;
  const adoption = (inputs['automationUptakeRate'] ?? 0) / 100;
  return hourly * hours * 48 * adoption;
};

export const calculatePaybackWeeks = (packageCost: number, inputs: RoiInputs) => {
  const hourly = inputs['avgHourlyCost'] ?? 1;
  const hours = inputs['hoursSavedPerWeek'] ?? 1;
  const weeklyValue = hourly * hours;
  if (weeklyValue === 0) return Infinity;
  return packageCost / weeklyValue;
};

export const calculateNetRoi = (packageCost: number, inputs: RoiInputs) => {
  const annual = calculateAnnualValue(inputs);
  return annual - packageCost;
};

export const calculateMultiYearRoi = (packageCost: number, inputs: RoiInputs) => {
  const annual = calculateAnnualValue(inputs);
  return [annual - packageCost, annual * 2 - packageCost, annual * 3 - packageCost];
};

export const totalImplementationHours = () =>
  automationJourneyConfig.chapters.reduce((acc, chapter) => acc + chapter.pricing.implHours, 0);
