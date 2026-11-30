/**
 * Land Transaction Tax (LTT): the Welsh tax on buying land and property, which
 * replaced Stamp Duty Land Tax in Wales on 1 April 2018.
 *
 * Source: https://www.gov.wales/land-transaction-tax-rates-and-bands
 * (page last updated 10 December 2024; rates checked on 30 November 2026).
 * If the Welsh Government changes the rates, update LTT_RATES and LTT_RATES_CHECKED.
 */

export type LttPropertyType = 'residential' | 'higher' | 'non-residential';

export interface LttBand {
  /** Upper limit of the band in pounds, inclusive. Infinity for the top band. */
  upTo: number;
  /** Rate for the part of the price inside this band, as a percentage. */
  rate: number;
}

export interface LttRateTable {
  label: string;
  /** The date these rates apply from, as stated by gov.wales. */
  from: string;
  bands: LttBand[];
}

export const LTT_RATES_CHECKED = '30 November 2026';
export const LTT_SOURCE_URL = 'https://www.gov.wales/land-transaction-tax-rates-and-bands';

export const LTT_RATES: Record<LttPropertyType, LttRateTable> = {
  residential: {
    label: 'Residential (main rates)',
    from: '10 October 2022',
    bands: [
      { upTo: 225_000, rate: 0 },
      { upTo: 400_000, rate: 6 },
      { upTo: 750_000, rate: 7.5 },
      { upTo: 1_500_000, rate: 10 },
      { upTo: Infinity, rate: 12 },
    ],
  },
  higher: {
    label: 'Residential (higher rates)',
    from: '11 December 2024',
    bands: [
      { upTo: 180_000, rate: 5 },
      { upTo: 250_000, rate: 8.5 },
      { upTo: 400_000, rate: 10 },
      { upTo: 750_000, rate: 12.5 },
      { upTo: 1_500_000, rate: 15 },
      { upTo: Infinity, rate: 17 },
    ],
  },
  'non-residential': {
    label: 'Non-residential and mixed use',
    from: '22 December 2020',
    bands: [
      { upTo: 225_000, rate: 0 },
      { upTo: 250_000, rate: 1 },
      { upTo: 1_000_000, rate: 5 },
      { upTo: Infinity, rate: 6 },
    ],
  },
};

export interface LttBandResult {
  from: number;
  upTo: number;
  rate: number;
  /** The part of the price that falls inside this band. */
  taxable: number;
  tax: number;
}

export interface LttResult {
  price: number;
  type: LttPropertyType;
  bands: LttBandResult[];
  total: number;
  /** Total tax as a percentage of the price. */
  effectiveRate: number;
}

/**
 * Works out LTT on a price. Each rate applies only to the part of the price
 * inside its band (a "slice" system), not to the whole price.
 * Returns exact figures; it does not round.
 */
export function calculateLtt(price: number, type: LttPropertyType): LttResult {
  if (!Number.isFinite(price) || price < 0) throw new Error('Enter a price of £0 or more');
  let lower = 0;
  const bands: LttBandResult[] = LTT_RATES[type].bands.map(({ upTo, rate }) => {
    const taxable = Math.max(0, Math.min(price, upTo) - lower);
    const band = { from: lower, upTo, rate, taxable, tax: (taxable * rate) / 100 };
    lower = upTo;
    return band;
  });
  const total = bands.reduce((sum, b) => sum + b.tax, 0);
  return { price, type, bands, total, effectiveRate: price > 0 ? (total / price) * 100 : 0 };
}
