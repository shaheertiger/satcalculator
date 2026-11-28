# What works: satcalculator.co

Weekly log (Mondays) and change log. The rules are in `docs/plan.md`.

- **Bing family** = Bing + DuckDuckGo + Yahoo + Ecosia referrers (Vercel). Brave and Google are reported separately.
- Compare 7-day totals and the same weekdays. Ignore single days below about 50 visits.

## Baseline (before the Nov 16 rebuild)

- **Bing Webmaster, Aug 28 – Nov 26:** 47,830 impressions and 1,044 clicks.
  - 20–84 clicks a day in September–October.
  - 5–42 a day from Oct 26 to Nov 15.
  - 5–18 a day after Nov 16, landing on the wrong site.
- **Search Console, 12 months:** 15,087 impressions and 192 clicks. Homepage average position 22.
- **Vercel search visitors by page, Aug 15 – Nov 15:**

  | Page | Visitors |
  |---|---|
  | `/sat-score-range/` | 1,081 |
  | `/` | 699 |
  | `/psat-score-calculator/` | 500 |
  | `/sat-approved-calculators/` | 492 |
  | `/how-many-questions-can-you-miss-on-the-sat/` | 487 |
  | `/blog/is-a-calculator-allowed-on-the-sat/` | 386 |
  | `/highest-sat-score/` | 192 |

- **Recovery target:** the Bing family back to 15+ clicks a day by Dec 12.

## Change log

| Date | Change | Pages | Judge on |
|---|---|---|---|
| 2026-11-28 | Japanese site deleted and SAT site restored exactly (a983a9c). 58 Japanese URLs return 410. Slash-less paths 301 to the slash URL. www now 301 (was 307). IndexNow submitted 92 URLs. | all | 2026-12-12 |
| 2026-11-28 | Favicon files added (.ico, PNGs, apple-touch-icon, manifest). | all (head only) | n/a |
| 2026-11-28 | Sitemap lastmod is now the real content date. IndexNow sends only changed URLs. | none (technical) | n/a |
| 2026-11-28 | **#4–10 rewrite 1.** "sat scores" (13,390 impressions at #6.3).<br>Old title: "SAT Score Range Explained (2026) - 400 to 1600 Scale & What's Good".<br>New title: "SAT Scores and Score Range 2026: Percentiles and Averages".<br>Answer-first opening (range, 1045 average, 1200 = 75th percentile), key percentile table above the calculator, the full official 400–1600 table, section percentiles, a reverse lookup and Related links. | /sat-score-range/ | 2026-12-12 |
| 2026-11-28 | **#4–10 rewrite 2.** "desmos college board (version)" (6,538 impressions at #5.6–7.5).<br>Old title: "Desmos Calculator on the SAT - College Board Version Guide (2026)".<br>New title: "Desmos College Board Version for the SAT (2026 Guide)".<br>First sentence states the version (Bluebook graphing + scientific; images, folders and notes off). Added a built in / allowed / not allowed table and how to practise on the same version. | /desmos-calculator-sat/ | 2026-12-12 |
| 2026-11-28 | **#4–10 rewrite 3.** "what is a good sat score" (2,471 impressions at #6.4).<br>Old title: "What Is a Good SAT Score in 2026? Score Ranges, Percentiles & College Benchmarks".<br>New title: "What Is a Good SAT Score in 2026? (1200 = 75th Percentile)".<br>Answer-first opening plus a table. Replaced the unsourced "~1050 average" and the estimated percentile chart with College Board figures (1045; official tables). Section-score lists now show real percentiles. | /blog/what-is-a-good-sat-score/ | 2026-12-12 |

## Weekly log

### Week of 2026-11-30

_First Monday report. Needs the Bing Webmaster and Search Console exports._
