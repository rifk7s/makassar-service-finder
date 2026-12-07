> Public copy of the PRD. The lecturer's name and private links were removed.

# **Requirements**

| Product overview |  |
| :---- | :---- |
| **Target date** | 11 Dec 2026 (v0.2 Service Finder MVP); 31 May 2027 (v1.0 citizen trial) |
| **Document status** | FINAL |
| **Team members** | Course lecturer (Product Owner), Rifky (Scrum Master), Keane (Development Team) |
| **Quick links** |  |
| **Designs** | Figma file (shared with the course team only) |
| **Loom demo** | Not recorded yet |
| **Work tracker** | Jira space MKS (team access only) |

# **Objective**

Makassar citizens who need a public service cannot get from the city portal to a clear answer on where to go, what to bring, and whether they need an account. Our observations on 26 Nov 2026 found that search for "akta kelahiran" and "ktp" returns only news or nothing (E01, E02), that paths span up to 3 sites and the complaint path ends at a login page (E03), that KTP and business permits could not be found (E04, E05), and that one official requirement list is wrong (E07). Full details are in the Evidence Memo (E01 to E08).

We will build a public service finder that sits in front of the city's systems. A citizen types a need in plain words and gets one page that says which system or office to use, what to bring, whether an account is needed, and when the office is open. It points citizens to the right system and does not replace Lontara+ or any agency system. This matches a target in the city's own Lontara+ Blueprint Rev3.0 (p. 144).

# **Success metrics**

| Goal | Metric |
| :---- | :---- |
| Citizens find a service using their own words | Share of tested need words that return the right service first |
| Citizens reach requirements quickly, on one site | Clicks from the finder's home page to a service's requirements |
| Citizens know before leaving whether they need an account | Share of entries that state if an account is needed, and on which system |
| Requirements shown are traceable and current | Share of entries with a source link and a "last checked" date within 30 days |
| Real citizens can complete the task | Task success rate in a usability test |

## **Detail: Success metrics**

| Metric | Baseline | Target | Method | Review date |
| :---- | :---- | :---- | :---- | :---- |
| Need words returning the right service first | 0 of 2 on the portal, 0 of 2 on Lontara+ (E01, E02) | 4 of 4 slice services, each found by its main word and 2 other common words | Fixed list of need words run on the finder before release | 11 Dec 2026 |
| Clicks to requirements | 3 to 5 clicks across up to 3 sites; KTP and business permits not found (E03 to E05) | 2 clicks or fewer, on one site, for all 4 slice services | Team repeats the memo's click test on the finder | 11 Dec 2026 |
| Entries stating account need | 0; learned only at a login page (E06) | 100% of published entries | Content checklist at release | 11 Dec 2026 |
| Entries with source link and recent check | Not measured; one wrong official requirement list (E07) | 100% of published entries | Monthly content audit | 31 Jan 2027, then monthly |
| Usability test task success | Not measured; problem not yet confirmed with citizens | At least 80% find the right service and its requirements without help; reviewed after the first round | Moderated test with at least 5 people outside the team | 30 Apr 2027 |

# **Assumptions**

* Citizens search by what they need ("ktp", "akta lahir", "lapor"), not by agency or system name (Evidence Memo, Facts vs Assumptions).

* Official agency pages are the source of truth. When one is wrong (E07), the finder shows its source link and check date, and the team reports the error instead of silently correcting it.

* Service content can be entered by hand from public official pages, with no data feed from the city.

* A new KTP still needs in-person biometric recording (Kompas, 13 Jun 2022).

* During the v1.0 citizen trial, the portal's Layanan page links to the finder.

# **Milestones**

Roadmap: Jira Timeline view in space MKS (team access only).

