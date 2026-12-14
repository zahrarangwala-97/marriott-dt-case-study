# Source Registry

Central registry of all source materials for the case study, with quality tier classification.

> **Note**: This file is auto-maintained by `/add-sources`. You do not need to edit it manually.
>
> If you previously used `Source_Links.md`, that file is kept for reference. This registry replaces it.

---

## Source Summary

| Tier | Count | Description |
|------|-------|-------------|
| T1 — Primary | 16 | Full-text source in `sources/` folder (4 SEC filings incl. Hilton, 1 earnings call transcript, 1 franchise disclosure document, 3 PhocusWire articles, 1 FTC release, 1 Skift report, 1 HOTREC release, 1 Deloitte paper, 1 Skift Research report page, 2 NIST documents) |
| T2 — Partial | 0 | S-14 to S-16 were read online first and saved by the author on 2026-12-14; now T1 |
| T3 — Referenced | 24 | Listed as possible downloads during research. **None is cited in the final documents**; the list is kept as a research record |
| AI-generated research | 6 | Perplexity outputs in `sources/ai-research/`, kept to document the AI research process. The five duplicate copies (`01_` to `05_`) were deleted on 2026-12-14 after a text comparison confirmed they were identical. **Not evidence**: finding aids only. |
| **Total in repo** | **22 files** | 16 originals, 6 AI-generated |

> **Assessment:** see `sources/Source_Assessment_2026-12-14.md` (fourth run, 6:00 PM ET).
>
> ✅ **Perplexity duplicates removed (2026-12-14).** `01_` to `05_` were deleted from the original-source folders after their extracted text was confirmed identical to AI-2 to AI-6. One copy of each research summary remains in `ai-research/`. AI-1 (the combined export) was kept because it isn't a file-for-file duplicate.
>
> ✅ **Mislabelled files removed (2026-12-14, author instruction).** Three copies of the Marriott IR "Earnings Reports" index page (saved as `Marriott_Q3_2026.pdf`, `Marriott_Q4_2025.pdf` and `Earnings Reports | Marriott International.pdf`) and `reports/Hilton_2025_Annual_Report.pdf` (a second copy of the HOTREC release) were deleted after their text was confirmed identical to each other or to S-10. The real Hilton 10-K (S-09) and HOTREC release (S-10) are retained.
>
> **Spot-checked online on 2026-12-14, before the originals were saved:** T3-03 Q3 2026 transcript (now saved as S-13) (3,000+ hotels, "full waves… throughout 2027", guidance "still expected" at $1.25–1.35B, about 309M members); T3-05 PhocusWire 2024 (author Linda Fox; mainframe quote present; the original spells the vendor "Agilisys"); T3-09 appointment release; T3-19 IR release.
>
> **Status as of 2026-12-14, 5:15 PM ET:** 13 original sources are now in the repo (S-01 to S-13). The Perplexity outputs (AI-1 to AI-6) remain finding aids only: nothing may be quoted or cited from them. Any fact they contain is unverified until its original is saved here and checked.

### Tier Definitions

- **Tier 1 (T1)**: Full-text primary source physically present in the `sources/` folder. Can be read and quoted directly. Examples: full transcript, downloaded PDF, complete article text.
- **Tier 2 (T2)**: Partial text available — extracted quotes, search snippets, or paywalled content where only key passages were captured. Source exists but cannot be fully verified.
- **Tier 3 (T3)**: Referenced only — cited in the case but the full source is not in the repository. May be from AI general knowledge, web search results, or sources that could not be downloaded. Requires verification before publication.

### Independence Classification

Tier measures **access** (do we have the full text?). Independence measures **interest** (who made this, and what do they gain?). A full-text transcript of a vendor-sponsored podcast is T1 *and* compromised — both facts must be recorded.

- **INDEPENDENT** — No commercial, employment, or personal interest in how the subject is portrayed. Example: a staff reporter at a general-interest outlet.
- **INTERESTED** — Producer has a stake: a consultancy summarizing its own report, a vendor whose product appears, a law firm selling related counsel, a podcast episode with a sponsor in the same industry, an interviewer with a long professional relationship to the subject.
- **COMPANY** — Produced or controlled by the case subject: press releases, filings, blog posts, official bios, company-supplied roadmaps.
- **UNKNOWN** — Could not establish. Treat as INTERESTED until resolved.

Record the *specific* interest, not just the label: "INTERESTED — episode sponsored by Outshift by Cisco (AI vendor)" or "INTERESTED — McKinsey partner summarizing McKinsey's own report; 18-year colleague of the protagonist."

