/**
 * Interface text in English and Welsh.
 *
 * The Welsh text was drafted by Claude (an AI model) and needs checking by a fluent Welsh
 * speaker before it goes live. Lines marked CHECK are the ones the drafter was least sure of.
 * The English text is exactly what the English pages showed before Welsh was added.
 *
 * Page text (FAQs, explanations) for the Welsh pages lives in the page files under
 * src/pages/cy/, not here.
 */

export type Lang = 'en' | 'cy';

export function langOfDocument(): Lang {
  return document.documentElement.lang === 'cy' ? 'cy' : 'en';
}

/** Header, nav, footer and toggles (Layout.astro), and ToolLayout.astro. */
export const UI = {
  en: {
    skipLink: 'Skip to content',
    navLabel: 'Tools',
    navToggle: 'Toggle navigation',
    themeToggle: 'Toggle dark mode',
    seasonOn: (name: string) => `Seasonal colours: ${name}. Select to turn off`,
    seasonOff: 'Seasonal colours are off. Select to turn on',
    arcadeOn: 'Arcade look is on. Select to go back to the paper look',
    arcadeOff: 'Arcade look is off. Select to turn it on',
    seasonNames: {
      winter: 'Winter', spring: 'Spring', summer: 'Summer', autumn: 'Autumn',
      'st-david': "St David's Day", 'st-dwynwen': "St Dwynwen's Day", halloween: 'Halloween', christmas: 'Christmas'
    } as Record<string, string>,
    footerTagline: 'UtilityBox. Free calculators and tools, no sign-up required.',
    home: 'Home',
    faq: 'FAQ',
    privacy: 'Privacy Policy',
    terms: 'Terms of Use',
    kofi: '☕ Support on Ko-fi',
    // The site sets no cookies itself; Google AdSense sets its own (see /privacy/).
    noTracking: '🔒 No accounts. The only cookies are from Google AdSense',
    otherLanguage: 'Cymraeg',
    otherLanguageLabel: 'Darllenwch y dudalen hon yn Gymraeg',
    aboutTool: 'About this tool',
    relatedTools: 'Related tools',
    linkCopied: 'Link copied!',
    copied: 'Copied!'
  },
  cy: {
    skipLink: "Neidio i'r cynnwys",
    navLabel: 'Offer',
    navToggle: "Dangos neu guddio'r ddewislen",
    themeToggle: "Troi'r modd tywyll ymlaen neu i ffwrdd",
    seasonOn: (name: string) => `Lliwiau tymhorol: ${name}. Dewiswch i'w diffodd`,
    seasonOff: "Mae'r lliwiau tymhorol wedi'u diffodd. Dewiswch i'w troi ymlaen",
    arcadeOn: "Mae'r wedd arcêd ymlaen. Dewiswch i fynd yn ôl i'r wedd bapur", // CHECK
    arcadeOff: "Mae'r wedd arcêd i ffwrdd. Dewiswch i'w throi ymlaen", // CHECK
    seasonNames: {
      winter: 'Gaeaf', spring: 'Gwanwyn', summer: 'Haf', autumn: 'Hydref',
      'st-david': 'Dydd Gŵyl Dewi', 'st-dwynwen': 'Dydd Santes Dwynwen', halloween: 'Calan Gaeaf', christmas: 'Nadolig'
    } as Record<string, string>,
    footerTagline: 'UtilityBox. Cyfrifianellau ac offer am ddim, heb gofrestru.',
    home: 'Hafan',
    faq: 'Cwestiynau cyffredin (Saesneg)',
    privacy: 'Polisi preifatrwydd (Saesneg)',
    terms: 'Telerau defnyddio (Saesneg)',
    kofi: '☕ Cefnogi ar Ko-fi',
    noTracking: '🔒 Dim cyfrifon. Yr unig gwcis yw rhai Google AdSense', // CHECK
    otherLanguage: 'English',
    otherLanguageLabel: 'Read this page in English',
    aboutTool: "Am yr offeryn hwn",
    relatedTools: 'Offer cysylltiedig',
    linkCopied: "Dolen wedi'i chopïo!",
    copied: 'Wedi copïo!'
  }
};

