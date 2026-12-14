# Independent Verification Pass

*Marriott International case package, December 14, 2026, run at commit 24d3a7c.*

**Verifier:** an independent AI agent that neither drafted nor corrected the documents, started fresh by the review session. It did not edit any file. Word counts were the same at the start and end of the check (Main Case 3,158, Additional Sources 5,285, Supplement 1,862 raw words), so the report applies to that tree. This is not the author's own verification.

## What was checked

| Check | Examined | Result |
|---|---|---|
| Quotations | 189 quoted spans (59 Main Case, 30 Supplement, 100 Additional Sources) searched in the 13 saved sources and the Hilton OCR text | 174 matched by script. Of the 15 left, 7 are PDF artifacts that match on inspection, 6 are titles or the documents' own phrases, and 2 are Perplexity claims quoted on purpose. Speaker labels were checked by hand for every S-13 quotation and for S-01, S-02, S-03, S-07. No altered words, splices or missing ellipses. |
| Figures and dates | About 95: every figure in the Main Case and Supplement, data rows D1 to D33, all 18 timeline rows; S-14 to S-16 checked online | 0 numeric mismatches; 2 characterization mismatches |
| Cross-document consistency | Figures, names, titles, 2027 framing, $1B, conversion percentage, vendors, capex vs. transformation share | Consistent; 1 inconsistency (finding 3) |
| Self-description | Disclaimers, methodology note, About sections | 3 findings |
| Style | Em dashes, draft markers, wording | 1 em dash, inside a verbatim quotation; no draft markers |

**Not checked:** URLs other than S-14 to S-16; the "September 18" Perplexity claim in Part 5; whether S-04 is the first filing to link capex to the transformation (the FY2022 10-K is not saved).

## Findings and how each was handled

| # | Document | Finding | Severity | Correction made |
|---|---|---|---|---|
| 1 | Supplement | "direct bookings held at 51.3 percent"; HOTREC says direct share declined 6 points | Must-fix | Now "fell by 6 percentage points to 51.3 percent" |
| 2 | Main Case, Q1 | "first 3,000 conversions were deliberately the simplest hotels"; Capuano said full-service cutovers had started | Should-fix | Q1 now says Marriott began with simpler hotels and many of the first 3,000 were U.S. select-service |
| 3 | Main Case | Note said two edited sources; S-03 is a third | Should-fix | Note now names three, including the sponsored Skift report |
| 4 | Supplement, Additional Sources | HOTREC called "independent" though registered as INTERESTED | Should-fix | Wording changed; Supplement names HOTREC as a trade association |
| 5 | Main Case | S-03 change-management quote answers a question on new technology, including AI, in a legacy environment | Should-fix | Context added |
| 6 | Additional Sources | Methodology note implied a clean, filed further check | Should-fix | Note now states what this check found and that fixes were re-checked |
| 7 | All three | "verification is recorded separately in the Verification Pledge"; pledge is unsigned | Should-fix | Now "is to be recorded" |
| 8 | Additional Sources | Timeline called FY2025 deployment risk language "new"; FY2024 had it | Should-fix | Now "expanded to cover financial reporting" |
| 9 | Additional Sources | "$1B" also appears in BTN's introduction, not only the headline | Minor | S-02 entry and D10 updated |
| 10 | Supplement | "modern, scalable, cloud-based" attributed to Pinto; S-01 does not tag a speaker | Minor | Now attributed to PhocusWire's article |
| 11 | Main Case | "said staff 'do love…'"; source says "they" | Minor | Now quotes "they do love the new system" |
| 12 | Main Case | Corner rooms put inside the "one shopping cart" | Minor | Sentence split to match S-02 |
| 13 | Several | S-13 rated Medium-High against the document's own scale; S-07 missing from verbatim list; "Another says" (two passages); "three kinds of contract"; RevPAR identity not in 10-K; "mostly independents"; "most technology spending" | Minor | All seven corrected |

The corrections were made by the review session and then re-checked by a separate fresh agent; see below.

## Re-check of the corrections (commit 5fc90c9)

**Verifier:** a second fresh AI agent that neither drafted nor corrected the documents. No files edited; word counts unchanged during the check.

- **Examined:** 21 changed hunks (9 Additional Sources, 7 Main Case, 5 Supplement). Every quoted word and factual claim in new text traced to the source.
- **Fixed:** 12 of 13 findings fully. The "mostly independents" item was fixed in the Main Case body only.
- **New errors:** 0 quote-word, 0 numeric, 0 em dashes.
- **Problems found:**
  1. "Largely independent hotels" remained in Additional Sources (S-10 entry) and the Main Case S-10 footnote, and the Main Case still compared Marriott with "an independent hotel's". S-10 says "individual hotel responses". **Corrected:** all three now say "mostly individual hotel responses" or "the hotels surveyed".
  2. The S-03 fix said the question was about "new technology, including AI"; the printed question does not mention AI. **Corrected:** now "the challenges of new technology in a legacy environment (his answer also cited the cost of large language models)".
  3. "Two kinds of contract" omits license agreements. **Corrected:** "mainly through two kinds of contract".
  4. Methodology note overstated the checks (called the HOTREC error a wording issue; cited a re-check report not yet filed). **Corrected:** the note now names the misstated trend and says the last corrections were not independently re-checked.

These four corrections, and three editorial changes from the ChatGPT review (see `ChatGPT_Review_2026-12-14.md`), were made by the review session and checked only by its own scripts, not by another independent agent.