Note: a company-produced source can be excellent evidence *of what the company says*. The classification is not a quality judgment — it is a caution about which claims the source can settle on its own.

### Processing Status

Record how the text reached its current form. This governs whether it can support verbatim quotation:

- **VERBATIM** — Official transcript, published article text, or filing. Quotable directly.
- **EDITED** — The source states it was edited (e.g., "edited for clarity and length"). **Cannot support verbatim quotation** — use indirect speech, or quote with an explicit note that the source is an edited transcript.
- **ASR** — Machine speech-to-text with no human correction and no audio available for adjudication. Expect corrupted names and terms. Quote only with the bracket convention, and never claim verbatim accuracy.
- **EXTRACTED** — Text pulled from a PDF (layout artifacts possible, content faithful). Quotable with care.

A source that is EDITED or ASR may still be T1 for access purposes, but the case must not assert that its quotations are verbatim.

---

## Primary Interviews & Transcripts

| # | Source | Tier | Date | Speakers | Independence | Local File | Key Content |
|---|--------|------|------|----------|--------------|------------|-------------|
| S-01 | PhocusWire, "Marriott's revenue and tech chief on travel retail ambition," by Linda Fox | T1 · **EXTRACTED** (browser PDF; ligature errors such as "con\`gured" and "inRexible" must be corrected when quoting) · no editing note | 2024-05-21 | Drew Pinto (interviewed) | INDEPENDENT (trade press) | `sources/transcripts/Drew_Pinto_2024.pdf` | Mainframe loyalty system "many years old… not cloud-based… very inflexible"; "one of the biggest technology transformations ever done in our industry"; board "very involved, supportive"; "We decided to go pretty ambitious here"; GenAI "really hard to execute," cost, "security and privacy piece"; vendors spelled "Amadeus, Agilisys and Oracle" (article text, not a quote from Pinto) |
| S-02 | PhocusWire republication of Business Travel News Q&A, "Amid $1B tech revamp, Marriott readies next steps in distribution," byline "BTN" | T1 for access · **EDITED**: "This interview has been edited for clarity and brevity." **Cannot support verbatim quotation**; use indirect speech or quote with an explicit note | 2026-07-07 (BTN original 2026-07-01 not saved) | Drew Pinto | INDEPENDENT (trade press) | `sources/transcripts/Drew_Pinto_2026.pdf` | Deployment: 1,700 hotels in U.S. and Canada; goal of all hotels globally "over the next year to 18 months"; PMS "42 years old, so there's some training to do"; attribute-based selling; AI commercial models must be sustainable for "our hotels and our owners"; human-in-the-loop as "the No. 1 governor"; "human-centered, tech-enabled"; front-desk capacity |
| S-13 | Marriott International, "Third Quarter 2026 Earnings Conference Call Transcript" (official, Marriott IR) | T1 for access · **EDITED**: "Not a verbatim transcript; extraneous material omitted and edited for clarity and misstatements." Quote only with that note | 2026-11-02 | Anthony Capuano (CEO), Jen Mason (CFO), analysts | COMPANY | `sources/transcripts/Marriott_Q3_2026_Transcript.pdf` (17 pp.) · URL <https://marriott.gcs-web.com/static-files/6cf87b29-97f1-40d5-accd-0d043262ef0b> | More than 3,000 hotels moved "as of yesterday"; "Full waves will continue throughout 2027"; simpler U.S. select-service hotels first, full service and luxury add "additional layers of complexity"; investment spending "still expected" at $1.25–1.35B with 25–30% for "the digital technology transformation"; DTT spend to "come down a bit" in 2027; ~309M Bonvoy members; on-property impact "anecdotal"; owner-relations Q&A |
| S-03 | Skift + Publicis Sapient, "Skift Data and AI Summit 2024: 10 Takeaways for the Next Wave of Travel Innovation" (Executive Focus Report) | T1 for access · **EDITED** (condensed summit Q&A in a sponsored report; question/answer layout is ambiguous in places) | Summit June 2024; report c. Feb 2025 (check) | Drew Pinto with Sean O'Neill (Skift); also Nitin Sood (Marriott) | **INTERESTED**: sponsored by Publicis Sapient, a digital consultancy that sells transformation services | `sources/reports/Skift_Data_AI_Summit_2024.pdf` | "Biggest tech transformation in the company's history"; data flowing between "central reservations, property management systems, hotel operations, and revenue management"; **"The other challenge is change management… there's a lot of resistance to change"** |

---

