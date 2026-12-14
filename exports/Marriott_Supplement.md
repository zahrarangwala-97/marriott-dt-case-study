# Beyond the Check-In Desk: Marriott International's Digital Transformation

## Technical Supplement

**Zahra Rangwala** | ITEC-617 Information and Technology | American University, Kogod School of Business | Fall 2026 | December 14, 2026

> **AI-Assisted Case Study**: This case study was developed with AI assistance using the Agentic AI Case Study Development methodology (starter kit v4.5.0). All quotations and data points are drawn from publicly available materials listed in the Additional Sources document. This case is intended for classroom discussion and is not intended to serve as an endorsement, source of primary data, or illustration of effective or ineffective management. It does not represent the views of Marriott International or of any individual named in it.

*Text without a source number, including text labelled "general explanation," rests on general knowledge.*

---

## 1. Industry Structure and Economics

Marriott owns or leases less than one percent of its system and earns fees mainly through two kinds of contract, plus reimbursement for centralized services (S-06).

- **Franchise agreements.** The owner operates the hotel under a Marriott brand and pays royalty fees that "typically range from four to seven percent of room revenues" (S-06).
- **Management agreements.** Marriott runs the hotel and earns a base fee, "a percentage of the revenues of the hotel," and an incentive fee "based on the profits of the hotel" (S-06).
- **Centralized services.** Owners reimburse Marriott for system-wide programs such as reservations and loyalty, which Marriott says "are not designed to impact our economics, either positively or negatively" (S-06).

Technology cost is therefore contentious: a new reservation or property system is a centralized service, so owners largely pay while the brand company decides what is built.

**Distribution costs.** Marriott's 10-K states that bookings through online travel agencies (OTAs) and other intermediaries "are more costly to hotels in our system than bookings through our direct digital channels" (S-06). Loyalty programs keep guests direct: Bonvoy members booked about 68 percent of Marriott's global room nights in 2025 (S-06).

**Industry trends.** HOTREC, a European trade association that campaigns on OTA regulation, found that OTAs' share of hotel bookings rose from 19.7 percent in 2013 to 29.9 percent in 2025, while direct bookings fell by 6 percentage points to 51.3 percent (S-10). The study covers European hotels only, mostly individual hotel responses, and does not describe the U.S. market or Marriott.

**Market size.** A section heading in Skift Research's 2025 market estimate describes the global accommodation sector as "a $1 Trillion Industry" (S-14). The figure covers all accommodation, not hotels alone, and the full report is paywalled.

## 2. Competitive Landscape

| Measure (year-end 2025) | Marriott | Hilton |
|---|---|---|
| Properties | 9,805 | 9,158 |
| Rooms | 1,779,936 | 1,351,351 |
| Loyalty members | about 309 million (Nov. 2026) | 243 million |
| Franchised or licensed properties | 7,644 (includes timeshare) | 8,239 (includes timeshare) |
| Managed or company-operated properties | 2,017 | 873 |

*Sources: S-06, S-09, S-13. Categories differ between the companies, so the rows are reported counts, not like-for-like ratios.*

Marriott's 10-K names Hilton first among its lodging competitors, and OTAs and search engines as competitors to its direct channels (S-06).

The OTA side is concentrated. In Europe, Booking Holdings and Expedia Group handled 85.4 percent of OTA bookings in 2025 (S-10). Marriott also warns that intermediaries' AI tools "may change the way guests plan, book, and pay for travel" (S-06).

## 3. Technology Architecture

**How the core systems work.**

- **Property management system (PMS):** runs the hotel itself. Marriott's franchise disclosure describes its PMS as "used for front office, back-of-the-house, and other hotel operations" (S-12).
- **Central reservation system (CRS):** the shared record of rates and availability. Hilton's 10-K describes a system that "communicates reservations to our branded and strategic partner hotels," whether guests book directly or "through intermediaries like travel agents, internet travel websites and other distribution channels" (S-09).
- **Loyalty platform:** the member database that tracks points, status, preferences, and benefits (general explanation).

These systems must exchange data; Marriott's 2024 StudioRes franchise disclosure says its reservation and yield systems "interface with your hotel's property management system" (S-12). A direct booking enters the CRS, reaches the PMS at arrival, and earns points at checkout (general explanation). Systems typically connect through **application programming interfaces (APIs)**, defined access points through which one program uses another's functions (S-16). Many are moving to the **cloud**, which NIST defines as on-demand network access to a shared pool of computing resources that can be provisioned and released quickly (S-15). Hilton reports migrating "portions of our operations to cloud-based providers" (S-09). The older alternative is a **mainframe**, a large central computer suited to high-volume transactions but costly to change (general explanation).

