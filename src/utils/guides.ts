/** The guide pages under /guides/: worked answers to common questions, each linked to a calculator. */

export interface Guide {
  path: string;
  title: string;
  description: string;
  group: 'Buying property in Wales' | 'Pay and tax';
}

/** Prices with a Land Transaction Tax guide page. */
export const LTT_GUIDE_PRICES = [200_000, 250_000, 300_000, 400_000];

/** Salaries with a take-home pay guide page. */
export const SALARY_GUIDE_AMOUNTS = [25_000, 30_000, 40_000, 50_000];

const gbp0 = (n: number) => `£${n.toLocaleString('en-GB')}`;

export const GUIDES: Guide[] = [
  ...LTT_GUIDE_PRICES.map((price) => ({
    path: `/guides/land-transaction-tax-on-${price}/`,
    title: `Land Transaction Tax on a ${gbp0(price)} home in Wales`,
    description: `How much Land Transaction Tax you pay on a ${gbp0(price)} home in Wales, at the main rates and at the higher rates for an additional home, worked out band by band.`,
    group: 'Buying property in Wales' as const,
  })),
  {
    path: '/guides/land-transaction-tax-vs-stamp-duty/',
    title: 'Land Transaction Tax in Wales compared with stamp duty in England',
    description:
      'How Welsh Land Transaction Tax compares with Stamp Duty Land Tax in England and Northern Ireland, with the tax on common prices for main homes, first-time buyers and additional homes.',
    group: 'Buying property in Wales',
  },
  ...SALARY_GUIDE_AMOUNTS.map((salary) => ({
    path: `/guides/take-home-pay-on-${salary}/`,
    title: `Take-home pay on ${gbp0(salary)} a year (2026/27)`,
    description: `What a ${gbp0(salary)} salary leaves you after income tax and National Insurance in the 2026/27 tax year, per year, month and week, with student loan repayments for each plan.`,
    group: 'Pay and tax' as const,
  })),
];

export function guidesInGroup(group: Guide['group']): Guide[] {
  return GUIDES.filter((g) => g.group === group);
}
