# Clean Routine Co. release log

Rules: one version per release. Build gradually on a local branch, push only when the version is ready (or for something urgent).
Each release gets: version number, date, plain-words list of what changed, and screenshots of each visible feature.

## 2.3.5 timer top without blur (local, not pushed yet)
- Your phone showed the top of the timer (name, buttons) soft and hazy. Removed every frosted-glass blur in the logbook (bars, buttons, sheets, drawers), hid the large glowing orb that sat behind the timer's top-left, and cleared text shadows and filters on the timer's top and side tabs. The top is now a flat, sharp background. Cache lb-39.
- Left alone on purpose: the blurred preview tiles such as "Total deep work time / In progress", which are blurred to say "not unlocked yet".
- Glass look: bars and buttons keep their tint but lose the frosted effect.

## 2.3.4 iPhone install offer under the demo, lighter intro on phones (local, not pushed yet)
- After a visitor's first tap in the demo, an offer appears under it. On iPhone it says to make a free account and then shows the Safari taps (Share, then Add to Home Screen); on Android and computers it offers an install link. The button opens the existing sign-in and install flow for the logbook being shown. Recorded as "Saw the install offer under the demo".
- Phones (screens under 820px) load a smaller intro video: 263 KB instead of 727 KB (about 64% less; the desktop still gets the full one). Same look, 560 px wide at 16 frames a second.
- Admin journey now names the demo steps in plain words.

## 2.3.3 no blur at the top, service worker restored (local, not pushed yet)
- No blur at the top of the logbook: the top bar and the Repeats/Links/Notes bars are now solid, so nothing scrolls through them and fades, and sheets no longer blur the page behind them. Small pill buttons on the home hero lost their blur too.
- Fix of my own mistake: the "Try it right here" release (6fc09ff) accidentally emptied the logbook's service worker file. Installed apps lost offline use and update handling from that release until this fix. Restored from the last good copy, tested offline, cache lb-38. This should go out together with the blur fix, or on its own as urgent.

## 2.3 landing: "Try it right here"
- Update (2.3.2, local): the box that starts open is random too: Food & Fuel, Movement, Reading, Mind & Focus, Night Wind-down, Journal, Shower & Hygiene, or the logbook's own page (Perfume Vault, Book vault, Clear Days, Income Streams). The same box opens on the phone and the computer; "Show another" picks a new logbook and a new box.
- Update (2.3.1, local): the demo screens are 20% bigger (laptop and phone), and a Movement box is already on today's page on both devices, and its log page is already open, so a tap logs straight away and Finish is one tap away. The intro hint is dismissed so the box sits in view; the "Added" toast is hidden.
- Right after the hero: a phone and a computer side by side, both running the real logbook. No scroll movement, no pinning. Tap anything, fill a box, open the New box sheet, start the timer.
- A random one of the 7 logbooks every time the page loads, the same one on both devices, empty like a brand-new user. "Show another" swaps it without reloading the page. "Get a logbook" jumps to the list.
- Small screens: the phone only (the computer is hidden and never loaded). Dark mode: the section follows the site theme; the demo logbooks stay in their own light look.
- Load order: the two demos start only after the rest of the page (including the Create your own preview) has finished loading, so they never slow it down. Create your own is loaded lazily as before and now finds the logbook file already cached.
- Everything is a throwaway copy: the phone and the computer each have their own storage, no account, no cloud, reset on every load. It never touches a visitor's own logbook, and it no longer overwrites the "last logbook used on this device" memory (found and fixed during testing).
- Not counted as logbook opens. The site only counts which logbook was shown, the first tap on each device, "Show another" and "Get a logbook".
- Logbook side: `?pv=1` works for ready-made editions (demo copy); `&k=ph` / `&k=pc` give each device separate storage; the first-run tour is skipped inside previews. Service worker cache lb-36.
- Replaces the earlier scrolling-phone demo (reverted by hand on GitHub).

## 2.3 first-run tour and deeper data (local, not pushed yet)
**First-run tour (every logbook, shown once, only when nothing has been logged)**
- Five short cards: your day in boxes, timers, repeats, streaks, then "Now you try" where the person taps a real Log button. A sixth card offers Add to Home Screen and opens the illustrated install guide; on desktop it ends at the log. Skip is always there. Add ?tour=1 to a logbook link to replay it.
**Deeper anonymous data (Control panel, Journey tab)**
- Tour funnel: who saw each card, who tapped Log, who saw the home-screen card, who tapped Show me how, where people skipped.
- Which logbook screens people reach, which features they use (timers, reps, repeats, finishing a box), the first log ever, and how many come back on day 1, 3, 7, 14 and 30.
- Same privacy rules as before: step names only, Do Not Track respected, signed-in people also appear in the person list.

## 2.2 person-by-person tracking (local, not pushed yet)
- Signed-in people only: the site and logbooks now record each person's steps (pages viewed, logbook opened, button pressed, "logged something", at most once every 3 minutes). Times and step names only, never what they write. Kept 180 days. Skipped when the browser says Do Not Track, and for staff.
- Control panel, Journey tab: new "People, one by one" list. Who used it most recently, actions and logs this week, and each person's latest 15 actions when you open them.
- **Needs before push:** a line on the privacy page that signed-in activity is recorded this way (draft sent in chat; a lawyer should look at it).

## 2.1.1 fixes (local, not pushed yet)
- Left menu when minimised: logbooks show as coloured dots with a small badge for "not logged today", one light/dark icon, no wrapped email, even spacing.
- Timer: the + and - buttons in the rep counter are rounded squares, no longer ovals. The top bar no longer has the "Today 0 / 60 min" text running over the logbook name, and its buttons stay whole and sharp. Dark overlays behind the workout and link sheets no longer blur the screen.
- Repeat / link pages: fit the phone width (the date field was pushing the page wider than the screen), and the header stays sharp.
- Round buttons stay round everywhere: the - / + steppers in Today's workout (and about 60 other small round buttons) were being stretched into ovals by the global 44px minimum height.
- Daily goal is gone from the timer settings, the timer header, and the goal bar.
- Control panel Switches: new "Waiting for update" (shows a calm note on the site and every logbook) and "Error reports" (stops error reports being saved). Both are enforced and logged.

## 2.1 hidden update: journey and landing (local, not pushed yet)
**Journey tracker (anonymous, off with Do Not Track / Global Privacy Control)**
- Follows one visit from arriving on the site to adding a logbook to the home screen: page views, button presses, which logbook was opened, sign-up, the install step, installed. A random per-visit code, never kept after the tab closes; no name, email, IP or anything typed in a logbook.
- Install is counted only when the phone really installs (iPhone cannot say, so home-screen opens are counted separately).
- From the home screen the logbook only reports "someone logged in logbook X" (one count, at most one every 3 minutes).
**Admin: new Journey tab (first)**
- Arrived, install rate, still using (today / 7 / 30 days), most recent log.
- Path to the home screen with the biggest drop, what installers all did (the steps to cut), install rate per step, where people stop, common first moves, by device / system / link tag, use per logbook. Long lists scroll.
- Growth, Audience re-grouped: install and device data moved to Audience.
**Landing page**
- First screen now says what you get instead of colour picking and the slogan; price shown next to sign-up. Whole page at 80% on desktop like the app.
**Library**
- Logs and cards scroll inside their own box so 100 logs do not fill the screen.
**Needs your yes before push:** privacy page wording for the tracker, and the price line (billing is still off).

## 2.0.1 follow-up fixes (local, not pushed yet)
**Site**
- Main screen now sits at 80% scale on desktop once you are signed in (the logbooks stay at their own size).
- The global chat message has a close button.

**Timer and boxes**
- Reading: tapping Single / Pomodoro no longer flips Paper book / On screen. Mode switching works with an ambient scene chosen.
- Values that only the finished timer can fill are blurred and say "In progress" while a timer runs, in the box and in the timer's drawer: Reading (Time spent, Reading progress, Pages read today), Workout (Duration, plus Exercise log with the rep counter), Mind & Focus (the timed block's hours and Total deep work), and the time field of custom boxes. They clear when you finish.
- The start panel no longer stays on the page while a timer is running.
- Time locks and "In progress" now also work on custom boxes whose field has an icon.
- Set-time blocks no longer show a daily goal (no "Today 0 / 60 min", no goal bar; the finish screen shows the set time instead).
- Finish animation plays every time, even if the screen repaints while it plays.
- Focus timer settings card re-laid out so nothing overlaps on phones.
- Mind & Focus hour cells are wider so values like 0.02 are no longer cut off.

**Focus tools**
- Sketch pen now draws exactly under your finger (it was offset on desktop zoom). The tools card is bigger.
- Focus library groups what you saved by day and by session as cards.
- Short instruction notes in the timer (rep counter, parking, list, guided) show once per logbook and never again after "Got it". The page note is shared across boxes.

**Rep counter, rebuilt**
- Plan-based: it starts from today's exercise rows (or your last plan), with sets and reps for each move, a rest time and an optional tick.
- After each set tap Next. It shows what is coming up ("Push-ups set 2 of 3, 10 reps") and how many reps are left in the current set. Rest screen has Start set now and Skip move.
- Finished sets are written back to the Movement rows (sets, reps, done).

**Cleanup**
- Removed unused timer styles; service-worker cache bumped to lb-29.

## 2.0 "Commitment" (released 2026-12-07, pushed to main as 0ec2979; includes 1.13.2)
Everything is behind one switch: Settings > Focus timer (beta), off by default. Nothing changes for anyone who leaves it off.

**Timed boxes**
- Each box can be Off, Optional or Required for the timer (Customize a box > Timed box). Mind & Focus is Required by default, the rest are Optional. Required means the time can only be added by the timer. "I forgot" lets you add it by hand, with no points
- Pomodoro inside the same timer: custom focus, break and rounds (25 / 5 x 4 is the standard). A soft break screen with a slow breathing orb, skip a round or a break early, a long break after four rounds, total time kept in the corner
- Water reminder: a small pop-up and a soft ding every 20, 30, 45 or 60 minutes (or off), and at the start of every Pomodoro break. Switched off during guided sessions
- Clean rate: the share of blocks you finished unbroken (last 14 days) and make-up time owed for broken blocks, shown on the finish screen and the Business sprint card. Optional forfeit in your own words (Settings), shown when a block is voided. No points-based penalty

**Focus tools** (a Tools tab on the left edge of the timer)
- A floating, movable panel with Parking lot, Sketch, Scratch and List. Nothing goes into your log. Scratch notes delete themselves after 7 days unless you keep them. Everything you use is kept in Settings > Focus library (thoughts, sketches with Save image, notes, lists)

**Ambience** (a waves button on the timer screen)
- Five scenes with sound and a slowly moving picture: Rainy night, Fireplace, Forest morning, Snow cabin, Ocean. Five calm visuals: Lava lamp, Ink in water, Ripples, Aurora, Soft gradient. Eight sounds made on the phone itself (rain, ocean, wind, fire, birds and breeze, cabin, pink noise, brown noise), nothing downloaded. Recorded fire and cafe sounds come later
- Volume, a warm light slider, Dim mode (screen stays on, almost black, tap to peek), a sleep timer for the sound, a scene picked by the time of day, and "Match my style" to lay a scene over Light, Dark or Glass
- A short "Why this can help" note with honest, modest science (nature sounds, pink and brown noise, calm moving water, warm light) and a clear "not medical advice"

**Reading**
- Paper book mode (the default): put the phone down, the clock keeps counting, no away rule. On screen mode keeps the away rule. Pick a scene to start with
- At the end it asks which pages you read: fills page from, page to and pages today, and shows pages an hour