**Marriott-specific facts.** Marriott is replacing all three core systems at once (S-01, S-06). Pinto said the old loyalty platform runs on "a mainframe" and that "it's not cloud-based, it's very inflexible" (S-01). He reported that the property management system in the first converted hotels was "42 years old" (S-02). Marriott has not confirmed which vendors supply which systems.

**Potential capabilities, not demonstrated outcomes.** Pinto has described guests choosing specific rooms, non-room products "all in one shopping cart," and more personalized service, and tied AI readiness to the same work: "it's all about data, data quality and data access" (S-02). Capuano called the on-property evidence "anecdotal" (S-13).

## 4. Implementation and Technology Risks

**Common risks.** Hilton's 10-K describes related exposures, including system "interruption" and "operational disruption and data loss" (S-09).

- **Data migration:** moving reservations, profiles, and points without loss.
- **Interoperability:** keeping old and new systems synchronized during waves.
- **Business continuity:** a failed cutover can stop check-in or billing.
- **Scalability:** systems proven in small hotels may struggle in large ones (general explanation for all four).

**Marriott-specific evidence.** Marriott's 10-K lists "delays, system interruptions, compromises of data security, or other operational impacts" among deployment risks (S-06). Capuano expected "additional layers of complexity" in full-service and luxury hotels (S-13). Marriott also operates under a December 2024 FTC order following breaches the FTC said affected "more than 344 million customers worldwide" (S-08).

**People and ownership.** About 266,000 of the 414,000 associates Marriott manages are employed by hotel owners (S-06). The 2024 StudioRes disclosure requires franchisees to "implement the new systems when we designate, at your expense" (S-12), but each cutover still depends on independently owned hotels' staff and budgets. Industry-wide, Deloitte finds frontline workers have limited "time to train or space to practice" (S-11).

## 5. Glossary

- **ADR (average daily rate):** room revenue divided by rooms sold (S-06).
- **API:** a defined access point through which one program uses another's functions (S-16).
- **Asset-light:** a model in which the brand company franchises or manages hotels rather than owning them.
- **Cloud computing:** on-demand network access to shared computing resources that can be provisioned and released quickly (S-15).
- **CRS (central reservation system):** the system that records a hotel company's rates and availability and passes reservations to its hotels (S-09).
- **Cutover:** the moment a hotel switches from old systems to new ones.
- **Direct booking:** a reservation made through the hotel company's own website, app, or call center.
- **Incentive management fee:** a fee based on a managed hotel's profit (S-06).
- **Mainframe:** a large central computer used for high-volume transaction processing.
- **OTA (online travel agency):** an intermediary website, such as Booking.com or Expedia, that sells hotel rooms for a commission.
- **PMS (property management system):** software for a hotel's front-office and back-of-house operations (S-12).
- **RevPAR (revenue per available room):** room revenue divided by rooms available; occupancy and ADR are its components (S-06).

---

<div class="pagebreak"></div>

## About This Case

Prepared with the Agentic AI Case Study Development Starter Kit v4.5.0. AI tools: ChatGPT (topic brainstorming and a review), Perplexity (finding sources; never cited), and Claude Code (drafting and verification). AI checks are described in the Additional Sources methodology note; the author's verification is recorded in the Verification Pledge. Completed December 14, 2026.

## Sources

- **S-01.** Linda Fox, "Marriott's revenue and tech chief on travel retail ambition," *PhocusWire*, May 21, 2024.
- **S-02.** Business Travel News interview with Drew Pinto, *PhocusWire*, July 7, 2026. Edited.
- **S-06.** Marriott International, Form 10-K for fiscal year 2025, filed February 10, 2026.
- **S-08.** U.S. Federal Trade Commission, press release on final order with Marriott and Starwood, December 20, 2024.
- **S-09.** Hilton Worldwide Holdings, Form 10-K for fiscal year 2025.
- **S-10.** HOTREC, press release on the *European Hotel Distribution Study 2026*, September 15, 2026.
- **S-11.** Deloitte, "Frontline Human Capital Trends in Hospitality," 2025.
- **S-12.** MIF, L.L.C. (Marriott), Franchise Disclosure Document, StudioRes brand, March 31, 2024.
- **S-13.** Marriott International, Q3 2026 Earnings Call Transcript, November 2, 2026. Edited.
- **S-14.** Skift Research, "Global Accommodation Sector Market Estimates 2025," March 4, 2025.
- **S-15.** Peter Mell and Timothy Grance, *The NIST Definition of Cloud Computing*, NIST SP 800-145, September 2011.
- **S-16.** NIST Computer Security Resource Center glossary, "application programming interface."
