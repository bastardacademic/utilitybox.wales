/**
 * Reference data for the SI units cheatsheet. Sources: the SI Brochure, 9th edition (BIPM, 2019),
 * which covers the 2019 redefinition, and the 2022 resolution of the General Conference on Weights
 * and Measures that added the prefixes ronna, quetta, ronto and quecto. Conversion factors say
 * whether they are exact (by definition) or rounded.
 */
import type { CheatSheetEntry } from './cheatsheet';

const prefixes: [string, string, string, string][] = [
  ['quetta', 'Q', '10³⁰', '1 Qg = 10³⁰ g (added in 2022)'],
  ['ronna', 'R', '10²⁷', '1 Rg = 10²⁷ g (added in 2022)'],
  ['yotta', 'Y', '10²⁴', '1 Yg = 10²⁴ g'],
  ['zetta', 'Z', '10²¹', '1 ZB = 10²¹ bytes'],
  ['exa', 'E', '10¹⁸', '1 EJ = 10¹⁸ J'],
  ['peta', 'P', '10¹⁵', '1 PB = 10¹⁵ bytes'],
  ['tera', 'T', '10¹² = 1 000 000 000 000', '1 TW = 10¹² W'],
  ['giga', 'G', '10⁹ = 1 000 000 000', '1 GHz = 10⁹ Hz'],
  ['mega', 'M', '10⁶ = 1 000 000', '1 MW = 1 000 000 W'],
  ['kilo', 'k', '10³ = 1 000', '1 km = 1 000 m (lower-case k)'],
  ['hecto', 'h', '10² = 100', '1 hPa = 100 Pa'],
  ['deca', 'da', '10¹ = 10', '1 dam = 10 m'],
  ['deci', 'd', '10⁻¹ = 0.1', '1 dL = 0.1 L'],
  ['centi', 'c', '10⁻² = 0.01', '1 cm = 0.01 m'],
  ['milli', 'm', '10⁻³ = 0.001', '1 mm = 0.001 m'],
  ['micro', 'µ', '10⁻⁶ = 0.000 001', '1 µs = 0.000 001 s'],
  ['nano', 'n', '10⁻⁹', '1 nm = 10⁻⁹ m'],
  ['pico', 'p', '10⁻¹²', '1 pF = 10⁻¹² F'],
  ['femto', 'f', '10⁻¹⁵', '1 fs = 10⁻¹⁵ s'],
  ['atto', 'a', '10⁻¹⁸', '1 as = 10⁻¹⁸ s'],
  ['zepto', 'z', '10⁻²¹', '1 zmol = 10⁻²¹ mol'],
  ['yocto', 'y', '10⁻²⁴', '1 yg = 10⁻²⁴ g'],
  ['ronto', 'r', '10⁻²⁷', '1 rg = 10⁻²⁷ g (added in 2022)'],
  ['quecto', 'q', '10⁻³⁰', '1 qg = 10⁻³⁰ g (added in 2022)']
];

// [name, symbol, quantity, definition in other units]
const derived: [string, string, string, string][] = [
  ['radian', 'rad', 'plane angle', 'm/m = 1. A full turn is 2π rad.'],
  ['steradian', 'sr', 'solid angle', 'm²/m² = 1. A whole sphere is 4π sr.'],
  ['hertz', 'Hz', 'frequency', 's⁻¹'],
  ['newton', 'N', 'force', 'kg m s⁻²'],
  ['pascal', 'Pa', 'pressure, stress', 'N/m² = kg m⁻¹ s⁻²'],
  ['joule', 'J', 'energy, work, heat', 'N m = kg m² s⁻²'],
  ['watt', 'W', 'power', 'J/s = kg m² s⁻³'],
  ['coulomb', 'C', 'electric charge', 'A s'],
  ['volt', 'V', 'electric potential difference', 'W/A = kg m² s⁻³ A⁻¹'],
  ['farad', 'F', 'capacitance', 'C/V = kg⁻¹ m⁻² s⁴ A²'],
  ['ohm', 'Ω', 'electric resistance', 'V/A = kg m² s⁻³ A⁻²'],
  ['siemens', 'S', 'electric conductance', 'A/V = kg⁻¹ m⁻² s³ A²'],
  ['weber', 'Wb', 'magnetic flux', 'V s = kg m² s⁻² A⁻¹'],
  ['tesla', 'T', 'magnetic flux density', 'Wb/m² = kg s⁻² A⁻¹'],
  ['henry', 'H', 'inductance', 'Wb/A = kg m² s⁻² A⁻²'],
  ['degree Celsius', '°C', 'Celsius temperature', 'the same size as the kelvin; t/°C = T/K − 273.15'],
  ['lumen', 'lm', 'luminous flux', 'cd sr'],
  ['lux', 'lx', 'illuminance', 'lm/m² = cd sr m⁻²'],
  ['becquerel', 'Bq', 'activity of a radionuclide', 's⁻¹ (one decay per second)'],
  ['gray', 'Gy', 'absorbed dose', 'J/kg = m² s⁻²'],
  ['sievert', 'Sv', 'dose equivalent', 'J/kg = m² s⁻²'],
  ['katal', 'kat', 'catalytic activity', 'mol s⁻¹']
];