## Financial Sources

| # | Source | Tier | Date | Type | Independence | Local File | Key Data |
|---|--------|------|------|------|--------------|------------|----------|
| S-04 | Marriott International Form 10-K, FY2023 | T1 · EXTRACTED (Safari "Save as PDF" of the SEC page) · VERBATIM filing | FY ending 2023-12-31 | SEC filing | COMPANY | `sources/financial/Marriott_2023_10K.pdf` | Capex $452M (2023) vs $332M (2022), increase "primarily due to higher spending on our worldwide technology systems transformation, the overwhelming portion of which is expected to be" reimbursed |
| S-05 | Marriott International Form 10-K, FY2024 | T1 · EXTRACTED · VERBATIM filing | FY ending 2024-12-31 | SEC filing | COMPANY | `sources/financial/Marriott_2024_10K.pdf` | "This multi-year transformation of our reservations, property management, and loyalty systems…"; capex $750M, up $298M, including ~$200M Sheraton Grand Chicago and "higher than typical" transformation spending |
| S-09 | Hilton Worldwide Holdings Form 10-K, FY2025 (Hilton-hosted PDF) | T1 for access · ⚠ **text layer unreadable** (custom font encoding scrambles extracted text). On 2026-12-14 the saved PDF was read by optical character recognition (tesseract), which confirmed every Hilton figure used (printed pp. 3, 7, 9) and the systems passages quoted in the Supplement (pp. 19, 20, 23) | FY ending 2025-12-31 | SEC filing | COMPANY (Hilton). Independent of Marriott; a competitor's self-report | `sources/financial/Hilton_2025_Annual_Report.pdf` | 9,158 properties / 1,351,351 rooms in 143 countries; 243M Hilton Honors members; 8,239 franchised or licensed properties (1,071,304 rooms) vs 873 managed; migrating "portions of our operations to cloud-based providers"; technology "has required and may further require significant investment" |
| S-12 | Marriott Franchise Disclosure Document: StudioRes™ brand (MIF, L.L.C.). **Retained as historical, brand-specific evidence only** (author instruction) | T1 · EXTRACTED (551 pp.) · VERBATIM regulatory filing | Issuance 2024-03-31 | Franchise disclosure document | COMPANY (regulatory filing) | `sources/reports/Marriott_2024_FDD.pdf` | Current PMS and reservation systems "will be replaced with new systems… expected to occur between mid to late 2025 and year-end 2027. You must implement the new systems when we designate, at your expense"; Marriott may "recover the capital invested" in new systems from franchisees; current PMS implementation about $52,500–$79,000 per StudioRes hotel. ⚠ **Internal inconsistency:** some sections say new-system cost "will not exceed" current systems, others say it "is not yet known" and "may meet or exceed" them. **One brand only** (new-build midscale extended stay), and **not** the 2026 Series by Marriott FDD that Perplexity cited |
| S-06 | Marriott International Form 10-K, FY2025 | T1 · EXTRACTED · VERBATIM filing | FY ending 2025-12-31 | SEC filing | COMPANY | `sources/financial/Marriott_2025_10K.pdf` | 9,805 properties / 1,779,936 rooms; 7,644 franchised, licensed and other properties; 2,017 company-operated; capex $604M; 2026 capital and other investments guided at ~$1.0–1.1B; reimbursement expectation; **risk factor: deployment "could involve delays, system interruptions, compromises of data security, or other operational impacts"**; 68% global / 75% U.S. room nights booked by Loyalty Program members |

---

## News Coverage

| # | Source | Tier | Date | Publication | Author | Independence | Key Content |
|---|--------|------|------|-------------|--------|--------------|-------------|
| S-07 | "Marriott CEO on shifting loyalty from transactional to emotional" (`sources/news/Marriott_CEO_Bonvoy.pdf`) | T1 · EXTRACTED | 2024-09-19 | PhocusWire (reporting Capuano at Skift Global Forum) | Morgan Hines | INDEPENDENT (trade press) | Capuano on moving Bonvoy from "transactional" to an emotional relationship; partnerships; repeats Pinto's mainframe quote from S-01 |

---

## Industry & Analyst Reports