| Month | Release (Jira version) | Content | Status |
| :---- | :---- | :---- | :---- |
| 1 (Dec 2026\) | v0.2 Service Finder MVP | Evidence memo, PRD, repository, CI and Jira project, then need-word search and service pages for KTP, akta kelahiran, pengaduan, daftar sekolah (SD/SMP) | Built in the 2-week window, release 11 Dec 2026 |
| 2-3 (Jan-Feb 2027\) | v0.3 Full catalogue | Remaining Dukcapil services, permits, time, cost and forms, browse by life event | Planned only |
| 4 (Mar 2027\) | v0.4 Trust and accessibility | WCAG fixes, offline view, report a mistake | Planned only |
| 5 (Apr 2027\) | v0.5 Measurement | Search logging and dashboard, usability test | Planned only |
| 6 (May 2027\) | v1.0 Citizen trial | First test with Makassar citizens who need these services, after the course ends. Monthly content review, hardening, handover | Planned only |

# **Requirements**

| Requirement | User Story | Importance | Jira Issue | Notes |
| :---- | :---- | :---- | :---- | :---- |
| R1. Search services by need words, including variants ("ktp", "e-ktp", "kartu tanda penduduk") | As a citizen who needs a KTP, I want to type "ktp" and see the KTP service, so I don't need to know which agency handles it | HIGH | MKS-6 | Must. v0.2. E01, E02 |
| R2. Each service page names the system or office to use, with a link and a one-line explanation of that system | As a citizen filing a complaint, I want to see whether to use Lontara+ or SP4N-LAPOR, so I don't search three sites | HIGH | MKS-7 | Must. v0.2. E03, E06 |
| R3. Each service page lists required documents with the official source link and "last checked" date | As a parent registering a birth, I want the document list and its source, so I can prepare before I go | HIGH | MKS-8 | Must. v0.2. E07 |
| R4. Each service page states whether an account is needed, and on which system | As a citizen, I want to know before I click whether I need an account, so I don't get stuck at a login page | HIGH | MKS-9 | Must. v0.2. E06 |
| R5. In-person services say so, with the office address and that office's own hours | As a citizen who needs a KTP, I want to know I must come in person and when, so I don't make a wasted trip | HIGH | MKS-10 | Must. v0.2. E04, E08 |
| R6. A search with no match shows a clear message and the list of services | As a citizen whose word isn't recognised, I want to see what exists, so I still find what I need | MEDIUM | MKS-11 | Must. v0.2. E01, E02 |
| R7. A page lists all services without searching | As a citizen unsure what to type, I want to browse all services, so I can pick one | MEDIUM | MKS-12 | Should. v0.2 |
| R8. Add the remaining Dukcapil services | As a citizen who needs another Dukcapil document, I want to find it the same way, so all population services are in one place | MEDIUM | MKS-13, MKS-14 | Should. v0.3. E04, E07 |
| R9. Add permit services from Solata'Boss, DPMPTSP and OSS, including business permits | As a small business owner, I want to find where to apply for a business permit, so I'm not sent to the wrong site | MEDIUM | MKS-15, MKS-16 | Should. v0.3. E05 |
| R10. Show processing time, cost and where to get forms when the official source states them | As a citizen, I want to know time, cost and forms up front, so I can plan and prepare | MEDIUM | 	MKS-17 | Should. v0.3. E07 |
| R11. Browse services by life event (birth, marriage, moving, school, business) | As a citizen going through a life event, I want every related service in one list, so I don't miss one | LOW | MKS-18 | Could. v0.3 |
| R12. All pages meet WCAG 2.1 AA | As a citizen using a screen reader or keyboard only, I want to use the finder fully, so I'm not excluded | MEDIUM | MKS-19 | Should. v0.4 |
| R13. When an official site is unreachable, the page still shows requirements and the in-person option | As a citizen, I want an offline option when a site is down, so I can still get it done | MEDIUM | MKS-20 | Should. v0.4 |
| R14. Each service page has a way to report wrong or outdated information | As a citizen who finds a wrong requirement, I want to report it, so others don't prepare the wrong documents | MEDIUM | MKS-21 | Should. v0.4. E07 |
| R15. Log searches anonymously, with a dashboard of top and no-result searches | As the content team, I want to see which words return nothing, so we add missing services first | MEDIUM | MKS-22, MKS-23 | Should. v0.5 |
| R16. Recheck every entry against its source at least every 30 days and flag overdue ones | As the content team, I want overdue entries flagged, so citizens never see unchecked requirements | HIGH | MKS-24 | Must. v1.0. E07 |
| R17. Handover guide for the future content maintainer | As the future maintainer, I want a guide to adding and checking entries, so the finder stays accurate | LOW | MKS-25 | Could. v1.0 |

