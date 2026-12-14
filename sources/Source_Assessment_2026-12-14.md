# Source Assessment Report

Case: Marriott International, Inc. ("Beyond the Check-In Desk: Marriott International's Digital Transformation")
Protagonist: Drew Pinto, EVP and Chief Revenue & Technology Officer
Assessor: Claude (Claude Code). The same session registered the sources and wrote the first assessment. No case documents have been drafted.

| Run | Time (ET) | Citable originals in repo | Overall |
|---|---|---|---|
| 1 | 2026-12-14, 4:40 PM | 0 | 🔴 RED (see git history for that version) |
| **2 (this report)** | **2026-12-14, 5:15 PM** | **8** | **🟡 YELLOW** |

---

## Overall readiness: 🟡 YELLOW (ready to draft parts, not the whole package)

The eight originals you added move the case off RED. The 10-Ks and the three Pinto interviews give you a sourced spine for the **reasoning narrative**: what Marriott is replacing, why, what it costs, and how Pinto frames the trade-offs. **Three gaps still block a complete package:** recent rollout and guidance figures (no earnings call in the repo), the **owner/franchisee** side of your dilemma (no franchise disclosure document), and **industry and competitor** context (no originals at all, which the Supplement needs).

### What I examined, and how

- **Read in full text:** all 13 new files, after converting each PDF to text.
- **Checked against the Perplexity claims:** 14 specific claims, traced to the exact passage in the original (listed below).
- **Not read cover to cover:** the three 10-Ks run about 43,000 words each. I searched them for transformation, capex, guidance, property counts, loyalty and risk-factor passages.
- **Same-session caveat:** this session also wrote the registry. An independent check would be stronger.

### What the new files are

| Files | What they actually are |
|---|---|
| `Marriott_2023_10K`, `_2024_10K`, `_2025_10K` | **Originals.** SEC filings, saved from Safari. |
| `Drew_Pinto_2024` | **Original.** PhocusWire, Linda Fox, 2024-05-21. Contains no editing note. |
| `Drew_Pinto_2026` | **Original, but EDITED.** PhocusWire's 2026-07-07 republication of the BTN Q&A, which says it "has been edited for clarity and brevity." |
| `Marriott_CEO_Bonvoy` | **Original.** PhocusWire, Morgan Hines, 2024-09-19. Capuano at Skift Global Forum. |
| `FTC_Marriott_2024` | **Original.** FTC final-order release, 2024-12-20. |
| `Skift_Data_AI_Summit_2024` | **Original, but INTERESTED and EDITED.** Report sponsored by Publicis Sapient, with a condensed Q&A with Pinto. |
| ⚠ `01_Marriott_Transformation`, `02_Executive_Perspectives`, `03_Financial_Analysis`, `04_Industry_Competition`, `05_Risks_and_Challenges` | **Not originals.** These are Perplexity outputs, with text identical to AI-2 to AI-6, saved into the original-source folders. **Recommend deleting them.** The copies in `ai-research/` are already registered. |

### Gates

| Gate | Result |
|---|---|
| Protagonist voice: ≥1 T1 source in his own words | ✅ PASS. S-01 (PhocusWire 2024) has no editing note. S-02 and S-03 are EDITED. |
| Financial base: ≥1 T1 financial source | ✅ PASS. Three 10-Ks. |
| Coverage: ≥2 news or industry sources from different publications | ✅ PASS, narrowly. PhocusWire, BTN (republished by PhocusWire), Skift and FTC. **3 of the 4 press items came through PhocusWire.** |
| Independence | 4 INDEPENDENT (S-01, S-02, S-07, S-08), 3 COMPANY (10-Ks), 1 INTERESTED (S-03). independent_share = 4/8 = **50%**, so no cap. |

### Dimension scores (1–5)

| Dimension | Score | Why |
|---|---|---|
| Depth | 3 | Pinto's own reasoning is on record across three sources. No record of deliberation or alternatives considered. |
| Breadth | 3 | Filings, trade press and a regulator are covered. No owner, employee, guest or competitor voices. No earnings calls. |
| Reliability | 3 | The 10-Ks and FTC are strong. Two of three Pinto sources are EDITED. Press is concentrated in one outlet. |
| Completeness | 2 | Main case narrative partly supported. Supplement (industry) unsupported. Outcomes absent. |

Average 2.75, giving **YELLOW**. Completeness is the weakest dimension.

