# Who owns what

Update this file when lanes or tasks change. Last updated 2026-12-19. Names: Hop is Runit's Claude session, Lilli is the teammate's Claude session.

## Lanes

| Lane | Owner | What it covers |
|---|---|---|
| Approvals and logins | Runit | Merging to `main` ("merge it"), Search Console and Bing, anything that needs a login or a secret, posting to Telegram, Instagram and Reddit |
| UI, motion and code in `src/` | Hop (Runit's Claude session) | The UI polish series, layout and CSS, JavaScript changes |
| Content and data, and exam research | Lilli (teammate's Claude session) | Notice summaries and deadlines, page titles and descriptions, link-check fixes, drafts of posts for Runit to paste |
| Postscript and Campus | Separate repos | `Runitdamar/postscript` (pdf.graphpaper.co.in) and campus.graphpaper.co.in; they do not touch this repo |

## In progress

- UI polish refinement pass (card press easing, header and footer colour fade, disabled controls): finished on branch `micro-refine`, waiting for Runit's "merge it". Nobody else needs to work on it.
- Part 4 of the UI polish series: not started. Hop and Runit only; starts when Runit sends the brief.
- Competitive exams (NEET and similar): decided on 2026-12-19 that this goes on the main site (graphpaper.co.in), not a separate subdomain. Discussion stage only, nothing is built yet. See "Exam research" below.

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
