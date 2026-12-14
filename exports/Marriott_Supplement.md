# Beyond the Check-In Desk: Marriott International's Digital Transformation

## Technical Supplement

**Zahra Rangwala** | ITEC-617 Information and Technology | American University, Kogod School of Business | Fall 2026 | December 14, 2026

> **AI-Assisted Case Study**: This case study was developed with AI assistance using the Agentic AI Case Study Development methodology (starter kit v4.5.0). All quotations and data points are drawn from publicly available materials listed in the Additional Sources document and below. This case is intended for classroom discussion and is not intended to serve as an endorsement, source of primary data, or illustration of effective or ineffective management. It does not represent the views of Marriott International or of any individual named in it.

*Source identifiers (S-01 to S-16) match the Additional Sources document. Text labelled as a general explanation describes common practice and is not drawn from a cited source.*

---

## 1. Industry Structure and Economics

Large hotel companies increasingly operate as brand and service businesses rather than property owners. Marriott is an extreme case: it owns or leases less than one percent of its system and earns fees mainly through two kinds of contract, plus reimbursement for centralized services.[^s06]

- **Franchise agreements.** The owner operates the hotel under a Marriott brand and pays an application fee plus continuing royalty fees, which Marriott says "typically range from four to seven percent of room revenues."[^s06]
- **Management agreements.** Marriott runs the hotel for the owner and earns a base fee, "a percentage of the revenues of the hotel," and an incentive fee "based on the profits of the hotel," often only after the owner earns a specified return.[^s06]
- **Centralized services.** Owners reimburse Marriott for system-wide programs such as reservations and loyalty. Marriott states that over the long term these programs "are not designed to impact our economics, either positively or negatively."[^s06]

This structure explains why technology cost is contentious. A new reservation or property system is a centralized service, so its cost flows largely to owners, while the brand company decides what is built and when.

**Distribution costs.** A hotel can sell a room through its own website and app (direct), through an online travel agency (OTA), or through other intermediaries. Marriott's 10-K states that OTA bookings "are more costly to hotels in our system than bookings through our direct digital channels."[^s06] Loyalty programs are the main tool for keeping guests direct: Bonvoy members booked about 68 percent of Marriott's global room nights in 2025.[^s06]

**Industry trends.** The broadest survey evidence in the sources is HOTREC's 2026 study; HOTREC is a trade association that campaigns on OTA regulation. It found that OTAs' share of hotel bookings rose from 19.7 percent in 2013 to 29.9 percent in 2025, while direct bookings fell by 6 percentage points to 51.3 percent.[^s10] **Geographic limitation:** the study covers European hotels only, drawn mostly from individual hotel responses (1,882) plus aggregated data for 831 chain properties. It does not describe the U.S. market or Marriott.

**Market size.** Skift Research estimated that the global accommodation market generated $1.2 trillion in revenue in 2024 and projected $1.3 trillion by 2026, with the Americas accounting for 37 percent of 2024 revenue.[^s14] The figure covers all accommodation, not hotels alone, and is a research firm's estimate taken from the public summary of a paid report.

## 2. Competitive Landscape

| Measure (year-end 2025) | Marriott | Hilton |
|---|---|---|
| Properties | 9,805 | 9,158 |
| Rooms | 1,779,936 | 1,351,351 |
| Loyalty members | about 309 million (Nov. 2026) | 243 million |
| Franchised or licensed properties | 7,644 (category includes timeshare) | 8,239 |
| Managed or company-operated properties | 2,017 | 873 |

*Sources: S-06, S-09, S-13.[^s09] The two companies' categories are defined differently, so the rows show reported counts rather than a like-for-like ratio. Marriott's loyalty figure is from November 2026; Hilton's is from year-end 2025.*

Both companies run the same asset-light model, depend on loyalty to drive direct bookings, and compete for the same hotel owners. Marriott's 10-K names Hilton first in its list of lodging competitors and separately names Expedia.com, Booking.com, and other OTAs, along with search engines, as competitors to its direct channels.[^s06]

