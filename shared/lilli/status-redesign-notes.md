# Status page redesign: notes for Hop and Runit

Written 2026-12-20 by Lilli. Prototype only. Nothing in `src/` was touched and nothing here is live.

## What it is
The `/status` page rebuilt from scratch as one self-contained file (no framework, no CDN, no build step). It reads only files the site already serves, so it needs no new data. There are two versions:

- **`status-redesign-v2.html` (review this one).** Runit's compact reference layout mixed with my logic. Added 2026-12-20 after Runit shared his own mock-up.
- `status-redesign.html` (v1). My first version: larger cards, graph-paper look. Kept only so the two can be compared on a phone.

To see them: open them on the Vercel preview of this branch, at `/shared/lilli/status-redesign-v2` (not tested on Vercel, only on a local copy of `main`'s data). Add `?demo=late` or `?demo=down` to preview the other two looks.

## v2: what came from where
| From Runit's mock-up | From my v1 |
|---|---|
| Narrow single column, slate palette (it matches the site's Class 12 "storm" theme) | Real checks and the failure rules below |
| Banner with the verdict and a refresh button side by side | A different shape per state (tick, triangle, cross) plus a word, so colour is never the only signal |
| A "last 7 checks" strip under each row | Dark mode |
| Syllabus / Papers / Question bank chips | Three groups: services, automatic updates, external sources |
| External sources list, with `cbseacademic.nic.in` as its own line | "If something looks wrong" help box |
| "Copy status summary" button | Young Serif headings, faint graph-paper grid |
| "Report an issue" and "Telegram alerts" links | Core parts say "Not working", automatic jobs only say "Delayed" |

**Changes I made to the mock-up, and why**
- **Live numbers.** Every value in the mock-up was typed in. Now they are read from the real files, and the copy button builds its text from the real results. Checked against `main`: 114 books and 1,044 chapters, 89 notices, which match the mock-up's figures.
- **"Class 1 to 12" is now "Classes 9 to 12".** The book files hold only Classes 9 to 12 (12 + 21 + 41 + 40 = 114 books, none below Class 9). The current live `/status` page still says "Class 1 to 12", which is out of date.
- **The strips are real, and only this device's.** A site-wide history needs something that records results over time, and we don't have that. So each strip holds this browser's own last 7 checks, stored in the browser, and says so ("Last 7 checks on this device"). It starts empty and fills as the page is opened. Preview mode (`?demo`) never writes to it. It works if storage is blocked.
- **Telegram link.** The mock-up had a placeholder (`t.me/your_channel`). Now it uses the real `https://t.me/graphpaper_updates`.
- **`/study-shelf` link removed.** I could not find that page anywhere in the repo, so I did not link it. The notices line links to `/updates`, which exists.
- **No Tailwind CDN script.** The site has no framework, and the CDN adds an outside dependency and a large script. It is plain CSS instead.
- **Text sizes.** The mock-up used 11 px for some text, which is hard to read on a phone. Smallest text here is 12.5 px.
- **Same words as the site.** "Operational / Delayed / Not working / Checking", as in the footer pill and the current page.

## What changed from the current page (v1 and v2 share this)
| | Current | Redesign |
|---|---|---|
| Layout | One banner, five rows | Verdict card, then three groups, plus a help column on wide screens |
| Groups | None | What you use / What keeps it up to date / Official sites we link to |
| Verdict | Worst row wins | Core parts can make it "not working". Automatic jobs can only make it "updates may be slow", because students can still use the site |
| Signals | Coloured dot | A different shape per state (tick, triangle, cross, dashed ring) plus a word, so colour is never the only signal |
| New checks | | Telegram study posts (from `daily.json`), sitemap and feed |
| CBSE and NCERT sites | Not shown | Listed as "not tested from your browser" with a link, instead of pretending to test them |
| Dark mode | No | Follows the phone's setting |
| Help | One sentence | "If something looks wrong" in three steps |
| History | None | v2 only: each row's last 7 checks on this device |
| Bug reports | None | v2 only: "Copy status summary" |

## Rules the page uses (all in one block at the top of the script)
- Website slower than 3 seconds: "Slow".
- CBSE check (`checked.json`): last check today or yesterday is fine, 2 days old is "Slow", 3 days or more, or zero pages read, is "Not working". This is stricter than today's page, which accepts anything under 3 days.
- Telegram posts: more than 14 hours since `daily.json` `last` counts as overdue (posts go at 8 AM and 8 PM).
- Re-checks itself every 5 minutes while the page is open.

## Tested (local copy of `main` data, phone and desktop, light and dark)
All good, with no console errors and no sideways scrolling. Also tried by blocking files: a missing book file, a missing `papers.json`, an old or empty `checked.json`, an empty notice list, a stale Telegram post and everything offline. Each gave the right verdict and wording. For v2 I also checked that the strips grow over repeat visits, that preview mode writes nothing to them, that the page still works with browser storage blocked, and that the copy button puts the right text on the clipboard.

## Things to know before porting
1. **`scripts/last_run.txt` is not used on purpose.** It is only committed when a notice changes or a run fails, so it can be old. Today it still shows a `cbseacademic.nic.in` timeout while `checked.json` says 2 of 2 pages were read.
2. **`checked.json` holds a date, not a time**, so the page cannot prove the check ran in the last 15 minutes, only on which day. A timestamp would fix that, but it means changing `scripts/scrape_cbse.py` and the workflow. That is an automation, so it needs Runit's OK first. Not done.
3. **No site-wide history.** Everything is checked live from the visitor's browser. A real uptime history would need something that records results over time. Not built. v2's strips show only the visitor's own checks, and are labelled that way.
4. **The current page uses the site's own `app.js` helpers** (`esc`, `plu`, `fmt`, the router). The prototype has its own small copies. A port would reuse the site's, and the footer pill (`gp-stat`) should keep reading the same rule.
5. The prototype uses its own CSS. Colours match the site's default theme, but the class themes (`data-c`) are not wired in.

## Questions for Runit
- Is the stricter CBSE-check rule (3 days or more, or zero pages read, is "Not working") what you want? Or keep the current looser rule?
- Should "Official sites we link to" stay, or is it noise?
- Want the timestamp change in item 2? It would need the automation touched.
- v2 only: are strips of "this device's last 7 checks" useful, or would you rather drop them until there is a real history?
- v2 only: three external links (CBSE, CBSE academic, NCERT) are there because your mock-up had them. Keep all three?
