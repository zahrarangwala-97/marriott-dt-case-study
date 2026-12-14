# Final Shortening and Recent-Edits Check, December 14, 2026

**Verifiers: two fresh AI agents (Claude) that did not draft, shorten, or correct the documents.** The drafting session made every correction listed here. This is an AI check, not human verification.

## Pass 1: seven recent edits and the shortening (tree frozen at `562a157`)

**Scope.** `git diff 5fc90c9 562a157 -- case-study/` (11 hunks): the four re-check fixes, the three ChatGPT-suggested edits, the shortening to whole-document word targets, the conversion of footnotes to inline (S-xx) citations, and the narrowed market-size paragraph. Also: whether the saved Skift (S-14) and NIST (S-15, S-16) files support what is cited.

**What it examined.** 174 quoted spans of 12+ characters were traced to text extracted from the saved sources (64 Main Case, 28 Supplement, 82 Additional Sources). 163 matched automatically; the other 11 were PDF artifacts confirmed by hand (2), the documents' own phrases or titles (6), Perplexity claims quoted in order to correct them (2), and the FTC title truncated in the saved file (1). Shorter quotes were checked by hand. Citations: 31 in the Main Case and 24 in the Supplement, none attached to the wrong source.

**Results.** All seven recent edits accurate. No quotation altered by the shortening. No new factual claim. Required elements present (strategic dilemma, five discussion questions, Supplement sections on economics, market size, trends, competition, technology, and a 12-term glossary, AI disclaimers in all three). S-14, S-15 and S-16 supported by the saved files. 0 critical, 3 medium, 9 low findings, five of them carried over from earlier drafts.

| # | Severity | Finding | Action |
|---|----------|---------|--------|
| 1 | Medium | Additional Sources still said the S-03 layout made the question unclear, while the Main Case names it | Corrected: note now says the two-column layout places the answer under the legacy-environment question |
| 2 | Medium | Supplement "personalization based on past stays" not in any source | Corrected to "more personalized service" |
| 3 | Low | API definition said "functions or data" (NIST says functionality); S-15 saved file is the abstract page; market size rests on a report heading | First two corrected; the third is disclosed and left to the author |
| 4 | Medium | Cost reimbursement described as "owners repaying Marriott for centralized programs"; 10-K says mainly payroll at managed hotels, from owners and other counterparties | Corrected |
| 5 | Low | General-explanation example had an OTA booking earning points | Changed to a direct booking |
| 6 | Low | "None of which he tied to the technology rollout" omitted Capuano's next sentence | Corrected to note owners were "also expected to benefit" |
| 7 | Low | "Individual European hotels" could be read as independent hotels | Corrected to "individual hotel responses in Europe" |
| 8 | Low | Methodology note counts (ChatGPT confirmations, re-check findings) | Corrected |
| 9 | Low | "Does not represent the views of Marriott" sentence had been cut from the disclaimers | Restored in all three documents |
| 10 | Low | "General explanation" labels inconsistent in the Supplement | Header note rewritten and labels moved |
| 11 | Low | S-12 interface quote read as current, company-wide fact | Scoped to the 2024 StudioRes franchise disclosure |
| 12 | Low | StudioRes "will not exceed the cost" context omitted; FTC "deletion rights" overstated; Hilton 8,239 includes timeshare | FTC and Hilton corrected. **FDD context not added** (left open for the author; Main Case word limit) |

## Pass 2: the correction round (tree frozen at `999b4c7`)

**Scope.** `git diff 562a157 999b4c7 -- case-study/` (19 hunks). Each fix was checked against the saved source text; the trims were checked for lost required content.

**Results.** Every fix supported by its source; no quotation altered, no new numeric error, no broken citation; author and course still in every title block. Four findings, applied afterwards by the drafting session:

1. Medium: the methodology note said findings were recorded in `reviews/` before this report existed. Resolved by filing this report and logging the two open items in `verification-debt.yaml`.
2. Low: S-12 quote still read as Marriott-wide. Now "Marriott's 2024 StudioRes franchise disclosure".
3. Low: "owners would 'also' benefit" dropped the hedge. Now "were 'also expected to benefit'".
4. Low, optional: label placement on the four risk bullets. Left as is.

Fixes 2 and 3 were checked by script only (quote trace, markdownlint, word count), not by a further agent.

## Word counts after all corrections

Measured as `pandoc FILE -t plain --wrap=none | wc -w`, which counts all visible text including title block, disclaimers, references, and table cells, and excludes Markdown syntax and URLs hidden in links.

| Document | Words | Target |
|----------|-------|--------|
| Main Case | 2,942 | 2,850–2,950 |
| Additional Sources | 4,852 | 4,800–4,900 |
| Technical Supplement | 1,466 | 1,400–1,475 |

Raw `wc -w` on the Markdown files gives higher numbers because it counts table pipes, link URLs, and formatting marks.

After this report, the author asked for the market-size sentence to name the report heading explicitly ("A section heading in Skift Research's 2025 market estimate…"), which brought the Supplement to 1,466 words. The author also approved omitting the StudioRes cost context.
