/** Browser helpers shared by the pay calculator components. */

import type { SalaryInput, TaxRegion } from './calculators';

export const gbp = new Intl.NumberFormat('en-GB', { style: 'currency', currency: 'GBP' });

/** Reads the region, student loan and (if present) pension inputs made by TaxOptions.astro. */
export function readTaxOptions(prefix: string): Omit<SalaryInput, 'grossAnnual'> {
  const region = (document.getElementById(`${prefix}-region`) as HTMLSelectElement).value as TaxRegion;
  const studentLoanPlan = (document.getElementById(`${prefix}-loan`) as HTMLSelectElement).value as SalaryInput['studentLoanPlan'];
  const pensionInput = document.getElementById(`${prefix}-pension`) as HTMLInputElement | null;
  const pensionPercent = pensionInput ? parseFloat(pensionInput.value) || 0 : 0;
  return { region, studentLoanPlan, pensionPercent };
}

/** The ids of the TaxOptions inputs, for event listeners and share links. */
export function taxOptionInputs(prefix: string): (HTMLInputElement | HTMLSelectElement)[] {
  return ['region', 'loan', 'pension']
    .map((name) => document.getElementById(`${prefix}-${name}`) as HTMLInputElement | HTMLSelectElement | null)
    .filter((el): el is HTMLInputElement | HTMLSelectElement => el !== null);
}

/** Copies text to the clipboard and briefly changes the button label. */
export async function copyWithFeedback(button: HTMLButtonElement, text: string): Promise<void> {
  if (!text) return;
  try {
    await navigator.clipboard.writeText(text);
    const original = button.textContent;
    button.textContent = 'Copied!';
    setTimeout(() => { button.textContent = original; }, 1500);
  } catch {
    // Clipboard API unavailable: do nothing.
  }
}

/** Restores input and select values from the page's query string, for the given element ids and param names. */
export function restoreInputs(map: Record<string, string>): void {
  const params = new URLSearchParams(location.search);
  for (const [param, id] of Object.entries(map)) {
    const value = params.get(param);
    const el = document.getElementById(id) as HTMLInputElement | HTMLSelectElement | null;
    if (value === null || !el) continue;
    if (el instanceof HTMLSelectElement) {
      if (Array.from(el.options).some((o) => o.value === value)) el.value = value;
    } else if (el.type === 'number') {
      if (!Number.isNaN(parseFloat(value))) el.value = value;
    }
  }
}
