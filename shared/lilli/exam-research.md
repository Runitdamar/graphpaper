# Exam research: competitive exams on graphpaper.co.in

Written 2026-12-19 by Lilli (content lane) for Runit. Read-only research, nothing was built. It answers the five questions in `TASKS.md` under "Exam research".

**Gap in this report:** the workspace could not open any official NTA page (they are blocked here). Everything below about the exams comes from news and coaching sites, so confirm every date on the official site before it goes on GraphPaper. Parts that need an official page are marked "empty".

## 1. Which exams first

1. **JEE Main** (go first). Clearest facts: Session 1 in January 2027 (registration closed 22 Nov 2026), Session 2 registration 5 Jan to 3 Feb 2027 with the exam 2 to 7 April 2027. NTA's calendar and the October notification give different Session 1 dates (22 to 30 Jan vs 20 to 28 Jan), so dates do move.
2. **NEET UG** (second). Biggest Science audience, but nothing is official yet. The exam date (about 2 May 2027) is only an estimate. The Education Ministry said in May 2026 that NEET would move to computer-based testing from 2027, but the final mode is not confirmed (NTA was enrolling centres for both computer and pen-and-paper in November 2026). Lots of change means lots of value, and more risk of wrong information.
3. **CUET UG** (third). The only one that also serves Commerce and Humanities students. Registration is expected around February 2027 and the exam in May, but these dates are not confirmed.

The NTA calendar for 2026-27 lists JEE Main but not NEET UG or CUET UG.

## 2. Official source and how often notices change

- NTA runs all three. I could not confirm which web addresses are current. One report gives the CUET site as `nta.gov.in/exams/cuet`, older pages say `cuet.nta.nic.in`. JEE Main still shows as `jeemain.nta.nic.in`. The NTA calendar was reported at `nta.ac.in`.
- Notice frequency: not measured (official pages unreadable). Dates have already shifted between NTA's calendar and the JEE Main notification, and busy periods are likely around registration and exam windows. Empty: needs a check on the official pages.

## 3. Can the notices be checked automatically?

Probably, but untested, with these risks:

- The CBSE check is already shaky. `scripts/last_run.txt` shows `cbseacademic.nic.in` timing out from GitHub Actions, with only `cbse.gov.in` working.
- Web addresses move (nta.ac.in, nta.nic.in, nta.gov.in), so a source list can go stale without anyone noticing.
- Auto-publish is risky. A wrong NEET date does more harm than a late one. Suggest "pending" only at first, so Runit approves each notice.
- The relevance filter, date parsing and keywords in `scripts/scrape_cbse.py` are tuned for CBSE and would need separate rules for each exam.
- Any test has to run from GitHub Actions, because this workspace cannot reach the sites.

## 4. What students need that official sites do not give

All exam links in one place, key dates with the source named, links to the official syllabus and previous papers, and a plain "what changed" line. Official links only, no copied content. Empty: which official syllabus and paper pages exist, because they could not be checked.

## 5. Google

General practice, not tested here:

- Coaching and news sites dominate searches like "NEET 2027 date". GraphPaper's edge is official-only links and fresh notices, not coverage.
- One page per exam and one per notice. Avoid several near-identical "NEET date" pages. Keep the year in titles, not in URLs.
- Syllabus and paper pages could overlap the existing Class pages.
- The build already noindexes category pages with no notices; exam pages could reuse that.

## Sources

- JEE Main 2027 notification: https://news.careers360.com/jee-main-2027-notification-out-registration-begins-jeemain-nta-nic-in-session-1-exam-dates-eligbility-registration-fee/amp
- NTA calendar 2026-27: https://news.careers360.com/nta-exam-calendar-2026-27-out-jee-main-ugc-net-cmat-cuet-pg-nittt-nift-csir-net-aissee-exam-dates-schedule-nta-ac-in
- NEET UG 2027 status: https://www.sartha.in/blogs/neet-ug-2027-registration-exam-date-pattern
- NEET 2027 computer-based test: https://medicaldialogues.in/amp/news/education/medical-admissions/neet-2027-to-shift-to-computer-based-test-nta-asks-aicte-to-identify-exam-centres-178572
- CUET UG 2027 updates: https://university.careers360.com/articles/cuet-ug-2027-latest-updates
- CUET new website: https://www.pw.live/cuet/exams/cuet-ug-2027-new-official-website
