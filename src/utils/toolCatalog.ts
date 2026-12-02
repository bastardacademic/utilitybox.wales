/**
 * The site's tool list, grouped by category. Used by the homepage and the category pages
 * (/calculators/, /networking/ and so on). Add new tools here.
 */

export interface Tool {
  href: string;
  name: string;
  description: string;
}

export interface ToolGroup {
  /** Display name, as used in the nav and in each tool page's category prop. */
  category: string;
  /** The category page's address: /<slug>/. */
  slug: string;
  /** The category page's <title> (60 characters or less with " | UtilityBox"). */
  title: string;
  /** The introduction shown at the top of the category page. */
  intro: string;
  tools: Tool[];
}

export const TOOL_GROUPS: ToolGroup[] = [
  {
    category: 'Calculators',
    slug: 'calculators',
    title: 'UK Calculators: Pay, Tax, VAT and More',
    intro:
      'Calculators for UK money and everyday maths: take-home pay, stamp duty, VAT, loans, budgets, percentages and unit conversions. Tax figures are for the 2026/27 tax year. Each calculator is for guidance only.',
    tools: [
      { href: '/tools/scientific/', name: 'Scientific Calculator', description: 'Trigonometry, logarithms, powers and roots.' },
      { href: '/tools/currency/', name: 'Currency Converter', description: 'Live exchange rates for major world currencies.' },
      { href: '/tools/measurements/', name: 'Unit Converter', description: 'Length, weight, temperature, volume, area, speed, data and time.' },
      { href: '/tools/uk-salary/', name: 'UK Salary Calculator', description: 'Take-home pay after tax, NI, student loan and pension.' },
      { href: '/tools/hourly-rate/', name: 'Hourly Rate to Salary Converter', description: 'Hourly, daily, weekly, monthly and yearly pay, before and after tax.' },
      { href: '/tools/pro-rata-salary/', name: 'Pro Rata Salary Calculator', description: 'Your share of a full-time salary for part-time hours, after tax.' },
      { href: '/tools/pay-rise/', name: 'Pay Rise Calculator', description: 'What a pay rise adds to your take-home pay, and how much you keep.' },
      { href: '/tools/percentage/', name: 'Percentage Calculator', description: 'Percentage of a number, what % one value is of another, and percentage change.' },
      { href: '/tools/vat/', name: 'VAT Calculator', description: 'Add or remove UK VAT at any rate.' },
      { href: '/tools/tip/', name: 'Tip Calculator', description: 'Work out the tip and split the bill between people.' },
      { href: '/tools/loan/', name: 'Loan Repayment Calculator', description: 'Monthly payment, total repaid and total interest on a loan.' },
      { href: '/tools/budget/', name: 'Budget Calculator', description: 'See what is left each month and compare against the 50/30/20 rule.' },
      { href: '/tools/land-transaction-tax/', name: 'Land Transaction Tax Calculator', description: 'Work out Welsh LTT on a home, a second home or a commercial property.' },
      { href: '/tools/stamp-duty/', name: 'Stamp Duty Calculator', description: 'Stamp duty in England and NI, LTT in Wales and LBTT in Scotland, side by side.' }
    ]
  },
  {
    category: 'Networking',
    slug: 'networking',
    title: 'Networking Tools: Subnets, DNS and Ports',
    intro:
      'Tools for anyone working on a network: IPv4 and IPv6 subnet calculators, DNS lookups, an is-it-down checker, and searchable references for ports, HTTP status codes and DNS records.',
    tools: [
      { href: '/tools/network/', name: 'Network / CIDR Calculator', description: 'Subnet masks, host ranges, and subnet splitting.' },
      { href: '/tools/ipv6-subnet/', name: 'IPv6 Subnet Calculator', description: 'Expand, compress, classify, and calculate IPv6 subnet ranges.' },
      { href: '/tools/ip-converter/', name: 'IP Address Converter', description: 'Convert an IPv4 address between dotted decimal, binary, hex, and integer.' },
      { href: '/tools/dns-lookup/', name: 'DNS Lookup', description: 'Query live DNS records for any domain via DNS-over-HTTPS.' },
      { href: '/tools/is-it-down/', name: 'Is It Down? Status Checker', description: 'Check whether a site is reachable, and see live outage status for popular services.' },
      { href: '/tools/dns-records/', name: 'DNS Record Reference', description: 'Every common DNS record type explained, with an example.' },
      { href: '/tools/http-status/', name: 'HTTP Status Code Reference', description: 'Search every common HTTP status code with an explanation.' },
      { href: '/tools/port-lookup/', name: 'Port Number Reference', description: 'Common TCP/UDP ports and the services that use them.' },
      { href: '/tools/mac-address/', name: 'MAC Address Formatter', description: 'Validate and reformat MAC addresses between notations.' },
      { href: '/tools/bandwidth/', name: 'Bandwidth Calculator', description: 'Estimate download/upload time from a file size and connection speed.' }
    ]
  },
  {
    category: 'Word Games',
    slug: 'word-games',
    title: 'Word Game Tools: Unscramble and Anagrams',
    intro:
      'Help with word games and writing: unscramble letters in English or Welsh, build high-scoring words, solve anagrams, count words and change the case of text.',
    tools: [
      { href: '/tools/unscrambler/', name: 'Word Unscrambler', description: 'Find every valid word hiding in a set of letters.' },
      { href: '/tools/welsh-word-unscrambler/', name: 'Welsh Word Unscrambler', description: 'Find Welsh words in your letters, with ll, dd, ch and the other double letters counted as one.' },
      { href: '/tools/word-builder/', name: 'Word Builder', description: 'Build the highest-scoring words from your letter tiles.' },
      { href: '/tools/word-counter/', name: 'Word Counter', description: 'Word count, character count, and reading time, live.' },
      { href: '/tools/case-converter/', name: 'Case Converter', description: 'UPPERCASE, lowercase, Title Case, camelCase and more, all at once.' },
      { href: '/tools/palindrome/', name: 'Palindrome Checker', description: 'Check if a word or phrase reads the same backwards.' },
      { href: '/tools/anagram/', name: 'Anagram Solver', description: 'Check whether two words or phrases are anagrams.' }
    ]
  },
  {
    category: 'Generators',
    slug: 'generators',
    title: 'Generators: Passwords, UUIDs, QR Codes',
    intro:
      'Generate passwords, UUIDs, placeholder text and images, QR codes and colour palettes, roll dice, draw cards, or read the excuse haiku of the day. Passwords, tokens and dice use your browser\'s secure random number generator.',
    tools: [
      { href: '/tools/random-string/', name: 'Random String Generator', description: 'Secure random passwords, tokens and UUIDs.' },
      { href: '/tools/uuid-generator/', name: 'UUID Generator', description: 'Generate v1, v4, or v7 UUIDs, one or many at a time.' },
      { href: '/tools/lorem/', name: 'Lorem Ipsum Generator', description: 'Placeholder text by word, sentence or paragraph.' },
      { href: '/tools/color-converter/', name: 'Color Converter', description: 'Convert between HEX, RGB and HSL, and generate a palette.' },
      { href: '/tools/slug/', name: 'Slug Generator', description: 'Turn any text into a clean, URL-safe slug.' },
      { href: '/tools/placeholder-image/', name: 'Placeholder Image Generator', description: 'Custom SVG placeholder images for mockups.' },
      { href: '/tools/qr-code/', name: 'QR Code Generator', description: 'Turn text or a URL into a scannable QR code.' },
      { href: '/tools/dice-roller/', name: 'Dice Roller', description: 'Roll D3 to D100 and percentile dice, with modifiers and D20 advantage.' },
      { href: '/tools/card-randomiser/', name: 'Playing Card Randomiser', description: 'Draw random cards from a shuffled standard 52-card deck.' },
      { href: '/tools/excuse-haiku/', name: 'Excuse Haiku', description: 'A new 5-7-5 haiku every day, built from a borrowed sysadmin or developer excuse.' }
    ]
  },
  {
    category: 'Developer Tools',
    slug: 'developer-tools',
    title: 'Developer Tools: JSON, Regex, Base64',
    intro:
      'Format and convert JSON, YAML, XML and CSV, test regular expressions, compare text, decode JWTs and Base64, read cron expressions, and make hashes and keys. These tools run in your browser, so what you paste is not sent to a server.',
    tools: [
      { href: '/tools/json-formatter/', name: 'JSON Formatter & Validator', description: 'Pretty-print, minify, and validate JSON with clear error locations.' },
      { href: '/tools/data-converter/', name: 'JSON / YAML / XML / CSV Converter', description: 'Convert instantly between any two formats.' },
      { href: '/tools/regex-tester/', name: 'Regex Tester', description: 'Test regular expressions with live match highlighting.' },
      { href: '/tools/diff-viewer/', name: 'Diff Viewer', description: 'Compare two blocks of text line by line.' },
      { href: '/tools/base64/', name: 'Base64 Encoder / Decoder', description: 'Encode or decode Base64, with a URL-safe option.' },
      { href: '/tools/jwt-decoder/', name: 'JWT Decoder', description: 'Decode a JWT header and payload — signature not verified.' },
      { href: '/tools/cron-parser/', name: 'Cron Expression Parser', description: 'Understand a cron schedule and see its next run times.' },
      { href: '/tools/hash-generator/', name: 'Hash Generator', description: 'SHA-1, SHA-256, SHA-384 and SHA-512 hashes of any text.' },
      { href: '/tools/rsa-key-generator/', name: 'RSA Key Pair Generator', description: '2048/3072/4096-bit RSA keys for signing or encryption, as PEM.' },
      { href: '/tools/bcrypt/', name: 'Bcrypt Hash Generator', description: 'Hash or verify a password with bcrypt, with a chosen cost factor.' },
      { href: '/tools/url-encoder/', name: 'URL Encoder / Decoder', description: 'Percent-encode or decode text for URLs.' },
      { href: '/tools/timestamp/', name: 'Unix Timestamp Converter', description: 'Convert between Unix timestamps and readable dates.' },
      { href: '/tools/html-entities/', name: 'HTML Entity Encoder / Decoder', description: 'Escape or decode HTML entities.' }
    ]
  },
  {
    category: 'Cheatsheets',
    slug: 'cheatsheets',
    title: 'Cheatsheets: Git, Python, SQL, KQL and More',
    intro:
      'Searchable quick references for Git, Bash, regex, Excel, SQL, Cisco IOS, Python, PowerShell, HTML and CSS, KQL and SI units. Type in the search box on each sheet to filter it.',
    tools: [
      { href: '/tools/git-cheatsheet/', name: 'Git Cheatsheet', description: 'Searchable reference for common Git commands.' },
      { href: '/tools/bash-cheatsheet/', name: 'Bash Cheatsheet', description: 'Searchable reference for common Bash commands.' },
      { href: '/tools/regex-cheatsheet/', name: 'Regex Cheatsheet', description: 'Searchable reference for regex syntax.' },
      { href: '/tools/excel-cheatsheet/', name: 'Excel Cheatsheet', description: 'Searchable reference for Excel formulas and shortcuts.' },
      { href: '/tools/sql-cheatsheet/', name: 'SQL Cheatsheet', description: 'Searchable reference for SQL queries, joins, and database commands.' },
      { href: '/tools/cisco-ios-cheatsheet/', name: 'Cisco IOS Cheatsheet', description: 'Searchable reference for Cisco IOS router and switch commands.' },
      { href: '/tools/python-cheatsheet/', name: 'Python Cheatsheet', description: 'Searchable reference for Python 3 syntax and the standard library.' },
      { href: '/tools/powershell-cheatsheet/', name: 'PowerShell Cheatsheet', description: 'Searchable reference for PowerShell cmdlets, operators and scripting.' },
      { href: '/tools/html-css-cheatsheet/', name: 'HTML & CSS Cheatsheet', description: 'Searchable reference for HTML elements and CSS layout.' },
      { href: '/tools/kql-cheatsheet/', name: 'KQL Cheatsheet', description: 'Searchable reference for KQL queries in Log Analytics and Sentinel.' },
      { href: '/tools/si-units-cheatsheet/', name: 'SI Units Cheatsheet', description: 'SI base units, prefixes, derived units, writing rules and conversions.' }
    ]
  }
];

/** The category page for a category display name, if there is one. */
export function categoryPath(category: string): string | undefined {
  const group = TOOL_GROUPS.find((g) => g.category === category);
  return group ? `/${group.slug}/` : undefined;
}
