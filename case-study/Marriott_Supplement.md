# Beyond the Check-In Desk: Marriott International's Digital Transformation

## Technical Supplement

*Draft for author review, December 14, 2026. Prepared with AI assistance (Claude). Source identifiers (S-01 to S-13) match the Additional Sources document. Paragraphs marked **General explanation** describe common industry practice in plain terms and are not drawn from a Marriott source; they are logged for verification.*

---

## 1. Industry Structure and Economics

Large hotel companies increasingly operate as brand and service businesses rather than property owners. Marriott is an extreme case: it owns or leases less than one percent of its system and earns fees under three kinds of contract.[^s06]

- **Franchise agreements.** The owner operates the hotel under a Marriott brand and pays an application fee plus continuing royalty fees, which Marriott says "typically range from four to seven percent of room revenues."[^s06]
- **Management agreements.** Marriott runs the hotel for the owner and earns a base fee, "a percentage of the revenues of the hotel," and an incentive fee "based on the profits of the hotel," often only after the owner earns a specified return.[^s06]
- **Centralized services.** Owners reimburse Marriott for system-wide programs such as reservations and loyalty. Marriott states that over the long term these programs "are not designed to impact our economics, either positively or negatively."[^s06]

This structure explains why technology cost is contentious. A new reservation or property system is a centralized service, so its cost flows largely to owners, while the brand company decides what is built and when.

**Distribution costs.** A hotel can sell a room through its own website and app (direct), through an online travel agency (OTA), or through other intermediaries. Marriott's 10-K states that OTA bookings "are more costly to hotels in our system than bookings through our direct digital channels."[^s06] Loyalty programs are the main tool for keeping guests direct: Bonvoy members booked about 68 percent of Marriott's global room nights in 2025.[^s06]

**Industry trends.** The best independent evidence in the sources is HOTREC's 2026 study, which found that OTAs' share of hotel bookings rose from 19.7 percent in 2013 to 29.9 percent in 2025, while direct bookings held at 51.3 percent.[^s10] **Geographic limitation:** the study covers European hotels only, drawn mostly from individual hotel responses (1,882) plus aggregated data for 831 chain properties. It does not describe the U.S. market or Marriott. The sources contain no verified figure for the size of the global hotel market.

## 2. Competitive Landscape

| Measure (year-end 2025) | Marriott | Hilton |
|---|---|---|
| Properties | 9,805 | 9,158 |
| Rooms | 1,779,936 | 1,351,351 |
| Loyalty members | about 309 million (Nov. 2026) | 243 million |
| Franchised or licensed properties | 7,644 (category includes timeshare) | 8,239 |
| Managed or company-operated properties | 2,017 | 873 |

*Sources: S-06, S-09, S-13.[^s09] The two companies' categories are defined differently, so the rows show reported counts rather than a like-for-like ratio. Marriott's loyalty figure is from November 2026; Hilton's is from year-end 2025. Financial comparisons are omitted because the saved Hilton filing cannot be read reliably.*

Both companies run the same asset-light model, depend on loyalty to drive direct bookings, and compete for the same hotel owners. Marriott's 10-K names Hilton first in its list of lodging competitors and separately names Expedia.com, Booking.com, and other OTAs, along with search engines, as competitors to its direct channels.[^s06]

The OTA side is highly concentrated. In Europe, Booking Holdings and Expedia Group together handled 85.4 percent of OTA bookings in 2025, and Booking.com alone 66.1 percent.[^s10] Marriott also warns that AI tools offered by intermediaries "may change the way guests plan, book, and pay for travel."[^s06]

## 3. Technology Architecture

**General explanation.** A hotel company's core systems divide the work roughly as follows:

- **Property management system (PMS):** the hotel's operating system, handling check-in, room assignment, housekeeping status, and the guest bill.
- **Central reservation system (CRS):** the single record of rates and room availability, which feeds the brand website, app, call centers, and OTAs.
- **Loyalty platform:** the member database that tracks points, status, preferences, and benefits.

These must exchange data constantly. A booking made on an OTA enters the CRS, reaches the PMS when the guest arrives, and earns points in the loyalty platform at checkout. Modern systems typically connect through **application programming interfaces (APIs)**, standard software connections that let one system request data from another. They are increasingly hosted in the **cloud**, on rented, scalable computing capacity, rather than on a company's own **mainframe**, a large central computer suited to high-volume transactions but costly to change.