/** Nav on Welsh pages: only the pages that have a Welsh version, plus the English tool list. */
export const CY_NAV = [
  { label: 'Treth Trafodiadau Tir', links: [{ href: '/cy/offer/treth-trafodiadau-tir/', label: 'Treth Trafodiadau Tir' }] },
  { label: 'Cyfrifiannell Cyflog', links: [{ href: '/cy/offer/cyfrifiannell-cyflog/', label: 'Cyfrifiannell Cyflog' }] },
  { label: 'Datryswr Geiriau', links: [{ href: '/cy/offer/datryswr-geiriau/', label: 'Datryswr Geiriau' }] },
  { label: 'Pob offeryn (Saesneg)', links: [{ href: '/', label: 'Pob offeryn (Saesneg)' }] }
];

/** Land Transaction Tax calculator (LttCalculator.astro). */
export const LTT_UI = {
  en: {
    price: 'Purchase price (£)',
    type: 'Type of purchase',
    typeLabels: {
      residential: 'Residential (main rates)',
      higher: 'Residential (higher rates)',
      'non-residential': 'Non-residential and mixed use'
    } as Record<string, string>,
    hints: {
      residential: 'For a home that will be your only residential property, or that replaces your main home.',
      higher: 'Usually applies if you will own more than one home after the purchase (for example a second home or buy-to-let), or if a company buys the property.',
      'non-residential': 'For commercial property, agricultural land, and purchases that mix residential and non-residential parts.'
    } as Record<string, string>,
    result: 'Result',
    share: '🔗 Share',
    copySummary: 'Copy summary',
    error: 'Enter a purchase price of £0 or more',
    taxLine: 'Land Transaction Tax',
    effectiveRate: (rate: string, price: string) => `Effective rate: <strong>${rate}%</strong> of ${price}`,
    ratesFrom: (label: string, from: string) => `${label}, rates from ${from}`,
    upTo: (n: string) => `Up to ${n}`,
    over: (n: string) => `Over ${n}`,
    range: (a: string, b: string) => `${a} to ${b}`,
    tableCaption: 'Land Transaction Tax by band',
    colBand: 'Band',
    colRate: 'Rate',
    colTax: 'Tax',
    summaryTitle: (price: string) => `Land Transaction Tax (Wales) on ${price}`,
    summaryBand: (band: string, rate: number, tax: string) => `${band} at ${rate}%: ${tax}`,
    summaryTotal: (tax: string, rate: string) => `Total: ${tax} (${rate}%)`
  },
  cy: {
    price: 'Pris prynu (£)',
    type: 'Math o bryniant',
    typeLabels: {
      residential: 'Preswyl (prif gyfraddau)',
      higher: 'Preswyl (cyfraddau uwch)',
      'non-residential': 'Amhreswyl a defnydd cymysg'
    } as Record<string, string>,
    hints: {
      residential: "Ar gyfer cartref a fydd yr unig eiddo preswyl sydd gennych chi, neu gartref sy'n cymryd lle eich prif gartref.",
      higher: "Fel arfer, mae'r rhain yn berthnasol os byddwch chi'n berchen ar fwy nag un cartref ar ôl y pryniant (er enghraifft ail gartref neu eiddo prynu i osod), neu os yw cwmni'n prynu'r eiddo.",
      'non-residential': "Ar gyfer eiddo masnachol, tir amaethyddol, a phryniannau sy'n cynnwys rhannau preswyl ac amhreswyl."
    } as Record<string, string>,
    result: 'Canlyniad',
    share: '🔗 Rhannu',
    copySummary: 'Copïo crynodeb',
    error: 'Rhowch bris prynu o £0 neu fwy',
    taxLine: 'Treth Trafodiadau Tir',
    effectiveRate: (rate: string, price: string) => `Cyfradd effeithiol: <strong>${rate}%</strong> o ${price}`,
    ratesFrom: (label: string, from: string) => `${label}, cyfraddau o ${from}`,
    upTo: (n: string) => `Hyd at ${n}`,
    over: (n: string) => `Dros ${n}`,
    range: (a: string, b: string) => `${a} i ${b}`,
    tableCaption: 'Treth Trafodiadau Tir fesul band',
    colBand: 'Band',
    colRate: 'Cyfradd',
    colTax: 'Treth',
    summaryTitle: (price: string) => `Treth Trafodiadau Tir (Cymru) ar ${price}`,
    summaryBand: (band: string, rate: number, tax: string) => `${band} ar ${rate}%: ${tax}`,
    summaryTotal: (tax: string, rate: string) => `Cyfanswm: ${tax} (${rate}%)`
  }
};