**Business sprints** (Hustler: on the Business path page)
- Seven kinds (Freelancer, Founder, Sales, Creator, Shop owner, Local service, Trader), each with its own objective sentence and three counters. A weekly goal and a daily target worked out from it: starting estimates, switching to your own rates after 10 sprints
- Lead cards (swipe right for replied, left for no answer, up for booked), until-a-time deadline mode, an optional Starting ritual (objective, top three, one breath) and Closing ritual (wins, leftovers, tomorrow's top three, weekly check), best hour finder. Not built yet: call mode with talk ratio

**Movement: rep counter**
- "Count reps with motion": the phone's motion sensors count reps. Sets, a rest countdown with the next movement, + and - to fix a count, Pocket mode (dark screen, hold to unlock). Writes sets and reps into your exercise list and fills Duration. The sheet says plainly that counts are estimates and push-ups are the hardest

**Guided sessions** (a new box you add from Suggested boxes)
- Meditate, Wind down (breathing, body scan, quiet), Breathing (box, 4-7-8, coherent, 4-6) and Stretch (12 moves). Orb pacer with tones, optional soundscape, calm rated before and after. Voice guidance comes later

**Link and repeat setup (website and logbook)**
- Every step on the website now has an exit button, and the last screen has a Done button. The top bar stays visible under the site bar and the board scrolls to its top on each step. The empty "This week" list is gone until you have a repeat
- Link to another box only appears when another box has a field of the same kind, and the field list only shows kinds that every chosen box shares
- Field names, box names and field type boxes are highlighted so they are easy to find (website editor and in-app Customize box)
- Fixed: a build step had overwritten the weekly recap, light haptics and the "one account per copy" guard in the logbook; restored

**Also in this release (earlier 1.14 work)**
- New: a focus Timer, off by default. Turn it on in Settings > Focus timer (beta). Every box page then has a Timer bar (today only)
- The timer is a full-screen landscape view: a big clock and the box name, wearing the logbook's own look (its colours, its font, light or dark, and its own mark and name in the corner, not Clean Routine's). The timer and the finish screen follow the logbook's three styles: Light, Dark and Glass (frosted buttons and a colour mesh behind the clock). The small style button on the clock screen cycles them, same as in Settings. The screen is kept awake. It works in portrait too
- A "Fields" tab on the right edge pulls out the box's own fields, so you can log while you focus. Boxes that have no editable fields tell you to Minimize and use the normal page; Minimize turns the timer into a small floating pill
- Countdown to a target (15, 25, 45, 60, 90 or no target). After the target it keeps counting as "Past your target" until you tap Done; a chime and a buzz mark the target. No target = stopwatch. Pause and Resume are there
- Bold clock number, the logbook's own logo and name big at the top-left, and slow moving parts behind the clock: drifting glows, two slowly turning rings and rising specks (they pause when you are away or paused, and stop with Reduce motion)
- Mind & Focus: the logbook's own Deep work sessions rows and Total deep work card stay exactly as they were. The timer sits inside the same Deep work sessions card, under the rows (a line separates them): pick Morning, Afternoon, Evening or Night (the time of day is pre-picked), type what you are working on, set minutes (or tap 45, 60, 90, 2h, 3h) and press Start. When the block ends the hours go into that block's hr field, what you worked on goes into its text field, and Total deep work adds up by itself (2 h block = total +2). More blocks in the same slot add together. A voided block writes nothing
- Workout (a Time it line inside the Duration card) uses the Type you set, then fills Type and Duration (adds up if you train twice). Reading (Time it line inside Time spent) fills Time spent (adds up across sessions). Other boxes with a number field in min or h are filled the same way; boxes without one are just marked done
- The pull-out Fields tab shows the same box fields (for deep work, the logbook's own rows), in the logbook's own colours. The clock screen is calmer: logo, big clock, Pause/Done, a tiny look button and a thin goal line along the bottom
- When you finish, the minutes (or hours) are added into the box's first time field (unit min or h) and the box counts as done for the day. If the box has no time field it is still marked done. Under a minute is not recorded
- Leaving the app (phone locked, other app) pauses the clock and records the time away. Back within 1 minute: fine, carries on. More than 1 minute: the block is voided, kept in history as broken, no streak credit, no points. No points are ever taken away
- Points: 1 per clean minute, plus 10 for finishing at or after the target. A daily goal bar (30, 60, 90 or 120 minutes, set in Settings) and today/week totals show on the timer and on the box page
- Sleep boxes (name contains "sleep"): Going to sleep / Woke up, counts up, no away rule, writes hours into the box
- If the page is closed or reloaded while timing, the timer picks up where it was; a gap of over 1 minute voids it
- Saved on each day's box as page.tm (start, end, seconds, target, away, ok, points). Cache version lb-27
- Finish screen, Strava style: the ring draws itself, the check pops, a small confetti burst, then time, points, today and % of daily goal count up. Only for real, clean blocks (voided or very short blocks get no celebration). Close fades in last. Calm under Reduce motion
- The timer controls (time-of-day chips, what box, minutes box, minute chips, Start) are fully round with the logbook's light outline
- Smoother and steadier, especially on a phone: panels open and close in place with a short slide instead of being rebuilt, nothing above them moves, the inputs are 16px so the phone does not zoom, no pull-to-refresh or bounce behind the timer, no tap delay, no accidental text selection, the pill sits clear of the tab bar.
- Fixed in testing: on a phone, tapping the Fields tab with a finger did nothing (the app's global press effect moved the tab out from under the finger). The tab is now fixed in place, with a real-touch test
- New tests: tm.js (31 checks, fake clock), tm2.js (22 checks, phone size), tm3.js (shapes, outlines, minimize and pill, three styles, finish screen, no sideways scroll)

## 1.13.3 (released 2026-12-06, pushed by hand to main)
- Fixed: on the website, tapping a choice in Create your own made the list open and close at once. Every click was matching the page's own look setting. Now only buttons count. Also applied to the build source

## 1.13.2 (not released yet, waiting for "push it": local branch 1.13.2)
- Fixed: the QR code became an unscannable block of noise for big personalized logbooks. Cause: the short link the QR uses was refused by the database for designs over 8000 characters, so the site fell back to the very long address. The limit is now 40000 (database change already applied: backend/edition_limit.sql)
- If a link is ever still too long for a QR (over 900 characters), the install card now says so and points to Copy link, instead of showing noise
- New test: qr.js

## 1.13.1 (released 2026-12-04)
- Fixed: the "ready to ship" card (shown after you create or install a logbook on the website) was broken since 1.5.4. A block of Glass CSS had been pasted into the middle of its HTML, so the card lost its title and link text and showed everything squeezed into one column. It is now two proper columns again (title, boxes, link and buttons on the left; QR and phone steps on the right)
- Removed the .wrangler test folder that was committed by mistake in 1.12.1; added a .gitignore
- New test: pkcard.js checks the card layout
- Checked: the same card, the pack animation and the live screens behave identically when served the Cloudflare way (wrangler local) and the GitHub way

## 1.13 (released 2026-12-04)
- Website Dashboard: each logbook is now a big card (name, a large streak number, the 7 days of the week as circles with today ringed, "x of 7 days this week" and a big Log today button) instead of a thin row. Cards fill the width and the page uses more of a large screen (up to 1500px)
- Not-synced-yet logbooks use the same card shape, with the message kept short
- Phone: one card per row, same content, smaller padding
- Same look in light, dark and Glass; the Logbooks tab list and the numbers/recent activity below are unchanged

## 1.12.1 (released 2026-12-04)
- Hosting only, nothing changes in the apps: a small Cloudflare Worker (worker.js) answers "Range" requests for the two intro videos, so they keep playing in Safari after the move. Tested locally with wrangler: partial requests return 206, bad ranges 416, everything else is plain static files
- Push this before connecting the repo to Cloudflare

## 1.12 (released 2026-12-03)
- Behind the scenes only, nothing looks different: removed 16 old functions nothing used any more (about 7 KB), so the logbook carries a little less weight
- Added the files for hosting on Cloudflare (wrangler.jsonc, _headers, .assetsignore). They do nothing on GitHub Pages; the move itself (DNS) is a separate step
- Database: the small handoff_fail table now has a primary key (applied in Supabase, SQL kept in backend/handoff_fail_pk.sql)
- Not done on purpose: removing unused CSS (about 12 KB, risky because some class names are built by code) and minifying (the committed file stays readable for future builds)

## 1.11.5 (released 2026-12-03)
- Glass look: removed the two screen effects (a blended grain layer and a fixed background) that made boxes and rating numbers flash and vanish on some computers and phones. Glass looks the same, but now paints steadily

## 1.11.4 (released 2026-12-03)
- Ratings (1 to 5, 1 to 10) now stick: a tap that fires twice by accident is ignored, and if anything switches a rating back a moment after you tapped it, your tap is put back

## 1.11.3 (released 2026-12-03, shipped with 1.11.4)
- Removed the "Fill from yesterday" button on Today. "Same as last time?" (the repeat chips) stays as the one way to repeat a box

## 1.11.2 (released 2026-12-03)
- Rating rows: if a browser ever fails to paint the number boxes, the app now paints them itself, so picked numbers always show
- Sharing: your partner's page is now a real page of the app (same top bar, side menu, week strip and calendar as the rest), with swipe left/right to change day
- Shared cards use the same card, rating and number styles as your own box pages

## 1.11.1 (released 2026-12-02)
- Book cover now shows in the cover slot of the Reading page (the book picker), and is looked up automatically when missing; the Today tile icon is left as it was
- Rating rows (1 to 5, 1 to 10): bigger, bolder numbers, clear filled state in every look
- Start a side quest lives in Setup and more and in Settings only (the dashed button on Today is gone)
- Sharing: your partner now opens a proper page: the shared box laid out like your own box page (cards, rating rows, numbers), read-only, with a week strip and calendar to pick any of the last 30 days

## 1.11 (released 2026-12-02)
- Start a side quest now lives inside "Setup and more" on Today and in Settings, so you can always find it
- Rating numbers (Energy, Soreness, Sleep quality and the like) can no longer vanish when ticked: the app checks the text against its background and fixes unreadable pairs
- The book you are reading now shows its cover on the Reading tile on Today

## 1.10 (released 2026-12-02)
- Rest day with a reason: sick, travelling, planned rest, really busy, something else. Up to 4 protected rest days a month keep the streak. The automatic free freeze each month still works.
- Progress starts with "Your week, in words" and plain insight cards (best and quietest weekday, a box that pulls your day along, quiet boxes, time of day, 4 weeks against the 4 before). Graph is under "See the numbers".
- Box types now speak: minutes, money, percent, numbers, ratings, yes/no and choice fields each get a plain sentence on Progress (for example "3h 20m of reading this week, up from 2h"), for custom boxes and ready-made ones.
- Checked every logbook (4 editions) on phone and desktop for errors and sideways scrolling: clean.
- Your usual: after 10 logged days a box offers your most common entries with "Use it".
- A quiet "why" per box. Shows on Today only after 3 or more missed days.
- Side quests: 7 to 30 days, 8 presets or your own, a daily check and a finish screen.
- Partner sharing (Locket style): share a whole box or chosen fields with one person using an invite code. They see when you finish, your streak and the fields you chose. New table logbook_shares and 6 functions on the database (backend/shares.sql), applied 2026-12-01. Needs Steady for both once payments are switched on.
- Privacy page: added a short "Sharing with a partner" section.
- Hardening: ended quests, undone rest days and removed whys now stay removed after sync; sharing retries back off when the server says no; stale or expired invite codes clean themselves up and can be renewed; the internal share_ok function is no longer callable by signed-in users.
- Service worker cache lb-19.

## 1.9 (released 2026-12-01)
- Today on a big screen: taller boxes and better use of the space, reminder and setup rows line up.
- Looking at another day: the Today button floats above the week row instead of squeezing the days (phone and desktop).
- Settings (Glass): the Look card no longer shows a doubled edge.
- Removed the "Copy yesterday's entry" button (Repeats replaces it).
- iPhone: logging gives a small tap using the iPhone's switch feedback (iPhones do not allow normal vibration for web apps). Android keeps normal vibration.
- Service worker cache lb-18.

## 1.8 (released 2026-12-01)
- Logbooks feel more like an installed app: pinch zoom and double-tap zoom off, no stretchy bounce at the top and bottom, a small press-in feel on buttons, buttons and menus no longer get selected by accident (your own text can still be copied).
- Service worker cache lb-17.

## 1.7.2 (not released yet, waiting for "push it")
- The website's What's new page now says Version 1.7 and lists the 1.6 and 1.7 changes (it was still stuck on 1.5).

## 1.7 (released 2026-11-30)
- Sync no longer gets stuck on "Syncing...". If the network hangs, the request now gives up after 25 seconds, shows "Could not sync right now. It will try again." and retries by itself. Before, one stalled request could freeze sync until you closed the app.
- Checked the rest of the app for leftovers: no unused code or files worth removing (the unused icon files are kept for the future store apps).
- Service worker cache lb-16.

## 1.6 (released 2026-11-30)
- Desktop: Today now fills the whole width to the right edge instead of a narrow column with empty space.
- Desktop: the left menu stays on every page, including box pages, so they no longer look like a phone screen.
- With a mouse the hints say "Click" and "right-click" instead of "Tap" and "press and hold".
- Touch laptops are no longer mistaken for phones by the "install the app" prompt (only real phones/tablets with a touch-first screen count).
- Desktop: the date card is rearranged. Date and quote on the left, day streak / logged / today as three tiles on the right, no more empty space. Phone unchanged.
- Service worker cache lb-15.

## 1.5.4 (released 2026-11-30)
- Glass look redone to be quieter and richer: soft light tinted by each logbook's own colour instead of rainbow colours, a fine film grain, frosted cards with a hairline bright edge and soft depth, a calmer floating tab bar. Light and dark, site and logbooks.
- Service worker cache lb-14.

## 1.5.3 (released 2026-11-30)
- Today: the streak keeper box is gone. Day streak, days logged and today's count now sit inside the date card as one quiet line (tap it to open Progress).
- The small "what's scheduled now" box is tucked away: the now card shows only the quote when nothing is scheduled, and the timetable strip lives under "Setup and more". When something is scheduled, the full card still shows.
- Service worker cache lb-13.

## 1.5.2 (released 2026-11-30)
- Scroll bars are hidden everywhere (site and all logbooks). Scrolling still works, the design just stays continuous.
- Service worker cache lb-12.

## 1.5.1 (released 2026-11-30)
- Today: the "now" card with the quote (and "nothing scheduled") is back at the very top, right under the week strip, never folded away. The timetable strip is back in view under your boxes.
- Glass look now really looks like glass: coloured light behind frosted cards, also on iPhone. Light and dark both.
- Service worker cache lb-11.

## 1.5 (released 2026-11-30)
- New Glass look: Light, Dark or Glass. The sun/moon button cycles all three, on the website and in all four logbooks. Glass is frosted and see-through and follows the phone's light/dark setting.
- Logbooks: Today shows your boxes first (schedule and setup folded), floating tab bar with labels, Monthly is now Progress and holds Look back, Month as a PDF and Search your days. Settings regrouped with a Light/Dark/Glass picker, Vibration and Sound switches, and folded Your data and Legal and help. Search palette (magnifier or Ctrl+K).
- Website: grouped left menu (Today, Logbooks, Account, Admin), shrinks to icons, search on Ctrl+K or /, phone bar Dashboard/Logbooks/Search/Account. New calm Dashboard: logbook list, three big boxes, recent activity, less-used things folded. Other pages unchanged.
- Soft tap feedback: vibration on by default, sound off.
- What's new (site and standalone page) updated. Service worker cache lb-10.
- Includes the unpushed What's new "Updates since 1.4" commit.

## 1.4.7 (released 2026-11-29)
- Book vault fix: the Add a book sheet in the Book vault (genre, then book, then pages) now fills the pages by itself when you pick a listed book, and no longer asks for them. Only books you type yourself (not in the list) still ask for pages. The author is saved too.
- The vault's own book list (68 books) now also includes the big list from 1.4.6, so about 240 books to browse by genre.
- Products: when no picture of the actual product is found, the brand's logo is used instead (looked up from the brand name). If the logo is not found either, you still get the coloured brand tile. Logos are guessed from the brand name, so some brands will not match. This could only be tested with a stand-in here, so try it on a phone.
- The logbook may now load images from gstatic.com (the logo source).

## 1.4.6 (released 2026-11-29)
- Book list: about 240 major books (self-help, business, money, philosophy, classics, fiction, sci-fi, fantasy, thrillers, science, history, biographies, plus some Vietnamese and Japanese titles). Typing a title in the Add a book box shows matches; tapping one fills the author and the number of pages.
- Pages are only asked for when the book is not in the list. For list books the pages box is hidden and a line says "N pages, from the list" with a "Not this edition" button to type your own. Page counts are typical-edition numbers, so they can differ a little from your copy.
- Products: if you type or change the name or brand by hand, the picture is looked up again for the new name. Removing a picture stops it searching again.
- Fixed: renaming a synced logbook in Manage logbooks now shows the new name straight away (it used to need a reload).

## 1.4.2 to 1.4.5 (released 2026-11-29, small follow-ups)
- 1.4.2: covers and product pictures fall back to the direct link when the small copy cannot be made; better search picks.
- 1.4.3: What's new opens inside the website with the sidebar kept, like every other page.
- 1.4.4: book covers come from Google Books first, then Open Library; lookups are queued and retried after a couple of minutes if the service is slow or unreachable.
- 1.4.5: product pictures are found automatically (Open Beauty Facts) with retry; no need to tap Find picture.

## 1.4.1 (released 2026-11-29)
- Removed "Today's one thing" (the line on the home screen and its Settings row).
- Pictures in the vaults. Book vault: each book shows its real cover (found once from the title when you are online, then kept on your phone; a coloured initials tile until then). Products & Perfume Vault: each product shows a picture. Open a card to add your own photo (best for the real bottle) or tap "Find picture" to look it up on Open Beauty Facts; with no picture it shows a coloured tile with the brand name. Pictures are saved small and sync with the logbook.
- The logbook may now connect to world.openbeautyfacts.org and openlibrary.org (and load images from them) for these lookups. The Open Beauty Facts lookup could only be tested with a stand-in here, so try it once on a real phone.
- Buttons are less oval everywhere: the logbooks (Back, date, chips, Customize, Finish, share and tools buttons) and the website (buttons, tabs, chips, links) now use softly rounded corners. Icon circles and thin progress bars stay round.

## 1.4 (released 2026-11-28)
Screenshots: releases/1.4. Sample PDF of a month: releases/1.4/month.pdf.

**Every logbook**
- Look back: a weekly page (Monday to Sunday) with last week and this week, which days you logged, boxes done, your streak, your best day and a few lines from your own notes. Open it from the clock icon on the home screen or from Settings. The Sunday/Monday recap card now opens it. Screen: 02.
- Share card: turns your week into a picture, story (1080x1920) or square, light or dark, with your logbook name, your Clear Days / streak / days logged and nothing you wrote. Save image or Share. Screen: 03.
- Streak freeze: one automatic freeze a month covers a single missed day, for every streak. A small "Streak freeze used" note says so once. Screen: 01.
- Welcome back: after three or more days away you get one short, kind screen (shown once).
- Search and #tags: small magnifier on the home screen; any #word in your notes becomes a tag you can tap. Screen: 04.
- A tiny line on the home screen only when sync needs attention (offline, waiting or an error). Settings keeps the full sync status.
- Two phones, one box: if the very same box was changed on two phones since the last sync you get a card with both versions (keep this, use the other, keep both). Everything else still merges quietly. Screen: 06.
- Month as a PDF (Settings): summary page plus every day you wrote. Sample: month.pdf.
- Import from Daylio (Settings): pick a Daylio CSV, see how many days it found, import into the Journal. Only fills empty days and boxes. Columns are matched by name (full_date or date, mood, activities, note_title, note); not yet tried on a real Daylio file.
- First-time tips: a small dismissible card once per page, and "Show tips again" in Settings.
- Dark mode pass: scanned every page of all four editions; the only low-contrast item was the "Save note" button, now fixed.

**Editions**
- Clear Days: "Why I started" and trigger notes (date, note, #tags). Screen: 09.
- Hustler: optional "Money made today" on the Daily Dashboard, and this week against last week on Look back. Screens: 07, 08.
- Reading: "Find this book" in Add a book fills author and page count and keeps the cover on your phone. Only when online, using Open Library. Screen: 10.

**Website**
- Manage logbooks: Rename (website and dashboard only), Archive (collapsed Archived list, Restore) and Download everything (one ZIP, one backup file per logbook). Rename and archive sync between your devices.
- What's new: a public page (cleanroutineco.app/whatsnew) with one card and picture per feature, linked from the menu and footer. A small red "New" dot shows in the menu until you open it.

**Behind the scenes**
- No database changes. The logbook page now allows connections to openlibrary.org (and its cover images) for the book lookup.
- Tests: new f4a, f4c, f4d, f4e suites; manage test extended; all earlier suites pass.

## 1.2.1 (released 2026-11-27)
Screenshots: releases/1.2.1.
- Manage logbooks is calmer and has fewer buttons: one dark Open button and a plain Delete (or Remove, Erase now) link on each row. No more coloured tags. Status is one quiet line: Synced 1 h ago, 7 days. Download a copy lives inside the delete box, where you need it.
- Fixed a stray grey default button on "Remove stream" in Hustler's Income Streams (it now matches the page).
- "1 days ago" now reads "1 day ago".
- Cleanup: old backups and one-off scripts moved out of the build folder (kept in an archive, nothing deleted). The built site is byte-for-byte the same as before the cleanup.
- Update log with pictures, a 45-second video script and a demo kit (stills, three screen recordings, demo data, re-make script): update-1.3-kit.

## 1.3 (released 2026-11-27)
Screenshots: releases/1.3/01 to 11.

**Hustler's, put back the way it was**
- Daily Dashboard is back with its full form: mood check-in, three objectives, day rating 1-10, win of the day, carry into tomorrow and notes. Screen: 01.
- Income Streams is back as its own page (money by stream, month by month, with status per stream). Screen: 02.
- Business lane is back as a step and a page: pick Trading, Social Media, Career and so on, or "Create your own business log". Screen: 03.
- Bucket List keeps its Must / Want / Someday tags. Screen: 04.
- New Hustler copies get Daily Dashboard and Business lane added once. Nothing already logged is touched.

**Reading editions**
- The in-depth reading box is back: your book, why you picked it, chapter, pages read today, time spent, mood before and after, what you took from today, a question, a passage worth keeping, chapter notes and new words. On top: percent finished, pages left, an estimate of the finish date at your recent pace, and your reading streak. Screen: 05.

**Sober editions: "Milestone vault" is now "Clear Days" and is a real dashboard**
- Big day count, weeks and the start date, days to your next milestone, a check-in (I stayed sober today / I slipped), money kept per day with a running total, craving and mood 1-5 with 7-day bars. A slip saves the run and starts again, nothing is deleted. Screen: 06.

**Website**
- The collapsible packs box no longer overlaps or jumps when you scroll the page. Screen: 07.
- Manage logbooks (new page in the menu and a button on Account): every logbook saved in your account with its status (Synced, last synced, from which device, days logged, size), the ones that exist only on this device marked "Not synced", and the Trash. Screen: 08.
- Delete: it asks first and offers "Download a copy first" (a backup file you can import into any logbook). Then it goes to the Trash and disappears from your account on all devices. Screen: 09.
- Trash: each logbook shows how many days are left (30). Restore brings it back; Delete now erases it early; Download a copy is always there. After 30 days it is erased for good, and expired ones can no longer be restored. Screen: 10.
- A logbook that exists only on this device can be removed from there too. It cannot go to the Trash (nothing is saved in the cloud), so the dialog says so and offers the download first.

**In the logbook**
- If a logbook is deleted from the website or another device, this phone is told on its next sync: sync switches off, nothing is uploaded again, and nothing is removed until you choose Download a copy, Keep it on this phone or Remove from this phone. Screen: 11.
- Settings > "Delete cloud copy" now moves the cloud copy to the Trash for 30 days instead of erasing it, and says so.

**Two accounts on one device**
- Fixed data repeating across accounts on the same device: the website kept your list of custom logbooks in one shared slot, so a second account saw it and even uploaded it to its own cloud. The list now belongs to the account: another account starts clean, signing out clears it, and an old list from before this update goes to the first account that signs in (nothing is lost). The logbooks' own data was already separated per account in 1.2.

**Behind the scenes (already applied to the live database, additive only)**
- New private table logbook_trash and four small functions (move to trash, restore, erase now, clear my expired trash). Your synced data is untouched. Restoring respects the Steady sync gate once it is switched on. The existing tidy_old_rows routine also clears expired trash.

## 1.2 (released 2026-11-26)
Screenshots: releases/1.2/fx-1 to fx-11.

**Links, repeats and notes (rebuilt from scratch, purpose: less manual typing)**
- One place to manage them: Settings > "Links, repeats and notes". Nothing to set up on the box pages themselves any more.
- Guided setup: choose a box, choose Repeat or Link, (choose the other boxes if linking), choose the field, (choose the days if repeating), done. A small finish animation plays. Screens: fx-2 to fx-7.
- Repeat: fills the same value in the same box on the days you pick (for example every Tuesday: Session type Strength). Pick weekdays and, if you want, a last day. It never overwrites something you already wrote, and if you clear it, it does not come back that day. Fields that already carry over by themselves (reading pages, yesterday to today on the dashboard) are left out on purpose.
- Link: type something once and it appears in the other box too (2 to 4 boxes, mostly 2). Only fields of the same kind can be linked (text with text, a 1-5 rating with a 1-5 rating, a number with a number, yes/no with yes/no, a choice with the same choices). Changes go both ways, and a value you wrote yourself is never replaced by the other side's.
- Notes: leave yourself a note in any box on any day (past, today or future). It appears in that box on that day.
- Colours: a repeat uses its box's colour (same colours as the timetable), a link shows the colours of the boxes it joins.
- Overview in Settings: a coloured week view, plus lists of repeats, links and notes with Pause and Remove. Screen: fx-8.
- Inside each box only: a small popup says what was filled in for you ("Repeat Session type: Strength", "Link from Journal ..."), or shows your note for that day. Dismiss it and it stays dismissed. Screen: fx-9.
- At the end of each box: a collapsed "Linking, repeats and notes" section lists everything that filled in here, shows your notes as little taped note cards, and lets you leave a new note for any day. Screen: fx-10.
- Filled-in values do not count as done. You still tap Finish.
- Removed: the old "Linked for today" card on Home, "Repeat tomorrow", "Repeat every [weekday]" and the drag board. Unticked old linked notes were turned into notes automatically.
- The daily reminder now counts notes waiting for you today.
- Website, Create your own: the same setup flow (repeats and links; notes are personal so they are not part of a template). What you set is saved with the design, shown in the preview, and a new install starts with it. Screen: fx-11.
- Website live editor: the "Repeats, links and notes" tab uses the same flow on your real logbook, notes included.
- Website landing page: feature line now reads "Less typing".

**Hustler edition restored**
- Hustler's now opens with its own boxes: Daily Dashboard (rate your day 1-10, mood, win of the day, money made, hours worked, notes), Business path (pick your hustle, then log it), Movement, Mind & Focus and Journal. Food & Fuel is no longer in a new Hustler logbook.
- Settings and pages use Hustler wording: Income Streams (money by stream, month by month) and Bucket List, with no perfume or product wording. Clean Boy and the other editions are unchanged.
- Existing Hustler copies get Daily Dashboard and Business path added once and keep everything they already have.

**Links cleanup**
- Removed the old "Your links" totals/goals builder from Create your own, and the "Linked" card under the calendar on Home. The only place left for this is Settings > Links, repeats and notes (and the matching screen in Create your own, now called "Repeats and links").

**Accounts and sign-in**
- You sign in once per device: the website and the logbook share one sign-in, so opening a logbook from the website no longer asks again.
- Fixed the random sign-outs: the website and the logbook used to fight over the same sign-in ticket. They now take turns, and a sign-out only happens when the server really says the ticket is invalid.
- Signing out in one place signs out the other, on purpose.
- One account per copy: if another account signs in on the same device, it gets its own clean logbook. The first account's data is kept as a safe copy and comes back automatically when that account returns. Nothing is ever mixed or sent to the wrong account.
- Settings: "Restore saved copy" brings back a saved copy for the account it belongs to.

**Wrong logbook / missing boxes**
- A logbook can no longer fall back to Clean Boy by accident. It remembers which edition you chose, asks which one you mean when the address does not say, and the idle lines match the edition.
- Setup: the first-time walkthrough is mandatory and no longer skips boxes.
- Hours picker: quick chips, and Deep work adds up its own total.

**Website**
- Ready-made packs: 8 lifestyle packs (Student, Fitness, Creator, Calm mind, Money, Early riser, Work week, Language learning). Each adds a custom box or two built only from the field types Create your own already offers. No specialised boxes.
- Page jump fixed: changing something on the landing page or in Create your own no longer snaps the page to the top.
- The logbook fetches the newest copy when it opens and every few minutes, so website edits arrive on their own.
- A logbook you just made shows on your Dashboard as "Not synced yet" until it syncs.
- Studio Links screen is shorter and offers a one-tap "New box" when you have none.
- Safer account switching when a logbook is opened from the website as a different account.

### Final touches (2026-11-26)
- The logbook now opens at 80% size by default, so pages feel less cramped. It looks the same on phones and fills the screen.
- When you link boxes, the picker only lists boxes that have a matching kind of field (same type of text, rating, yes/no, number or choices). Boxes that can't match are hidden. If none match, it says so.
- The finish animation after setting up a link or repeat is new: a coloured badge pops in with a bounce, the tick draws itself, two soft ripples spread out, confetti bursts in your boxes' colours, and the words and buttons slide up one after another. Phones give a small buzz. Reduced-motion settings skip it and just show the result.
- Website dashboard heat map: with the free 5-week view the squares stretched huge. They now keep a steady small size (about 23px) at any screen width, and the 26-week Steady view looks as before.

### Setup walkthrough per logbook, Create your own (2026-11-26)
- **Setup steps now match each logbook.** Before, every logbook used the Clean Boy steps, so Hustler, Sober and Reading showed "Vision Board" and "Add your products in rotation".
  - Hustler: Plan your day, Business path (pick your mode), Income Streams, Bucket List.
  - Sober: Plan your day, Milestone vault, Vision Board.
  - Reading: Plan your day, Book vault, Vision Board.
  - Clean: unchanged. Custom logbooks only ask you to plan your day.
- **Names follow the logbook everywhere** (home tiles and page titles say Book vault, Milestone vault, Income Streams, Bucket List).
- **Hustler Bucket List is a real list now:** goals you tick off, tagged Must, Want or Someday, instead of Vision Board pictures.
- **Business path** can now be given hours in the timetable, so it shows on Home at the right time, next to Daily Dashboard.
- **Create your own:** "Start from a pack" moved to the top of the "Your page" card, so it is easy to see (still one slim closed row).
- **Create your own:** the ready-made list now also has Daily Dashboard and Business path, built from the standard field types. The eight-mode Business path picker lives only in the Hustler logbook.

## 1.1 (live since 2026-11-22, commit 00dc805)
- Settings rows fit on phones: long descriptions no longer run under the icon

## 1.0 (live since 2026-11-22, commit a620776)
- First-time setup walkthrough is mandatory for new people
- Fill from yesterday: pick which boxes, each fills once a day, still counts only after Finish
- Weekly recap card (Sundays and Mondays) with Share
- Gentler reminders, quiet hours 10pm to 7am
- Phone layout: photo-ready top card on Today, calmer box pages, fewer words when choosing
- Quiet first-use hint on Today, light haptics on Android

## 2.3.6 — Top of the screen on iPhone (2026-12-11)
- "Links, repeats and notes" now starts below the status bar and Dynamic Island. Before, its title and ✕ sat underneath them, which looked like a faded, blurred top.
- A solid strip of the page colour now sits behind the clock and battery, so page text no longer shows through there while you scroll.
- Bottom of that panel also clears the home bar.
- App cache bumped to lb-40 so installed apps pick it up (close the app fully and reopen once or twice).

## 2.3.7 — Glass look removed, plain header, separate previews (2026-12-12)
- The Glass look is gone from the logbook, the timer and the website. Light and Dark remain. Anyone who had Glass switched on goes back to Light automatically.
- The colour glow and grain that Glass (and the base page) painted behind the top of every screen are removed. The page background is now one flat colour.
- The top bar and the back bar on sub-pages are one plain solid bar with no blur, fade or gradient.
- Create your own: the preview, the Try it demos and your real logbook no longer share one saved Light/Dark setting. "Light" and "Dark" under "When it opens" now switch the preview every time.
- Settings "Look" shows two choices (Light, Dark). The theme button cycles Light and Dark.
- App cache lb-41.

## 2.3.8 — Try it: phone and computer match, Timer button on top (2026-12-12)
- On the landing page, the demo phone and computer are now one logbook. Fill something in on one and it appears on the other a moment later, both ways.
- Both start empty on every page load and on "Show another".
- Every live (timed) box now has a Timer button at the top of its page, with today's minutes and points. Before, boxes like Reading only had a "Time it" button further down the page.
- App cache lb-42.

## 2.6.4 (not pushed): also a rewritten Privacy Policy (v4), Terms Connected-apps clause, Usage counts page, Cookie page payment names

## 2.6.3 (pushed), 2.6.4 (not pushed)
- 2.6.4: Connected apps shows "Soon" to everyone and cannot be opened, until Google approves the app. You unlock it on your own device with `?cn=preview`. Apps are now small square tiles with status inside; tap Manage for details.

### 2.6.3
- Connected apps page redesigned: an icon for each app, one line per app with its button on the right, a "2 of 4 apps connected" summary, tighter and more even spacing.
- Gmail: pick the senders you want read (up to 10). Needs the Gmail steps in CONNECT_SETUP.md before the button appears.
- The private link is now "Any other app", under the app list.

## 2.6.2 Connect Strava and Google Calendar (local, not pushed; needs the backend applied first)
- Settings > Connected apps: Strava and Google Calendar get a Connect button, last-checked time and a Disconnect button. They only turn on once the new server function answers, so nothing breaks before you set it up. Gmail stays "Coming next", Apple Health "iPhone app later".
- Coming back from Strava or Google shows a plain message and opens the screen. Strava brings in the last 30 days, then each new activity within seconds. Calendar brings meetings from 12 hours ago to 36 hours ahead, checked every 30 minutes.
- Backend files (in backend-connectors): connectors2.sql (one function), connect.ts (new edge function "connect", Verify JWT off), cron.sql (optional 30-minute schedule). Secrets: STRAVA_CLIENT_ID, STRAVA_CLIENT_SECRET, STRAVA_VERIFY_TOKEN, GOOGLE_CLIENT_ID, GOOGLE_CLIENT_SECRET, CONNECT_CRON_KEY. Step by step in CONNECT_SETUP.md.
- Steady members only (same gate as the private link). Tokens sit in a table nobody can read from the app. Disconnect deletes them here; the person can also remove access in Strava or Google.
- App cache lb-55.

## 2.6.1 Control panel: where people leave, and graph anything (local, not pushed yet)
Landing site only (the control panel). No logbook change, so the app cache stays lb-54. No database change.
- New first tab, "Drop-offs", answers where people went away. It names the biggest leak in plain words (the most people lost between two steps) and the worst rate if that is a different step, with one line on what to look at. Under it: every step from arriving to the home screen with how many left at each, the last thing people did before they left, the sign-up funnel, your busiest days side by side with sign-ups, and the same leaks split by device, system and link tag (the weakest row is marked).
- Left after one page, gone in under 30 seconds, visits and sign-ups this week against last week, all as tiles at the top.
- "What this panel cannot see": type in the visitor number your web host reports and it shows how much of your traffic this panel actually counted. It also lists what is never counted (Do Not Track, other web addresses, bots, visits that close before the first request). This is the likely reason a big arrival does not show here.
- New "Graph" tab. Pick any number the panel holds (every event by day, new accounts, errors, history, hour of day, weekday, device, system, where people come from, pages, buttons, journey steps, cohorts) and chart it. Pick two of the same kind to compare them. Line, area, columns, bars or donut; 7 days to all; top 6 / 12 / all; % of total. Save the chart, download the picture (PNG with the title and key) or the numbers (CSV).
- Every card on every tab now has a Graph button that charts whatever numbers are on that card (tables, bars, lines). Esc or tapping outside closes it.
- Also: "Updated just now" beside Refresh, a 7-day option next to 30 and 90, the tab you were on is remembered, and "Copy summary" puts a short plain-text note of today's numbers and the biggest leak on your clipboard.
- Tested: empty data, sparse data, full data; phone width (no sideways scroll); picture and CSV downloads; the other tabs still open. Not tested against real data (the sandbox cannot reach the database).

## 2.6.0 Connected apps, first slice (local, not pushed; needs the backend applied first)
- Settings > Connected apps: a new screen. Sign in required; Steady only once billing is switched on.
- Send to my logbook: a private key plus address that any app can post to (Zapier, Shortcuts, Make, IFTTT, relays for Garmin, Oura and others). Key is shown once and only its hash is stored; make a new key or turn it off any time.
- What arrives is applied automatically: workouts add minutes to Movement, sleep adds hours to Night Wind-down, and any field you made can be targeted by box and field name (readings, counters, notes, numbers). Everything else lands in a box called From your apps. Same id twice counts once.
- Imported entries in Log with time and Value over time carry a small source badge (Strava, Oura, Zap...).
- What came in: count of imported entries and a Delete imported entries button (numbers already added to Movement and similar stay).
- Strava, Google Calendar and Gmail are listed as Coming next; Apple Health waits for the iPhone app.
- Backend (not applied yet): connectors.sql (3 new tables, 2 functions) and the hook edge function. Nothing existing is changed.
- Cache lb-54.

## 2.5.4 Library screen, sleep timer, six new fields (local, not pushed yet)
- Library: Settings now has one row that opens the Focus library on its own full screen. Two tabs: Calendar (month grid, a dot on every day with saved thoughts, sketches, notes or lists; tap a day to see them) and Sessions (newest first, 20 at a time with Show more; tap one to open just that session). The All/Thoughts/Sketches/Notes/Lists filter stays. No more long scroll in Settings.
- Night Wind-down sleep timer: a "Going to sleep" button at the top of the page. In the morning tap "Woke up" and it fills Lights out, Woke up at and Hours slept for that night. (It never showed before because the timer only offered sleep for boxes with "sleep" in the name.)
- The "Timed box" Off/On switch in Customize is gone from every box. Cause: it dated from when any box could get a timer; the timer bar was later removed from non-live boxes, so the switch did nothing there. Movement, Reading and Mind & Focus always have the timer.
- Six new field types (Customize > Add a field, and in the studio): Sets x reps (weight, reps, Repeat last, total volume), Counter with a daily goal (big + and -, progress bar), Value over time (readings with a time and a small chart, optional unit; ready for connectors via bxTrackAdd), Place, link or contact (Maps / web / phone / email links), Tasks: estimate vs actual (planned minutes, real minutes, over/under), Priority matrix (Do first / Plan it / Hand off / Drop).
- Cache lb-53. Only the logbook app is affected; previews and Create your own keep their old behaviour.

## 2.5.3 Fixes: side quest button, timer book cover (local, not pushed yet)
- The Side quests row in Settings and Setup took you to the home screen when a quest was running. It now opens the Side quests screen.
- The book cover now shows on the book card in the timer's Fields panel (it was only on the shelf and the page). Cache lb-52.

## 2.5.2 Side quests at the top of Settings (local, not pushed yet)
- The Side quests row was at the very bottom of Settings, so it was easy to miss. It is now the first thing under "Your day". Cache lb-51.

## 2.5.1 "Time it" at the top of live boxes (local, not pushed yet)
- Movement, Reading and Mind & Focus now have a **Time it** button right at the top of the box. Before, the button sat far down next to the Duration field, so it looked missing. Tap it and it jumps to the timer and opens it. Other boxes still have no Timer bar.
- The box that opens on the Today screen for the current timetable hour (the focus card) now has a **Time it** button too. It opens that box with the timer ready. Cache lb-50.

## 2.5.0 Side quests with 3D medals, timer finish animation, app-only fixes (local, not pushed yet)
- **Rule from now:** fixes only touch the thing being fixed. Previews, the Try-it demo and Create your own are marked and are not affected by the app fixes below.
- **Timer screen:** removed the grey smudge ("glow") behind the clock and made Pause, Done, Start and "Time it" squarer instead of stretched ovals. The "In progress" blur on locked fields stays on purpose.
- **Timer finish:** new sequence. The clock seals into the ring, the check pops, a shockwave and rays burst out, confetti fires (more of it), the numbers count up, the tiles spring in one by one, and Close fades out smoothly. The title no longer overlaps the ring.
- **Side quests:** a new Side quests screen with a Back button. 28 quests in five groups (Body, Mind, Home, Money, People) plus your own, 7 to 30 days, one at a time. See the running quest, check today, or cancel it (asks first). Open from the home card, Settings or Setup and more.
- **Medals:** finish a quest with 80% or more of days checked and you earn a gold 3D medal (real 3D, built with three.js). Drag to spin it, flick to keep it turning, double tap to straighten. The running quest has a steel medal that turns gold as you check in; tap it to spin it, and check in or cancel from there. Earned medals sit on a shelf.
- 3D is loaded only when a medal is opened (about 0.7 MB, then saved for offline). If a device cannot do 3D, the medal shows flat.
- Cache lb-48.

## 2.4.1 "Log with time" field, Timer bar removed from boxes (local, not pushed yet)
- New field type **Log with time**: every value you add is saved with the exact time, as a list, as many as you like per day (up to 60). Tap a quick button (for example Water, Coffee, Snack) or type something, leave the time empty for "now" or pick an earlier time, and remove any entry with the cross. On a past day, entries use that day's date.
- Quick buttons are optional (up to 8, set when you add the field). Without them it is a plain box you type into, or tap "Log now" to record just the time.
- Where to find it: Customize a box, add a field, pick "Log with time"; in Create your own, field type "Log with time (saved with the time)"; and a ready-made **Intake log** box (Water, Coffee, Snack, Meal plus how you felt) in the app's box ideas and the studio.
- Built so connectors can feed it later: each entry stores its exact time, its text and where it came from, plus an optional id so the same item is never added twice. Nothing connects to Strava or Gmail yet.
- Removed the Timer bar I had added at the top of every live box in 2.3.8 (the Reading box and others). The old "Time it" button inside boxes stays.
- Follow-up: the Timer bar is also gone from boxes that are not live (timer) boxes, such as custom boxes and the Intake log. Cache lb-45.
- Cache lb-44. Also still unpushed: 2.4.0 (more fonts, more boxes, shortcut-only welcome).

## 2.4.0 — More fonts, more boxes, no tour (2026-12-12)
- Create your own: 6 new typefaces next to the 5 you had: Book (Lora), Elegant (Playfair Display), Grotesk (Space Grotesk), Geometric (Poppins), Condensed (Barlow Condensed) and Handwritten (Patrick Hand). They are saved in the logbook files, so they work offline and only download when picked.
- Create your own: 10 new ready-made boxes under "Or add a ready-made box": Focus log, Study block, Gym session, Sleep log, Walk, Meditation, Cleaning, Cooking, Budget check, Screen time. Focus log, Study block, Gym session and Meditation are "pick one thing + minutes + start time" boxes. Sleep log, Walk, Gym, Study and Screen time log real clock times (Bedtime, Woke up at, Started at, Phone down at).
- Create your own: 4 new packs (Deep work, Sleep and recovery, Home, Active), so 12 packs in total.
- Inside a logbook: the same 10 boxes were added to "Add a box", and there is now an "All ready-made boxes (34)" list, so you can add any of them, not only the 4 shown each week.
- The welcome tour is removed. New people on a phone now see only one screen: "Keep it one tap away" with an "Add a shortcut" button (and "Maybe later"). Nobody sees it on a computer or once the app is already on the home screen.
- App cache lb-43.

## 2.7.0 Install after the first log, Open-in-Safari bar, better install counting (pushed 2026-12-16)
- Install card moved to after the first log: new people on a phone no longer get "Keep it one tap away" before they have done anything. They land on Today, log once, and 1.8 seconds later the card says "First one logged. Add it to your home screen and tomorrow it is one tap." People who already have days logged (returning, synced) never see it. "Maybe later" and Skip still end it for good on that device.
- In-app browsers (TikTok, Instagram, Facebook, Zalo, Snapchat, Line, WeChat, X, LinkedIn, Pinterest, and any other Android/iPhone app browser): a slim dark bar at the bottom of the landing page and the logbook says "Open it in Safari / Chrome" with a Copy link button and a close button. These browsers cannot add to the Home Screen, so the install steps would not work there. Inside the logbook the first-log card also becomes "Open it in Safari" with Copy link. Not shown in the demo, previews, or Create your own (those embed with pv=1), on computers, or in the installed app.
- Counting: new steps in the journey (readable in Admin > Journey): arrived inside an app browser (and which one), copied the link, closed the bar, opened the Add to Home Screen steps, pressed Install now, "I added it", "maybe later", offered the shortcut after the first log, and "Opened from the home screen for the first time" (the real install signal on iPhone, where the browser never says installed).
- Your own taps no longer count: add ?me=1 to any link once on a device to switch counting off there (?me=0 turns it back on). Also, a signed-in admin is detected inside the logbook and muted from then on (including the home-screen app).
- Left alone: the demo, Try-it, Create your own, the hero (price line stays until billing is on). App cache lb-58.

## 2.7.1 to 2.7.3 First screen, Home Screen sheet, faster first paint (pushed 2026-12-17)
**2.7.1 New first screen (website)**
- The long scroll-scrubbed video intro is gone. The top of the site is now one screen: the headline, one button ("Get a logbook"), a line saying what happens next ("Pick one, make a free account, log your first day."), the price line as before, and the top of a logbook phone peeking up at the bottom. The phone shows today's date and the same logbook colour as the demo below it; tapping it jumps to the live demo.
- Order of the page: demo ("Tap anything"), Choose a logbook, What is this, the walkthrough, Welcome back, All seven, Create your own. Choose a logbook moved up from further down.
- "What is this?" steps now say what really happens: pick a logbook, make a free account (email and password), log and then add it to your Home Screen after the first log.
- On phones the header "Sign in" is a quiet underlined link, so the one big button is the only thing to press. Jumping to a section no longer hides its heading under the header.
- Logbook sign-in screen: a new device opens on "Create your account"; a device that has signed in before (or signed in on the website) opens on "Sign in". Fewer taps to the first log.

**2.7.2 Home Screen sheet (website)**
- On phones: "How the Home Screen part works" opens a bottom sheet with the three steps, drawn icons, an iPhone / Android switch (your own phone is pre-selected) and "Got it".
- On computers: "Open it on your phone" opens a card with a QR code and Copy link (the link carries ?src=desk so scans are counted), then the same steps.
- New journey steps: a:hero_cta, a:hero_peek, e:sheet_phone, e:sheet_desk, e:sheet_copy (readable in Admin > Journey).

**2.7.3 Speed (website)**
- The header and first screen now draw from the first ~120 KB of the page, before the other 440 KB has arrived. Throttled phone test (4x slower processor): first paint 1.19 s to 0.45 s on 4G, 3.49 s to 1.07 s on slow 4G; the biggest thing on screen is now ready at 1.07 s instead of 4.08 s on slow 4G. Nothing moves when the rest of the page loads (checked box by box at phone and desktop widths, day and night). Signed-in people skip it.
- The intro video is no longer downloaded: 263 KB less on phones, 727 KB less on computers. The files are still in the repo, unused. Logbook screenshots in Choose load only when scrolled to. The first-screen background image starts downloading first.
- Left alone: the demo section and the iPhone offer under it, Create your own, the price line. Logbook cache lb-59.

## 2.8.0 Daily reminders that arrive with the app closed + cleanup (pushed 2026-12-17)
- The Settings "Daily reminder" row now sets up a real push reminder. Until now it only fired while the app was open. Now, if you turned it on, one notification arrives around your usual logging time (learned from your last two weeks, 9:00 to 22:00) when today is still empty, even with the app closed. It never sends between 22:00 and 7:00, at most one per day, and not if you already logged today. The text is generic ("Nothing logged yet today. One quick entry is enough."); no entries leave your phone.
- On iPhone this only exists once the logbook is on the Home Screen (Apple's rule), which gives people a second reason to add it.
- What the server stores per device: the push address, reminder time, time zone offset, logbook name, and "today has an entry". Turning it off, or deleting the account, deletes it. Privacy policy updated (version 5, 2026-12-17): new "Daily reminder" paragraph, the device notification service named as a recipient, and the retention line.
- Backend files, not yet deployed: backend/push.sql (one table, three functions, no public access) and backend/remind/index.ts (edge function, runs every 15 minutes from a scheduled job). The keys are stored in the Supabase Vault (read only by the function), not in code.
- Cleanup: the unused video-intro code and the three video files (about 2.2 MB) are gone from the site; identical screenshots before and after. Logbook cache lb-60.

## 2.8.1 Bolder first screen (pushed 2026-12-18)
- Computers: the headline is much bigger (up to 136 px), the second line "Keep streaks." takes the logbook's colour, and the button is a solid logbook-colour button. The drawn phone is now large and tilted, lined up with the page column instead of floating at the far right edge, with a glow in the logbook's colour behind it and four example box rows (Skincare, Walk, Read, Water) under today's card. Content sits lower so the screen is balanced.
- Phones: same colour treatment (gold second line, solid colour button); layout unchanged.
- Nothing else changed: demo, Create your own, price line, sheet. Layout checks show the early-paint first screen still matches the full page at phone, tablet and desktop widths.

## 2.8.2 Cleaner desktop first screen (pushed 2026-12-18)
- Computers: the tilted dark phone is replaced by a clean, untilted logbook card (today's coloured card plus four example rows) with a soft offset plate and glow in the logbook colour, centred beside the headline. The headline is sized so it never touches the card (checked at 1000, 1280 and 1916 px wide).
- Phones and the rest of the page: as in 2.8.1.

## 2.8.3 Logbook card tucked in the corner, pops up on hover (pushed 2026-12-18)
- Computers: the logbook card sits in the bottom-right corner of the first screen with its top peeking above the edge. Moving the mouse over it slides it up, and a gold "Try it live" tag appears; clicking it takes you to the interactive demo (also works with the keyboard). Phones keep the card at the bottom of the screen as before.

## 2.8.4 Corner card tilted at 45 degrees (pushed 2026-12-18)
- Computers: the logbook card sits in the bottom-right corner tilted 45 degrees. Moving the mouse over it lifts it, straightens it to a light tilt and shows a gold "Try it live" tag; clicking it opens the interactive demo (keyboard works too). Phones unchanged.

## 2.8.5 Mouse-reveal card next to the headline (pushed 2026-12-18)
- Computers with a mouse: the logbook card sits next to the text as a faint ghost. As the mouse comes near, a soft spotlight follows it and reveals the card; over the card it opens fully with a gold "Try it live" tag. Move the mouse away and it fades back to a ghost. Clicking it opens the interactive demo; keyboard focus also shows it fully.
- Phones, tablets and touch screens: unchanged (the card is shown as before, at the bottom of the first screen).

## 2.8.6 Full vertical iPhone for the mouse reveal (pushed 2026-12-18)
- Computers with a mouse: the reveal card is now a full vertical iPhone-shaped phone (slim titanium frame with side buttons, Dynamic Island, 9:41 status bar, the logbook home screen with six example boxes, tab bar, home indicator), sitting next to the headline. It is a faint ghost until the mouse comes near; a spotlight follows the mouse and reveals it; over the phone it opens fully with a gold "Try it live" button; clicking opens the interactive demo.
- Phones and touch screens: unchanged.

## 2.8.7 The first-screen phone shows the real logbook; smaller spotlight (pushed 2026-12-18)
- Computers with a mouse: the screen of the iPhone is now the real, working logbook (same one as the demo, same edition, loaded after the page has finished so it costs nothing at first paint). Tap boxes, switch days, it all works. Not loaded on phones, touch screens, or when Data Saver is on.
- The mouse reveal is now just a small spot around the cursor (it also follows the cursor while it moves inside the phone); the rest of the phone stays a faint ghost. The "Try it live" tag is gone since the phone itself is live.
- New journey steps: e:hero_live (live phone loaded), a:hero_live_tap (first tap on it).

## 2.8.8 (pushed 18 Dec)
- The first-screen phone shows the real logbook screen but cannot be touched: it is only a picture of the app.
- Clicking it takes you to the real, interactive demo just below.
- The phone code (heroReveal for the spot, heroLive for the screen) is now separate from the demo code.

## 2.8.9 (pushed 18 Dec)
- The first-screen phone no longer flashes the old stand-in screen. It shows a plain blank screen with a small spinner until the real logbook is ready.

## 2.9.0 Feel (pushed 18 Dec)
- Every tap on a button, tab, card or switch now gives a light tick on Android and iPhone (before, search, the date picker, New box, Rest day and the streak card were silent).
- Delete, remove and reset taps get a firmer double tick.
- No double buzzing when two older handlers fire together; it respects the Vibration setting and Reduce motion.
- Anything without a pressed look now dips slightly under the finger; double-tap delay and text-selection on buttons removed.

## 2.9.1 Stability (pushed 19 Dec)
- Daily safety copy: the first save each day keeps the previous state as a backup on the device.
- If the saved logbook is ever unreadable, the app restores from that backup instead of starting empty, and keeps the unreadable copy aside.
- Erase everything also wipes the backup and the aside copy.
- A full phone can no longer stop a save because of the backup.

## 2.9.2 Speed (pushed 19 Dec)
- Opening a logbook is more than twice as fast on a slow phone (about 2.3 s down to 1.0 s on a throttled mid-range phone). The emoji-to-icon swap was scanning the whole page, scripts included, after every change; it now looks only at what changed.

## 2.9.3 No zoom on typing (pushed 19 Dec)
- Three fields (timer forfeit, timetable new time, one dropdown) were under 16px, which makes iPhones zoom the page when you tap them. All fields are now at least 16px on touch screens.

## 2.9.4 Readability and search (pushed 19 Dec)
- Small grey text on the site is a touch darker so it is easier to read in daylight.
- Screen readers: the logbook now has a main area and a cleaner Progress button label; the decorative phone on the first screen is hidden from screen readers.
- Added robots.txt and a sitemap so search engines find the site and skip the logbook app pages.

## 2.9.5 Small screens (pushed 19 Dec)
- On 320 to 374 px wide phones the week strip and the reading goal buttons ran past the screen edge and made the page slide sideways. They now fit.

## 2.9.6 Narrow windows (pushed 20 Dec)
- On windows and tablets 580 to 700 px wide the top menu was wider than the screen and the whole site slid sideways. The middle links now fold away below 700 px, like on a phone.

### Undo points (commit before each update; the tags exist only on the work machine because GitHub refused tag pushes)
2.8.8 3253268, 2.8.9 59632cc, 2.9.0 c75236a, 2.9.1 134cf17, 2.9.2 4ac6d88, 2.9.3 9c38718, 2.9.4 f2f0b42, 2.9.5 0cef725, 2.9.6 a4cd8e1, 2.9.7 6bef086, 2.9.8 22b286a, 2.9.9 0dafbf3, 2.10.0 062bcc2. To undo an update, revert to the commit listed for it.

## 2.9.7 Android icon (pushed 20 Dec)
- The logbook app icon now fills Android's round or squircle shape instead of sitting inside a white tile (maskable icon added).

## 2.9.8 Reward feel (pushed 20 Dec)
- Finishing a box now gives a short success buzz the moment the tick lands on screen, and finishing the whole day gives a longer, rising buzz. Before, only the tap itself buzzed.

## 2.9.9 Reminders follow daylight saving (pushed 21 Dec)
- The reminder now stores the phone's time zone name, not only a fixed offset, so it keeps arriving at your chosen time when clocks change (US 14 Mar 2027, Europe 28 Mar 2027) even if you do not open the app.
- A reminder is also sent if one of the 15-minute checks is missed (30-minute window, never twice a day).
- Database: additive migration push_tzname_2_9_9 (new column and function push_save_tz; the old function is kept so older installs keep working). Edge function remind is now version 2.

- Scheduled jobs (connect-poll, remind-send) now wait up to 30 s for an answer. They were giving up after 5 s on the 00 and 30 minute marks (slow first start of the function), which made the log look like failures.

## 2.10.0 What's new brought up to date (pushed 21 Dec)
- The What's new page now has a Version 2.9 section (Home Screen card, optional reminder, buzz on every tap, twice as fast, daily safety copy, small screens). It still said Version 2.0.
- Site footer said Version 15 Nov; it now says Version 2.9 and is easier to read.
- Settings > Vibration line now says what it does.

## 2.11.0 Easier to tap, easier to read (pushed 21 Dec)
- Every control on the Today, Progress, History and Settings screens now has a thumb-sized target (at least 44 px). Before, the sun/moon and calendar buttons at the top (42 px), Search on the home card (40 px), the Insights / Month / Year tabs (36 px), Back (37 px), the "Got it" buttons (35 px), "Need a rest day?" (29 px), the streak line on the home card (22 px), and the timer switch and minute chips in Settings (38 to 40 px) were smaller than a fingertip.
- Where growing a control would have pushed the layout around (Back, the three tabs, "Need a rest day?", the streak line, the week days), the look is unchanged and the area that reacts to a tap is simply larger. The week-day tiles also react a few px further left and right (the gap between them), which helps on narrow phones (320 px).
- Smallest text raised: week-day letters 9.5 to 11 px, tab bar labels 11 to 12 px, the date pill, setting headings and setting descriptions 11.5 to 12.5 px, "Soon" pills 11.5 to 12 px.
- Checked at 375x667, 390x844 and 320x640: nothing overflows sideways, "New box" still shows on the first screen of Today on a small phone, iPhone zoom-on-focus stays off, haptics unchanged. The top bar is 2 px taller because its buttons grew.
- Service worker cache lb-71.
- Undo: revert to 57be970.

## 2.11.1 Calendar, box pages and charts (pushed 22 Dec)
- Calendar picker ("Choose a day"): previous/next month buttons, the month title and the Today button now have thumb-sized targets (44 px). Before they were 38 px and about 36 px.
- "Add a why", "Share this box" and the small text links on a box page react to a tap in a larger area around the words (the look is unchanged).
- Text that was too small to read comfortably is raised on the screens I had not covered yet: the calendar's day letters and "Selected" label (10 to 12 px), stat labels on Progress, Month and Year (about 10 px to 11 or 12 px), history sub-lines, reading-day numbers ("Reading hours", "Hours planned", "Pages a day"), box-page chips ("days logged"), and about 70 other captions, labels and notes. Chart axis letters and heat-map cells go to 11 px.
- Small stat boxes on Progress now let their label wrap onto a second line instead of cutting it off with "...". 44 labels that used to be cut off (for example "Pages per active day", "Strongest month", "Avg per reading day") now show in full. Bigger text caused no new cut-off labels (compared screen by screen against the 2.11.0 version on 4 logbooks, 320 to 390 px).
- Assist Mode is untouched: its larger text sizes stay as they were.
- Checked with a month of filled-in test data at 320, 375 and 390 px: no sideways scrolling, no errors. The only chip row that runs past the screen edge on the reading page (it scrolls sideways) was already like that.
- Service worker cache lb-72.
- Undo: revert to ec3bb39.

## 2.11.2 Back button and back swipe work inside the app (pushed 22 Dec)
- Before: the logbook never used the phone's history, so on Android the Back button or Back gesture left the app from every screen (and on iPhone the browser's Back button did the same). Opening Settings > Timetable and pressing Back threw you out of the logbook.
- Now, Back steps back one level: it closes an open sheet first; on a page (a box, the Timetable and so on) it returns to where you came from; on Progress, History or Settings it goes to Today. Only from Today with nothing open does Back leave the app, as on any app.
- Tapping the in-app Back button, closing a sheet with its X, or switching tabs does not leave extra steps behind, so you never press Back and see nothing happen. Tapping tabs ten times still costs one Back press, not ten.
- Not applied inside the demos on the landing page (they must never change the page's own history), and does not touch sign-in or the first-run setup.
- Tested in Chromium with real taps and real browser Back: sheet, page, Settings > Timetable, repeated tab taps, in-app Back followed by OS Back, plus a randomized sequence of 40 actions on 6 seeds. All passed. Not tried on a real Android phone or iPhone.
- Service worker cache lb-73.
- Undo: revert to d4372a5.

## 2.11.3 Back also works on the full-screen screens (pushed 22 Dec)
- Back (the phone's Back button or back swipe) now also closes the full-screen screens that 2.11.2 did not cover: Search, Side quests, the guided "Links, repeats and notes" setup and the connections screen.
- The timer: Back minimises a running timer to its small pill and keeps it running. It never cancels or ends a timer. On the timer's setup or finished screen Back closes it.
- If a screen ever ignores Back, the logbook notices after a moment and stops counting it, so you press Back once with nothing happening and then Back works normally. Back can never get stuck.
- Tested in Chromium with real taps and browser Back: Search, a running timer (Back minimises, the pill shows, the timer is not cancelled, the next Back leaves the page, the one after leaves the app), Side quests, a screen that ignores Back, and the earlier sheet, page and tab cases plus a randomized run. All passed. Not tried on a real Android phone or iPhone.
- Not covered yet: the business edition's morning and evening rituals, the rep counter setup and the sketch viewer. They close with their own buttons, as before.
- Service worker cache lb-74.
- Undo: revert to 47640df.

## 2.11.4 Back closes the last two pop-ups (pushed 22 Dec)
- Back now also closes the sketch viewer (the timer's saved drawings) and the "Confirm it is you" / "Delete your account?" boxes. On the last two, Back is the same as Cancel. It never confirms anything.
- Still closing with their own buttons only: the business edition's morning and evening rituals (they have several steps and a Skip that is recorded) and the rep counter setup.
- Checked how an expired sign-in is handled: the messages are already plain ("You were signed out. Sign in again when you need to." and "Your sign-in expired. Sign in again to sync."), and the logbook itself stays on the phone and keeps working. No change needed.
- Service worker cache lb-75.
- Undo: revert to 53e473b.

## 2.11.5 Back works in the first-run setup (pushed 22 Dec)
- During the first-run setup (the welcome screen, then the timetable steps), the phone's Back button or back swipe now goes to the previous setup step, the same as the small "<" button on screen. Before, it left the app in the middle of setup.
- On the very first setup screen Back still leaves the app, as on any app's first screen.
- Tested on three editions with real browser Back: every step forward and the same steps in reverse, then Back from the first screen leaves. The earlier Back cases (pages, sheets, timer, search) still pass.
- Service worker cache lb-76.
- Undo: revert to 682fb66.

## 2.11.6 Year view opens much faster (pushed 22 Dec)
- Progress > Year used to freeze for about 2.5 seconds on a slow phone (measured with the processor slowed 4 times, roughly a budget Android phone) before showing the year grid. It now takes about 0.7 seconds on the same test. On a fast phone it was never very noticeable, but older phones felt stuck.
- Cause 1: every date label ("Dec 5") built its own date formatter, and the Year view asked for about 3,700 of them. The logbook now reuses one formatter per label style. The text it produces is identical: compared 29,792 dates, styles and languages in four time zones (Vietnam, Los Angeles, Kiritimati, UTC), including daylight-saving days and bad dates. No difference.
- Cause 2: the screen-reader label helper re-checked every button after each screen change and forced the phone to measure the page each time. It now reads the button text without measuring. The labels are still added (checked: Close, Previous month, Next month, Back).
- Month, History, Today and the other tabs also get a little lighter (their date labels use the same formatter).
- Checked: every tab switch, sheet, page and search open stays under about 170 ms of blocked time on the slowed test, scrolling stays smooth.
- Service worker cache lb-77.
- Undo: revert to 55e5706.

## 2.11.7 Big logbooks can always save (pushed 22 Dec)
- Since 2.9.1 the logbook keeps one safety copy per day next to the real data, in the same browser storage (about 5 MB on most phones). For a photo-heavy logbook above roughly 2.5 MB that safety copy could take the room the real data needed, and saving failed with "Couldn't save — storage may be full" even though the data itself would have fit.
- Now the real data always wins. If the two copies together would be too big (over about 4.4 MB), the safety copy for that day is skipped. If the browser still says storage is full, the old safety copy is dropped and the save is tried again. If the logbook is bigger than the browser allows at all, you still get the same honest message, and the previous saved data is left untouched.
- Normal logbooks are not affected: they keep their daily safety copy and the restore-from-backup path still works (checked: restore, recovery of a damaged main copy, second save on the same day keeps the copy).
- Tested with logbooks of 2.3, 3.1, 4.2 and 5.6 million characters, and a year of daily entries (about 650,000 characters) saves in about 8 ms.
- Service worker cache lb-78.
- Undo: revert to 71bcf6b.

## 2.11.8 Taps and typing stay quick in a big logbook (pushed 23 Dec)
- Found while testing a logbook with two years of daily entries (about 1.3 million characters): one tap on a counter wrote the whole logbook to the phone four times in a row, because several features each save on their own. On a slow phone (processor slowed 4 times) a tap took about 410 ms to react and each key typed into a note took about 170 ms, with a worst case of 230 ms. That is the lag you feel on an older phone after a year or two of use.
- Now those saves are merged into one, and that one is written right after the screen has updated. Same test: a counter tap reacts in about 110 ms and a typed key in about 23 ms (worst 70 ms). Small logbooks were already fast and stay the same.
- Nothing is saved later than before in a way you can lose: the save happens within a frame (about 16 ms) of your tap, and always at once when the app goes to the background, the page is closed or reloaded, or anything else reads the saved copy.
- The few places that need to know whether the save worked (creating a box, adding a picture, restoring a backup, adding a box to a page) still save and check at once. Checked: with storage too full, the box is not kept, the sheet stays open and the message is shown, and the old saved data is untouched. Erase-all and sign-out still end empty even when a save came right before them.
- Also checked: three saves in a row end with the last value; save then reload, and save then leave the page, both keep the entry; the daily backup, storage-full and restore tests from 2.11.7 give the same results.
- Checked on the slowed test: nothing else got slower, layouts and Back-button tests unchanged.
- Service worker cache lb-79.
- Undo: revert to 215f139.

## 2.11.9 One damaged entry can no longer lock you out (pushed 23 Dec)
- Before: if a single saved entry was damaged (for example a day that is not a proper day, or a box setting that lost its shape), the Today screen could fail to draw. Because every action redraws, the app then stayed broken, and relaunching did not help because the damaged data was still there. Nothing in the app checked for this; only a completely unreadable save was handled.
- I tested this by damaging random fields in saved data (1 to 8 fields at a time, thousands of tries, four logbooks). About 1 in 10 damaged copies broke Today or History. Now none of them do.
- What the logbook does now when it opens: entries that cannot be read (a day that is not a day, an empty page record, a broken box setting) are dropped, and everything else is kept. If anything had to be dropped, the original copy is first saved as a "rescue" copy next to your data (not done for very large logbooks over 1.5 MB). Healthy logbooks are never touched: checked on all seven logbooks, fresh and with a filled month.
- Safety net for anything else: if a screen cannot be drawn, you land back on Today. If Today itself cannot be drawn, you see a calm card ("This screen could not open. Your logbook is still saved on this phone.") with Reload, and "Go back to the last daily copy" when one exists. That button asks twice before replacing anything and keeps the current data as a rescue copy.
- The error is still reported the same way as before, so I can see what went wrong.
- Checked: a broken page falls back to Today with no card; a broken Today shows the card and the next good draw replaces it; a failing past day returns to today; restore keeps the right copies. Earlier tests (overflow, Back button, onboarding, save and backup, big logbook, layout and safe areas) give the same results.
- Service worker cache lb-80.
- Undo: revert to 8f4e7e4.

## 2.11.10 New releases reach phones that keep the app open (pushed 24 Dec)
- Before: opening the app from scratch always got the newest version, but a phone that kept the logbook open in the background (a browser tab, or the home-screen app left suspended) kept running the old version for as long as it stayed open, sometimes days. Fixes such as the save and Back-button work would not arrive until the app was closed and reopened.
- Now, when you come back to the app after being away at least 5 minutes, it quietly asks the website which release is current. If there is a newer one, it reloads once, so you come back on the new version. Your data is saved first (the app always saves when it goes to the background).
- It only reloads when that cannot get in your way: setup is finished, no sheet, search, side-quest, timer screen or other overlay is open, you are not typing in a field, and no focus timer is running. If any of those is true it waits and tries again next time you come back.
- It reloads at most once per release and no more than once every 10 minutes, so it can never loop. If the check cannot run (no network, offline), nothing happens. The landing-page demo and the small phone preview never do this.
- Same-release visits do nothing at all. Checked with a simulated new release: same release stays; away only 2 minutes stays; away 10 minutes reloads; a second visit does not reload again; each of sheet open, typing in a field, timer running, setup not finished, and network down keeps the app as it is; once clear it reloads. Offline start still works from the saved copy, and the saved copy of the service worker file is never used for this check.
- For releases from now on: the build number in `logbook/index.html` (LB_BUILD) and the cache name in `logbook/sw.js` must be bumped together. If they ever differ, the worst case is one extra reload per release.
- Service worker cache lb-81.
- Undo: revert to 9ca34c9.

## 2.11.11 A few faint labels are easier to read in light mode (pushed 24 Dec)
- I measured the text contrast of every visible label on Today, Progress, History, Settings and a box page, in light and dark mode, on five logbooks (then three more). Dark mode already passed. In light mode four things were too faint to read comfortably:
  - **"Save note" buttons** were white on a light green background (ratio 2.3 to 1; 4.5 is the minimum for small text). The button text now turns dark when the button colour is light and stays white when it is dark. Dark mode buttons are unchanged. Browsers too old to understand this keep white text, exactly as before.
  - **The green "Logged" label** under a finished box was 3.4 to 1. It is now a slightly deeper green (about 5 to 1).
  - **Descriptions under settings rows** (for example "Your week at a glance…", "Light or Dark.") had an extra 20% fade on phones, which pushed them to 3.7 to 1. The fade is gone on phones, as on larger screens; they now read about 5.6 to 1.
- Left alone on purpose: the greyed-out "Soon" rows in Settings (coming-soon items are meant to look off).
- No layout changed: overflow, safe-area, text-cut-off, Back-button, save and recovery tests give the same results as 2.11.10.
- Also checked this round, nothing to change: after 125 laps through every screen, search and a page, the page holds exactly the same number of elements, event listeners and memory (no slow build-up in a long session); tapping Create box three times fast makes one box; coming back to the app on a new day moves to today and redraws (already handled); the focus timer keeps its own timestamps and its "leaving for over a minute voids the session" rule, which I left as the design.
- Service worker cache lb-82 (LB_BUILD lb-82).
- Undo: revert to f9a1cc0.

## 2.11.12 Bad signal no longer traps or signs you out (pushed 24 Dec)
Tested by pretending the sign-in service was slow, not answering, down or rejecting (the real service is blocked from my test machine, so these use stand-ins that reply the way it does).
- **Signing in could hang forever.** If the connection looked fine but nothing came back (weak signal, café or hotel Wi-Fi that needs a login page, a stalled connection), the button stayed on "Signing in…" and greyed out with no way out except closing the app. Now after 25 seconds it stops and says "This is taking too long. Check your connection and try again.", and the button works again. The same limit applies to Create account, Forgot password, Resend email and Set new password. A slow but working sign-in (8 seconds) still just waits and succeeds.
- **A bad-signal moment could sign you out.** If you opened the app after your sign-in had gone stale (for example after a week) and the connection failed while it checked, the app showed "Signing you in…" for a few seconds, opened normally, and then about 30 seconds later threw you to the Sign in screen, even though your sign-in was still perfectly good. Now it keeps you in and renews quietly when the connection comes back (checked: it did renew once the network returned). Only a sign-in that the service actually rejects (for example one revoked after a password change) sends you to the Sign in screen, and that still works (checked).
- Messages for wrong password, service error, no connection and too many tries were already plain and are unchanged; the button comes back after each.
- Also unchanged and checked: successful sign-in opens the app; the layout, safe-area, Back-button, save and recovery tests give the same results as 2.11.11.
- Not testable here: a real account on the real service (blocked from my machine).
- Service worker cache lb-83 (LB_BUILD lb-83).
- Undo: revert to ca2fe99.

## 2.11.13 Settings descriptions no longer cut off when your phone's text size is large (pushed 25 Dec)
Many Android phones have text size turned up (130% or more). I tested the logbooks with all text made 15%, 30% and 50% bigger on a 360 px wide phone, on three logbooks, opening every button on the home screen.
- **What was cut off:** the grey description under each Settings row (for example "A short challenge, 7 to 30 days") ended in "…" when the text was big, so half the sentence was lost. It now wraps onto a second line. At normal text size nothing changes (they already fit).
- **What held up:** nothing runs off the screen sideways, the bottom tabs stay on one line and readable even at 150%, and the Today cards, Settings and sheets stay usable. The page-tile status lines and the one-line task summary under the clock still shorten with "…" at very large sizes on purpose, because they sit in fixed-size cards.
- Also checked this round, nothing to change:
  - **Photos:** a 6000 by 4500 photo, a transparent PNG, a tiny image, a corrupt file, a text file renamed .jpg, and an empty file. Big and PNG pictures shrink to 50 to 90 KB in about 0.1 s; the broken ones give the plain message "Couldn't read that photo" with nothing saved.
  - **Cloud sync under bad connections** (stand-in server, since the real one is blocked from my machine): a reply lost after the server saved, two phones editing different days, two phones editing the same page (the later edit wins on both), sign-in expired (one message, no request storm), logbook too big, server never answering (plain message after 29 s, recovers by itself), and the cloud copy deleted from elsewhere (asks, keeps the phone's data). All behaved correctly.
- Layout, safe-area, text-cut-off, Back-button and save tests give the same results as 2.11.12.
- Service worker cache lb-84 (LB_BUILD lb-84).
- Undo: revert to 991255d.

## 2.11.14 Names with < or & in them show as typed, everywhere (pushed 25 Dec)
I filled a logbook with awkward text (HTML snippets, quotes, script tags) in every field that stores text, then opened every screen and clicked around at random on four logbooks (about 1,000 taps), looking for any place that shows typed text as page code instead of as typed.
- **Found 2 places, both fixed:**
  1. **Progress > Insights, the weekly cards** ("Hydration averaged 6.3 out of 10", "Food & Fuel: lower than last week"). The box name under each card was not escaped. A box called "Fit <3" or "A<B" would have shown wrongly or lost part of the name.
  2. **The small "Logged / Added ..." message at the bottom.** Messages like Added "<your preset name>", "<book title>" added to your library, Pinned on <box name> and Added to tomorrow's priorities: <your text> put your own words straight into the page.
- **Why it matters:** your own words with < or > in them now always show exactly as typed. It also closes a small safety gap: text coming in from a restored backup or from another of your devices can no longer run as code. Nothing else in the app was found to do this.
- Names with normal letters, numbers, & and quotes look the same as before.
- Also measured this round, nothing to change: first load on a slow 4G phone (about 1.6 Mbit/s, 4x slower processor) reaches the sign-in screen in about 2.3 s on the very first visit and about 0.5 s on later visits.
- Layout, Back button, saving and error-recovery tests give the same results as 2.11.13.
- Service worker cache lb-85 (LB_BUILD lb-85).
- Undo: revert to 0edee0a.

## 2.11.15 Home-screen icon fills its shape on Android for six of the seven logbooks (pushed 25 Dec)
When someone installs a logbook on Android, the phone cuts the home-screen icon into a circle or rounded square. Only Clean Boy told the phone its icon was designed for that ("maskable"). The other six (Clean Girl, Sober Boy, Sober Girl, Reading Boy, Reading Girl, Hustler's) did not, so Android shrank the icon and placed it on a white backing, which looks small and off-brand next to other apps.
- **What changes:** those six now declare their icon as maskable too, so Android fills the whole circle or square with the logbook's colour and the crosshair stays centred. I checked the artwork: the crosshair sits well inside the safe area, so no circle or squircle cuts into it.
- **What does not change:** iPhone icons (iPhone uses its own icon file), the icon artwork itself, the app name, and how install works. Chromium reports all seven logbooks as installable with no problems, before and after.
- **Already installed copies:** Android may keep the old icon until the app is removed and added again, or may update it on its own after a few days.
- Not tested on a real phone: I can only see the manifest and the artwork, not how each Android launcher draws it.
- Service worker cache lb-86 (LB_BUILD lb-86).
- Undo: revert to 6520fa0.

## 2.11.16 Reading streak and pace stay right after clocks change (pushed 25 Dec)
I ran the logbooks in other time zones (Los Angeles, London, Sydney) with the phone's date set to a few days after daylight saving starts and ends, at 00:30, 12:00 and 23:45, and compared every number on Home, History and Insights with the same data in Vietnam time (no daylight saving).
- **Found 1 bug, fixed:** the **Reading** logbooks (Reading Boy and Reading Girl) counted back from today in blocks of exactly 24 hours. When clocks go forward, one of those days is only 23 hours long, so the count skipped a calendar day. Someone who read 7 days in a row saw "6 day reading streak", and the "pages a day" pace was off for two weeks after the change. It now counts calendar days, so 7 days in a row shows 7.
- **Everything else matched** to the letter: the other streaks, History, Insights and the month views all show the same numbers in every time zone and at every time of day I tried, including just after midnight.
- **Who this touches:** people living where clocks change (US, Europe, Australia and others) and reading Reading logbooks. Vietnam has no clock changes, so nothing changes there.
- Also checked this round, nothing to change:
  - **Fast double tap on every Save / Add button** I could reach in four logbooks: nothing is created twice. (One older handler would blank an hour's name if it were run a second time after its sheet had closed, but a real tap cannot trigger that.)
  - **Press feedback:** of about 300 buttons and tiles across the main screens, only 2 form labels have no pressed look.
  - **Small tap targets:** the smallest tappable areas are 29 to 38 px tall, and Back, "Add a why" and the Insights tabs already have extra invisible hit area around them. I left the "Remove" buttons small on purpose, so they are harder to hit by accident.
  - **The landing page** shows no layout overflow at 320 to 1280 px wide and has no errors.
- Service worker cache lb-87 (LB_BUILD lb-87).
- Undo: revert to 16f2080.

## 2.12.0 Bottom bar shrinks while you scroll down, grows when you scroll up (pushed 26 Dec)
- **What changes for users (phones):** the floating bar at the bottom (Today, Progress, History, Settings) now behaves like Instagram's. Scroll down and it shrinks into a small icon-only pill, so it covers less of the page. The moment you scroll up a little, it grows back to the full bar with labels. It is also full size at the very top and the very bottom of a page, and when you change tab.
- Tapping an icon in the small bar works as normal. Motion is a short smooth animation; with "reduce motion" on, it switches instantly.
- Not changed: tablet/computer side menu, Assist Mode's bar, the landing page and its demo.
- Tested in Chromium at phone size on two editions: shrinks after scrolling down, grows on a small scroll up and at the top, tapping while small changes tab. Syntax check, overflow at 320/360/375, Back-button, save, boot and tap-size tests all pass. Not tried on a real phone.
- Service worker cache lb-88 (LB_BUILD lb-88).
- Undo: revert to 82dd419.

## 2.12.1 Bottom bar stays small when you scroll down to the end of a page (pushed 26 Dec)
- **Fix:** if you scrolled down fast and hit the bottom of a page, the bar grew back to full size even though you only moved down. In 2.12.0 I made it grow at the page bottom; that is removed. Now it stays small until you scroll up a little. The bounce at the end of a page no longer counts as scrolling up.
- Still full size at the very top of a page and when you change tab.
- Tested: fast scroll to the bottom stays small; scroll up from the bottom grows it; scroll down again shrinks it; top grows it. Not tried on a real phone.
- Service worker cache lb-89 (LB_BUILD lb-89).
- Undo: revert to 8ccc6e3.

## 2.12.2 Bottom bar back to how it was (pushed 26 Dec, on request)
- **Undo of 2.12.0 and 2.12.1:** the bottom bar no longer shrinks when scrolling. It is the same fixed full-size bar as in 2.11.16. Nothing else changed.
- Service worker cache lb-90 (LB_BUILD lb-90).
- Going forward: no pushes unless you ask.
- Undo: revert to 546f002 (brings the shrinking bar back).

## 2.12.3 Restoring a backup now asks first, and bad files can no longer wipe your data (pushed 26 Dec)
I tested Download backup and Restore from backup: with a normal file, every day came back. The problems were around the edges:
- **A bad file could erase everything.** A file that looked like a backup but had no days in it (for example `{"days":null}`) replaced all your data with nothing and said "Backup restored". Fixed: files that are not real backups are refused with "That is not a backup from this app".
- **No second chance.** Picking any backup file replaced the app at once. Now a sheet shows how many logged days are in the file and how many are in the app now, with Cancel / Replace with backup. A backup with no days gets an extra warning.
- **Wrong logbook.** A Clean Boy backup could be restored into Reading Girl without a word. New backups carry a stamp of which logbook they came from, and restoring into a different one shows a warning. Older backup files (no stamp) still restore, with no warning.
- **Rescue copy.** Right before a restore, the current data is saved as a rescue copy on the device.
- Tested: round trip (26 of 26 days back), cancel changes nothing, 7 kinds of broken file refused with data kept, older unstamped file, cross-logbook warning. Syntax, Back-button, boot and tap tests pass. Not tried on a real phone's file picker.
- Service worker cache lb-91 (LB_BUILD lb-91).
- Undo: revert to ddf8f36.

## 2.12.4 History opens fast even with years of entries (pushed 26 Dec)
I filled a logbook with 3 years of test data (about 1,090 days, 2 MB) in three editions and timed every main screen. Home, Progress, Settings and saving were all quick (under 50 ms; saving 20 ms). **History was the slow one:** it drew every day you had ever logged at once (about 11,000 elements), 0.26 s on a normal computer and **0.9 s on a simulated phone 4 times slower**, and it would keep growing every month.
- **Fix:** History now shows the latest 60 days, then a "Show earlier days (N more)" button that adds 120 at a time. Opening it on the slow phone test took 0.09 s.
- Days stay newest first with none missing or doubled (checked by clicking through all 1,091), tapping a day still opens it, a short history shows no button, and an empty one still shows the "No days logged yet" note.
- Also checked, nothing to change: downloading a backup of 3 years takes about 13 ms (2.7 MB file). The daily safety copy and rescue copy switch themselves off when data gets near the device's storage limit; real use is far smaller than this test data.
- Service worker cache lb-92 (LB_BUILD lb-92).
- Undo: revert to 83b2857.

## 2.12.5 A long link or word in a note no longer pushes the page sideways (pushed 26 Dec)
I filled logbooks with awkward text and opened every screen and page at the narrowest phone width (320 px) in three editions: three-thousand-character paragraphs, Arabic, Japanese, emoji with skin and family joiners, and stacked accent marks all fit. **One case broke:** a single very long unbroken word, such as a pasted web link, in a meal, journal, book title or shower note. On the Today dashboard, Journal, Shower and Reading pages it made the whole page wider than the screen, so you could drag it sideways.
- **Fix:** long words and links now break onto the next line inside their box (text in app screens and sheets only). Buttons break only when they have to, so short buttons such as "Use it" keep their normal size (my first version squeezed that one into a column; I caught it in a screenshot and changed it).
- Tested: all pages in three editions with long word, mixed-script and paragraph text: no sideways overflow, no errors. Overflow sweep over all editions and widths, Today and sign-in checks, and Back-button tests pass. Not tried on a real phone.
- Service worker cache lb-93 (LB_BUILD lb-93).
- Undo: revert to ed3c424.

## 2.12.6 Pop-up sheets work properly with a keyboard and screen readers (pushed 26 Dec)
I checked the app with the keyboard alone (the way a computer user, a switch user or a screen reader moves around). The focus rings are fine and Esc closes sheets. Three gaps in the pop-up sheets (date picker, add, edit and the like):
- **Focus stayed behind the sheet.** Opening a sheet left the cursor on the page underneath, so Tab moved through hidden buttons and a screen reader kept reading the page behind. Now focus moves into the sheet when it opens.
- **Tab could leave the sheet.** Tab and Shift+Tab now stay inside it until it closes.
- **Focus was lost on close.** Closing a sheet dropped focus to nowhere. It now returns to the button that opened it, so you are where you were.
- Tested: 40 Tabs and 10 Shift+Tabs never left the sheet; Esc closes and returns focus to the opener; a sheet opened from another sheet keeps the first opener; tapping the dim area still closes. Back-button (5 suites), save, boot, accessibility, double-tap and backup tests pass. No visible change on a phone for touch users.
- Service worker cache lb-94 (LB_BUILD lb-94).
- Undo: revert to 37af741.

## Checked 26 Dec, nothing to change (no release)
- **Midnight while the app is open:** the date moves to the new day as soon as you come back to the app (switch back to it, unlock the phone). If you keep it open on screen straight through midnight, it keeps showing the day you were on until you leave and return, so a late entry stays on the day you started it.
- **Storage blocked** (private browsing, storage full): the app opens, every screen works, and it tells you it cannot save. No errors.
- **Memory over time:** 160 rounds of moving around every screen, opening pages and sheets: memory, page elements and listeners stayed flat. No leak.

## 2.12.7 Sign-in says so when the connection is slow (pushed 26 Dec)
I re-ran the sign-in against a connection that never answers, drops, rate-limits and answers slowly. All of those already end with a clear message and a usable button (no endless spinner, no double sends). One gap: while it waited, the screen said only "Signing in…" for up to 25 seconds, which looks stuck.
- **Fix:** after 8 seconds of waiting, a line appears under the button: "Slow connection. Still trying…". It disappears when the answer arrives or the wait ends. Works for Sign in and Create account.
- Tested: hint at 10 s on a never-answering connection, gone once the "taking too long" message shows; quick answers never show it; drop and rate-limit cases unchanged. Syntax, Back-button, boot and Today-screen tests pass. Not tried on a real slow network.
- Service worker cache lb-95 (LB_BUILD lb-95).
- Undo: revert to 2bc9a25.

## 2.12.8 The "Going to sleep" button is no longer squashed (pushed 26 Dec)
I walked the first minute as a brand-new person in four editions: open the app, tap New box, add the first idea, fill it in, Finish, and see the streak start at 1. No dead ends and no errors. One visible fault on the way:
- **Fix:** on the Sleep log page the "Going to sleep" button at the top was squeezed to 90 px wide, so its label wrapped onto three lines and was cut off at the top and bottom (it had been like this for a while, not new). It now keeps its size and stays on one line (about 167 px). Same rule covers the other timer buttons (Start, Stop).
- Tested at 390, 360 and 320 px wide in three editions: button whole, nothing sideways, hint text beside it wraps. Syntax, Back-button, boot, tap-size and 320 px checks pass. Not tried on a real phone.
- Service worker cache lb-96 (LB_BUILD lb-96).
- Undo: revert to d53ae62.
- **For your call, not changed:** tapping Finish on a box with nothing filled in still counts it and starts the streak (the hint says "Fill in what fits and leave the rest"). That is how it works now; tell me if an empty box should not count.

## Checked 26 Dec (late), nothing to change (no release)
- Added each of the ready-made boxes in Clean Boy and Reading Girl at 320 px wide (the narrowest phones) and looked for buttons whose label wraps onto several lines, is cut off, or pushes the page sideways. Only the Sleep log button (fixed in 2.12.8) was affected; everything else is fine.

## Checked 26 Dec (night), nothing to change (no release)
- **Progress and the other main screens with odd data:** empty logbook, one day, one month, 14 months, dates 3 years ahead and 40 years back, and entries with huge, negative, zero, tiny, blank and non-number values. Opened Today, Progress (Insights, Month, Year), History and Settings in four editions at 320 px. No "NaN", "undefined" or "Infinity" text, no sideways overflow, no errors.

## Checked 27 Dec, nothing to change (no release)
- **Reading page book lookup ("Find it"):** tried the lookup against a good answer, no match, server error, rate limit, dropped connection, a never-answering server, a captive-portal web page and garbage data. Every case ends with a clear one-line message within 9 seconds ("Found it.", "No match. You can still type it yourself." or "Could not reach the book list. Try again later."), nothing is half-filled, and there are no errors. Offline gives its own message straight away.

## 2.12.9 A partner's shared box can no longer run code in your app (pushed 27 Dec)
I tested "Share this box" the way someone with bad intentions would: a partner whose shared data contains tricks instead of normal values. Two real holes, both only reachable by a person you have connected with through a share code:
- **Hole 1, streak number.** The partner's streak was put on your screen as raw page code. A streak of `<img … onerror=…>` ran the partner's code inside your Settings page the moment it loaded (and on the Today row). It is now turned into a plain whole number (0 to 99,999).
- **Hole 2, box id.** The id of a shared box was placed inside the Open button's code. An id with a quote in it ran the partner's code when you tapped Open. Ids are now cleaned to letters, numbers, dash and underscore. A damaged id just means that row shows "Could not load it".
- **Smaller:** a partner could set a rating scale to a billion steps and freeze your phone when you open their page; scales are now capped at 10 steps. Day keys that are not real dates are ignored when choosing which day to show.
- Names, box titles, notes and labels from a partner were already shown safely; checked again with markup in every one of them.
- Tested with a stand-in server returning a hostile partner: before the fix two code-execution flags fired, after the fix none; the partner page opens, shows the markup as plain text and a normal scale. Cloud sync (3 scenarios), the data-injection tests, Back-button, boot, tap tests and syntax pass. Not tried against real Supabase data.
- Service worker cache lb-97 (LB_BUILD lb-97).
- Undo: revert to 074cb5f.
- Not changed, on the server side: the database lets the sharer write any content into what the partner receives. The app now defends against it. A server-side check on the shared data shape would be a second layer (needs your yes to apply to the database).

## 2.12.10 Damaged or tampered day entries are dropped when data loads (pushed 27 Dec)
Following the partner-sharing fix, I looked at every other way data gets into the app from outside: a backup file you restore, and data coming back from your cloud copy. Everything it contains is run through one loader. I put a hostile entry in a backup: a day whose date label was code instead of a date (`');window.__k1=1;('`). Opening History and tapping that row ran the code, because the date label is used to build the row's tap action.
- **Fix:** when data loads (from this phone, a backup file or the cloud), any day entry whose label is not a real date shape (YYYY-MM-DD) is dropped. Real days are untouched: a 27-day logbook with 3 bad entries added came back as exactly 27 days.
- Tested: tampered backup imported, History shows the 27 real days, nothing runs. Backup, cloud sync (3 scenarios), data-injection, repair, boot, Back-button, tap tests and syntax pass.
- **Not changed (small risk, say if you want it done):** other labels inside a backup, such as the id of a custom box, are still trusted the way the app writes them. Using them against you needs someone to talk you into restoring a hand-made backup file, and the restore sheet from 2.12.3 shows what will be replaced before anything happens. Making every label safe would mean touching most of the app's tap handlers.
- Service worker cache lb-98 (LB_BUILD lb-98).
- Undo: revert to 32ac134.

## Checked 27 Dec, nothing to change in the app (no release)
- **Settings:** switched Dark/Light, Vibration, Sound, Assist Mode on and off and the Timer on box pages, then reloaded. Every choice was remembered and toggled back cleanly. No errors.
- **Test scripts saved:** the 46 checks I run before each release are now in the `tests` folder next to this changelog, with a README that says how to run them and what each covers, so the safety checks do not depend on this one working session.

## 2.12.11 "Copied" is only shown when something was really copied (pushed 27 Dec)
I ran a random-tap test: about 1,500 random taps, inputs and Back presses (odd text, huge numbers, emoji) across five logbooks, two rounds. No crash and no blank screen. It did catch one thing: when a phone or browser refuses clipboard access, two buttons still said "Copied".
- **Account recovery code (sign-up):** the Copy button said "Copied" even when nothing was copied. A person could believe the code was saved when it was not. Now it says "Copied" only if it worked; otherwise the code is selected and the message says "Selected: copy it".
- **Weekly recap Share:** same fault, and it also raised an unhandled error. Now it says "Could not copy" if the copy is refused.
- Other copy buttons (invite code, in-app browser link) were already correct.
- Tested: clipboard refused vs allowed on the recap share ("Could not copy" / "Copied"), no errors; random-tap runs with no errors; syntax, Today screen, Back-button, boot, sign-in and backup tests pass. The sign-up recovery-code button was checked by reading the change, not by a full sign-up run.
- Service worker cache lb-99 (LB_BUILD lb-99).
- Undo: revert to 3294577.

## Checked 27 Dec, nothing to change (no release)
- Random-tap test again with new seeds in **dark mode** and in **Assist Mode** (five logbooks, 250 steps each, odd text and numbers): no errors, no blank screens. Assist Mode at 320 and 360 px on Today, Progress, History, Settings and every box page: nothing runs past the screen edge.

## 2.12.12 The Timetable page no longer tells you to tap Finish (pushed 27 Dec)
I tested the Timetable: painting hours with a box, then looking at Home at 9:30, 11:59 PM, midnight, an unpainted hour, and across daylight-saving days (Los Angeles spring and autumn, including the repeated 1:30, and Auckland). At a painted hour Home opens that box. At an unpainted hour it shows a quote. No wrong answers, no errors.
- **Small fix:** the first-time tip on the Timetable page said "Tap Finish when you are done so the box counts", but the Timetable has no Finish button. The tip is no longer shown there (the page already has its own three-step explainer). Tips on normal box pages are unchanged.
- Service worker cache lb-100 (LB_BUILD lb-100).
- Undo: revert to 96ddb34.

## 2.12.13 The Book vault page no longer tells you to tap Finish (pushed 27 Dec)
I put the Book vault (Reading logbooks) through a heavy test: 400 books with odd titles (a 180-letter title, one long word, emoji, Arabic and Japanese text, empty titles, code-like text such as `<img onerror>` and `'+alert(1)+'`), odd page counts (zero, negative, huge, text) and odd shelves, on all four shelves (Reading, Finished, TBR, DNF) at 320, 360 and 390 px. Nothing ran past the screen edge, nothing in a title was ever run as code, each shelf redrew in about a quarter of a second, no errors. Also tried: Pages, Move to and Remove on odd books; removing the book you are currently reading (it clears cleanly and the Reading Log still opens); adding your own title with "Other" (limited to 80 characters, Enter adds it, long unbroken words wrap).
- **Small fix:** the first-time tip on the Book vault page said "Fill in what fits and leave the rest. Tap Finish when you are done so the box counts", but the Book vault has no Finish button. The tip is no longer shown there (the page already explains itself under its title). Tips on the Reading Log and other pages are unchanged.
- **Not changed:** a hand-made backup with a negative page count shows "-5" in the Pages sheet. The app cannot make that number itself, so it only matters for an edited file.
- Service worker cache lb-101 (LB_BUILD lb-101).
- Undo: revert to d24cfa4.

## 2.13.0 First-screen phone: rises out of the shadow on phones, and always shows the real logbook (pushed 27 Dec)
You reported that on a phone the first-screen phone looked ugly, that the shadow and reveal were missing, and that it showed a drawn stand-in screen. The cause: the shadow, the mouse spot and the real screen only switched on for a computer with a mouse and a wide window. Phones, tablets, touch laptops, "Desktop site" mode and narrow windows all got the old cropped phone with a fake, drawn screen (grey circles and a red card), and a flat cut at the bottom.
- **Phones, tablets and touch screens:** the phone now stands whole (not cut off) below the headline. It starts in the shadow, a dim ghost with a wide dark pool under it, and as you scroll it rises, grows to full size, brightens and the shadow tightens under it. It is fully there after about 300 px of scrolling (a bit less on tall phones, a bit more on small ones). Scrolling back up sinks it back into the shadow. On a wide touch screen (iPad, Desktop site), where the phone sits next to the headline, it rises out of the shadow once when its screen is ready.
- **The screen is the real logbook** (same edition as the demo), loaded a moment after the page, behind the demo. It cannot be touched; tapping the phone takes you to the demo, as before. Until it is ready you see a plain screen with a small spinner, never a drawn stand-in.
- **If the real screen cannot load** (Data Saver on, a 2G line, a very small phone, offline or blocked): a plain screen with just the logbook mark, nothing drawn to look like content. This also fixes computers on Data Saver, which used to spin forever.
- **On a 3G line** the real screen waits until the phone is about to come into view, so it does not compete with the page.
- **Computers with a mouse and a wide window:** unchanged (ghost phone, small spot that follows the cursor). Narrowing the window under 900 px switches to the scroll version and back, live.
- **Reduced motion** (phone setting): the phone is simply shown whole, nothing moves.
- Tested in Chromium at 320, 390, 820, 1180 and 1440 px (touch and mouse), light and dark; scrolling with the processor slowed 4x had no slow frames; no errors; tap goes to the demo. Not tested on a real phone or in Safari.
- Not touched: the demo, "Create your own", the iPhone offer under the demo, the price line, the logbooks.
- Undo: revert to 1739d48.

## 2.12.14 Reading Log: "Of this book" and "Pages left" now work (pushed 27 Dec)
While testing the Reading Log I found that two of its four tiles never showed anything for people who pick their book from the Book vault: "Of this book" and "Pages left" stayed at a dash, because they were reading old page fields the vault flow no longer fills in. (After a timed reading session they could also show wrong numbers, for the same reason.)
- **Fixed:** both tiles now come from the book you are reading: its page count and the page you are on. With a 600-page book at page 100 you see 17% and 500 pages left; type 130 in "To p." and they change to 22% and 470 straight away, without a redraw. "To finish" uses your average of the last 14 reading days, as before.
- If the book has no page count (or none is picked), the tiles show a dash, as before. A page past the end of the book shows 100% and 0 left. Absurd page counts (over 100,000) are ignored.
- Tested at 320 px with no book, a book, typing and clearing the page, and 14 odd values (zero, negative, text, huge, decimals, empty): no wrong numbers, no errors, nothing past the screen edge; random-tap test across five logbooks clean.
- Service worker cache lb-102 (LB_BUILD lb-102).
- Undo: revert to 5f654f6.

## 2.12.15 Book vault: the "Tap Finish" tip is gone in every logbook (pushed 27 Dec)
2.12.13 hid the misleading first-time tip ("Fill in what fits and leave the rest. Tap Finish when you are done so the box counts") on the Book vault, but only for the Reading logbooks. In the other four logbooks (Clean Boy, Clean Girl, Sober, Hustler) the Book vault is a different page and still showed it, although it has no Finish button. I checked all five logbooks from Settings, Book vault: the tip is now gone in each. Tips on the Reading Log and the other pages are unchanged.
- Service worker cache lb-103 (LB_BUILD lb-103).
- Undo: revert to ebe245f.

## 2.12.16 Reading: a timed session now moves your book forward (pushed 27 Dec)
When you timed a reading session and typed the pages you read on the finish screen ("From 100, To 130"), only half of it was saved properly. The day's page count was right (30 pages), but the rest disagreed: the Pages card showed "From 100 → To 100", the book stayed at page 100 in the Book vault and the "Of this book" tile stayed at 17% instead of 22%, and the book's page-by-day record was not updated. Typing the page in the Pages card did not have this problem.
- **Fixed:** finishing a timed session now saves the page you stopped on, the page the day started on and the pages read, then updates the book the same way the Pages card does. After reading 100 to 130 the card shows From 100 → To 130, 30 pages, the book is at page 130 and the tiles show 22% and 470 pages left. A second session the same day adds to it (130 to 150 gives 50 pages, 25%, 450 left), and typing a page by hand afterwards still works.
- **Small change:** on the finish screen "From" is now filled in with the page your book is on when nothing was logged yet today (it was empty before). It still shows the last page you stopped on if you already logged one.
- Checked and fine: the timer survives reloading the page and the app being closed for 26 minutes (the time keeps counting, as it should for a paper book); the finish screen's numbers start at 0 and count up, which is by design.
- Tested signed in (a stand-in sync server), reading logbook, 360 px: reload mid-session, 26 minutes away, two sessions in one day, hand-typed page afterwards. Random-tap test across five logbooks clean. New test scripts saved: VAULT, RTILES, RTIMER, LANDPHONE.
- Service worker cache lb-104 (LB_BUILD lb-104).
- Undo: revert to 2cf5bb4.

## 2.12.17 (27 Dec 2026)
- **Fixed:** Progress → "Personal bests" read "1 boxes" and "1 pages" when the best was 1, and showed dates as raw text (2026-07-12). It now says "1 box" / "1 page" and shows "Jul 12" (with the year, "Mar 9, 2025", for another year). Applies to every edition's Progress tab.
- Checked and fine (no change): a year of reading data (420 days, 14 books, a book with a very long and odd title) in the Reading editions at 320 and 390 px. Today, Progress, History and Settings all opened in about 0.7 s, nothing wider than the screen, no "NaN" or "undefined" text, no errors.
- Tested: Reading edition with 1 page / 88 pages / 1 box, Clean edition with 3 boxes and steps, 360 px. Random-tap test across five logbooks clean. New test script saved: BESTS, RH1.
- Service worker cache lb-105 (LB_BUILD lb-105).
- Undo: revert to 13feef1.

## 2.12.18 Month as a PDF: long links and long unbroken text no longer get cut off (28 Dec)
I checked the "Search your days" code (it is safe: text is escaped, matches use plain text search, not patterns) and the Month as a PDF export (it draws on a canvas, so nothing can run as code). The PDF had one real fault.
- **Fixed:** in the PDF, a word wider than the page (a pasted link, a row of emoji, a very long unbroken string) ran past the right edge and was cut off. Now it is broken into pieces that fit inside the margins. All 300 emoji in a test note are on the page, and a 3,000-letter word wraps over many lines. A 100,000-letter word makes 51 pages in a few seconds without errors.
- Notes with normal spaces are unchanged: a month of ordinary notes (13 pages) came out pixel-for-pixel identical before and after.
- Tested: Chrome-type browser (Chromium), 390 px phone, Clean Boy logbook. Random-tap test across five logbooks clean. New test scripts saved: PDFLONG, PDFNORM.
- Not changed: a long link is split mid-word (it is a picture of text, not a clickable link, in a PDF).
- Service worker cache lb-106 (LB_BUILD lb-106).
- Undo: revert to a77cf63.

## 2.12.19 Import from Daylio: bad dates, stray quote marks and huge files (28 Dec)
I fed the Daylio CSV import (Settings → Import from Daylio) eleven kinds of files: a normal one, impossible dates, future dates, hostile text, a 100,000-character mood, a 6 MB note, an empty file, a header-only file, one column, semicolon-separated, binary garbage, and 20,000 rows. Three real problems came out.
- **Fixed, impossible or future dates:** a row dated 2026-13-45, 0000-00-00, 2026-02-30, 1900-01-01 or 9999-12-31 used to create a broken day. History then showed "Invalid Date". Now only real dates from 1990 up to today are imported. Other rows are left out, and the preview says how many ("7 rows were left out because the date is not a real date or is in the future").
- **Fixed, a stray quote mark scrambled the rows after it:** a quote in the middle of a field (5" pizza, a"b) was treated as the start of a quoted block and swallowed the following columns. A quote now only opens a quoted field when it is the first character of the field. Properly quoted notes with commas, doubled quotes and line breaks still import correctly.
- **Fixed, no size limits:** a 100,000-character mood and a 6 MB note were stored as they were. Moods are cut at 40 characters and a day's note at 20,000 characters. A file over 30 MB is refused with a plain message and nothing is changed.
- **Small wording fix:** "1 days found" and "1 days added" now say "1 day".
- Checked and fine: empty, header-only, one-column, semicolon-separated and garbage files all say "That does not look like a Daylio file" and change nothing. A file with a BOM and Windows line endings imports. 20,000 rows (1,800 days) import in well under a second. Pasted code in moods, notes and activities is shown as plain text, nothing runs. Same results in the Clean, Reading, Sober and Hustler logbooks.
- Noticed, not changed: the Hustler logbook creates empty day entries for yesterday, today and tomorrow when it opens (and one called "undefined" in the landing-page demo only). They hold no data, do not show in History or counts, and the "undefined" one is dropped on the next load. The demo is off limits without your yes, so I left it.
- Tested: Chromium, 390 px phone. Random-tap test across five logbooks clean. New test scripts saved: DAYLIO, DAYLIO2.
- Not tested: a real Daylio export (the code still says so in its comment). Column names are the ones Daylio documents.
- Service worker cache lb-107 (LB_BUILD lb-107).
- Undo: revert to 1d50895.

## Checked 28 Dec, nothing to change (no release)
- **Backup and restore with photo-heavy logbooks:** restoring backups of 2, 4 and 5 MB works (the rescue copy gives way to make room when needed). A 7 MB backup is refused with "Backup is too large for this device. Nothing was changed" and the logbook is untouched. A single saved value over 3,000,000 characters (a photo of about 2.2 MB) is refused as "Could not read that file", which is a vague message, but the app never produces photos that large (they are shrunk to a few hundred KB), so I left it.
- **Release gate for 2.12.19 (c6f7d82):** all 60 test scripts re-run one by one: all finished, every PASS line passed, and the "errors" and "bad" lines that showed up are the expected ones (the tests inject errors on purpose, and the bad-backup cases are meant to be refused). Known quirk, unchanged: the Reading page's three "pill" chips sit inside a sideways-scrolling strip and the width test lists them.
- Test tooling: the first run of the gate broke halfway because I edited a file in the outputs folder while it ran. The scripts now run from a private copy (new file RUNALL.sh). SWOFF now expects lb-107.

## 2.14.0 Movement box: a new rep counter that follows your motion (29 Dec)
The "Count reps with motion" counter in the Movement box (Time it, then Count reps with motion) had one rule: count a rep when the phone's total shake goes over a fixed limit. That works for jumping jacks and fails for slow, smooth moves. I built a phone-movement simulator (ten exercise styles: squats with the phone in the pocket or on the chest, push-ups with the phone on the back or in an armband, sit-ups, curls, pull-ups, jumping jacks, "something else"; random phone angles, sensor noise, trembling, wobbles, slow drift, rests and tiring reps) and measured the old counter. On 40 simulated sets per exercise it counted about 0 to 25 percent of the sets right and was 6 to 11 reps short on squats, push-ups, sit-ups and curls. Walking with a set open added about 22 false reps in 25 seconds.
- **New counter (RepDet):** it finds the direction the phone moves along most (so it does not matter how the phone sits or tilts), looks for a regular one-bump-per-rep rhythm in three signals and counts from the one that is steadiest. It learns your pace as you go and ignores a bump that is not on the beat unless the next one confirms it. Picking the phone up, putting it down and walking add nothing for slow moves.
- **Results on simulated sets (30 per style, same rules the app uses):** 92 percent of sets are within one rep of the truth (57 percent exact), against roughly 10 percent within one rep before on the slow moves. About the same at 30 Hz and 100 Hz sensor speed, if the browser reports g instead of m/s², and if the phone's axes are flipped. Lying still, walking and picking the phone up count 0 on squats. Weakest style: squats with the phone on the chest, 87 percent within one rep.
- **Learns your pace per move:** after a set of 4 or more reps it remembers about how many seconds one rep takes you (kept on this phone only, key lb-rp-tempo) and starts the next set from that. The set log keeps the pace too.
- **A live movement bar** under the big number shows how much the phone is feeling. If it never moves, the phone is somewhere it is not moving with you.
- **A better hint line:** "Counting by motion. Start your first rep." then "Following your pace, about 3.4 s a rep." Nine seconds of nothing: "Hardly any movement felt. Move the phone to where it moves with you, or count with +." After you stop: "Looks like you stopped. Tap Next to save this set."
- **Two new switches in the setup sheet (both off):** "Say the count" (the phone says each number out loud, for pocket mode) and "Next set by itself" (moves on to rest when you have stopped for a while, at least 7 seconds, and only after 2 reps). Your choices are remembered.
- **Feel:** the number pops a little on each rep (not with Reduce motion on). If two reps are confirmed at once the buzz is a double tap.
- **Safety net:** the older counter is still in the app. If the new one ever throws an error, the old one takes over for the rest of the session and the screen shows the plain hint.
- Quick moves (jumping jacks, "something else") cannot tell a brisk walk in the pocket from reps. If you walk into position with a jumping-jack set open it can count steps. Press + or − to fix it.
- Tested: the shipped counter pulled out of the page and run on the simulator (REPDET), the real Movement box in Chromium at 390 px fed synthetic phone-motion events: counts, bar, hints, pace saved, numbers said aloud, next set by itself, backup counter, walking adds nothing (REPUI). The full gate of all test scripts. Screenshot checked.
- **Not tested: a real phone.** All of the numbers above come from the simulator I wrote, not from a person squatting with an iPhone in the pocket. Real phones differ (how often the sensor reports, how the pocket moves). Please try it on a real set and tell me what it counts (push-ups on the back and squats in the pocket are the hardest). Safari on iPhone is untested.
- Service worker cache lb-108 (LB_BUILD lb-108). Landing page, the demo and prices untouched.
- Undo: revert to c6f7d82.

## 2.14.1 Movement box: an optional motion file, so the counter can be tuned on real phones (29 Dec)
2.14.0 was tuned on simulated motion only. This release adds a way to get the real thing without any guessing.
- **New switch in the Count reps setup sheet, under "For tuning": "Motion file", off by default.** When it is on, the app keeps the phone's motion readings (and the reps it counted, your + and − taps, and the final number) for each set in memory on the phone while you work out. Nothing is stored in the logbook, written anywhere or sent anywhere.
- **Save motion file** appears after each set (between sets and on the finished screen). It makes one small file (about 150 KB per minute of exercise) with every set since you pressed Start. On phones that support it you get the share sheet (send it to yourself, AirDrop, Drive, a chat). Otherwise it downloads. The file is only sent if you send it.
- **How to use it:** switch Motion file on, do a set, fix the number with + or − so it is the true count, tap Next, then Save motion file. Send me the file and I can replay your real squats through the counter and tune it on real data.
- The setup sheet's first-time note still says nothing is recorded or sent. That is true while the switch is off.
- A new tool in the tests folder, REPLAY.js, replays a saved file through the shipped counter and prints true, live and replayed counts for every set (it uses the file's own clock, so the replay matches what the app counted live exactly; the new test checks that).
- Tested: switch off keeps nothing and shows no save button; switch on keeps the set, saves a file with the right name, readings at about 60 Hz, counts, taps and final number, and replaying it gives the live count exactly (REPUI). The full gate of all test scripts.
- Service worker cache lb-109 (LB_BUILD lb-109). Landing page, the demo and prices untouched.
- Undo: revert to cb2de58.

## 2.14.2 Movement box: a clear message when motion access is refused (29 Dec)
- **iPhone asks permission before the motion sensor can be used.** If someone tapped Don't Allow, the box said "No motion sensor found", which sends people hunting for a broken sensor. It now says "Motion access was refused. Count with +, or allow it in your browser's settings for this site." Counting with + and the set log work as before. A phone with no motion sensor at all (or a computer) still says "No motion sensor found".
- **Say the count is primed on the Start tap.** iPhone only lets a page speak after a tap, so a remembered "Say the count on" from last time could stay silent. Start now primes the voice (silently) so the numbers speak.
- Checked, no change needed: the rep screens (setup sheet, counting, pocket mode, rest) at 320, 360 and 390 px, at 130 and 150 percent text, in dark mode and in four editions: nothing runs past the screen edge. The counter held up with sensor readings that arrive in bursts, with 25 ms of delivery jitter and with the clock stepping back 50 ms (92 to 95 percent of simulated sets within one rep, same as before). I also tried a rule to drop a last count that falls off the beat (someone reaching for the phone). It gained about 1 percent on the simulator, so I left it out.
- Tested: new UI checks for refused access, granted access and counting with + after a refusal (REPUI). The full gate of all test scripts.
- Service worker cache lb-110 (LB_BUILD lb-110). Landing page, the demo and prices untouched.
- Undo: revert to 79bf1c8.

## 2.14.3 Guided Stretch: the last move no longer overstays, and the circle stays in range (29 Dec)
I ran every guided session start to finish on a fast clock (Breathing in the box, 4-7-8 and coherent patterns, Wind down, Meditate, Stretch): each one ends by itself, pause does not count time (a two-minute pause added nothing), the day gets the session, and the "How calm do you feel now?" rating saves. One quirk in Stretch:
- **A 5-minute Stretch showed "0 s" for the last 30 seconds and the circle grew past its size.** Moves were fixed at 45 seconds each, and 5 minutes does not divide into 45-second moves, so the sixth move ran 75 seconds: the countdown sat at 0 and the circle kept growing (up to about 1.27 times its size). Moves now share the session evenly (six moves of 50 seconds for 5 minutes, twelve moves of 45 seconds for 9 minutes), the countdown always has time on it and the circle stays in range. The 9-minute session is unchanged.
- Everything else in Guided checked out: the circle stays between 0.42 and 1.0 for Breathing, Wind down and Meditate, and no page errors in any of them.
- Tested: the new GUIDED script (all six sessions, pause and resume in the middle, calm rating). The full gate of all test scripts. On 30 Dec the gate reported one failure in BOOT2 ("main replaced by the daily copy"). It was the test, not the app: it told old and current data apart by looking for the text 2026-12-30, which is also in the current data once the calendar reaches that day. The test now uses a fixed old date (2025-01-15) and passes. The same failure showed on the previous release when I re-ran it, so it is not from this change.
- Service worker cache lb-111 (LB_BUILD lb-111). Landing page, the demo and prices untouched.
- Undo: revert to facbb45.

## 2.15.0 Finish animation of the live boxes: no confetti clump, buzz in step, goal-time pulse (30 Dec)
You asked me to check the animation when a live box finishes (Movement, Reading, Mind & Focus, Guided). I ran each one to its finish on a fast clock, took frame-by-frame pictures and timed every part. Found and fixed:
- **A pile of confetti sat on the ring for about a second before it launched.** All 46 pieces were visible, stacked in the middle, from the moment the finish screen opened, so it looked like a small clock face or a glitch. They now stay invisible until they fly out.
- **A ghost ring and a ghost burst of rays showed before the check.** The ring started half size and faint, and the rays and the shock ring sat visible in their first frame while they waited for their turn. The ring is now full size from the first frame and draws its circle, then the tick, and only then does the pop, the rays and the confetti happen.
- **The buzz fired a full second before anything happened on screen.** It now fires when the tick lands (about 0.9 s after the finish screen appears), together with the pop and the confetti.
- **Slightly faster.** Everything after the tick comes about a quarter of a second sooner, and the numbers count up in step with the picture. The whole finish takes about 2.2 s after the seal instead of 2.8 s, and the Close button is ready sooner.
- **Reaching the target time now has a visible moment.** Before, there was only a buzz (and a chime if sound is on) and the clock quietly changed to "Past your target". The big clock now gives one short pulse in the accent colour when the target is reached.
- Checked, no change needed: the "seal" when you tap Done (0.4 s) is on purpose and stays. Reduced motion shows the finished screen at once with the final numbers, no confetti and no buzz sync needed. Reading, Mind & Focus and Guided share the same finish screen, so they got the same fixes. No page errors.
- Tested: the new FINANIM script (Movement, Reading, Mind & Focus: goal pulse and buzz, no confetti or rays before launch, ring full size, buzz timing, pulse clears itself; reduced motion shows everything at once). The full gate of all test scripts.
- Service worker cache lb-112 (LB_BUILD lb-112). Landing page, the demo and prices untouched.
- Undo: revert to 49dd7a2.

## 2.16.0 Monthly objective card (asked 30 Dec, shipped 31 Dec)
You asked for one objective with things that need doing, each worth some points, a bar that fills with every tap, linked to the daily boxes, and a congratulation animation when it is done. You also asked me to say whether it already existed. It did not: there was a one-at-a-time "Side quest" and, in the hustler edition, a monthly objectives page, but nothing with points per task or a bar that fills by tapping.
- **Where it lives.** Monthly pages: a new first tile "Monthly objective" in Setup and more (it says "Not set yet", "40 of 100 points" or "Complete"). Once an objective is set, a card shows on Today with the bar and the quick-tap buttons. Tapping the card or the tile opens a full screen.
- **Setting one up.** Name it (or start from Get stronger, Read more, Stay consistent), pick the points that fill the bar (50, 100, 200, 300 or your own number), then list the things that count and what each is worth. Plain things you tap ("An extra workout +15") and daily boxes you link ("Finish Movement +10").
- **Taps fill the bar.** Each tap adds that thing's points, the bar slides up, the number counts up, there is a small buzz, and "Undo" takes the last tap back. The full screen lists every tap.
- **Linked boxes count by themselves.** Finish the linked box on a day and its points are added. The box page shows a small line "Counts toward your objective: +10". When you are on another screen a quick toast says "Objective +10. 40 of 100".
- **Done.** When the bar reaches the goal a congratulation screen plays: a ring that fills to the goal, a check or a medal with a burst of rays, confetti, tiles with points, days and things done, a message that fits how fast you did it, and a buzz. Reduced motion shows the same screen without movement. It plays once and does not replay after a reload.
- **Month end.** The objective belongs to its month. After the month ends the card says so and offers "New objective" or "Close", and the old one is kept in an Earlier objectives list.
- **Edit and remove.** Editing keeps old taps at the points they had when you tapped. Removing needs two taps.
- The demo on the landing page shows none of this. Prices untouched.
- Tested: new OBJECTIVE script (34 checks: set up and refusals, taps and undo, linked box, edit, completion screen and its one buzz, no replay, month end, new objective, reduced motion at 320 px, demo untouched), all other scripts still pass.
- Service worker cache lb-113. Undo: revert to d6041a3 (and 2.17.0 on top of it first).

## 2.17.0 Muscle card (asked 30 Dec, shipped 31 Dec)
You asked for a body split into muscles where the ones you worked light up after you finish a workout.
- **The figure.** A front and a back view, split into 13 muscle groups: chest, shoulders, traps, biceps, triceps, forearms, core, back, lower back, glutes, quads, hamstrings, calves.
- **It works out what you trained from what you wrote.** The Movement type ("Push Day", "Leg Day"), every exercise name (including the ones the rep counter saves) and the log text are read. "Bench press" is chest with triceps helping, "Leg curl" is hamstrings and not biceps, "Running 5k" is the legs, "Plank" is core, plain stretching lights nothing. About 30 kinds of exercise are understood. The main muscles light fully and the helpers softly.
- **Where it shows.** On the Movement page, a card sits right above the Finish button. Before you finish, the muscles you have planned show pale ("Planned, lights up when you finish"). When you press Finish they light up one by one with a glow, after the "Movement done" popup has cleared. On the finish screen of the live Movement timer, a small lit figure and the muscle names appear under the numbers, with a soft tick as they light.
- **Day and Week.** A switch on the card shows the last 7 days instead: darker means worked more often, with "Not yet: ..." listing what you have not trained. Days you logged without pressing Finish count once the day is over.
- **You can correct it.** Tap a muscle on the figure, or "Edit muscles" for 13 buttons, to add one the guess missed or take one off. A bare timer session with no exercises shows no figure on the finish screen, and the card on the page invites you to tap what you trained. Editing muscles does not count as doing the workout.
- Also in this release: the objective card's buttons used white text, which was hard to read on the lighter colours of the dark themes. They now use each edition's own button text colour.
- The demo on the landing page shows none of this. Reduced motion lights everything at once with no animation. Prices untouched.
- Tested: new MUSCLE script (16 exercise-word checks, empty, planned and finished states, light-up timing, no replay after reload, edits and their saving, week view, finish screen and its haptics, no figure on a bare timer or Mind & Focus, reduced motion and 320 px, four more editions including dark, demo untouched) plus the full run of every script.
- Service worker cache lb-114. Undo: revert to ff7a37c.

## 2.17.1 Objective card: damaged saved data can no longer hide it (1 Jan)
I checked that the two newest cards survive a backup, a restore and a sync. They do: both live inside the same saved data as everything else, so a backup file carries them and a restore brings them back with their taps, history and muscle corrections. While checking I scrambled the saved data on purpose and found one real weakness.
- **Found:** if the saved monthly objective held one bad entry (a blank item, a tap with no time, a goal of 0, a month that is not a month, which an old or hand-edited backup or a bad sync could produce), the whole "Monthly objective" tile vanished from the Monthly pages, so you could not even open set-up to start over. A goal of 0 also showed "NaN to go" on the Today card.
- **Fixed:** the objective now tidies its saved data the first time it is read: names and titles become text, numbers are kept in a sensible range, blank or broken items, taps and old months are dropped, and a bad month or start day is replaced. Good data is left exactly as it was. The tile and the set-up screen always stay reachable.
- The muscle card already ignored junk in its corrections, so it needed no change. I also scrambled each of the 20 top-level saved sections three ways (text, a list with a hole, an object with a hole) and reloaded: nothing else threw and Today, History, Look back, Settings and the tracker all still opened.
- The demo on the landing page, prices and everything else are untouched.
- Tested: new OBJDMG script (9 kinds of damaged objective, 4 kinds of damaged muscle data, no errors, tile still there, no NaN or undefined text on the card, tile or screen, tapping the tile opens a usable screen; and a real backup file restored through the Restore button keeps the objective, its 2 taps, its history and the muscle corrections). It fails on the old build (the tile disappears) and passes on this one. The full gate: all 67 scripts finish and none fail. Chromium only, not a real phone.
- Service worker cache lb-115. Undo: revert to 43cb411.

## 2.18.0 Timetable: one look, one vocabulary, no box-only extras (2 Jan)
I went through every place the timetable shows up (the Timetable page, the first-run "Paint your day" step, the Home card, the Setup tiles, dark mode) at phone width and lined them up against each other.
- **Found and fixed:** the Timetable page, Vision Board and the vault pages showed "Add a why", "Your usual ... Use it" and "Share this box". Those belong to daily boxes, so on setup pages they were confusing (you were offered to share a Timetable). They now appear on boxes only.
- **Found and fixed:** the Home card "Nothing linked to this hour - set it up in Timetable" was cut off with "...". It now wraps and reads in full.
- **Found and fixed:** the Timetable used four words for one idea (brush, paint, link, chain). It now says "Painting with: Food & Fuel", "Eraser", "Rename" and "no box: Sleep or Free", the same words as the first-run step and the Home card.
- **Found and fixed:** the Monthly objective tile used the same target icon as Vision Board, so two neighbouring tiles looked identical. It has its own flag icon.
- **Not changed (your call):** the first-run flow shows "Step 1 of 3" on both "How it works" and "Paint your day" because both belong to the first group of three; and "Paint your day" needs all 24 hours set before Continue while the page says "Free is fine" (Free counts as set). Tell me if you want either changed.
- The demo on the landing page, prices and all other screens are untouched.
- Tested: new TTCONS script (setup pages have none of the box-only extras, boxes keep them, one vocabulary in every mode, Home text not cut, own icon). The full gate: all 68 scripts finish and none fail. Chromium only, not a real phone.
- Service worker cache lb-116. Undo: revert to f80705a.

## 2.18.1 Timetable: the Reading editions use the same Timetable as everyone (2 Jan)
You asked me to make sure the timetable is consistent, and to keep the step counter and the 24-hour rule as they are. I compared the Timetable in all seven editions, light and dark.
- **Found and fixed:** Reading Boy and Reading Girl had a completely different Timetable page ("Your reading day", a list of Morning, Midday, Evening and Night chapters and a small "Classic painter view" link) while the other five editions, and the first-run "Paint your day" step in every edition, use the paint-your-hours grid. Now the Reading editions show the same grid, guide, palette and buttons as the others, with their reading card on top: reading hours, hours planned, pages a day, the daily page goal and the four quick reading slots (Morning pages, Lunch read, After work, Before bed). Tap a slot to paint that hour with Reading, tap again to clear it.
- **Gone with it:** the chapter list, the "Starting points" buttons on that page and the "Classic painter view" link. The other editions never had starting points on this page, and the first-run step no longer offers them either. Tell me if you want starting points back for every edition.
- **Found and fixed:** three different lines described the same timetable: Settings said "14 of 14 blocks filled", the Setup tile said "Updated just now", and the page said "14 of 24 hours planned". All three now say "N of 24 hours planned" (Settings says "Nothing planned yet" when empty).
- Dark mode and all seven editions checked at phone width: no sideways overflow, no clipped text, same look in each edition's own colours.
- Tested: new RTCONS script (the grid is there in 5 editions, Reading card only in the two Reading editions, slots paint and clear, goal saves, the three status lines match). Full gate: all 69 scripts finish and none fail. Chromium only, not a real phone.
- Service worker cache lb-117. Undo: revert to 8cd55a6.

## 2.18.2 Nothing is cut off on the smallest phones (2 Jan)
Routine check: I opened every edition at 320px wide (the narrowest phones still in use) on Home, Progress, History, Settings, Timetable, Vision Board and the Setup tiles, and looked for any text that ended in "...".
- **Found and fixed (4 texts):** "Deep work sessions" and "Level 1 · photos & routine" under the page tiles, "Nothing scheduled for this hour" on the Home hour line, and "Tap to pick a goal" on the Vision Board were all cut short. They now wrap onto a second line. Nothing else was changed: same words, same sizes, same look on normal phones.
- The Home hour line shows at most two lines; a very long box name still ends in "..." after that so the card never grows out of shape.
- No page scrolled sideways in any edition.
- Tested: new CUTTEXT script (all seven editions at 320px, nothing clipped, no sideways scroll; it fails on 2.18.1 and passes now). Chromium only, not a real phone.
- Service worker cache lb-118. Undo: revert to 64b0efe.

## 2.18.3 Tick boxes, week strip and small buttons work without a finger (2 Jan)
Routine check of tap sizes and labels across four editions at 390px and 320px, including large-text mode. Nothing looks different except one tiny text size; everything below is underneath.
- **Tick boxes** (Bucket list goals, exercise rows, checklists, night routine, the three daily objectives) had no name and could not be reached or switched with a keyboard or screen reader. Each is now a labelled tick box with a checked/unchecked state, reachable with Tab and switched with Space or Enter.
- **The week strip** on Home and Progress ("M 28, T 29..."): each day is now a button named like "Monday, December 28" (and ", today"), and only the chosen day reads as pressed. Enter or Space picks it.
- **"This week" header on Progress** is a named button with a bigger invisible tap area (it was 19px tall).
- **Must / Want / Someday tag** in the Bucket list: the text was 9px, now 10px, it has a name ("Priority: MUST. Tap to change."), and the invisible tap area is about 48px tall instead of 23px.
- **Remove-block button** on the Timetable has a bigger invisible tap area (30px to about 44px).
- A visible focus ring shows on these controls when used with a keyboard.
- Tested: new A11Y script (fails on 2.18.2, passes now); CUTTEXT still passes. Chromium only, not a real phone or a real screen reader.
- Service worker cache lb-119. Undo: revert to 5cdef6e.

## 2.18.4 The project's own files now live in the repo (2 Jan)
No change to the app or the website. Until now the test scripts, the release history and the release steps lived only in the working folder of whoever was doing the work. They are now saved in the repo itself, in a `_dev` folder.
- `_dev/README.md`: a developer guide: what each file is, how the app is built, how to run the tests, how to release, the owner's rules, and what is still missing.
- `_dev/tests/`: all test scripts (76 files), their README and the run-everything script.
- `_dev/CHANGELOG.md`: this file.
- The folder name starts with an underscore, so GitHub Pages does not publish it, and it is added to `.assetsignore` so the Cloudflare build skips it as well.
- Checked: the app files are byte-for-byte unchanged (no new build number); four of the tests were run from their new location and pass.
- Undo: revert to bdb7f2d.
