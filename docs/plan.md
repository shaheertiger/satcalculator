# satcalculator.co revival plan (Bing Playbook, Nov 28 2026)

The working plan for reviving the site. Where the original brief and the Bing Playbook disagree, the playbook wins. Every PR is checked against the rules below. Log every change in `docs/what-works.md`.

## Standing rules (from the playbook)

1. **Position first.**
   - Work the #4–10 list before writing anything new.
   - On Bing, the top 3 gets the clicks; #6–10 gets about 2–3% CTR.
2. **Literal match.** The exact search goes in the title (first), the H1, the URL, the meta description and the first 100 words.
3. **Titles.** 50–62 characters. The exact search opens the title, followed by "in 2026" or "2026".
4. **Snippets.**
   - Lookup and how-to pages put the number or range in the title and the meta description. Descriptions are 140–158 characters.
   - Don't chase queries Bing answers itself (e.g. "max SAT score" = 1600).
5. **One page per distinct topic, never per variant.**
   - Variants (score levels, models) go in a table or an H2 on the main page.
   - A variant gets its own page only when Bing data shows its own impressions.
6. **Lookup tables are Bing's best page type.** The table comes first, then one "What is …?" H2 per row family, then a reverse-lookup table at the end. Tables must be full and copyable, because Copilot cites them.
7. **Clone what earns.** When one page in a task family earns, clone the task. Don't clone before it earns.
8. **Stop rule.** A new page with no visitors in 7 days means its type is wrong. Stop a page type after about 10 pages with no traffic.
9. **Publish in season, 2–4 weeks before the demand peak.**
10. **Links.**
    - Link every new page from 3 or more related pages the same day, using the query as the anchor.
    - Hubs link to all their children.
11. **Never prune, switch host or change topic or language on a ranking domain.**
    - The apex `satcalculator.co` with a trailing slash is the canonical form, permanently.
    - `www` 301s to it.
12. **Honesty.**
    - Estimates are labelled as estimates.
    - Official College Board and Desmos sources are cited with the date checked.
    - No "official", "tested" or invented-testimonial wording.

## Technical (done)

| Rule | Status |
|---|---|
| Bing Webmaster verified, sitemap submitted | Verified (`msvalidate.01`). Resubmit the sitemap after each structural change. |
| IndexNow on every deploy, changed URLs only, no bulk | `scripts/indexnow-submit.mjs` diffs against the live sitemap. |
| Real lastmod per URL | `src/data/page-lastmod.json`. The build fails if a page has no date. |
| Tool and content in the server HTML | The calculators are server-rendered (`client:load`, inputs in the HTML). |
| Analytics loads after every rebuild | Vercel Analytics plus GA4. The Phase 1 verification checks the script on every page. |
| Monthly Bing Site Scan | First scan due late December 2026. Fix errors on earning pages first. |

## Measuring

- **Bing family.** Report "Bing family" = Bing + DuckDuckGo + Yahoo + Ecosia referrers from Vercel. Brave and Google are reported separately.
- **Time windows.**
  - Compare 7-day totals against the same weekdays.
  - Ignore single days below about 50 visits.
  - Judge a title change 1–3 weeks later, against untouched pages.
- **Holidays.** Watch for them: Thanksgiving fell on Nov 26, and SAT/PSAT seasonality matters.
- **Weekly routine (Mondays).**
  1. Save Bing query and page stats plus the Copilot citations to `research/bing/YYYY-MM-DD/`.
  2. Report:
     - queries entering or leaving the top 3;
     - the #4–10 list by impressions;
     - top-5 queries under 10% CTR;
     - new 4+ word queries;
     - Copilot citations by page.
  3. Fix **at most 3 pages** (title, meta description, first sentence, one H2 or FAQ, one internal link). IndexNow those URLs only.

## Phases, adjusted

**Phase 1 (done, Nov 28).**
- Japanese site deleted and the SAT site restored (#36).
- Favicon files added (#37).
- IndexNow switched to changed URLs only, with real lastmod.

**Phase 2: freeze, Nov 28 – Dec 12.**
- No title, URL or content changes to restored pages.
- Allowed: technical fixes, new pages (additions only), and the remaining Phase 4A technical items.

**Phase 3: grow on Bing, from Dec 1.** Order, by season and position:

1. **PSAT cluster first (in season).** PSAT/NMSQT scores are released in December. Our best keyword is "psat score calculator", at #2.6 with 189 clicks.
   - Pages: PSAT score range, what is a good PSAT score, PSAT percentiles, PSAT calculator policy, National Merit cutoffs by state (latest published, with the source).
   - Each page links to `/psat-score-calculator/`, and it links to each of them.
2. **From Dec 12 (end of freeze): the #4–10 list on existing pages, at most 3 pages a week.**
   - `/sat-score-range/` for "sat scores" (13,390 impressions at #6.3).
   - `/desmos-calculator-sat/` for "desmos college board version" (6,500+ impressions at #5.6–7.5).
   - The homepage for "sat score calculator" (6,885 impressions at #4.9).
   - `/blog/what-is-a-good-sat-score/` and `/average-sat-score/` ("2026" in the title, number in the first sentence).
3. **Percentile per score.**
   - One hub lookup table (400–1600 in steps of 10), with H2s "What percentile is a 1400 SAT?" and so on, on the hub.
   - Single-score pages only for scores whose own query shows Bing impressions. Start with at most 2–3 (e.g. 1400 and 1500). Clone only if they earn within 7 days.
4. **"How many can you miss for X".** Section-by-section tables as H2s on the existing `/how-many-questions-can-you-miss-on-the-sat/`, which already ranks. Separate pages only on Bing evidence.
5. **Calculator models.** Start with one page, "Is the TI-84 Plus CE allowed on the SAT?". Clone the task to the TI-Nspire CX, Casio fx-9750GIII and TI-30XS only if it earns within 7 days.

Skip: "max/highest SAT score" pages (Bing answers it), and any variant without its own demand.

**Phase 4: Google.**
- Unchanged from the brief: the homepage tool, the percentile calculator, methodology, internal links and trust pages.
- Every page is built to Google's stricter rules, so the Bing work doesn't create pages Google would punish.
- Homepage title: keep it to about 60 characters, e.g. "SAT Score Calculator 2026 (Digital SAT): Score + Percentile".