Importance count: 6 of 17 rows are HIGH (35%). The v0.2 slice holds R1 to R6 (Must) and R7 (Should).

## **Detail: Acceptance criteria**

| Requirement | Given | When | Then |
| :---- | :---- | :---- | :---- |
| R1 | The KTP entry has the words "ktp", "e-ktp" and "kartu tanda penduduk" | A citizen searches "E-KTP" | The KTP service is the first result, regardless of letter case |
| R2 | The pengaduan entry is published | A citizen opens it | The page names Lontara+ and SP4N-LAPOR, explains each in one line, and each link opens the official page |
| R3 | The akta kelahiran entry is published | A citizen opens it | The documents, the official source link and the "last checked" date are shown |
| R3 | An entry is being added | The team saves it without a source link or "last checked" date | The entry is rejected and the missing field is named |
| R4 | The daftar sekolah entry is published | A citizen opens it | The page says an SPMB account is needed and links to the SPMB site |
| R5 | The KTP entry is marked as in person | A citizen opens it | The page shows the Dukcapil office address and Dukcapil's hours, not the portal's general hours |
| R6 | No entry matches "paspor" | A citizen searches "paspor" | The page shows "Layanan tidak ditemukan" and the list of services, with no error |
| R7 | 4 entries are published | A citizen opens "Semua layanan" | All 4 services are listed alphabetically, each linking to its page |

## **Detail: Non-functional requirements**

| ID | Category | Requirement | Measurable target |
| :---- | :---- | :---- | :---- |
| NFR1 | Performance | Search returns results quickly | 95% of searches return in under 1 second locally with 50 entries |
| NFR2 | Accessibility | Slice pages work without a mouse and with a screen reader | Lighthouse accessibility score of at least 90 on every slice page; all actions work by keyboard |
| NFR3 | Mobile | Pages work on small phones | No horizontal scrolling and readable text at 360 px width |
| NFR4 | Privacy | The finder collects no personal data | No login and no personal-data forms; v0.5 logs store only search text and time |
| NFR5 | Resilience | The finder works when an official site is down | 100% of service pages load from the finder's own data, with no call to external sites |
| NFR6 | Security | No secrets in the repository | CI secret scan passes on every pull request |

# **Out of Scope**

* Login and user accounts. The slice stores no user data, and Lontara+ already provides accounts.

* Submitting applications, complaints or forms. Citizens are sent to the official system for this.

* Tracking application status. This exists in Lontara+, Dukcapil Cek Progress and Solata'Boss.

* Pulling content automatically from city systems or scraping official sites.

* Rebuilding or replacing Lontara+.

* Chatbot search, other languages and notifications.

* A public deployment after the course. The Vercel project is taken down and the repository is set to private once AFL3 grades are released, as agreed with the course lecturer.

# **Design**

The Figma file is listed in Quick links (shared with the course team only). The slice has six mobile-first frames and one desktop frame:

1. Beranda (Home), with a search box and a link to "Semua layanan".

2. Hasil pencarian (Results), showing matching services (R1).

3. Tidak ditemukan (No result), with the message and the list of services (R6).

4. Halaman layanan pengaduan, showing Lontara+ and SP4N-LAPOR (R2) and account need (R4).

5. Halaman layanan KTP, showing documents with source and check date (R3) and Dukcapil address and hours (R5).

6. Semua layanan (All services), listed alphabetically (R7).

7. Beranda (Desktop), the home page at 1440 px width.

# **Open questions**