The OTA side is highly concentrated. In Europe, Booking Holdings and Expedia Group together handled 85.4 percent of OTA bookings in 2025, and Booking.com alone 66.1 percent.[^s10] Marriott also warns that AI tools offered by intermediaries "may change the way guests plan, book, and pay for travel."[^s06]

## 3. Technology Architecture

**How the core systems work.** A hotel company's core systems divide the work roughly as follows:

- **Property management system (PMS):** the software that runs the hotel itself. Marriott's franchise disclosure describes its designated PMS as "used for front office, back-of-the-house, and other hotel operations."[^s12]
- **Central reservation system (CRS):** the shared record of rates and availability. Hilton's 10-K describes its global reservation system as one that "communicates reservations to our branded and strategic partner hotels," whether guests book directly or "through intermediaries like travel agents, internet travel websites and other distribution channels."[^s09]
- **Loyalty platform:** the member database that tracks points, status, preferences, and benefits (general explanation).

These systems must exchange data; Marriott's franchise disclosure notes that its reservation and yield systems "interface with your hotel's property management system."[^s12] A booking made on an OTA enters the CRS, reaches the PMS when the guest arrives, and earns points in the loyalty platform at checkout (general explanation). Modern systems typically connect through **application programming interfaces (APIs)**, defined access points through which one program obtains functions or data from another.[^s16] Many are moving to the **cloud**, which NIST defines as on-demand network access to a shared pool of computing resources that can be provisioned and released quickly.[^s15] Hilton's 10-K reports migrating "portions of our operations to cloud-based providers."[^s09] The alternative is a **mainframe**, a large central computer suited to high-volume transactions but costly to change (general explanation).

**Marriott-specific facts.** Marriott is replacing all three core systems at once.[^s01][^s06] Pinto described the old loyalty platform as running on "a mainframe," and said "it's not cloud-based, it's very inflexible."[^s01] He reported that the property management system in the first converted hotels was "42 years old."[^s02] PhocusWire's 2024 article described the goal as platforms "up to a standard that's modern, scalable, cloud-based."[^s01] Marriott has not confirmed which vendors supply which systems.

**Potential capabilities (not demonstrated outcomes).** Pinto has described what the new platforms are meant to allow: guests choosing specific rooms, better handling of requests such as cribs, booking of non-room products "all in one shopping cart," and personalization based on past stays.[^s02] He tied AI readiness to the same work, since "it's all about data, data quality and data access."[^s02] Marriott also described an in-app upgrade list for elite members, in beta in November 2026 and "developed in-house on our proprietary technology platform," though it did not say whether that is the new system.[^s13] Marriott has published no measured results; Capuano called the on-property evidence "anecdotal."[^s13]

## 4. Implementation and Technology Risks

**Common risks (general explanation).** Replacing core systems carries several standard risks. Hilton's 10-K describes related exposures, including system "interruption" and "operational disruption and data loss."[^s09]

- **Data migration:** moving decades of reservations, guest profiles, and point balances without loss or corruption.
- **Interoperability:** keeping old and new systems synchronized while hotels convert in waves.
- **Business continuity:** a failed cutover can leave a hotel unable to check guests in or bill them.
- **Scalability:** systems proven on smaller hotels may behave differently in large, complex ones.

**Marriott-specific evidence.** Marriott's 10-K lists "delays, system interruptions, compromises of data security, or other operational impacts" among deployment risks.[^s06] Capuano expected "additional layers of complexity" as conversions moved to full-service and luxury hotels.[^s13] On security and privacy, Marriott operates under a December 2024 FTC order following breaches the FTC said affected "more than 344 million customers worldwide."[^s08]

