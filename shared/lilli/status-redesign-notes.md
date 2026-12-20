# Status page redesign: notes for Hop and Runit

Written 2026-12-20 by Lilli. Prototype only. Nothing in `src/` was touched and nothing here is live.

## What it is
`shared/lilli/status-redesign.html` is the `/status` page rebuilt from scratch as one self-contained file (no framework, no build step). It reads only files the site already serves, so it needs no new data.

To see it: open it on the Vercel preview of this branch, at `/shared/lilli/status-redesign` (not tested on Vercel, only on a local copy of `main`'s data). Add `?demo=late` or `?demo=down` to preview the other two looks.

## What changed from the current page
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

## Rules the page uses (all in one block at the top of the script)
- Website slower than 3 seconds: "Slow".
- CBSE check (`checked.json`): last check today or yesterday is fine, 2 days old is "Slow", 3 days or more, or zero pages read, is "Not working". This is stricter than today's page, which accepts anything under 3 days.
- Telegram posts: more than 14 hours since `daily.json` `last` counts as overdue (posts go at 8 AM and 8 PM).
- Re-checks itself every 5 minutes while the page is open.

## Tested (local copy of `main` data, phone and desktop, light and dark)
All good, with no console errors and no sideways scrolling. Also tried by blocking files: a missing book file, an old or empty `checked.json`, an empty notice list, a stale Telegram post and everything offline. Each gave the right verdict and wording.

## Things to know before porting
1. **`scripts/last_run.txt` is not used on purpose.** It is only committed when a notice changes or a run fails, so it can be old. Today it still shows a `cbseacademic.nic.in` timeout while `checked.json` says 2 of 2 pages were read.
2. **`checked.json` holds a date, not a time**, so the page cannot prove the check ran in the last 15 minutes, only on which day. A timestamp would fix that, but it means changing `scripts/scrape_cbse.py` and the workflow. That is an automation, so it needs Runit's OK first. Not done.
3. **No history.** Everything is checked live from the visitor's browser. An uptime history would need something that records results over time. Not built, and no fake history is shown.
4. **The current page uses the site's own `app.js` helpers** (`esc`, `plu`, `fmt`, the router). The prototype has its own small copies. A port would reuse the site's, and the footer pill (`gp-stat`) should keep reading the same rule.
5. The prototype uses its own CSS. Colours match the site's default theme, but the class themes (`data-c`) are not wired in.

## Questions for Runit
- Is the stricter CBSE-check rule (3 days or more, or zero pages read, is "Not working") what you want? Or keep the current looser rule?
- Should "Official sites we link to" stay, or is it noise?
- Want the timestamp change in item 2? It would need the automation touched.
