/**
 * Pay conversions for the hourly rate, pro rata and pay rise calculators.
 * Take-home pay comes from calculateUKSalary (calculators.ts), so these tools use the same
 * 2026/27 tax, National Insurance and student loan figures as the UK salary calculator.
 */

import { calculateUKSalary, type SalaryInput, type SalaryResult } from './calculators';

export type PayPeriod = 'hour' | 'day' | 'week' | 'month' | 'year';

export interface WorkPattern {
  hoursPerWeek: number;
  daysPerWeek: number;
  /** Paid weeks in a year. 52 if paid holiday is included in the pay. */
  weeksPerYear: number;
}

export const DEFAULT_PATTERN: WorkPattern = { hoursPerWeek: 37.5, daysPerWeek: 5, weeksPerYear: 52 };

export type PayBreakdown = Record<PayPeriod, number>;

function checkPattern({ hoursPerWeek, daysPerWeek, weeksPerYear }: WorkPattern): void {
  if (!(hoursPerWeek > 0 && hoursPerWeek <= 168)) throw new Error('Hours per week must be more than 0 and no more than 168');
  if (!(daysPerWeek > 0 && daysPerWeek <= 7)) throw new Error('Days per week must be more than 0 and no more than 7');
  if (!(weeksPerYear > 0 && weeksPerYear <= 53)) throw new Error('Weeks per year must be more than 0 and no more than 53');
}

/** Converts an amount of pay for one period into every other period. Months are a twelfth of a year. */
export function convertPay(amount: number, period: PayPeriod, pattern: WorkPattern = DEFAULT_PATTERN): PayBreakdown {
  if (!Number.isFinite(amount) || amount < 0) throw new Error('Enter an amount of £0 or more');
  checkPattern(pattern);
  const { hoursPerWeek, daysPerWeek, weeksPerYear } = pattern;
  const perYear: Record<PayPeriod, number> = {
    hour: hoursPerWeek * weeksPerYear,
    day: daysPerWeek * weeksPerYear,
    week: weeksPerYear,
    month: 12,
    year: 1
  };
  const year = amount * perYear[period];
  return {
    hour: year / perYear.hour,
    day: year / perYear.day,
    week: year / perYear.week,
    month: year / 12,
    year
  };
}

export interface ProRataResult {
  /** Your hours as a share of full-time hours, from 0 to 1 (or more, if you work longer than full time). */
  fraction: number;
  salary: number;
}

export function proRata(fullTimeSalary: number, fullTimeHours: number, yourHours: number): ProRataResult {
  if (!Number.isFinite(fullTimeSalary) || fullTimeSalary < 0) throw new Error('Enter a full-time salary of £0 or more');
  if (!(fullTimeHours > 0)) throw new Error('Full-time hours must be more than 0');
  if (!Number.isFinite(yourHours) || yourHours < 0) throw new Error('Enter your hours as 0 or more');
  const fraction = yourHours / fullTimeHours;
  return { fraction, salary: fullTimeSalary * fraction };
}

export interface PayRiseResult {
  before: SalaryResult;
  after: SalaryResult;
  /** Gross increase per year. */
  grossRise: number;
  /** Take-home increase per year. */
  netRise: number;
  /** Share of the gross rise you keep, from 0 to 1. 0 when there is no rise. */
  kept: number;
}

/** A rise given either as a percentage of the current salary or as an amount in pounds per year. */
export function payRise(
  current: number,
  rise: number,
  mode: 'percent' | 'amount',
  options: Omit<SalaryInput, 'grossAnnual'> = {}
): PayRiseResult {
  if (!Number.isFinite(current) || current < 0) throw new Error('Enter a current salary of £0 or more');
  if (!Number.isFinite(rise)) throw new Error('Enter the rise as a number');
  const newSalary = mode === 'percent' ? current * (1 + rise / 100) : current + rise;
  if (newSalary < 0) throw new Error('The new salary cannot be less than £0');
  const before = calculateUKSalary({ ...options, grossAnnual: current });
  const after = calculateUKSalary({ ...options, grossAnnual: newSalary });
  const grossRise = newSalary - current;
  const netRise = after.netAnnual - before.netAnnual;
  return { before, after, grossRise, netRise, kept: grossRise !== 0 ? netRise / grossRise : 0 };
}
