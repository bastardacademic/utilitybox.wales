# UtilityBox

Free online calculators and everyday utility tools, built with [Astro](https://astro.build) and TypeScript. Static output, no backend required.

## Tools

**Calculators**
- Scientific calculator (trig, logs, powers, roots, constants)
- Currency converter (live rates via the Frankfurter/ECB API)
- Unit converter (length, weight, temperature, volume, area, speed, data, time)
- UK salary calculator (income tax, National Insurance, student loan, pension — 2026/27 bands)
- Hourly rate to salary converter, pro rata salary calculator and pay rise calculator (all use the UK salary calculation for take-home pay)
- Percentage calculator (X% of Y, what % is X of Y, percentage change)
- VAT calculator (add/remove UK VAT at any rate)
- Tip calculator (tip amount, total, per-person split)
- Loan/mortgage repayment calculator (monthly payment, total interest)
- Budget calculator (monthly income vs spending, compared with the 50/30/20 guideline)
- Land Transaction Tax calculator for Wales (main residential, higher residential and non-residential rates, band by band)
- Stamp duty calculator for the whole UK (SDLT in England/NI, LTT in Wales, LBTT in Scotland; first-time buyers, additional homes, non-UK resident surcharge)

**Networking**
- CIDR / subnet calculator (network & broadcast address, host ranges, subnet splitting)
- IPv6 subnet calculator (expand/compress, address classification, subnet ranges)
- IP address converter (dotted decimal ⇄ binary ⇄ hex ⇄ 32-bit integer, auto-detected)
- DNS lookup (live A/AAAA/CNAME/MX/TXT/NS/SOA/SRV/CAA queries via DNS-over-HTTPS)
- DNS record type reference (searchable, A through TLSA)
- HTTP status code reference (searchable, 1xx–5xx)
- Port number reference (searchable common TCP/UDP ports)
- MAC address formatter/validator (colon/hyphen/dot notation, locally-administered/multicast detection)
- Bandwidth / transfer time calculator
- Is It Down? status checker (browser-side reachability test for any site, plus a live board of ~30 popular services read from their public Statuspage feeds, fetched only on click — never on page load, for privacy)

**Word Games**
- Word unscrambler
- Welsh word unscrambler (English page and Welsh page; ch, dd, ff, ng, ll, ph, rh, th counted as one letter, with a switch)
- Word builder (with pattern matching and word-game scoring)
- Word/character counter (with reading and speaking time estimates)
- Case converter (UPPER/lower/Title/Sentence/camelCase/PascalCase/snake_case/kebab-case/CONSTANT_CASE/path/case/MoCkInG CaSe)
- Palindrome checker
- Anagram solver

**Generators**
- Random string generator (passwords, tokens, UUID v4 — uses `crypto.getRandomValues`)
- UUID generator (v1, v4, v7, nil, max — one or many at once, plus a UUID validator)
- Lorem Ipsum generator
- Color converter (HEX/RGB/HSL + palette generator)
- Slug generator (URL-safe kebab-case/snake_case)
- Placeholder image generator (SVG, no image library needed)
- Dice roller (D3, D4, D6, D8, D10, D12, D20, D100, and D% percentile pair; multiple dice, modifier, D20 advantage/disadvantage; Web Crypto RNG with rejection sampling)
- Playing card randomiser (standard 52-card deck, Fisher-Yates shuffle, draw with or without replacement)
- QR code generator (SVG, hand-written encoder — versions 1-10, byte mode, all 4 error correction levels)
- Excuse Haiku (a daily 5-7-5 haiku from a borrowed BOFH or devexcuses excuse plus original framing lines; ported from the standalone Excuse Haiku project)

**Developer Tools**
- JSON formatter/validator (pretty-print, minify, error line/column)
- JSON / YAML / XML / CSV converter (convert between any two formats)
- Regex tester with live match highlighting
- Diff viewer (line-level LCS diff)
- Base64 encoder/decoder (UTF-8 safe, optional URL-safe alphabet)
- JWT decoder (decodes header/payload only — does not verify the signature)
- Cron expression parser (plain-language summary + next run times)
- Hash generator (SHA-1/256/384/512 via native Web Crypto)
- RSA key pair generator (2048/3072/4096-bit, signing or encryption, PEM output, via native Web Crypto)
- Bcrypt hash generator / verifier (adjustable salt rounds, via `bcryptjs`)
- URL encoder/decoder (component and full-URI modes)
- Unix timestamp converter (seconds/milliseconds ⇄ date)
- HTML entity encoder/decoder

**Cheatsheets**
- Git cheatsheet (searchable reference)
- Bash cheatsheet (searchable reference)
- Regex cheatsheet (searchable reference)
- Excel cheatsheet (searchable reference)
- SQL cheatsheet (searchable reference, MySQL/PostgreSQL/SQLite/SQL Server differences noted)
- Cisco IOS cheatsheet (classic IOS and IOS XE: show commands, interfaces, VLANs, routing, ACLs, SSH)
- Python cheatsheet (Python 3; entries that need a newer version say so)
- PowerShell cheatsheet (Windows PowerShell 5.1 and PowerShell 7; Windows-only cmdlets marked)
- HTML & CSS cheatsheet (structure, forms, accessibility, selectors, flexbox, grid, responsive design)
- KQL cheatsheet (Log Analytics, Microsoft Sentinel, Defender advanced hunting)
- SI units cheatsheet (base units and their defining constants, all 24 prefixes, derived units, writing rules, conversions marked exact or rounded)

## Project structure

```
src/
  components/
    calculators/    Scientific, Currency, Measurements, UKSalary, NetworkCalc, Ipv6Calculator, BandwidthCalculator,
                       PercentageCalculator, VatCalculator, TipCalculator, LoanCalculator, BudgetCalculator, LttCalculator, PropertyTaxCalculator,
                       HourlyRateConverter, ProRataCalculator, PayRiseCalculator, TaxOptions (shared inputs)
    tools/           WordUnscrambler, WordBuilder, RandomString, UuidGenerator, LoremIpsum,
                       JsonFormatter, RegexTester, DiffViewer, Base64Tool, JwtDecoder, CronParser,
                       HttpStatusReference, PortReference, MacFormatter, IpConverter, DnsLookup, DnsRecordReference, StatusChecker, DiceRoller, CardRandomiser,
                       WordCounter, CaseConverter, PalindromeChecker, AnagramSolver,
                       ColorConverter, SlugGenerator, PlaceholderImageGenerator,
                       HashGenerator, RsaKeyGenerator, BcryptTool, UrlEncoder, TimestampConverter, HtmlEntityEncoder,
                       CheatSheet (shared by the Git/Bash/Regex/Excel cheatsheet pages)
    ToolLayout.astro Two-column layout shared by every tool page
    FaqPage.astro    Layout shared by the standalone FAQ pages (FAQPage + breadcrumb JSON-LD)
  layouts/
    Layout.astro     Base HTML shell: header, nav, dark mode toggle, footer
  pages/
    index.astro      Home page / tools directory
    [category]/index.astro  One landing page per category (/calculators/, /networking/ ...), from toolCatalog.ts
    tools/*.astro     One route per tool
  styles/
    global.css        CSS variables, dark mode, base styles. The base look is "paper" (after Excuse Haiku): warm paper and ink
                       colours, a red accent, serif headings and mono labels
    seasons.css       Seasonal and special-day palettes: tints of the paper look (light and dark)
  utils/
    calculators.ts    Expression evaluator, unit conversion, UK salary logic
    network.ts         IPv4 / CIDR math, multi-format IP address parsing
    ipv6.ts             IPv6 parsing, expand/compress, classification, CIDR ranges
    dns.ts              DNS record type reference data + DNS-over-HTTPS lookup helper
    serviceStatus.ts    Service list + Statuspage summary.json parsing for the Is It Down? board
    reachability.ts     Target parsing + no-cors reachability / DNS check for the Is It Down? tool
    bandwidth.ts        Data transfer time calculation
    generators.ts       Random string + Lorem Ipsum generation
    uuid.ts              UUID v1/v4/v7/nil/max generation and validation
    words.ts             Unscramble / word-building / word-game scoring
    json.ts               JSON format/minify/validate with error position
    yaml.ts                Hand-rolled YAML subset parser/serializer
    xmlConvert.ts            JSON <-> XML conversion (parses via native DOMParser)
    csvConvert.ts             CSV <-> JSON (flat array of objects) conversion
    dataConvert.ts             Unifies JSON/YAML/XML/CSV parsing and serialization
    regexTool.ts           Regex matching + HTML-safe match highlighting
    diff.ts                 Line-level LCS diff algorithm
    encoding.ts              UTF-8 safe Base64 / Base64URL
    jwt.ts                    JWT decode (no signature verification)
    cron.ts                    Cron parsing, next-run calc, plain-language summary
    finance.ts                  Percentage, VAT, tip, and loan repayment math
    budget.ts                    Monthly budget maths + 50/30/20 comparison
    pay.ts                       Pay period conversion, pro rata and pay rise maths (take-home via calculateUKSalary)
    payForm.ts                   Browser helpers shared by the three pay calculators
    ltt.ts                        Welsh Land Transaction Tax rate tables and calculation (update when gov.wales changes the rates)
    propertyTax.ts                Residential property tax in all three UK systems (uses ltt.ts and sdlt.ts; LBTT rates here)
    httpStatus.ts                 HTTP status code reference data
    ports.ts                       Common port number reference data
    mac.ts                          MAC address validation/formatting
    textStats.ts                     Word/char/sentence counting, reading time
    textCase.ts                       Case conversions (camelCase, snake_case, etc.)
    color.ts                           HEX/RGB/HSL conversion and palette generation
    slug.ts                             URL-safe slug generation
    placeholderImage.ts                  SVG placeholder image generation
    qrcode.ts                             Hand-written QR code encoder (ISO 18004), versions 1-10, byte mode
    hash.ts                                SHA hashing via native Web Crypto
    rsa.ts                                  RSA key pair generation (PEM export) via native Web Crypto
    bcryptTool.ts                            Bcrypt hashing/verification wrapper around bcryptjs
    cheatsheet.ts                            Shared type for all the cheatsheet data files (*Cheatsheet.ts)
    gitCheatsheet.ts                          Git cheatsheet reference data
    bashCheatsheet.ts                          Bash cheatsheet reference data
    regexCheatsheet.ts                          Regex syntax cheatsheet reference data
    excelCheatsheet.ts                           Excel formula/shortcut cheatsheet reference data
    sqlCheatsheet.ts                             SQL cheatsheet reference data
    ciscoCheatsheet.ts, pythonCheatsheet.ts, powershellCheatsheet.ts,
    htmlCssCheatsheet.ts, kqlCheatsheet.ts,
    siCheatsheet.ts                              Reference data for the newer cheatsheets
    toolCatalog.ts                               The tool list by category: used by the homepage and the category pages
    dice.ts                                      Secure random ints, dice rolling (D3-D100, D%, advantage), 52-card deck + shuffle
    urlEncoding.ts                          URL component/full-URI encoding
    timestamp.ts                             Unix timestamp conversion
    htmlEntities.ts                           HTML entity encode/decode
    seo.ts               JSON-LD structured-data helper for tool pages
    sdlt.ts              English Stamp Duty Land Tax rates, used by propertyTax.ts (the stamp duty calculator)
    faq.ts                Shared types and cross-links for the standalone FAQ pages
    shareLink.ts          Read/write tool state as URL query params
  pages/
    404.astro          Custom not-found page
    faq/*.astro        Standalone FAQ pages: site-wide, UK money & budgeting, developer & networking
    privacy.astro     Privacy policy
    terms.astro        Terms of Use
    sitemap.xml.ts     Hand-rolled sitemap endpoint (no extra dependency)
public/
  data/dictionary.json  Word list used by the word-game tools
  data/welsh-words.json   About 209,000 Welsh base word forms for the Welsh word unscrambler. Built from Lecsicon Cymraeg
                          Bangor (CC0, Language Technologies Unit, Bangor University) by scripts/build-welsh-words.py.
  data/excuse-haiku.json  Excuse pools and framing lines for Excuse Haiku. Generated by build/build.py in the Excuse Haiku
                          project; copy it here after a rebuild. A rebuild changes the haiku for past dates too.
  robots.txt              Crawler rules + sitemap pointer
  og-image.png            Social share preview image (1200x630)
  favicon.svg, favicon.ico, favicon-32.png,
  apple-touch-icon.png, icon-192.png, icon-512.png   Full favicon/icon set
  site.webmanifest        Icon manifest for "add to home screen"
```

## Development

```bash
npm install
npm run dev
```

```bash
npm run build    # type-check and build static site to dist/
npm run preview  # preview the production build locally
```

## Deployment

Hosted via [IONOS Deploy Now](https://www.ionos.com/hosting/deploy-now), which builds and deploys straight from a GitHub repo on every push — no server to manage.

**One-time setup:**
1. Push this repo to GitHub (see below).
2. In the IONOS dashboard, create a Deploy Now project and connect it to the GitHub repo.
3. If it isn't auto-detected as a static project, configure it manually:
   - **Build command**: `npm ci && npm run build`
   - **Publish directory**: `dist`
   - **Node version**: 22.x (Astro 7 needs Node 22.12 or later; the build workflow uses `v22.x`)
4. Point `utilitybox.wales` at the project in the IONOS dashboard (Deploy Now provisions HTTPS automatically).

**Every time you want to ship:** push to `main` on GitHub. Deploy Now picks it up, builds, and publishes automatically.

## Notes

- All interactive tools run entirely client-side — no user data is sent to a server, except the currency converter (fetches exchange rates from the public Frankfurter API), the DNS Lookup tool (queries Cloudflare's public DNS-over-HTTPS resolver), and the Is It Down? tool (reads each listed provider's public status feed and connects to any address the visitor enters). Only status pages that send `access-control-allow-origin: *` can be listed — verify with curl before adding a service.
- `bcryptjs` (used by the Bcrypt tool) is the project's first runtime dependency beyond Astro itself — every other tool is hand-rolled vanilla TypeScript, deliberately, to keep the client bundle small. Bcrypt specifically needs a JS implementation since there's no native Web Crypto equivalent; adding a dependency for it was a deliberate, one-off exception rather than a change in general policy.
- The word dictionary in `public/data/dictionary.json` (182,720 words, ~2.1MB) merges the original curated list, the [Google 10,000 English words](https://github.com/first20hours/google-10000-english) list (MIT-licensed, swear-filtered variant), and the [UK Advanced Cryptics Dictionary](https://github.com/rdeits/cryptics/blob/master/raw_data/UKACD.txt) (UKACD, © J Ross Beresford 1993–2009, BSD-style license — attribution required, credited at the bottom of `/tools/unscrambler` and `/tools/word-builder`). UKACD adds proper dictionary-grade coverage (British spellings like "colour"/"organise", genuinely valid short words) and doubles as ground truth: short words (≤3 letters) from the frequency-based Google list are only kept if UKACD or the original list also confirms them as real words, since frequency corpora are noisy at short lengths (raw web-text tokens like "cl", "pdf", "usa" would otherwise show up as if they were playable words). Checked against a standard profanity blocklist throughout. Client-side search over the full 182k-word list completes in well under 200ms.
- The currency converter offers all 30 currencies Frankfurter/the ECB publish reference rates for (see `CURRENCIES` in `Currency.astro`).
- Tax and NI figures in the UK salary calculator reflect the 2026/27 tax year and are for guidance only.
- Every tool page carries a `WebApplication` JSON-LD block (see `src/utils/seo.ts`) plus a `BreadcrumbList` block (added in `ToolLayout.astro`), a canonical URL, and Open Graph/Twitter Card tags (including the generated `og-image.png`) via `Layout.astro`.
- Every calculator has a "Copy" or "Copy summary" button next to its result, plus a "🔗 Share" button that copies a link pre-filled with the current inputs via URL query params (see `src/utils/shareLink.ts`) — e.g. `/tools/network/?cidr=10.0.0.0/8`.
- A "Skip to content" link (visible on keyboard focus) lets keyboard/screen-reader users bypass the header nav.
- The favicon/icon set (`favicon.ico`, `favicon-32.png`, `apple-touch-icon.png`, `icon-192.png`, `icon-512.png`) was generated with a small pure-Python script (stdlib only, no installs) rather than a design tool — regenerate or replace with real brand assets whenever you have them.
- `/privacy` describes what the site does today: no accounts, no analytics and no first-party cookies, but Google AdSense runs on every page and sets its own cookies (see the "Advertising" section). Update the policy before you add analytics or change how the site collects data.
- `privacy@utilitybox.wales` in the privacy policy is a placeholder — point it at a real inbox before launch.
- The Hash Generator and RSA Key Pair Generator both use `crypto.subtle`, which browsers only expose in a secure context (HTTPS or `localhost`). They'll work in dev and in production once the site is served over HTTPS, but not over plain HTTP.
- The site changes its colour palette with the seasons. An inline script in the `<head>` of `Layout.astro` reads today's date in UK time (`Europe/London`) and sets `data-palette` on `<html>` before the page is drawn, so every visitor sees the same palette on the same day. Seasons are meteorological: winter is December to February, spring is March to May, summer is June to August and autumn is September to November. Special days replace the season: St Dwynwen's Day (25 January), St David's Day (1 March), Halloween (31 October) and Christmas (24 to 26 December). To change these dates, edit `specialDays` in that script. The colours are in `src/styles/seasons.css`. Every text colour pair meets WCAG AA contrast (4.5:1). Check the contrast again if you change a colour.
- The seasonal button in the header (beside the dark-mode button) turns the seasonal palette off or on. The browser remembers the choice in `localStorage` (`seasonal` = `off`). With the palette off, the site uses the plain paper palette in `global.css`. To preview a palette, add `?palette=<name>` to any URL, for example `?palette=halloween`, or add `?palette=off`. A preview does not change the saved choice.
- Welsh pages: `/cy/` (homepage), `/cy/offer/treth-trafodiadau-tir/` (Land Transaction Tax) and `/cy/offer/cyfrifiannell-cyflog/` (salary). Interface text for both languages is in `src/i18n/strings.ts`; page text for the Welsh pages is in `src/pages/cy/`. `Layout.astro` and `ToolLayout.astro` take `lang` and `alternates` props, which set `<html lang>`, add `hreflang` links, and show a Cymraeg/English switch in the header. The LTT and salary calculators take a `lang` prop, and their scripts read the page language. The Welsh text was drafted by Claude and must be checked by a fluent Welsh speaker; lines marked `CHECK` in `strings.ts` are the least certain. When you add a Welsh page, also add `alternates` to its English page and add it to the sitemap.
- The Welsh word list leaves out mutated forms, proper nouns, and anything with digits or punctuation. It is **not filtered for rude words**: add any you find to `scripts/welsh-blocklist.txt`, then rebuild with `python3 scripts/build-welsh-words.py path/to/lecsicon_cc0.txt` (download `lecsicon_cc0.zip` from https://github.com/techiaith/lecsicon-cymraeg-bangor). The Lecsicon is CC0, but Bangor University's names and logos are trademarks: credit the Lecsicon, and do not describe the tool as approved by the University.
- **SEO conventions:** internal links end with a slash (`/tools/vat/`), because the server redirects `/tools/vat` to it. Titles stay at 60 characters or less including " | UtilityBox", and descriptions at 160 or less. Each page has one `h1`; sidebar card headings and headings inside a tool are `h2`.
- The homepage nav is a grouped dropdown (`<details>`/`<summary>`, no extra JS library) matching the five tool categories on the homepage — see the `navGroups` array in `Layout.astro`.