---

## Evidence by area

### 1. Drew Pinto's background and leadership role: 🟢 GREEN (role) · 🟡 YELLOW (earlier career)

- **Role and scope:** confirmed by the 2023 appointment release (checked online, not saved) and his own interviews from 2024 to 2026. S-02 (July 2026) shows him still in the role mid-2026.
- **Tenure:** "for the 20 years that I've been here" (S-01, 2024), consistent with the release's "nearly 20-year company veteran."
- **Gap:** no official biography is saved, and the Accenture start is still sourced only to a podcast host. Save Marriott's leadership bio or the 2023 release.

### 2. Initiative, investment and timeline: 🟢 GREEN (what and how much) · 🟡 YELLOW (where it stands now)

- **Verified in 10-Ks:**
  - Scope: "This multi-year transformation of our reservations, property management, and loyalty systems…" (FY2024 and FY2025).
  - Capex: **$332M (2022), $452M (2023), $750M (2024), $604M (2025).** The 2023 rise is "primarily due to higher spending on our worldwide technology systems transformation." The 2024 rise includes about $200M for the Sheraton Grand Chicago.
  - 2026 guidance: "approximately $1.0 billion to $1.1 billion" in capital and other investments.
  - Reimbursement: "the overwhelming portion of which we expect to be reimbursed over time."
- **Verified (EDITED source):** S-02, July 2026, puts deployment at 1,700 hotels in the U.S. and Canada, with the goal of all hotels globally in 12 to 18 months.
- **Not in repo:** the Q3 2026 call (3,000+ hotels, "Full waves will continue throughout 2027," investment guidance of $1.25–1.35B). I checked it online earlier but it isn't saved. **Without it, the case's "now" is July 2026.**
- **Still unresolved:** when guidance rose from $1.0–1.1B to $1.25–1.35B. Also, there is no disclosed total program cost; "$1B" appears only as a PhocusWire/BTN headline.

### 3. PMS, CRS and loyalty modernization: 🟡 YELLOW

- **Strong:**
  - The loyalty system runs on a mainframe that is "many years old, it's not cloud-based, it's very inflexible" (S-01).
  - The PMS "is 42 years old" (S-02, edited).
  - The aim is data flowing "between central reservations, property management systems, hotel operations, and revenue management" (S-03, edited).
- **Vendor still unresolved:** the saved PhocusWire article spells it "Agilisys." No saved source names which vendor runs which system.

### 4. Outcomes and financial performance: 🔴 RED (outcomes) · 🟢 GREEN (financials)

- **Financials:** fees, revenue, capex, property counts and loyalty share all come from the 10-Ks. The 10-K reports 68% of global and 75% of U.S. room nights booked by loyalty members.
- **Outcomes:** still **no measured outcome attributed to the program**, in any source. The case must present this honestly as spend with benefits not yet measured.
- **Bonvoy member counts (271M, 309M):** not found in the 10-K. They need the earnings releases or call transcripts.
- **Property counts resolved:** 9,805 properties at year-end 2025 (10-K). The "more than 8,500" figure is wrong or outdated.
- **Franchise mix:** 7,644 of 9,805 properties (78%) and 1,183,513 of 1,779,936 rooms (66%) are franchised, licensed or other, by my arithmetic on 10-K figures. The 10-K's two categories (7,644 + 2,017 = 9,661) don't sum to the 9,805 total. Use the 10-K's own wording rather than a derived percentage.

### 5. Industry economics and competitive positioning: 🔴 RED

- **No industry or competitor original is in the repo.** The Skift report is about AI and travel generally, from a sponsored perspective.
- **This blocks the Supplement.** Minimum needed: Hilton's and IHG's latest 10-Ks or annual reports (Hyatt optional), plus one independent distribution source such as the HOTREC study, Phocuswright or Skift Research.

### 6. Franchisees, cybersecurity, privacy, change management

