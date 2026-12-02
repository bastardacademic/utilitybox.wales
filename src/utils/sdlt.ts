/**
 * Stamp Duty Land Tax (SDLT) for residential property in England and Northern Ireland.
 * Used by the LTT comparison guide and by propertyTax.ts (the UK stamp duty calculator).
 *
 * Source: https://www.gov.uk/stamp-duty-land-tax/residential-property-rates
 * (read on 30 November 2026 and again on 2 December 2026). The GOV.UK higher-rates guidance says the
 * residential rates changed from 1 April 2025. The £40,000 minimum for the higher rates and the 2%
 * non-UK resident surcharge are applied in propertyTax.ts, not here.
 */

import type { LttBand } from './ltt';

export const SDLT_RATES_CHECKED = '30 November 2026';
export const SDLT_SOURCE_URL = 'https://www.gov.uk/stamp-duty-land-tax/residential-property-rates';

export const SDLT_STANDARD: LttBand[] = [
  { upTo: 125_000, rate: 0 },
  { upTo: 250_000, rate: 2 },
  { upTo: 925_000, rate: 5 },
  { upTo: 1_500_000, rate: 10 },
  { upTo: Infinity, rate: 12 },
];

/** First-time buyer relief applies only when the price is this or less. */
export const SDLT_FIRST_TIME_BUYER_MAX_PRICE = 500_000;
export const SDLT_FIRST_TIME_BUYER: LttBand[] = [
  { upTo: 300_000, rate: 0 },
  { upTo: 500_000, rate: 5 },
];

/** Percentage points added to every standard band for an additional home. */
export const SDLT_ADDITIONAL_SURCHARGE = 5;

export type SdltBuyer = 'standard' | 'first-time' | 'additional';

export function sdltBands(buyer: SdltBuyer, price: number): LttBand[] {
  if (buyer === 'first-time' && price <= SDLT_FIRST_TIME_BUYER_MAX_PRICE) return SDLT_FIRST_TIME_BUYER;
  if (buyer === 'additional') return SDLT_STANDARD.map((b) => ({ upTo: b.upTo, rate: b.rate + SDLT_ADDITIONAL_SURCHARGE }));
  return SDLT_STANDARD;
}

/** Tax on a price for a set of bands, where each rate applies only to the part of the price in its band. */
export function taxOnBands(price: number, bands: LttBand[]): number {
  let lower = 0;
  let total = 0;
  for (const { upTo, rate } of bands) {
    total += (Math.max(0, Math.min(price, upTo) - lower) * rate) / 100;
    lower = upTo;
  }
  return total;
}

export function calculateSdlt(price: number, buyer: SdltBuyer): number {
  if (!Number.isFinite(price) || price < 0) throw new Error('Enter a price of £0 or more');
  return taxOnBands(price, sdltBands(buyer, price));
}
