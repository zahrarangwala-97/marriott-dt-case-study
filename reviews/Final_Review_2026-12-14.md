# Final Quality and Rubric Review

*Marriott International case package, reviewed December 14, 2026, 5:55 PM ET.*

**Who did this review.** A separate AI session (Claude) that did not draft any of the three documents. It did make the corrections listed in Section 3, so **those corrections need checking by someone other than this session** before the Verification Pledge is signed. This review does not certify human verification, and it is not a `/verify-all` run.

**What the requirements were checked against.** The Canvas assignment instructions and the grading rubric are **not in the repository or the project files**, so this review could not reread them. Requirements come from Zahra's review request, the word ranges recorded in `case-config.yaml` (Main Case 1,500 to 3,000; Supplement 500 to 1,500; Additional Sources 3,000 to 5,000), `READING_A_CASE.md`, and `VERIFICATION_PLEDGE.md`. Any rubric line not covered by those sources was not checked.

## 1. What was examined

- **Quotations.** Every quoted span in all three documents was extracted by script and searched in text extracted from the 13 saved originals: 87 spans in Additional Sources, 65 in the Main Case, 21 in the Supplement. All spans attributed to a source were found. The few the script could not match were checked by hand and are PDF artifacts (ligature errors such as "inRexible", a page number inside "for 9 the digital technology transformation", a sidebar splitting "modern, scalable, cloud-based"), the document's own explanatory phrases, or Perplexity claims quoted in order to correct them.
- **Speaker attribution.** Checked by hand for the Q3 2026 transcript passages used in the Main Case (Klein's question, Capuano's rollout answer, Mason's guidance answer).
- **Figures.** About 70 figures and dates were checked against the saved filings, transcript, FDD, HOTREC and Deloitte texts, including every Main Case figure and every row of the data table except Hilton's (the saved Hilton PDF has no readable text layer).
- **Not examined:** Hilton figures (no readable copy), BTN's July 1 original, the 24 T3 references never used in the documents, and live links other than the FTC release.

Machine matching shows the words exist in the source. It does not show they are used fairly. The five-quotation check in `READING_A_CASE.md` is still Zahra's to do.

## 2. Rubric compliance

### Main Case Narrative

| Requirement | Status | Evidence and notes |
|---|---|---|
| Word count (1,500 to 3,000) | Met | 2,610 words of narrative and questions; 2,995 including the front notes and source list. Little room to add text. |
| Engaging opening and clearly identified executive protagonist | Met | Opens on the Nov. 2, 2026 call. Pinto is named and titled in the fourth paragraph. His most recent statement in the sources is from July 2026, so the decision moment rests on Capuano's words. |
| Compelling, unresolved strategic dilemma | Met | Pace of the remaining rollout; three alternatives labelled as analytical and left unresolved. |
| Multiple stakeholder perspectives | Partially Met | Leadership, owners, associates, guests and investors are covered, but only Marriott executives speak. Owner, associate and guest positions are labelled *Analysis*. The text says so plainly; the gap is in the evidence, not the writing. |
| Verified facts and quotations | Partially Met | All quotations and figures trace to saved sources (Section 1). Two factual wording errors were found and corrected (Section 3). Human verification has not been done. |
| Documented events vs. analytical interpretation | Met | *Analysis* labels, a note before the alternatives, and calculated figures marked as calculated. |
| Five meaningful discussion questions | Met | Five, each tied to the dilemma. |
| Neutral case-writing style | Met | No em dashes, no advocacy. The old opening heading implied a percentage (fixed). |

### Additional Sources

| Requirement | Status | Evidence and notes |
|---|---|---|
| Word count (3,000 to 5,000) | Met | About 3,930 words excluding URLs and table markup; 4,640 counting everything. |
| Complete annotated bibliography | Met | 13 originals plus AI-1 to AI-6 marked as not evidence. The intro said "twelve" originals (fixed to thirteen). |
| Accurate URLs, publication dates, descriptions | Partially Met | FTC URL was truncated (fixed and confirmed on ftc.gov). **HOTREC URL is still missing.** S-03's publication date is approximate ("around February 2025"). D15 described the FDD's $52,500 to $79,000 incorrectly (fixed). |
| Verified thematic quotations | Met (machine trace) | 37 quotations under 8 themes; all found in the saved sources. One em dash remains inside an S-02 quotation because it is the source's own punctuation. |
| Data points table and chronological timeline | Met | 32 rows; all non-Hilton figures checked against saved text, the three Hilton rows not re-checked. Timeline is in order and marks projections as projections. |
| Evidence limitations and conflicting information | Met | Part 5 covers seven conflicts, eight gaps, and a gap-to-dilemma map. |

### Technical Supplement

| Requirement | Status | Evidence and notes |
|---|---|---|
| Word count (500 to 1,500) | Met | 1,254 words of body; 1,473 including the front note and source list. About 25 words of headroom on the full count. |
| Industry economics, market size, trends, competitive landscape | Partially Met | Economics, distribution trends and a Marriott and Hilton table are present. **No global market size**, and IHG and Hyatt are not compared. |
| Accessible technical explanations | Met | Plain-language architecture section and a glossary. |
| Architecture, implementation risks, glossary | Met | All three present; general and Marriott-specific material are separated. |
| Global market size | Cannot confirm requirement | The assignment text is not available here. Zahra's own Perplexity research prompt asked for "market size", which suggests it matters. See Section 4. |
| References for the "General explanation" paragraphs | Identified, not yet verified | See Section 4. Three glossary terms (ADR, RevPAR, incentive management fee) are now footnoted to the FY2025 10-K, which defines them. |

### Cross-document consistency

| Requirement | Status | Evidence and notes |
|---|---|---|
| Dates, figures, quotations, terminology, framing consistent | Met | Checked 3,000 hotels (Nov. 1, 2026), 1,700 (July 2026), 309M members, 9,805 properties, 68% / 75% room nights, 25 to 30% and $312.5M to $405M, 344M customers, 414,000 / 266,000 associates, Hilton counts, the 2025 to 2027 window. All match across documents. |
| 2027 activities not described as completed | Met | Every 2027 reference is phrased as expected or projected. |
| Unsupported $1 billion estimate and conversion percentage removed | Met (after fix) | "$1B" survives only inside S-02's exact headline in citations, flagged as the publication's, not a disclosure. No percentage is computed. The heading "A Third of the Way There" implied one and was changed. |
| No invented outcomes, vendors, quotations or deliberations | Met | Vendor names appear only in Additional Sources Part 5, as a reporter's unconfirmed sentence the case should not use. |
| Company-wide capex vs. transformation-specific investment | Met | Distinguished in all three documents; only the CFO's 25 to 30% share is treated as transformation spending, and as guidance. |
| Repetition, grammar, generic AI prose | Met | No grammatical errors found. Some deliberate repetition across documents ("anecdotal", "human-centered, tech-enabled") because each document must stand alone. |
| Em dashes | Met | 36 attribution dashes and 2 table dashes removed from Additional Sources. One remains inside a verbatim quotation. Main Case and Supplement had none. En dashes in number ranges were left. |

### Repository and submission

| Requirement | Status | Evidence and notes |
|---|---|---|
| AI usage log | Partially Met | Detailed through 5:44 PM. Your first entry asked for an end-of-session summary; none exists yet. This review is logged. |
| Source Registry | Partially Met | Accurate for S-01 to S-13. Still lists 24 T3 "originals to download", most never used, and a stale note calling the Q3 transcript T3. Not wrong, but confusing to a grader. |
| Verification debt tracker | Partially Met | 56 items: 20 verified, 11 removed, **20 flagged, 5 unverified**. Many open items are Perplexity claims the documents never use; they need closing as "not used" or disclosing on the pledge. |
| Required documentation present | Partially Met | Three documents, config, log, registry, debt tracker and pledge template exist. Missing: course name, institution and semester (placeholders); a methodology disclaimer (`/add-disclaimers`); a `/verify-all` report, which the pledge attaches. All three documents still say "Draft for author review." |

## 3. Corrections made in this review

| # | Document | Change | Why |
|---|---|---|---|
| 1 | Main Case | Heading "A Third of the Way There" changed to "The Harder Hotels Ahead" | Implied a conversion share the text says it will not compute |
| 2 | Main Case | "had largely finished many U.S. select-service properties" now adds that full-service cutovers had started | Matches S-13 p. 14 |
| 3 | Main Case | "Marriott said it had reached full scale in converting its simpler hotels" changed to "Marriott said its deployment waves had reached full size" | S-13 says "achieved scale for our deployment wave size", not that simpler hotels were finished |
| 4 | Main Case | "The hardest cutovers had been saved for later" changed to "That sequencing left the more complex cutovers for later" | States the inference as an inference |
| 5 | Additional Sources | "twelve original sources" changed to "thirteen" | S-01 to S-13 is thirteen |
| 6 | Additional Sources | Header no longer says every item "was checked against the saved source file" | Hilton was checked against a hosted copy, and the check was self-review |
| 7 | Additional Sources | Full FTC URL added | Was truncated; confirmed on ftc.gov |
| 8 | Additional Sources | D15 description corrected | FDD says the range is for preopening planning and installation services, excluding hardware, software and third parties |
| 9 | Additional Sources | Em dashes removed from attributions and tables | Style request |
| 10 | Supplement | ADR, RevPAR, incentive management fee footnoted to S-06; footnote placement fixed under the comparison table | Moves three glossary terms from general knowledge to a saved source |

All three documents pass markdownlint after the changes, and the quote trace was rerun with the same result.

## 4. Sources to close the open Supplement items

**Global market size (if the assignment requires it).** Suggested single source: **IBISWorld, Global Hotels & Resorts industry report (1460)**, market size page <https://www.ibisworld.com/global/market-size/global-hotels-resorts/1460/>. It is a commercial estimate, usually available through a university library. Save the page, cite its revenue figure and year, and label it as an estimate. Statista's hotel industry dossier is an alternative. Not read by this session, and no figure was added to the case.

**General technology explanations.** Not saved or read in full by this session:

- Cloud: NIST SP 800-145, *The NIST Definition of Cloud Computing* (2011), <https://csrc.nist.gov/pubs/sp/800/145/final>.
- APIs: NIST CSRC glossary, "application programming interface", <https://csrc.nist.gov/glossary/term/application_programming_interface>.
- PMS, CRS, loyalty systems and interfaces: Michael L. Kasavana, *Managing Technology in the Hospitality Industry* (American Hotel & Lodging Educational Institute), a standard hospitality IT textbook.
- RevPAR, ADR, occupancy, franchise and management fees: the FY2025 Marriott 10-K (S-06) already defines these.

## 5. What remains before the pledge and PDF export

**Mandatory**

1. Do the 30-minute check in `READING_A_CASE.md` yourself: trace five key quotations character by character, count the voices, and follow one number.
2. Have someone other than this session confirm the ten corrections in Section 3.
3. Add course name, institution and semester to `case-config.yaml`.
4. Confirm from the Canvas instructions whether a global market-size figure is required. If yes, add it from a saved source and trim the Supplement to stay under 1,500 words.
5. Close or disclose the 25 open debt items. Most are Perplexity claims the documents never use and can be closed as "not used in the documents".
6. Capture the HOTREC release URL.
7. Run `/add-disclaimers` with wording that states what was actually checked, and replace the "Draft for author review" headers.
8. Run `/verify-all` on a frozen copy in a fresh session, and attach its report to the pledge.

**Optional**

- Add one IHG or Hyatt data point from a filing to widen the competitive picture.
- Find any owner, owner-association or associate statement on the rollout, which would strengthen stakeholder perspectives more than anything else.
- Prune the T3 list in the Source Registry to items actually used, and update its stale T3-03 note.
- The Supplement's opening sentence ("increasingly operate as brand and service businesses") is a general trend claim with no source.
- Add an end-of-session summary to the AI usage log.
- Note in `lessons_learned.md` that a section heading carried an implied statistic after the body text had removed it.