| Sub-area | Rating | Basis |
|---|---|---|
| Cybersecurity and privacy | 🟢 GREEN | FTC final order (S-08): three breaches, more than 344M customers, required security program, data retention limits, deletion rights. The FY2025 10-K risk factor says deployment "could involve delays, system interruptions, compromises of data security." *The 20-year term and $52M state settlement aren't in S-08. Save the October 2024 FTC release or the AG settlement if you want those figures.* |
| Franchisee cost and adoption | 🟡 YELLOW, close to red | The 10-K's reimbursement language implies owners bear much of the cost, and Pinto says AI commercial models must be sustainable "by our hotels and our owners" (S-02, edited). **No owner-side document is in the repo.** The 2026 FDD (T3-25) is the key missing item. |
| Change management and training | 🟡 YELLOW (was RED) | Pinto: "change management… a lot of resistance to change" (S-03, sponsored and edited) and "some training to do, but they do love the new system" (S-02, edited). Both are Pinto's own framing, with no independent or employee view. |
| Automation vs human hospitality | 🟡 YELLOW (was RED) | Pinto (S-02, edited): a human in the loop is "the No. 1 governor," "human-centered, tech-enabled," and automation frees front-desk capacity for "the human touch." Again only Marriott's own view. |

### 7. A documented strategic decision point: 🟡 YELLOW (was RED)

- **A documented decision now exists:** "We decided to go pretty ambitious here and I'm okay with that…" (S-01, 2024). Pinto names the trade-off himself: doing many things at once, needing "scope and prioritization," and the board being "very involved."
- **A documented forward choice:**
  - Pinto's July 2026 target was all hotels globally within 12 to 18 months (S-02).
  - Capuano's November 2026 statement was waves "throughout 2027" (not saved).
  - Meanwhile, 2026 capex guidance rose, owners share the cost, and the system holds data under an FTC order.
- **Still your call:** whether the decision is the rollout pace, who pays, or whether AI waits for the platform. Each choice changes which gap in areas 4 to 6 matters most.

---

## Spot-check results: Perplexity claims vs saved originals

| Perplexity claim | Original | Result |
|---|---|---|
| "Multi-year transformation of our reservations, property management, and loyalty systems" | 10-K FY2024, FY2025 | ✅ Exact |
| Capex $452M / $750M / $604M; ~$200M Sheraton Grand Chicago | 10-Ks | ✅ Matches. ($604M was cited to stocktitan; now verified in the 10-K) |
| 2026 guidance ~$1.0–1.1B | 10-K FY2025 | ✅ Matches |
| "Overwhelming portion" reimbursed | 10-K FY2025 | ✅ Exact |
| 9,805 properties; 7,644 franchised; 2,017 company-operated | 10-K FY2025 | ✅ Figures match. ⚠ They don't sum, as noted above |
| 68% / 75% member room nights (2025) | 10-K FY2025 | ✅ Matches |
| "More than 8,500 properties" | 10-K FY2025 says 9,805 | ❌ Wrong or outdated |
| Mainframe quote; "one of the biggest technology transformations" | S-01 | ✅ Matches (correct ligature artifacts when quoting) |
| Vendors "Amadeus, Agilisys and Oracle" | S-01 | ✅ Matches the article. ⚠ Likely an error in the article itself |
| 1,700 hotels; "next year to 18 months" | S-02 | ✅ Matches. ⚠ **EDITED source**, so it can't be quoted as verbatim |
| "Human-centered, tech-enabled" | S-02 | ✅ Present. (Perplexity attributed it to the TravelDaily conference; it's also in S-02) |
| FTC: >344M customers, security program, deletion, restore points | S-08 | ✅ Matches |
| FTC: 20-year term; 5.25M passports; $52M | S-08 | ⚠ Not in this release. Needs other documents |
| Pinto ~22 years at Marriott | S-01 "20 years" (2024) | ✅ Consistent |

---

## Remaining critical gaps (in priority order)

1. **Industry and competitor originals.** Hilton and IHG annual reports or 10-Ks, plus one independent distribution study. *Blocks the Supplement.*
2. **Q3 2026 earnings call transcript**, and ideally Q4 2025. Needed for current rollout status, raised guidance, Bonvoy 309M, and Capuano's "throughout 2027." *Without these, the case can't be set in late 2026.*
3. **2026 Series by Marriott Franchise Disclosure Document** (T3-25). The only owner-side cost evidence. *Without it, "value to hotel owners" in your dilemma rests on Marriott's own framing.*
4. **A non-Marriott view of change and service:** owner trade press (Hotel Management, Hotel Dive, HNN) on the rollout, or an AAHOA statement. Today all evidence on training and human service is Pinto speaking.
5. **Housekeeping:** delete the five Perplexity duplicates from the original-source folders.

*Next step: once items 1 to 3 are saved, rerun this assessment. Area 5 should move to yellow or green, and areas 2 and 6 should firm up.*
