/**
 * Tax on buying a home in each part of the UK:
 * - England and Northern Ireland: Stamp Duty Land Tax (SDLT), collected by HMRC.
 * - Wales: Land Transaction Tax (LTT), collected by the Welsh Revenue Authority (rates in ltt.ts).
 * - Scotland: Land and Buildings Transaction Tax (LBTT), collected by Revenue Scotland.
 *
 * Sources, all read on 2 December 2026:
 * - SDLT: https://www.gov.uk/stamp-duty-land-tax/residential-property-rates and
 *   https://www.gov.uk/guidance/stamp-duty-land-tax-buying-an-additional-residential-property
 *   (rates from 1 April 2025; higher rates from £40,000; 2% non-UK resident surcharge on top of all rates).
 * - LTT: https://www.gov.wales/land-transaction-tax-rates-and-bands and
 *   https://www.gov.wales/higher-rates-land-transaction-tax-overview (higher rates from £40,000).
 * - LBTT: https://revenue.scot/taxes/land-buildings-transaction-tax/residential-property (rates from
 *   1 April 2021; first-time buyer nil-rate band £175,000) and
 *   https://revenue.scot/taxes/land-buildings-transaction-tax/additional-dwelling-supplement-ads
 *   (ADS 8% of the purchase price from 5 December 2024; not below £40,000). Revenue Scotland says
 *   "8% of the purchase price"; this code applies it to the whole price.
 *
 * Not covered: reliefs other than first-time buyer relief, linked transactions, leases, and the
 * exceptions to the higher rates (for example replacing your main home).
 */

import { LTT_RATES, type LttBand } from './ltt';
import {
  SDLT_STANDARD,
  SDLT_FIRST_TIME_BUYER,
  SDLT_FIRST_TIME_BUYER_MAX_PRICE,
  SDLT_ADDITIONAL_SURCHARGE
} from './sdlt';

export const PROPERTY_TAX_CHECKED = '2 December 2026';

export type Nation = 'england-ni' | 'wales' | 'scotland';
export type Buyer = 'home' | 'first-time' | 'additional';

export const NATIONS: Record<Nation, { label: string; tax: string; shortTax: string }> = {
  'england-ni': { label: 'England or Northern Ireland', tax: 'Stamp Duty Land Tax', shortTax: 'SDLT' },
  wales: { label: 'Wales', tax: 'Land Transaction Tax', shortTax: 'LTT' },
  scotland: { label: 'Scotland', tax: 'Land and Buildings Transaction Tax', shortTax: 'LBTT' }
};

/** Below this price, none of the extra charges for additional homes apply (all three nations). */
export const ADDITIONAL_HOME_MIN_PRICE = 40_000;

/** SDLT surcharge, in percentage points on every band, for buyers who are not UK resident. */
export const SDLT_NON_RESIDENT_SURCHARGE = 2;

export const LBTT_STANDARD: LttBand[] = [
  { upTo: 145_000, rate: 0 },
  { upTo: 250_000, rate: 2 },
  { upTo: 325_000, rate: 5 },
  { upTo: 750_000, rate: 10 },
  { upTo: Infinity, rate: 12 }
];

/** First-time buyer relief raises the nil-rate band to £175,000 (a saving of up to £600). */
export const LBTT_FIRST_TIME_BUYER: LttBand[] = [
  { upTo: 175_000, rate: 0 },
  ...LBTT_STANDARD.slice(1)
];

/** Additional Dwelling Supplement, as a percentage of the purchase price. */
export const LBTT_ADS_RATE = 8;

export interface TaxLine {
  /** A band of the price, or a flat supplement on the whole price. */
  kind: 'band' | 'supplement';
  from: number;
  upTo: number;
  rate: number;
  /** The part of the price this line taxes. */
  taxable: number;
  tax: number;
}

export interface PropertyTaxResult {
  nation: Nation;
  buyer: Buyer;
  price: number;
  lines: TaxLine[];
  total: number;
  effectiveRate: number;
  /** Short notes on which rules were applied, for display. */
  notes: string[];
}

function bandLines(price: number, bands: LttBand[]): TaxLine[] {
  let lower = 0;
  return bands.map(({ upTo, rate }) => {
    const taxable = Math.max(0, Math.min(price, upTo) - lower);
    const line: TaxLine = { kind: 'band', from: lower, upTo, rate, taxable, tax: (taxable * rate) / 100 };
    lower = upTo;
    return line;
  });
}

const addPoints = (bands: LttBand[], points: number): LttBand[] => bands.map((b) => ({ upTo: b.upTo, rate: b.rate + points }));

export function calculatePropertyTax(
  price: number,
  nation: Nation,
  buyer: Buyer,
  options: { nonUkResident?: boolean } = {}
): PropertyTaxResult {
  if (!Number.isFinite(price) || price < 0) throw new Error('Enter a price of £0 or more');
  const notes: string[] = [];
  const extraHome = buyer === 'additional' && price >= ADDITIONAL_HOME_MIN_PRICE;
  if (buyer === 'additional' && !extraHome) notes.push('Below £40,000, the extra charges for an additional home do not apply.');
  let lines: TaxLine[];

  if (nation === 'england-ni') {
    let bands = SDLT_STANDARD;
    if (buyer === 'first-time') {
      if (price <= SDLT_FIRST_TIME_BUYER_MAX_PRICE) {
        bands = SDLT_FIRST_TIME_BUYER;
        notes.push('First-time buyer relief applied.');
      } else {
        notes.push('First-time buyer relief is lost completely above £500,000, so the standard rates apply.');
      }
    }
    if (extraHome) {
      bands = addPoints(bands, SDLT_ADDITIONAL_SURCHARGE);
      notes.push('Higher rates for an additional home: 5 percentage points added to every band.');
    }
    if (options.nonUkResident) {
      bands = addPoints(bands, SDLT_NON_RESIDENT_SURCHARGE);
      notes.push('Non-UK resident surcharge: 2 percentage points added to every band.');
    }
    lines = bandLines(price, bands);
  } else if (nation === 'wales') {
    if (buyer === 'first-time') notes.push('Wales has no first-time buyer relief, so the main rates apply.');
    if (extraHome) notes.push('Higher residential rates for an additional home.');
    lines = bandLines(price, LTT_RATES[extraHome ? 'higher' : 'residential'].bands);
  } else {
    let bands = LBTT_STANDARD;
    if (buyer === 'first-time') {
      bands = LBTT_FIRST_TIME_BUYER;
      notes.push('First-time buyer relief applied: no tax on the first £175,000.');
    }
    lines = bandLines(price, bands);
    if (extraHome) {
      lines.push({ kind: 'supplement', from: 0, upTo: price, rate: LBTT_ADS_RATE, taxable: price, tax: (price * LBTT_ADS_RATE) / 100 });
      notes.push('Additional Dwelling Supplement: 8% of the whole purchase price.');
    }
  }

  if (options.nonUkResident && nation !== 'england-ni') {
    notes.push('The 2% non-UK resident surcharge is part of Stamp Duty in England and Northern Ireland, so this calculator adds it only there.');
  }

  const total = lines.reduce((sum, l) => sum + l.tax, 0);
  return { nation, buyer, price, lines, total, effectiveRate: price > 0 ? (total / price) * 100 : 0, notes };
}