/** Start dates of the LTT rates (ltt.ts gives them in English). */
export const LTT_FROM_CY: Record<string, string> = {
  '10 October 2022': '10 Hydref 2022',
  '11 December 2024': '11 Rhagfyr 2024',
  '22 December 2020': '22 Rhagfyr 2020'
};

/** UK salary calculator (UKSalary.astro). */
export const SALARY_UI = {
  en: {
    gross: 'Gross annual salary (£)',
    pension: 'Pension contribution (%)',
    loan: 'Student loan plan',
    loanOptions: {
      none: 'None', plan1: 'Plan 1', plan2: 'Plan 2', plan4: 'Plan 4 (Scotland)',
      plan5: 'Plan 5 (England, started 2023 or later)', postgrad: 'Postgraduate loan'
    } as Record<string, string>,
    region: 'Tax region',
    regionOptions: { 'england-ni': 'England / Northern Ireland', wales: 'Wales', scotland: 'Scotland' } as Record<string, string>,
    calculate: 'Calculate',
    summary: 'Summary',
    share: '🔗 Share',
    copySummary: 'Copy summary',
    netAnnual: 'Take-home pay (annual)',
    netMonthly: 'Take-home pay (monthly)',
    netWeekly: 'Take-home pay (weekly)',
    whereHeading: 'Where your pay goes',
    colPer: 'Per',
    colYearly: 'Yearly',
    colMonthly: 'Monthly',
    colWeekly: 'Weekly',
    periodNote: 'Monthly is the yearly figure ÷ 12 and weekly is ÷ 52.',
    workingsHeading: 'Tax workings (yearly)',
    allowance: 'Personal allowance',
    taxable: 'Taxable income',
    ratesUsed: 'Income tax rates used',
    effective: 'Effective tax rate (tax + NI)',
    bandsHeading: 'Income tax band breakdown',
    colBand: 'Band',
    colAmount: 'Amount taxed',
    colRate: 'Rate',
    colTax: 'Tax',
    disclaimer: 'Estimates based on 2026/27 UK tax year bands. This is a guide only and does not constitute financial advice.',
    regionNotes: {
      wales:
        'Welsh income tax: the Senedd sets a Welsh rate on top of the UK rates. For 2026/27 the Welsh Government kept it at 10p in every band, so the rates (20% / 40% / 45%) and bands match England and your result is the same. Welsh taxpayers have a C at the start of their tax code, e.g. C1257L. National Insurance and student loans are UK-wide.',
      scotland:
        'Scottish income tax has six bands, set by the Scottish Parliament. Scottish taxpayers have an S at the start of their tax code, e.g. S1257L. National Insurance and student loans are UK-wide.'
    } as Record<string, string>,
    /** Keyed by the English labels that calculators.ts produces. */
    rowLabels: {} as Record<string, string>,
    bandNames: {} as Record<string, string>,
    regionLabels: {
      'england-ni': 'England / Northern Ireland rates', wales: 'Welsh rates of income tax', scotland: 'Scottish rates of income tax'
    } as Record<string, string>,
    summaryHeader: 'Yearly / Monthly / Weekly',
    summaryRates: 'Income tax rates used',
    summaryEffective: 'Effective tax rate'
  },
  cy: {
    gross: 'Cyflog blynyddol gros (£)',
    pension: 'Cyfraniad pensiwn (%)',
    loan: 'Cynllun benthyciad myfyriwr',
    loanOptions: {
      none: 'Dim', plan1: 'Cynllun 1', plan2: 'Cynllun 2', plan4: 'Cynllun 4 (Yr Alban)',
      plan5: 'Cynllun 5 (Lloegr, wedi dechrau yn 2023 neu wedyn)', postgrad: 'Benthyciad ôl-raddedig'
    } as Record<string, string>,
    region: 'Rhanbarth treth',
    regionOptions: { 'england-ni': 'Lloegr / Gogledd Iwerddon', wales: 'Cymru', scotland: 'Yr Alban' } as Record<string, string>,
    calculate: 'Cyfrifo',
    summary: 'Crynodeb',
    share: '🔗 Rhannu',
    copySummary: 'Copïo crynodeb',
    netAnnual: 'Cyflog net (y flwyddyn)',
    netMonthly: 'Cyflog net (y mis)',
    netWeekly: 'Cyflog net (yr wythnos)',
    whereHeading: "Ble mae eich cyflog yn mynd",
    colPer: 'Fesul',
    colYearly: 'Blwyddyn',
    colMonthly: 'Mis',
    colWeekly: 'Wythnos',
    periodNote: "Y ffigur misol yw'r ffigur blynyddol ÷ 12, a'r ffigur wythnosol yw ÷ 52.",
    workingsHeading: 'Cyfrifiadau treth (y flwyddyn)',
    allowance: 'Lwfans personol',
    taxable: 'Incwm trethadwy',
    ratesUsed: 'Cyfraddau treth incwm a ddefnyddiwyd',
    effective: 'Cyfradd dreth effeithiol (treth + YG)', // CHECK: "YG" for Yswiriant Gwladol
    bandsHeading: 'Treth incwm fesul band',
    colBand: 'Band',
    colAmount: 'Swm a drethir',
    colRate: 'Cyfradd',
    colTax: 'Treth',
    disclaimer: 'Amcangyfrifon yn seiliedig ar fandiau blwyddyn dreth 2026/27 y DU. Canllaw yn unig yw hwn, nid cyngor ariannol.',
    regionNotes: {
      wales:
        "Treth incwm yng Nghymru: mae'r Senedd yn gosod cyfradd Gymreig ar ben cyfraddau'r DU. Ar gyfer 2026/27, cadwodd Llywodraeth Cymru y gyfradd ar 10c ym mhob band, felly mae'r cyfraddau (20% / 40% / 45%) a'r bandiau yr un fath â Lloegr, ac mae eich canlyniad yr un fath. Mae cod treth trethdalwyr Cymru yn dechrau gyda C, er enghraifft C1257L. Mae Yswiriant Gwladol a benthyciadau myfyrwyr yr un fath ledled y DU.",
      scotland:
        "Mae gan dreth incwm yr Alban chwe band, a Senedd yr Alban sy'n eu gosod. Mae cod treth trethdalwyr yr Alban yn dechrau gydag S, er enghraifft S1257L. Mae Yswiriant Gwladol a benthyciadau myfyrwyr yr un fath ledled y DU."
    } as Record<string, string>,
    rowLabels: {
      'Gross pay': 'Cyflog gros',
      'Income tax': 'Treth incwm',
      'National Insurance': 'Yswiriant Gwladol',
      'Student loan repayment': 'Ad-daliad benthyciad myfyriwr',
      'Pension contribution': 'Cyfraniad pensiwn',
      'Take-home pay': 'Cyflog net'
    } as Record<string, string>,
    bandNames: {
      'Starter rate': 'Cyfradd gychwynnol',
      'Basic rate': 'Cyfradd sylfaenol',
      'Intermediate rate': 'Cyfradd ganolradd',
      'Higher rate': 'Cyfradd uwch',
      'Advanced rate': 'Cyfradd uwch ychwanegol', // CHECK: Scotland's "advanced rate"
      'Additional rate': 'Cyfradd ychwanegol',
      'Top rate': 'Cyfradd uchaf'
    } as Record<string, string>,
    regionLabels: {
      'england-ni': 'Cyfraddau Lloegr / Gogledd Iwerddon', wales: 'Cyfraddau Treth Incwm Cymru', scotland: "Cyfraddau treth incwm yr Alban"
    } as Record<string, string>,
    summaryHeader: 'Blwyddyn / Mis / Wythnos',
    summaryRates: 'Cyfraddau treth incwm a ddefnyddiwyd',
    summaryEffective: 'Cyfradd dreth effeithiol'
  }
};

