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

## Phase 2: click-rate fixes (judge on 2026-12-12, 14 days after merge)

Baseline from the account-wide Bing report (longer window) and the Aug 28 – Nov 26 keyword report.

| Date | URL | Old title | New title | Bing impressions | CTR | Position (main queries) |
|---|---|---|---|---|---|---|
| 2026-11-28 | /highest-sat-score/ | What Is the Highest SAT Score? Perfect 1600 Explained (2026) | Highest SAT Score: 1600 (and What Counts as a Top Score) | 19,150 | 0.4% | "max sat score" #2.9, "highest sat score" #2.4, "sat max score" #3.3 |
| 2026-11-28 | /sat-score-range/ | SAT Score Range Explained (2026) - 400 to 1600 Scale & What's Good | SAT Score Range: 400–1600 (2026 Percentiles + What's Good) | 64,123 | 1.0% | "sat scores" #6.3, "sat score range" #2.0–2.4 |
| 2026-11-28 | /desmos-calculator-sat/ | Desmos Calculator on the SAT - College Board Version Guide (2026) | Desmos on the SAT: Which Version Is Built In (and How to Practise) | 30,155 | 0.6% | "desmos college board (version)" #5.6–7.5, "which desmos calculator version is on the sat" #4.0 |

What changed on each page:
- The answer is in the title.
- The H1 and first sentence use the exact search.
- FAQ entries are worded like the real queries.
- Figures come from College Board (percentiles checked 28 Nov 2026; class of 2026 annual report) or Desmos (2026–27 test guide).
- Each page shows an "Updated 28 Nov 2026" date.

After 14 days, fill in for each page: impressions, CTR and position, plus keep or revert.

## Phase 4.3: 2026 titles and accurate averages (2026-11-28)

| URL | Old title | New title |
|---|---|---|
| /blog/what-is-a-good-sat-score/ | What Is a Good SAT Score in 2026? Score Ranges, Percentiles & College Benchmarks | What Is a Good SAT Score in 2026? (1200 = 75th Percentile) |
| /average-sat-score/ | Average SAT Score 2026 - National Averages & What's Above Average | Average SAT Score 2026: 1045 (Reading 528, Math 517) |

Both pages and the homepage FAQ had "about 1050" and estimated percentiles. They now use College Board's class of 2026 average (1045) and the official percentile tables. The calculator's percentile now comes from the official tables instead of a made-up curve.

## Phase 4: pages published

Rule: a cluster's first 8 pages with 0 Bing impressions after 14 days means stop the cluster and double the one that earns.

| Date | URL | Cluster | Target query | Judge on |
|---|---|---|---|---|
| 2026-11-28 | /how-much-does-the-sat-cost/ | Cost / registration | how much does the sat cost | 2026-12-12 |
| 2026-11-28 | /psat-score-range/ | PSAT | psat score range | 2026-12-12 |
| 2026-11-28 | /what-is-a-good-psat-score/ | PSAT | what is a good psat score | 2026-12-12 |
| 2026-11-28 | /psat-percentiles/ | PSAT | psat percentiles | 2026-12-12 |
| 2026-11-28 | /psat-calculator-policy/ | PSAT | psat calculator policy (118 impressions at #5.0) | 2026-12-12 |
| 2026-11-28 | /national-merit-cutoff-by-state/ | PSAT | national merit cutoff by state | 2026-12-12 |
| 2026-11-28 | /highest-psat-score/ | PSAT | highest psat score | 2026-12-12 |
| 2026-11-28 | /sat-percentile-calculator/ (hub rebuilt) | Percentiles | sat percentile calculator (1,264 Google impressions at #16) | 2026-12-26 (Google: 4-week window) |
| 2026-11-28 | /what-percentile-is-a-1400-sat/ | Percentiles | 1400 sat percentile | 2026-12-12 |
| 2026-11-28 | /what-percentile-is-a-1500-sat/ | Percentiles | 1500 sat percentile | 2026-12-12 |

| 2026-11-29 | /how-to-send-sat-scores/ | How-to | how to send sat scores | 2026-12-13 |
| 2026-11-29 | /how-to-use-desmos-on-the-sat/ | How-to | how to use desmos on the sat | 2026-12-13 |
| 2026-11-29 | /is-the-ti-84-plus-ce-allowed-on-the-sat/ | Calculator allowed? | is the ti-84 plus ce allowed on the sat | 2026-12-06 (7-day rule; clone to TI-Nspire CX, Casio fx-9750GIII, TI-30XS only if it earns) |
| 2026-11-29 | /how-many-questions-can-you-miss-on-the-sat/ (H2 tables for 1200–1600) | Questions you can miss | how many questions can you miss for a 1400 | 2026-12-13 |
| 2026-11-29 | /how-to-calculate-sat-score/ (5 steps + HowTo; title "How to Calculate Your SAT Score (Step by Step, 2026)") | How-to | how to calculate sat score | 2026-12-13 |
| 2026-11-29 | /can-you-superscore-digital-sat/ ("How to Superscore the SAT" H2 + HowTo) | How-to | how to superscore the sat | 2026-12-13 |

Skipped on purpose (playbook rule 5, one page per topic):
- A separate "How to Superscore" page duplicates /can-you-superscore-digital-sat/, so it is an H2 there instead.
- A new "SAT vs ACT Score Conversion" page duplicates the four existing converter and equivalence pages.

Per-score decision (2026-11-28): 1000–1550 are H2s on the hub. Only 1400 and 1500 have their own pages; the others get pages only if these two earn Bing impressions within 7 days (playbook rule 5: no per-variant pages without evidence).

## Phase 5B: homepage (2026-11-29). Don't change the homepage title before 2026-12-27.

| URL | Old title | New title |
|---|---|---|
| / | SAT Score Calculator - Free Digital SAT Score Calculator 2026 | SAT Score Calculator 2026 (Digital SAT): Score, Range + Percentile |

H1: "SAT Score Calculator (Digital SAT, 2026)". The first sentence is the brief's. Removed the false "official Bluebook curves" and "most accurate" claims. Added:
- an honest "How accurate is this?" box and a benchmark check under the result;
- five answer-first H2s and a correct-answers-to-section-score table (method stated);
- links to the 8 strongest pages.

Google: measure in a 4–8 week window from merge.

## Weekly log

### Week of 2026-11-30

_First Monday report. Needs the Bing Webmaster and Search Console exports._