| # | Source | Tier | Date | Publisher | Independence | Local File | Key Data |
|---|--------|------|------|-----------|--------------|------------|----------|
| S-08 | FTC, "FTC Finalizes Order with Marriott and Starwood Requiring Them to Implement a Robust Data Security Program…" | T1 · EXTRACTED · VERBATIM release | 2024-12-20 | Federal Trade Commission | INDEPENDENT (federal regulator) | `sources/reports/FTC_Marriott_2024.pdf` | Final order: three breaches, "more than 344 million customers"; comprehensive information security program; data retention limits; deletion link for U.S. customers; restore stolen loyalty points. *Does not itself state the 20-year term, the 5.25M passport figure or the $52M state settlement. Those need the October 2024 release, the order text or the AG settlement.* |
| (see S-03) | Skift + Publicis Sapient summit report | | | | | | Listed under interviews |
| S-10 | HOTREC, "Booking Holdings and Expedia Group account for 85% of Europe's OTA market, HOTREC study finds" (press release on the European Hotel Distribution Study 2026) | T1 · EXTRACTED · press release (not the full study) | 2026-09-15 | HOTREC with Prof. Roland Schegg, HES-SO Valais-Wallis | **INTERESTED**: European hospitality trade association, advocating for EU regulation of OTAs | `sources/reports/HOTREC_Distribution_2026.pdf` · URL <https://www.hotrec.eu/en/booking-holdings-and-expedia-group-account-for-85-of-europe-s-ota-market-hotrec-study-fi.html> (confirmed 2026-12-14) | Reference year 2025, 2,713 hotels (1,882 individual + 831 chain properties): 51.3% direct, 29.9% OTA (19.7% in 2013); Booking Holdings 68.8% and with Expedia 85.4% of OTA bookings; 51% report OTA undercutting; 26% of hotels use AI. **Europe only** |
| S-11 | Deloitte, "Frontline Human Capital Trends in Hospitality" | T1 · EXTRACTED (8 pp.) | 2025 | Deloitte (draws on Deloitte's 2025 Global Human Capital Trends survey) | **INTERESTED**: consultancy that sells workforce and technology transformation services | `sources/reports/Deloitte_Hospitality_Workforce.pdf` | **Industry-wide, not Marriott-specific.** Frontline hospitality workers find new technology hard to adopt ("limiting time to train or space to practice"); changes not seen as benefiting the frontline are "often a roadblock to adoption"; only 25% of surveyed organizations' employees rate senior leaders as highly capable in managing change; 75% of workers want more stability |

---

## Technical and Market References (Technical Supplement only)

| # | Source | Tier | Date | Publisher | Independence | Local File / URL | Used for |
|---|--------|------|------|-----------|--------------|-----|----------|
| S-14 | Skift Research (Saniya Zanpure), "Global Accommodation Sector Market Estimates 2025" | T1 for the public page · EXTRACTED (browser PDF, 6 pp.) · the report itself is paywalled | 2025-03-04 | Skift Research | INDEPENDENT (travel research firm; sells the full report) | `sources/reports/Skift_Global_Accommodation_2025.pdf` · <https://research.skift.com/reports/global-accommodation-sector-market-estimates-2025/> | Only the section heading "The Global Accommodation Sector Is a $1 Trillion Industry." **The saved page does not contain the $1.2T (2024), $1.3T (2026) or Americas 37% figures** that a web tool reported on 2026-12-14; those were removed from the documents |
| S-15 | Peter Mell and Timothy Grance, *The NIST Definition of Cloud Computing*, NIST SP 800-145 | T1 · EXTRACTED (1-page publication record with abstract) | 2011-09 | NIST | INDEPENDENT (federal standards body) | `sources/reports/NIST_SP_800-145.pdf` · <https://csrc.nist.gov/pubs/sp/800/145/final> | Abstract: "Cloud computing is a model for enabling ubiquitous, convenient, on-demand network access to a shared pool of configurable computing resources… that can be rapidly provisioned and released…" Paraphrased in the Supplement |
| S-16 | NIST CSRC glossary, "application programming interface" | T1 · EXTRACTED (1 p.) | n.d. | NIST | INDEPENDENT (federal standards body) | `sources/reports/NIST_API_Glossary.pdf` · <https://csrc.nist.gov/glossary/term/application_programming_interface> | "A system access point or library function that has a well-defined syntax and is accessible from application programs or user code to provide well-defined functionality." Paraphrased in the Supplement |

---

## Other Sources

| # | Source | Tier | Date | Type | Independence | URL/File | Key Content |
|---|--------|------|------|------|--------------|----------|-------------|
| AI-1 | Perplexity research summary, "Marriott International digital transformation" (4 sections, 14 pp., 78 numbered references; a combined export of AI-2 to AI-5) | **AI-generated, not a source.** Treat every claim as T3 until traced | PDF created 2026-12-14 | AI research summary (Perplexity), compiled by the author | UNKNOWN: AI synthesis of mixed company, press, aggregator and marketing-blog sources | `sources/ai-research/AI-GENERATED_Perplexity_Marriott-DT-research-summary_2026-12-14.pdf` (+ `.txt` text extraction, processing EXTRACTED) | Program overview, investment and timeline; Drew Pinto background and interview statements; financial metrics table FY2022–FY2026; Marriott vs Hilton, IHG and Hyatt comparison; OTA and industry economics. Section prompts are included for sections 3–4 only. Reference numbers run continuously across sections, so they differ from AI-2 to AI-5. |

| AI-2 | Perplexity answer: program origins, investment, timeline, partners, outcomes (no prompt shown) | AI-generated, not a source | PDF created 2026-12-14 | AI research summary (Perplexity) | UNKNOWN | `sources/ai-research/AI-GENERATED_Perplexity_2026-12-14_01-program-investment-timeline.pdf` (+ `.txt`) | Same text as AI-1 section 1 |
| AI-3 | Perplexity answer: Drew Pinto background, interviews, statements (no prompt shown) | AI-generated, not a source | PDF created 2026-12-14 | AI research summary (Perplexity) | UNKNOWN | `sources/ai-research/AI-GENERATED_Perplexity_2026-12-14_02-drew-pinto-background-statements.pdf` (+ `.txt`) | Same text as AI-1 section 2, with its own reference numbers |
| AI-4 | Perplexity answer to "Analyze Marriott International's financial reports, SEC filings…" | AI-generated, not a source | PDF created 2026-12-14 | AI research summary (Perplexity) | UNKNOWN | `sources/ai-research/AI-GENERATED_Perplexity_2026-12-14_03-financial-metrics-2022-2026.pdf` (+ `.txt`) | Same text as AI-1 section 3, with its own reference numbers |
| AI-5 | Perplexity answer to "Research digital transformation in the global hospitality industry…" | AI-generated, not a source | PDF created 2026-12-14 | AI research summary (Perplexity) | UNKNOWN | `sources/ai-research/AI-GENERATED_Perplexity_2026-12-14_04-industry-competitors-OTAs.pdf` (+ `.txt`) | Same text as AI-1 section 4, with its own reference numbers |
| AI-6 | Perplexity answer to "Critically examine Marriott International's digital transformation challenges…" | AI-generated, not a source | PDF created 2026-12-14 | AI research summary (Perplexity) | UNKNOWN | `sources/ai-research/AI-GENERATED_Perplexity_2026-12-14_05-challenges-security-franchisees.pdf` (+ `.txt`) | **New content, not in AI-1:** Starwood breaches and the FTC/multistate settlements; franchisee transition costs in the 2026 FDD; select-service-first rollout; PMS vendor conflict; owner friction; what was not found (training, automation vs human service) |

---

## Original Sources to Download (cited by AI-1, not yet in repo)

These are the originals AI-1 to AI-6 rely on, ranked by how much of the case depends on them. Each is **T3** until a full-text copy is saved in the folder shown, at which point it is re-registered above at its real tier. AI-1 reference numbers are shown so claims can be traced back. URLs are copied from AI-1 and have **not** been checked to resolve.

### Priority 1: needed before any drafting

| # | Source | AI-1 ref | Date | Independence | Save to | Supports | URL |
|---|--------|----------|------|--------------|---------|----------|-----|
| T3-01 | ✅ **Downloaded** → S-06. Marriott FY2025 Form 10-K | [2] [36] | filed 2026-02-10 | COMPANY (SEC filing) | `sources/financial/` | Transformation description, capex, 2026 guidance, reimbursement expectation, franchise counts, fees, revenue | <https://www.sec.gov/Archives/edgar/data/1048286/000104828626000007/mar-20251231.htm> |
| T3-02 | ✅ **Downloaded** → S-05. Marriott FY2024 Form 10-K | [1] | filed 2025-02-11 | COMPANY (SEC filing) | `sources/financial/` | 2023–2024 capex and the "higher than typical" transformation spend | <https://www.sec.gov/Archives/edgar/data/1048286/000162828025004818/mar-20241231.htm> |
| T3-03 | ✅ **Downloaded** (official Marriott version) → S-13. Q3 2026 earnings call transcript | [10] [13] | 2026-11-02 | INTERESTED (third-party transcript publisher: Motley Fool / Benzinga) of a COMPANY event | `sources/transcripts/` | 3,000+ hotels migrated, "full waves… throughout 2027", raised 2026 investment guidance, Bonvoy ~309M | <https://www.fool.com/earnings/call-transcripts/2026/11/02/marriott-mar-q3-2026-earnings-call-transcript/> |
| T3-04 | Q4 2025 earnings call transcript | [7] | 2026-02-10 | INTERESTED (third-party transcript: stockanalysis.com) of a COMPANY event | `sources/transcripts/` | "Moved from development into deployment"; >1/3 of 2026 spend to tech; Capuano on replatforming three systems | <https://stockanalysis.com/stocks/mar/transcripts/395118-q4-2025/> |
| T3-05 | ✅ **Downloaded** → S-01. PhocusWire interview with Drew Pinto | [4] [27] | 2024-05-21 | INDEPENDENT trade press (confirm author) | `sources/news/` | Pinto quotes: mainframe loyalty system, "one of the biggest technology transformations", vendors Amadeus/Agilisys/Oracle | <https://www.phocuswire.com/marriott-technology-transformation-ai-developments> |
| T3-06 | Business Travel News Q&A with Drew Pinto (Julie Sickel) | [30] | 2026-07-01 | INDEPENDENT trade press | `sources/news/` | "Up to 1,700 hotels in the U.S. and Canada"; distribution, Business Access | <https://www.businesstravelnews.com/Interviews/Amid-1B-Tech-Revamp-Marriott-Readies-Next-Steps-in-Distribution> |
| T3-07 | ✅ **Downloaded** → S-02 (EDITED). PhocusWire republication of the BTN Q&A | [31] | 2026-07-07 | INDEPENDENT trade press | `sources/news/` | "Deploy to all hotels globally over the next year to 18 months" (check: may be edited relative to BTN) | <https://www.phocuswire.com/interviews/technology/amid-tech-revamp-marriott-readies-next-steps-distribution> |
| T3-08 | Marriott Q4 2025 earnings release (PDF) | [39] [47] | 2026-02 | COMPANY | `sources/financial/` | Bonvoy ~271M; 9,805 properties; 1,779,936 rooms; pipeline | <https://marriott.gcs-web.com/node/36796/pdf> |
| T3-09 | Marriott press release: organizational structure and executive appointments | (found separately on 2026-12-14) | 2023-02-24 | COMPANY | `sources/news/` | Pinto appointment, title, scope ("sales, revenue management, distribution channels, digital, and information technology") | <https://marriott.gcs-web.com/node/33356> |

### Priority 2: protagonist depth, outcomes, and the decision point

| # | Source | AI-1 ref | Date | Independence | Save to | Supports | URL |
|---|--------|----------|------|--------------|---------|----------|-----|
| T3-10 | Technovation with Peter High: Drew Pinto episode (need transcript or audio) | [25] [28] | 2026-03-02 | INTERESTED (Metis Strategy, IT consultancy podcast) | `sources/transcripts/` | Revenue + IT under one mandate; product operating model; capital discipline for AI | <https://www.metisstrategy.com/interview/drew-pinto/> |
| T3-11 | CMO Confidential: "Time to Think About Architecture" (need transcript or audio) | [26] | 2026-06-23 | UNKNOWN (check for sponsor) | `sources/transcripts/` | Legacy systems, architecture, customer experience | <https://podcasts.apple.com/podcast/id1668226567?i=1000773885412> |
| T3-12 | TravelDaily Media: Pinto in conversation with Charlie Li | [29] | 2026-10-19 | INDEPENDENT trade press (conference coverage) | `sources/news/` | "Human-centered, tech-enabled"; global consistency vs local delivery; China app | <https://www.traveldailymedia.com/what-will-it-take-for-global-hotel-groups-to-win-in-the-next-decade/> |
| T3-13 | Hospitality Technology: "Marriott spending hundreds of millions to gut its legacy tech stack" | [9] | 2026-11-10 | INDEPENDENT trade press | `sources/news/` | Investment figures | <https://hospitalitytech.com/marriott-spending-hundreds-millions-gut-its-legacy-tech-stack> |
| T3-14 | CIO Dive: Q4 2025 call coverage | [6] | 2026-02 | INDEPENDENT trade press | `sources/news/` | Tech share of 2026 spend; AI investment | <https://www.ciodive.com/news/marriott-international-AI-investment-migration/812025/> |
| T3-15 | Hotel Technology News: "Marriott advances technology migration…" | [12] | 2026-02 | INDEPENDENT trade press (confirm) | `sources/news/` | Multiyear waves; owner coordination; "more than 8,500 properties" (conflicts with T3-08) | <https://hoteltechnologynews.com/2026/02/marriott-advances-technology-migration-as-ai-strategy-moves-into-deployment/> |
| T3-16 | AWS-related disclosure: ~3,300 hotels on AWS platform; Ask Bonvoy on Bedrock | [3] [11] | 2026-12-08 / 2026-12-13 | AI-1 cites bizbahrain.com and an MSN repost: INTERESTED / UNKNOWN. **Find the AWS or Marriott original** | `sources/news/` | ~3,300 hotels; AWS partnership | <https://www.bizbahrain.com/marriott-is-using-ai-to-bring-hospitality-into-its-next-century/> |
| T3-17 | Marriott 2023 Annual Report | [37] [51] | 2024 | COMPANY | `sources/financial/` | Bonvoy >196M; 61%/68% member room nights; app room nights +22% | <https://www.sec.gov/Archives/edgar/data/1048286/000114036124015469/ny20015439x3_ars.pdf> |
| T3-18 | Marriott Q4 2024 earnings release (PDF) | [38] | 2025-02 | COMPANY | `sources/financial/` | Bonvoy ~228M; 9,361 properties | <https://marriott.gcs-web.com/node/35736/pdf> |
| T3-19 | Marriott IR release: Capuano and Pinto at J.P. Morgan forum (+ webcast if archived) | (found separately on 2026-12-14) | 2026-02-25 (event 2026-03-12) | COMPANY | `sources/transcripts/` | Pinto's title as of Feb 2026; potential on-record investor remarks | <https://marriott.gcs-web.com/node/37091> |

### Priority 3: industry context and competitors

| # | Source | AI-1 ref | Date | Independence | Save to | Supports | URL |
|---|--------|----------|------|--------------|---------|----------|-----|
| T3-20 | ✅ **Downloaded** → S-10. HOTREC European hotel distribution study (find the original; AI-1 cites hotel.report coverage) | [61] | 2026-09-18 | INDEPENDENT industry association (confirm) | `sources/reports/` | 51.3% direct, 29.9% OTA; Booking + Expedia >85% of EU OTA bookings | <https://hotel.report/management/booking-holdings-and-expedia-group-control-85-of-european-ota-market-study-finds> |
| T3-21 | Hilton press release on technology platform extensions | [52] | 2026-08-28 | COMPANY (Hilton) | `sources/reports/` | Hilton AI Planner, Google AI Mode, ChatGPT/Claude connectors | <https://stories.hilton.com/innovation/new-extensions-of-hiltons-industry-leading-technology-platform-connecting-the-journey-from-search-to-stay> |
| T3-22 | Hospitality Net: "Hotel commerce in 2027: five things to watch" | [65] | 2026-12-08 | UNKNOWN (opinion piece; check author) | `sources/reports/` | Booking Holdings: AI referrals "significantly less than 1%" | <https://www.hospitalitynet.org/opinion/4135909/hotel-commerce-in-2027-five-things-to-watch> |
| T3-23 | ◐ **Partly downloaded**: Hilton → S-09; IHG and Hyatt still missing. Hilton, IHG and Hyatt latest 10-Ks / earnings releases (not cited by AI-1; needed to replace blog-sourced competitor figures) | n/a | latest | COMPANY | `sources/financial/` | Loyalty scale, digital metrics, franchise mix for comparison | (to find on sec.gov) |
| T3-24 | IHG Concerto cloud platform announcement | [57] | 2023-09 | INDEPENDENT trade press (Lodging Magazine) | `sources/reports/` | IHG cloud booking platform launch | <https://lodgingmagazine.com/ihg-hotels-resorts-updates-digital-booking-experience/> |

### Priority 2b: challenges (from AI-6; reference numbers are AI-6's own)

| # | Source | AI-6 ref | Date | Independence | Save to | Supports | URL |
|---|--------|----------|------|--------------|---------|----------|-----|
| T3-25 | ◐ A **different** FDD was saved (StudioRes 2024 → S-12); the 2026 Series by Marriott FDD with per-hotel transition costs is still missing. 2026 Series by Marriott Franchise Disclosure Document | [7] | 2026-03-31 | COMPANY (regulatory filing) | `sources/financial/` | Owner costs to transition to the new systems; cloud migration cost "not yet known"; missed-milestone fees. **Key evidence for the franchisee side of the dilemma.** Check that the figures quoted in AI-6 are in this document | <https://www.hotel-development.marriott.com/ResourceFiles/2026-fdd-document/2026-series-by-marriott-fdd-3-31-2026.pdf> |
| T3-26 | FTC press release: action against Marriott and Starwood over data breaches (Oct 2024 announcement; the Dec 2024 *final order* release is saved as S-08) | [1] | 2024-10-09 | INDEPENDENT (federal regulator) | `sources/reports/` | Three breaches 2014–2020, >344M customers, 5.25M unencrypted passport numbers, 20-year order | <https://www.ftc.gov/news-events/news/press-releases/2024/10/ftc-takes-action-against-marriott-starwood-over-multiple-data-breaches> |
| T3-27 | FTC decision and order (the order text itself; find on ftc.gov) | [2] [3] (secondary coverage) | 2024 | INDEPENDENT (federal regulator) | `sources/reports/` | Security program, biennial assessments, deletion rights, loyalty-point restoration | (find on ftc.gov; AI-6 cites TechTarget and National Law Review) |
| T3-28 | Multistate attorneys general settlement (49 states + D.C.), $52M | [4] [6] | 2024-10-09 | INDEPENDENT (state regulators) | `sources/reports/` | Integration-of-Starwood language; employee security training; MFA for Bonvoy; acquisition risk assessment. AI-6 cites a Louisiana AG page and ColoradoBiz. **Get the settlement text itself** | <https://aglizmurrill.com/Article/191> |
| T3-29 | Marriott statement on resolving the AG and FTC investigations | [5] | 2024-10-09 | COMPANY | `sources/news/` | Marriott's own framing; no admission of liability | <https://news.marriott.com/news/2024/10/09/marriott-international-resolves-state-attorneys-general-and-federal-trade-commission-investigations> |
| T3-30 | Skift: "What Marriott's incentive management fees tell us about a U.S. recession threat" | [12] | 2025-11-03 | INDEPENDENT trade press | `sources/news/` | Hotel profit pressure (franchise fees +7%, incentive fees flat in H1 2025). Context for owners' appetite for tech costs; not linked to the program by Skift | <https://skift.com/2025/11/03/what-marriotts-incentive-management-fees-tell-us-about-a-u-s-recession-threat/> |

### Sources in AI-1 to AI-6 that should not be cited

These are low-rigor or aggregator sources. Use them only to find an original, never as evidence: marketing and SEO blogs ([60] tom-riley.co.uk, [62] conduit.ai, [64] whiteskyhospitality.com, [68] growthleadersnews.com, [69] cmonewsdesk.com, [76], [78]); the Substack post [24]; Scribd [40]; stocktitan [5] (use the 10-K instead); The Index Times [14]; Globe and Mail auto-generated "press release" summaries [8] [15] [16] [43]; a LinkedIn post [18]; the stock aggregators [41] [42] [45] [46]; and the 2021 travel blog [55]. From AI-6: the Prostay vendor blog [9] (PMS vendor split and slow check-ins, conflicting and anecdotal); whiteskyhospitality.com [10]; LinkedIn posts [11] [18]; hospitalityos.tech [19]; 10minhotel [20]; The Index Times [21]. The AAHOA claim and the "owners of 1,000 Marriott hotels" claim need a primary source (AAHOA statement or court filing) before use.

---

## Source Credibility Notes

| Source Type | Typical Credibility | Typical Tier | Notes |
|-------------|-------------------|--------------|-------|
| SEC Filings | Highest | T1 | Legally required accuracy |
| Direct Interviews | High | T1 | First-hand accounts, verify transcript accuracy |
| Earnings Calls | High | T1-T2 | Official statements; T1 if full transcript available |
| Major Publications | Medium-High | T1-T2 | T1 if full text downloaded; T2 if paywalled |
| Company Blog/PR | Medium | T1-T2 | Self-reported; useful for quotes and dates |
| Industry Reports | Medium-High | T1-T2 | T1 if full report; T2 if excerpts only |
| Social Media | Low | T3 | Verify independently before citing |
| AI-generated claims | Unverified | T3 | Must be sourced before publication |
| Sponsored podcasts/webinars | Medium | T1-T2 | Check for a sponsor read; classify INTERESTED and name the sponsor |
| Consultancy interviews/reports | Medium-High | T1-T2 | INTERESTED when the firm summarizes its own research or sells related services |
| Vendor technical content | Medium | T2-T3 | INTERESTED by construction; useful for product facts, not for market claims |

---

*Updated by `/add-sources`. Last updated: 2026-12-14, 6:00 PM ET (S-13 registered; 4 mislabelled files removed). Cited in `case-study/Marriott_Additional_Sources.md`.*