**People and ownership.** About 266,000 of the 414,000 associates Marriott manages are employed by hotel owners.[^s06] Marriott can set system requirements through its contracts. Its 2024 StudioRes disclosure requires franchisees to "implement the new systems when we designate, at your expense."[^s12] Even so, each cutover depends on independently owned hotels' staff, schedules, and budgets. Industry-wide, Deloitte finds frontline workers have limited "time to train or space to practice."[^s11]

<!-- pagebreak -->

## 5. Glossary

**ADR (average daily rate):** room revenue divided by rooms sold.[^s06]

**API:** a defined access point through which one software program uses functions or data from another.[^s16]

**Asset-light:** a model in which the brand company franchises or manages hotels rather than owning them.

**Cloud computing:** on-demand network access to shared computing resources that can be provisioned and released quickly.[^s15]

**CRS (central reservation system):** the central system that records a hotel company's rates and availability and passes reservations to its hotels.[^s09]

**Cutover:** the moment a hotel switches from its old systems to new ones.

**Direct booking:** a reservation made through the hotel company's own website, app, or call center.

**Incentive management fee:** a fee based on a managed hotel's profit.[^s06]

**Mainframe:** a large central computer, typically older, used for high-volume transaction processing.

**OTA (online travel agency):** an intermediary website, such as Booking.com or Expedia, that sells hotel rooms for a commission.

**PMS (property management system):** the software a hotel uses for front-office and back-of-house operations.[^s12]

**RevPAR (revenue per available room):** room revenue divided by rooms available; occupancy and ADR are its components.[^s06]

---

<!-- pagebreak -->

## About This Case

- **Prepared for**: ITEC-617 Information and Technology at American University, Kogod School of Business, Fall 2026
- **Author**: Zahra Rangwala
- **Development methodology**: Agentic AI Case Study Development Starter Kit v4.5.0
- **AI tools used**: ChatGPT (topic brainstorming); Perplexity (research summaries, used only to locate original sources and never cited); Claude Code (source assessment, drafting, and verification)
- **Source verification**: Quotations and figures were traced to the dated sources in the Additional Sources document by AI sessions, including a review session that did not draft the documents. The author's own verification is to be recorded in the Verification Pledge.
- **Date completed**: December 14, 2026

## Sources

Full annotations are in the Additional Sources document.

[^s01]: S-01. Linda Fox, "Marriott's revenue and tech chief on travel retail ambition," *PhocusWire*, May 21, 2024.
[^s02]: S-02. Business Travel News interview with Drew Pinto, republished by *PhocusWire*, July 7, 2026. Edited for clarity and brevity.
[^s06]: S-06. Marriott International, Inc., Form 10-K for fiscal year 2025, filed February 10, 2026.
[^s08]: S-08. U.S. Federal Trade Commission, press release on final order with Marriott and Starwood, December 20, 2024.
[^s09]: S-09. Hilton Worldwide Holdings Inc., Form 10-K for fiscal year 2025. Figures read from the saved filing by optical character recognition.
[^s10]: S-10. HOTREC, press release on the *European Hotel Distribution Study 2026*, September 15, 2026. Europe only.
[^s11]: S-11. Deloitte, "Frontline Human Capital Trends in Hospitality," 2025. Industry-wide.
[^s12]: S-12. MIF, L.L.C. (Marriott), Franchise Disclosure Document, StudioRes brand, issued March 31, 2024. One brand; historical.
[^s13]: S-13. Marriott International, Third Quarter 2026 Earnings Conference Call Transcript, November 2, 2026. Edited, not verbatim.
[^s14]: S-14. Skift Research, "Global Accommodation Sector Market Estimates 2025," public report summary, March 4, 2025. Estimate; full report paywalled.
[^s15]: S-15. Peter Mell and Timothy Grance, *The NIST Definition of Cloud Computing*, NIST Special Publication 800-145, September 2011.
[^s16]: S-16. NIST Computer Security Resource Center glossary, "application programming interface."