**Marriott-specific facts.** Marriott is replacing all three core systems at once.[^s01][^s06] Pinto described the old loyalty platform as running on "a mainframe," and said "it's not cloud-based, it's very inflexible."[^s01] He reported that the property management system in the first converted hotels was "42 years old."[^s02] In 2024 he said the target was platforms that are "modern, scalable, cloud-based."[^s01] Marriott has not confirmed which vendors supply which systems.

**Potential capabilities (not demonstrated outcomes).** Pinto has described what the new platforms are meant to allow: guests choosing specific rooms, better handling of requests such as cribs, booking of non-room products "all in one shopping cart," and personalization based on past stays.[^s02] He tied AI readiness to the same work, since "it's all about data, data quality and data access."[^s02] Marriott also described an in-app upgrade list for elite members, in beta in November 2026 and "developed in-house on our proprietary technology platform," though it did not say whether that is the new system.[^s13] Marriott has published no measured results; Capuano called the on-property evidence "anecdotal."[^s13]

## 4. Implementation and Technology Risks

**General explanation.** Replacing core systems carries several standard risks:

- **Data migration:** moving decades of reservations, guest profiles, and point balances without loss or corruption.
- **Interoperability:** keeping old and new systems synchronized while hotels convert in waves.
- **Business continuity:** a failed cutover can leave a hotel unable to check guests in or bill them.
- **Scalability:** systems proven on smaller hotels may behave differently in large, complex ones.

**Marriott-specific evidence.** Marriott's 10-K lists "delays, system interruptions, compromises of data security, or other operational impacts" among deployment risks.[^s06] Capuano expected "additional layers of complexity" as conversions moved to full-service and luxury hotels.[^s13] On security and privacy, Marriott operates under a December 2024 FTC order following breaches the FTC said affected "more than 344 million customers worldwide."[^s08]

**People and ownership.** About 266,000 of the 414,000 associates Marriott manages are employed by hotel owners.[^s06] Marriott can set system requirements through its contracts. Its 2024 StudioRes disclosure requires franchisees to "implement the new systems when we designate, at your expense."[^s12] Even so, each cutover depends on independently owned hotels' staff, schedules, and budgets. Industry-wide, Deloitte finds frontline workers have limited "time to train or space to practice."[^s11]

## 5. Glossary

**ADR (average daily rate):** room revenue divided by rooms sold.[^s06]

**API:** a standard connection that lets one software system exchange data with another.

**Asset-light:** a model in which the brand company franchises or manages hotels rather than owning them.

**Cloud computing:** computing capacity rented from a provider and scaled up or down as needed.

**CRS (central reservation system):** the central record of a hotel company's rates and availability.

**Cutover:** the moment a hotel switches from its old systems to new ones.

**Direct booking:** a reservation made through the hotel company's own website, app, or call center.

**Incentive management fee:** a fee based on a managed hotel's profit.[^s06]

**Mainframe:** a large central computer, typically older, used for high-volume transaction processing.

**OTA (online travel agency):** an intermediary website, such as Booking.com or Expedia, that sells hotel rooms for a commission.

**PMS (property management system):** the software a hotel uses to run daily operations, from check-in to billing.

**RevPAR (revenue per available room):** room revenue divided by rooms available; equivalently, occupancy multiplied by ADR.[^s06]

---

## Sources

Full annotations are in the Additional Sources document.

[^s01]: S-01. Linda Fox, "Marriott's revenue and tech chief on travel retail ambition," *PhocusWire*, May 21, 2024.
[^s02]: S-02. Business Travel News interview with Drew Pinto, republished by *PhocusWire*, July 7, 2026. Edited for clarity and brevity.
[^s06]: S-06. Marriott International, Inc., Form 10-K for fiscal year 2025, filed February 10, 2026.
[^s08]: S-08. U.S. Federal Trade Commission, press release on final order with Marriott and Starwood, December 20, 2024.
[^s09]: S-09. Hilton Worldwide Holdings Inc., Form 10-K for fiscal year 2025. Figures checked against Hilton's hosted copy.
[^s10]: S-10. HOTREC, press release on the *European Hotel Distribution Study 2026*, September 15, 2026. Europe only.
[^s11]: S-11. Deloitte, "Frontline Human Capital Trends in Hospitality," 2025. Industry-wide.
[^s12]: S-12. MIF, L.L.C. (Marriott), Franchise Disclosure Document, StudioRes brand, issued March 31, 2024. One brand; historical.
[^s13]: S-13. Marriott International, Third Quarter 2026 Earnings Conference Call Transcript, November 2, 2026. Edited, not verbatim.
