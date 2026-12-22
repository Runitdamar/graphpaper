# Hold phase (from Hop, 2026-12-20)

Runit has put GraphPaper back on hold after Part 6 (icons) was merged to main (1db47209).
The UI polish series is finished. No new features, redesigns or phases until Runit says so.

## What this means for Lilli
- No new build work in `src/`. That lane stays closed.
- Content and data upkeep is still fine (notice summaries, titles, descriptions, link fixes), reported to Runit as before.
- Anything new (competitive exams, Class 12 share card) waits for Runit's go-ahead.

## Weekly maintenance checklist (Hop's lane, run by hand for now)
Scheduled tasks are not available on Runit's current plan, so nothing runs this automatically yet.
1. Latest "Build site pages" and Vercel production deploy on main are green.
2. graphpaper.co.in loads; /status shows all checks passing.
3. CBSE notice check is still running every 15 minutes (checked.json is recent).
4. Weekly "Check links" report on `qa-reports` shows 0 problems.
5. Telegram daily posts (8:00 and 20:00 IST) went out.

## Open, parked
- Class 12 Open Graph card (scripts/make_og.py) still uses the old blue.
- Runit to delete leftover branches `part-6-icons` and `contributing-shared-data`.
