# Clean Routine Co. logbook: test scripts

These are the checks I run before each release. They drive the app in a headless Chromium with Playwright and print PASS / FAIL (or a short report). They are plain Node scripts; nothing here is part of the website.

## Setup
1. `cd` into the repo (the folder with `index.html` and `logbook/`) and start a server: `python3 -m http.server 8191`
2. In another terminal: `NODE_PATH=$(npm root -g) node <script>.js` (needs `npm i -g playwright` and `npx playwright install chromium`).
3. Most tests open `http://localhost:8191/logbook/?pv=1&l=<edition>` (demo mode: sign-in is skipped and storage resets on each load). Cloud tests use `SYNCLIB.js`, a stand-in server for the database, so no real account is touched.

## What each one covers
| Script | Checks |
|---|---|
| OVF, R320, TXT2 | No sideways overflow on any screen at phone widths; odd text (long words, Arabic, emoji) |
| T273, PAGES, FR4, SL2 | Today screen, every box page, first-minute flow, timer button |
| HAP2, ZOOM, A11, KB3 | Vibration on taps, zoom locked, accessibility labels, keyboard focus in sheets |
| BACK, BACK2–5, BAK3 | Phone Back button closes the top sheet / goes up one screen, never leaves the app by accident |
| DEFER, DEFER2, QUOTA2, BOOT2, HEAL, CORR4 | Saving (delayed writes), storage full, start-up, repair of damaged saved data |
| BAKRT2, KEYX4 | Backup download / restore, tampered backup files |
| SYNC2 (+ SYNCLIB) | Cloud sync with lost replies, two devices, offline edits |
| AUTH, HINT, UPD, NET, SWOFF | Sign-in on bad connections, update on return, offline use and service worker |
| XSS2c, SHARE2 | Hostile text in saved data and in a partner's shared box |
| BIG, BIG2, HIST, PROG2, LEAK | Three years of data: speed, history paging, odd numbers, memory |
| TIMETABLE | Timetable hours open the right box on Home, at midnight and on daylight-saving days |
| VAULT | Book vault with hundreds of odd books on all four shelves at 320/360/390 px: overflow, injected code, speed |
| BESTS | Progress → Personal bests wording ("1 box", "1 page") and short dates, four data shapes |
| PDFLONG | Month as a PDF with a pasted link, a 3,000-letter word, emoji runs and code-like text: nothing runs off the page |
| PDFNORM | Month as a PDF with ordinary notes: pages are identical before and after a change (run once per build and compare) |
| DAYLIO | Import from Daylio with normal, impossible-date, future-date, hostile, huge, empty, odd-quote and garbage CSV files (set ED= for another logbook) |
| DAYLIO2 | Imported text comes out exactly right and the Journal page for a hostile day shows no injected content |
| REPDET | Rep counter maths: pulls the shipped detector out of logbook/index.html and runs it on simulated phone motion (10 exercise styles, 30/60/100 Hz, g units, flipped sign, walking, picking up, lying still, junk readings, a 30 s hole). Needs REPSIM.js. Set APP= to point at another index.html |
| REPUI | The real Movement box in the browser fed with synthetic devicemotion events: counts, movement bar, hints, learned pace, say the count, next set by itself, backup counter when the new one throws, walking adds nothing |
| REPLAY | Not a pass/fail test. A tool: `node REPLAY.js motion-....json` replays a motion file saved from the app (Count reps with motion, Motion file on, Save motion file) through the shipped detector and prints true vs live vs replay counts per set. The runner skips it |
| GUIDED | Guided sessions (Breathing in three patterns, Wind down, Meditate, Stretch) from start to finish on a fast clock: pause does not count time, the session ends by itself, the circle stays in range, the day is saved, the calm rating is saved. About 3 minutes |
| FINANIM | Finish animation of the live boxes (Movement, Reading, Mind & Focus): goal-time pulse and buzz, no confetti or rays before launch, ring at full size, buzz lands with the check, pulse clears, reduced motion shows everything at once |
| OBJECTIVE | Monthly objective card: set-up sheet and refusals, tap chips and undo, linked daily box and its page line, edit, full screen, completion screen and its one buzz, no replay, month end, new objective, reduced motion at 320 px, demo untouched (needs SYNCLIB) |
| OBJDMG | Objective card and muscle card with damaged saved data (wrong types, empty or null entries, bad months, huge numbers): nothing throws, the Monthly objective tile stays, no NaN or undefined text; plus a backup file restore that keeps the objective, its taps, its history and muscle corrections |
| TTCONS | Timetable consistency: setup pages (Timetable, Vision Board, Vault) have no Add a why, Your usual or Share this box while daily boxes keep them; one vocabulary (Painting with, no box, no brush or chain); the Home card text is not cut off; Monthly objective has its own icon |
| RTCONS | Reading editions use the same Timetable painter as every other edition with the reading card (stats, goal, 4 slots) on top; tapping a slot paints and clears an hour, the goal saves; other editions have no reading card; Settings row, Setup tile and the page all say "N of 24 hours planned" |
| CUTTEXT | Nothing is cut off on the smallest phones: all seven editions at 320px wide on Home, Progress, History, Settings, Timetable, Vision Board and the Setup tiles have no text clipped with "..." and no sideways scroll; tile statuses, the Home hour line and the goal picker wrap instead |
| A11Y | Hand-made controls work without a finger and are named: week strip days are buttons with full date names, tick boxes and the "This week" header are focusable and named (Space/Enter works), the Must/Want/Someday tag and remove-block button have bigger invisible tap areas |
| MUSCLE | Muscle card: exercise-word rules, empty / planned / finished states, light-up timing, edits and saving, week view, finish-screen figure and haptics, no figure on a bare timer, reduced motion at 320 px, other editions, demo untouched (needs SYNCLIB) |
| RUNALL.sh | Runs every script above in turn from a private copy of this folder and writes a summary (the release gate). Takes about 40 minutes. |
| RH1 | A year of reading data (420 days, 14 books) in the Reading editions: Today, Progress, History, Settings at 320/390 px |
| RTILES | Reading Log tiles (Of this book, Pages left, To finish) with no book, a book, live typing and odd page counts |
| RTIMER | Timed reading session: resume after reload, finish screen pages form, book and Pages card agree, second session same day (needs SYNCLIB) |
| LANDPHONE | Landing page first-screen phone at 320/390/820/1180/1440 px, scroll steps: scroll reveal, real screen, mouse mode untouched |
| MONKEY, MONKEY_MODES (args: seed steps dark/assist), ASSIST, CLIP | Random taps and typing for hundreds of steps in five editions (no errors, no blank screen); copy buttons when the phone refuses clipboard access |
| DST, DST2, MID, LSOFF, BK, SET3 | Time-zone and clock changes, midnight, storage blocked, book lookup failures, Settings persist |

Some scripts hard-code the service worker cache name (for example SWOFF expected an older name); update it to the current `CACHE` value in `logbook/sw.js` before trusting a failure there.