/** Welsh word unscrambler (WelshUnscrambler.astro). */
export const WELSH_WORDS_UI = {
  en: {
    letters: 'Your letters',
    placeholder: 'e.g. llyfr',
    accents: 'Add an accented letter',
    welshTiles: 'Count ch, dd, ff, ng, ll, ph, rh and th as one letter each, as in the Welsh alphabet',
    tilesHint: 'Typed together, a double letter is one tile (ll). To keep the letters as two tiles, put a hyphen between them (l-l).',
    useAll: 'Only show words that use every letter',
    find: 'Find words',
    empty: 'Enter some letters first.',
    searching: 'Searching…',
    none: 'No matching words found.',
    found: (n: number) => `Found ${n.toLocaleString('en-GB')} word${n === 1 ? '' : 's'}.`,
    more: (n: number) => `and ${n.toLocaleString('en-GB')} more`,
    loadError: 'Could not load the word list. Please try again.',
    group: (n: number) => `${n} letter${n === 1 ? '' : 's'}`,
    credit: 'Uses Lecsicon Cymraeg Bangor, released by the Language Technologies Unit, Bangor University.',
    unfiltered: 'The word list has not been checked for rude words.'
  },
  cy: {
    letters: 'Eich llythrennau',
    placeholder: 'e.e. llyfr',
    accents: 'Ychwanegu llythyren ag acen',
    welshTiles: "Cyfrif ch, dd, ff, ng, ll, ph, rh a th fel un llythyren yr un, fel yn yr wyddor Gymraeg",
    tilesHint: "Wedi'i theipio gyda'i gilydd, mae llythyren ddwbl yn un deilsen (ll). I'w cadw'n ddwy deilsen, rhowch gysylltnod rhyngddynt (l-l).", // CHECK: "teilsen" for a game tile
    useAll: "Dangos dim ond geiriau sy'n defnyddio pob llythyren",
    find: 'Chwilio am eiriau',
    empty: 'Rhowch rai llythrennau yn gyntaf.',
    searching: 'Yn chwilio…',
    none: "Dim geiriau'n cyfateb.",
    found: (n: number) => (n === 1 ? 'Wedi dod o hyd i 1 gair.' : `Wedi dod o hyd i ${n.toLocaleString('cy-GB')} o eiriau.`), // CHECK: number + "o eiriau"
    more: (n: number) => `a ${n.toLocaleString('cy-GB')} arall`,
    loadError: "Methu llwytho'r rhestr eiriau. Rhowch gynnig arall arni.",
    group: (n: number) => `${n} llythyren`,
    credit: 'Yn defnyddio Lecsicon Cymraeg Bangor, a ryddhawyd gan yr Uned Technolegau Iaith, Prifysgol Bangor.',
    unfiltered: "Nid yw'r rhestr eiriau wedi'i gwirio am eiriau anweddus."
  }
};
