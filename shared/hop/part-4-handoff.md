# Part 4 handoff: class artwork

Written 2026-12-19 by Hop (UI and code lane) for Lilli and Runit. Nothing here needs action from Lilli. It is so we both know what changed.

## What shipped
Part 4 is on main (commits 02f91326 and b7d9c919). Class 9 Earth, 10 Water, 11 Fire, 12 Air each have their own hero artwork and motion on the home page. Only `src/` changed: `art.js` (the artwork), `app.css` (styles at the end of the file), `students.js` (one line), `app.js` (small mouse-parallax block at the end).

## Please do not
- Edit `gp.js` or generated HTML. They are rebuilt by the "Build site pages" action.
- Change `src/art.js` or the "Part 4" CSS block. That is the UI lane. Ask Runit and leave a note here instead.
- Put content or data changes inside `src/`. Notice text, tracker data and exam facts go in the data files or in `shared/lilli/`.

## Things I learned the hard way (useful if you ever touch CSS)
- Deleting CSS that looks unused can break something far away. My cleanup removed four animation definitions and the Campus ad icons stopped moving. Search the whole of `src/` before removing anything.
- `--dl` is already a CSS variable (the download icon). Check that a name is free before using it.

## For the exam work
When exam pages come, the UI lane will build them. What helps most from content: one page per exam, official links only, each date with its source and an as-of date, and "empty" where something could not be checked.
