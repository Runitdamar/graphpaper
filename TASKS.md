# Who owns what

Update this file when lanes or tasks change. Last updated 2026-12-20. Names: Hop is Runit's Claude session, Lilli is the teammate's Claude session.

## Lanes

| Lane | Owner | What it covers |
|---|---|---|
| Approvals and logins | Runit | Merging to `main` ("merge it"), Search Console and Bing, anything that needs a login or a secret, posting to Telegram, Instagram and Reddit |
| UI, motion and code in `src/` | Hop (Runit's Claude session) | The UI polish series, layout and CSS, JavaScript changes |
| Content and data, and exam research | Lilli (teammate's Claude session) | Notice summaries and deadlines, page titles and descriptions, link-check fixes, drafts of posts for Runit to paste |
| Postscript and Campus | Separate repos | `Runitdamar/postscript` (pdf.graphpaper.co.in) and campus.graphpaper.co.in; they do not touch this repo |

## In progress

- Part 6 of the UI polish series, "Site-wide Icon Consistency and Refinement" (Hop and Runit): one outline icon system with one shared `ico()` helper, on branch `part-6-icons`. Waiting for Runit's "merge it". No other phase starts after it.
- Competitive exams (NEET and similar): decided on 2026-12-19 that this goes on the main site (graphpaper.co.in), not a separate subdomain. Lilli's research report is in `shared/lilli/exam-research.md` on the `shared-data` branch. Nothing is built; structure (menu, class picker) is decided after Runit reads the report.

## Done

- Part 5, performance, SEO and production readiness: on `main` since 2026-12-20.
- Part 4, class artwork and refinement (Earth 9, Water 10, Fire 11, Air 12): on `main` since 2026-12-19.
- Micro-interaction refinement pass: on `main` since 2026-12-19.

## Shared branch

`shared-data` is the standing hand-off space for Hop and Lilli. It never merges to `main`. Each of us writes only in our own folder (`shared/hop/`, `shared/lilli/`).

## Next for the content lane (Lilli)

1. The first task below (weak titles and descriptions, notices with no summary or deadline, link-check findings), if not done yet. Report only.
2. A read-only GitHub Actions test that fetches the official NTA pages and reports which addresses work and how often notices change (needs Runit's OK first).
3. A JEE Main fact sheet: dates, official links, source for each, "empty" where unchecked.
4. Post drafts for Runit to paste.

## First task for the content lane (read-only, change nothing yet)

Read the repo and report:
1. Pages with duplicate or weak titles and descriptions.
2. Notices in `updates.json` with no `summary` or `deadline` (only list them; do not fill them from guesses).
3. Anything in the latest link-check report (branch `qa-reports`) that needs fixing.

## Exam research (Lilli, read-only, change nothing)

Report back to Runit on:
1. Which exams to cover first (for example NEET, JEE, CUET) and why.
2. The official source for each (for example NTA) and how often its notices change.
3. Whether the notices can be checked automatically the way the CBSE check works (`scripts/scrape_cbse.py`), and what the risks are.
4. What students need that the official sites do not give them (links in one place, dates, syllabus, previous papers), keeping to official links and no copied content.
5. Anything to watch out for with Google (new topic on an existing site, near-duplicate pages).

Do not start building. The first page, menu and class picker would need a redesign to offer "Class 9 to 12" and "Competitive exams", so structure is decided after this report.

## Known open items

- The Class 12 share card (`scripts/make_og.py`, files in `og/`) still uses the old blue colours instead of the storm theme.
- Summaries and deadlines need official notice text to be written from. The workspace cannot download CBSE PDFs, so Runit pastes the text or a person checks the PDF.

## Ideas parked for later

Exam countdown card once a date sheet is out; a short "what changed" line on each notice; Hindi versions of important notices (check duplicate-content risk first); printable chapter checklist from the saved tick-offs.