export const SI_CHEATSHEET: CheatSheetEntry[] = [
  { term: 'metre (m)', category: 'Base units', description: 'The unit of length. Defined by fixing the speed of light in vacuum, c, at exactly 299 792 458 m/s.' },
  { term: 'kilogram (kg)', category: 'Base units', description: 'The unit of mass. Defined by fixing the Planck constant, h, at exactly 6.626 070 15 × 10⁻³⁴ J s. It is the only base unit with a prefix in its name.' },
  { term: 'second (s)', category: 'Base units', description: 'The unit of time. Defined by fixing the frequency of the caesium-133 hyperfine transition at exactly 9 192 631 770 Hz.' },
  { term: 'ampere (A)', category: 'Base units', description: 'The unit of electric current. Defined by fixing the elementary charge, e, at exactly 1.602 176 634 × 10⁻¹⁹ C.' },
  { term: 'kelvin (K)', category: 'Base units', description: 'The unit of thermodynamic temperature. Defined by fixing the Boltzmann constant, k, at exactly 1.380 649 × 10⁻²³ J/K. Written "K", not "°K".' },
  { term: 'mole (mol)', category: 'Base units', description: 'The unit of amount of substance. One mole contains exactly 6.022 140 76 × 10²³ entities (the Avogadro constant).' },
  { term: 'candela (cd)', category: 'Base units', description: 'The unit of luminous intensity. Defined by fixing the luminous efficacy of 540 × 10¹² Hz light at exactly 683 lm/W.' },
  { term: 'The 2019 redefinition', category: 'Base units', description: 'Since 20 May 2019, all seven base units are defined by fixing the values of seven constants. The kilogram is no longer defined by a metal prototype kept in France.' },

  ...prefixes.map(([name, symbol, factor, example]): CheatSheetEntry => ({
    term: `${name} (${symbol})`,
    category: 'Prefixes',
    description: `× ${factor}`,
    example
  })),
  { term: 'Prefixes and the kilogram', category: 'Prefixes', description: 'Prefixes go on the gram, not the kilogram, because "kilo" is already a prefix.', example: '1 mg, not 1 µkg' },
  { term: 'Binary prefixes (Ki, Mi, Gi)', category: 'Prefixes', description: 'kibi, mebi, gibi and so on are powers of 2 (1 KiB = 1 024 bytes). They come from the IEC, not the SI. SI prefixes are always powers of 10, so 1 kB = 1 000 bytes.', example: '1 GiB = 1 073 741 824 bytes\n1 GB = 1 000 000 000 bytes' },

  ...derived.map(([name, symbol, quantity, definition]): CheatSheetEntry => ({
    term: `${name} (${symbol})`,
    category: 'Derived units',
    description: `The SI unit of ${quantity}.`,
    example: `1 ${symbol} = ${definition}`
  })),
  { term: 'Units accepted for use with the SI', category: 'Derived units', description: 'Some units outside the SI are accepted for use with it: minute (min), hour (h), day (d), degree (°), litre (L or l), tonne (t), hectare (ha), electronvolt (eV), astronomical unit (au) and dalton (Da).' },

  { term: 'Space between number and unit', category: 'Writing rules', description: 'Put a space between the number and the unit symbol, including before °C. The exceptions are the symbols for degrees, minutes and seconds of angle.', example: '5 kg   20 °C   30°\nnot 5kg or 20°C' },
  { term: 'No full stop, no plural', category: 'Writing rules', description: 'Unit symbols are not abbreviations: they take no full stop (except at the end of a sentence) and no "s" in the plural.', example: '5 kg, not 5 kgs or 5 kg.' },
  { term: 'Capital letters', category: 'Writing rules', description: 'Case changes the meaning: m is milli or metre, M is mega. Symbols for units named after people start with a capital (N, Pa, W), but the unit names are written in lower case (newton, pascal, watt), except "degree Celsius".', example: '1 mW (milliwatt) ≠ 1 MW (megawatt)\nkg, not Kg' },
  { term: 'Litre: l or L', category: 'Writing rules', description: 'Both are correct. L is often clearer, because l looks like the number 1.', example: '2 L   250 mL' },
  { term: 'Prefix with no space', category: 'Writing rules', description: 'A prefix joins its unit with no space, and only one prefix is used at a time.', example: 'nm, not m µm\n5 km, not 5 k m' },
  { term: 'Products and quotients', category: 'Writing rules', description: 'Show a product with a space or a raised dot, and a quotient with a solidus or a negative power. Use only one solidus.', example: 'N m   N·m\nm/s   m s⁻¹\nm/s², not m/s/s' },
  { term: 'Do not mix names and symbols', category: 'Writing rules', description: 'Write a unit either in full or as symbols, not a mixture.', example: 'km/h or kilometres per hour\nnot km per hour' },
  { term: 'Grouping digits', category: 'Writing rules', description: 'Group long numbers in threes with a thin space, not a comma or full stop, so they read the same in every country. The decimal marker may be a point or a comma.', example: '1 000 000   0.000 001' },
  { term: 'Ranges and tolerances', category: 'Writing rules', description: 'Repeat the unit on each value, or put the values in brackets.', example: '10 m to 20 m   (10 to 20) m\n(5.0 ± 0.1) kg' },
  { term: 'Percent', category: 'Writing rules', description: 'The SI Brochure puts a space before %, like any unit. Many English style guides, including UK government style, write it without the space; be consistent.', example: '25 % (SI Brochure)   25% (common style)' },
  { term: 'Quantity and unit symbols', category: 'Writing rules', description: 'Quantity symbols, such as m for mass or t for time, are printed in italics. Unit symbols are always upright.', example: 'm = 5 kg (mass m in italics, unit kg upright)' },

  { term: 'inch (in)', category: 'Common conversions', description: 'Length. Exact by definition.', example: '1 in = 25.4 mm' },
  { term: 'foot (ft)', category: 'Common conversions', description: 'Length. 12 inches. Exact.', example: '1 ft = 0.3048 m' },
  { term: 'yard (yd)', category: 'Common conversions', description: 'Length. 3 feet. Exact.', example: '1 yd = 0.9144 m' },
  { term: 'mile (mi)', category: 'Common conversions', description: 'Length. 1 760 yards. Exact.', example: '1 mi = 1.609 344 km' },
  { term: 'nautical mile', category: 'Common conversions', description: 'Length, used at sea and in aviation. Exact.', example: '1 nautical mile = 1 852 m' },
  { term: 'acre', category: 'Common conversions', description: 'Area (the international acre). Exact.', example: '1 acre = 4 046.856 422 4 m²\n1 ha = 10 000 m² ≈ 2.471 acres' },
  { term: 'pint and gallon (UK)', category: 'Common conversions', description: 'Volume, imperial measures. Exact.', example: '1 UK pint = 568.261 25 mL\n1 UK gallon = 4.546 09 L' },
  { term: 'gallon (US)', category: 'Common conversions', description: 'Volume. The US gallon is smaller than the UK gallon. Exact.', example: '1 US gallon = 3.785 411 784 L' },
  { term: 'pound (lb) and ounce (oz)', category: 'Common conversions', description: 'Mass (avoirdupois). 16 oz = 1 lb. Exact.', example: '1 lb = 0.453 592 37 kg\n1 oz = 28.349 523 125 g' },
  { term: 'stone (st)', category: 'Common conversions', description: 'Mass. 14 pounds. Exact.', example: '1 st = 6.350 293 18 kg' },
  { term: 'tonne and ton', category: 'Common conversions', description: 'The tonne (t) is 1 000 kg. The UK (long) ton is 2 240 lb; the US (short) ton is 2 000 lb. Exact.', example: '1 t = 1 000 kg\n1 UK ton = 1 016.046 908 8 kg\n1 US ton = 907.184 74 kg' },
  { term: 'Celsius, Fahrenheit and kelvin', category: 'Common conversions', description: 'Temperature. Exact.', example: '°C = K − 273.15\n°F = °C × 9/5 + 32\n°C = (°F − 32) × 5/9' },
  { term: 'mph, km/h and knots', category: 'Common conversions', description: 'Speed. The mph and km/h factors are exact; the knot is one nautical mile per hour.', example: '1 mph = 1.609 344 km/h = 0.447 04 m/s\n1 km/h = 1/3.6 m/s\n1 knot = 1.852 km/h ≈ 0.514 m/s' },
  { term: 'bar and atmosphere', category: 'Common conversions', description: 'Pressure. Both exact.', example: '1 bar = 100 000 Pa\n1 atm = 101 325 Pa' },
  { term: 'psi and mmHg', category: 'Common conversions', description: 'Pressure. Rounded values.', example: '1 psi ≈ 6 894.757 Pa\n1 mmHg ≈ 133.322 Pa' },
  { term: 'kilowatt hour (kWh)', category: 'Common conversions', description: 'Energy, as on electricity bills. Exact.', example: '1 kWh = 3.6 MJ' },
  { term: 'calorie (cal and kcal)', category: 'Common conversions', description: 'Energy. The thermochemical calorie is exact; a food "Calorie" is a kilocalorie.', example: '1 cal = 4.184 J\n1 kcal = 4.184 kJ' },
  { term: 'electronvolt (eV)', category: 'Common conversions', description: 'Energy, used in physics. Exact since 2019, because the elementary charge is fixed.', example: '1 eV = 1.602 176 634 × 10⁻¹⁹ J' },
  { term: 'BTU', category: 'Common conversions', description: 'Energy (British thermal unit, international table). Rounded value.', example: '1 BTU ≈ 1 055.06 J' },
  { term: 'horsepower (hp)', category: 'Common conversions', description: 'Power. The mechanical (imperial) horsepower is a rounded value here; the metric horsepower (PS) is exact.', example: '1 hp ≈ 745.7 W\n1 PS = 735.498 75 W' },
  { term: 'degree (°)', category: 'Common conversions', description: 'Plane angle. Exact.', example: '1° = π/180 rad ≈ 0.017 453 rad' }
];