| Question | Answer | Date Answered |
| :---- | :---- | :---- |
| Can the slice be a service finder instead of the Auth MVP? | Yes, the course lecturer approved the service finder as the priority | 4 Dec 2026 |
| What replaces the auth-specific GitHub criteria (3 auth PRs, security checklist, tag v1.0-auth-mvp)? | The course lecturer agreed the GitHub criteria follow each team's PRD. We use 3 reviewed slice PRs (search, service page, no-result state), a finder security checklist (input validation, XSS-safe search output, CSRF on the content form, no secrets, all tested), and the tag v0.2-service-finder. | 7 Dec 2026 |
| Is staging allowed as a private preview, or local only? | Public staging on Vercel at makassar-service-finder.vercel.app, deployed from main only. The repository is public because Vercel's free plan only deploys commits from the account owner on private repositories. The course lecturer approved this on condition that the team controls it and takes it down after AFL3 grades are released. | 7 Dec 2026 |
| Which tech stack will the finder use? | Next.js, Neon (Postgres) and Drizzle, deployed on Vercel. Changed from Laravel on 7 Dec 2026 because Vercel does not run PHP natively. | 7 Dec 2026 |
| Does the portal link to OSS anywhere for business permits? | Open. Owner: Keane, to check before v0.3 planning |  |
| Are Dukcapil forms provided after login (E07)? | Not needed for the slice. From v0.3 (R10), where no public form download exists, the service page says the form may be provided inside Dukcapil's system. | 3 Dec 2026 |
| Will the portal's Layanan page link to the finder during the citizen trial (v1.0)? | Open. Owner: the course lecturer, to decide before v1.0 |  |
| Who keeps the content checked after the citizen trial (v1.0)? | Open. Owner: the course lecturer, to decide before v1.0 |  |

# **Reference Links**

* Evidence Memo \- Makassar City Portal, Kelompok 4, observations 26 Nov 2026

* PRD, Jira and GitHub Project Brief, IMT02206502 Agile Software Development

* Pemkot Makassar (2025). Blueprint Lontara+ Pengembangan Super Apps Kota Makassar, Rev3.0, pp. 25, 144, 156\. [https\://makassarkota.go.id/informasi-publik/34](https://makassarkota.go.id/informasi-publik/34)

* Kompas.com (13 Jun 2022). Cara Membuat KTP Elektronik dan Syaratnya. [https\://www\.kompas.com/tren/read/2022/06/13/203000565/cara-membuat-ktp-elektronik-dan-syaratnya](https://www.kompas.com/tren/read/2022/06/13/203000565/cara-membuat-ktp-elektronik-dan-syaratnya)

# **Change log**

| Version | Date | Status | Author | Changes |
| :---- | :---- | :---- | :---- | :---- |
| 0.1 | 1 Dec 2026 | DRAFT | Keane, Rifky | First draft |
| 0.2 | 3 Dec 2026 | DRAFT | Rifky | Added open questions on slice approval, team size, PO role and staging |
| 0.3 | 3 Dec 2026 | DRAFT | Rifky | Shortened for consultation: 21 to 17 requirements, merged overlapping rows, deferred site status (the memo has no timestamped availability evidence; R13 covers degraded conditions) |
| 0.4 | 3 Dec 2026 | DRAFT | Rifky, Keane | Matched Objective wording to the memo, added how citizens reach the finder, added a citizen-facing R3 criterion |
| 0.5 | 3 Dec 2026 | DRAFT | Rifky, Keane | Closed the Dukcapil forms question as a product decision; removed the slice, team-size and PO questions from this draft |
| 0.6 | 4 Dec 2026 | DRAFT | Rifky, Keane | Removed the Bahasa Indonesia assumption after the consultation; renamed public pilot to citizen trial and defined it in Milestones; merged the two month-1 milestones into one, as advised by the course lecturer |
| 0.7 | 6 Dec 2026 | DRAFT | Rifky, Keane | Recorded the tech stack decision; added the proposed replacement for the auth-specific GitHub criteria; moved the staging question to before Sprint 1 planning; restored the slice approval row |
| 1.0 | 7 Dec 2026 | FINAL | Rifky, Keane | Filled Jira Issue keys after the Jira import; added the Figma link and the Design section; recorded the course lecturer's answers on the GitHub criteria and staging; changed the tech stack to Next.js, Neon and Drizzle for Vercel |
| 1.1 | 7 Dec 2026 | FINAL | Rifky, Keane | Recorded the course lecturer’s approval of public staging on Vercel with takedown after AFL3 grades; updated Out of Scope to match; moved the v0.2 release to 11 Dec after the deadline changed. |

