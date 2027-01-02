# Developer guide (not part of the website)

This folder holds everything needed to keep working on the project without the person or tool that wrote it. It starts with an underscore, so GitHub Pages does not publish it, and `.assetsignore` keeps it out of the Cloudflare build too.

- `README.md` (this file): how the project is laid out, how to change it, how to test it, how to release it.
- `CHANGELOG.md`: every release, newest last, with the commit to revert to if a release has to be undone.
- `tests/`: 70+ Node + Playwright scripts that drive the real app in a headless Chromium. See `tests/README.md` for what each one covers.

## What is in the repo

| Path | What it is |
|---|---|
| `index.html` | The landing page at cleanroutineco.app: demo (`#try`), "Create your own", account dashboard, Steady page, waitlist, owner control panel. Changes here need the owner's explicit yes. |
| `logbook/index.html` | The logbook app, one file (about 2 MB). Mostly minified, plus readable modules appended near the end (see below). Seven editions share it. |
| `logbook/sw.js` | Service worker (offline). `CACHE` here must equal `window.LB_BUILD` in `logbook/index.html`. |
| `logbook/` other | Icons, fonts, screenshots, `manifest.webmanifest`, `fonts.css`. |
| `backend/` | SQL and one edge function source for the Supabase project (journey, push, remind). The Steady (paid plan) SQL and functions are **not** in this repo. |
| `legal.html`, `whatsnew/` | Terms and Privacy (draft until a lawyer reviews them) and the "what's new" page. |
| `worker.js`, `wrangler.jsonc`, `_headers`, `.assetsignore` | A Cloudflare Worker setup that is built and tested but not switched on. Leave alone until the owner says to move the domain. |
| `CNAME`, `robots.txt`, `sitemap.xml` | Hosting details. GitHub Pages serves `main` at the custom domain. |

## How the app is built

- **One engine, many logbooks.** `?l=<edition>` picks the edition: `clean-boy`, `clean-girl`, `hustler`, `reading-boy`, `reading-girl`, `sober-boy`, `sober-girl` (or `custom` with name and colours). `<script id="ed-js">` defines them.
- **Saved data** lives in one object, `DB`, in `localStorage` under the edition's key (for example `cleanboy-logbook-v1`). Backup, restore and cloud sync copy the whole of `DB`, so any new saved field is included automatically. Anything read from `DB` must tolerate damaged or missing data (see the `tidy()` functions in the objective module and test `OBJDMG`).
- **Readable modules** are appended to `logbook/index.html` with clear anchors: `<script id="lb-objective">` (monthly objective card), `<script id="lb-muscle">` (muscle map, wrapped in `MUS:START/END`), `<script id="lb-a11y">` (names and keyboard for hand-made controls, `A11Y:START/END`), `<script id="lb-upd">` (picks up new releases), plus styles such as `<style id="lb-a11y-css">`. Put new work in a module like these and hook `render()` the way `lb-muscle` does, rather than editing minified code.
- **Minified core:** search for a function or class name with `grep -o` and a little context; do not open the file whole. Edit with a script that asserts the old text occurs exactly once.
- **Sign-in is required** to use a logbook; only the landing-page demo is open. Cloud features talk to Supabase (project in Tokyo) through edge functions: `connect`, `hook`, `delete-account`, `install-link` from the app.
- **Billing is off.** The switch is the database flag `app_flags.enforce_steady`. Do not turn it on without the owner.

## How to run the tests

```
cd <repo root>
python3 -m http.server 8191 &                  # serves the site the tests load
npm i -g playwright && npx playwright install chromium
export NODE_PATH=$(npm root -g)
node _dev/tests/CUTTEXT.js                      # one script
bash _dev/tests/RUNALL.sh                       # all of them (about 35 minutes)
```

`RUNALL.sh` copies the folder to `/tmp/dmt/gt`, runs each script, and writes one line per script to `/tmp/dmt/gate/_summary.txt` and each script's output to `/tmp/dmt/gate/<NAME>.log`. A release is good when every line says `rc=0` and no log contains `FAIL` or `FAILED`. Warnings about blocked hosts (Supabase, Google, Open Library) are normal: the tests replace those with a stand-in (`SYNCLIB.js`).

Every test was written to fail on the build before its fix and pass after. Tests run in Chromium only; nothing here replaces a check on a real phone (haptics, the Back gesture, keyboard sheets, Safari, screen readers).

## How to release

1. Make a branch named for the version (`2.18.5`). Change the app.
2. Bump the build in both places together, for example `lb-119` to `lb-120`: `CACHE` in `logbook/sw.js` and `window.LB_BUILD="lb-120"` in `logbook/index.html`. Also update the expected build in `_dev/tests/SWOFF.js`.
3. Check the scripts still parse: extract each inline `<script>` from `logbook/index.html` and run `node --check` on it.
4. Add or update a test in `_dev/tests/` (and a row in `_dev/tests/README.md`). Add an entry at the end of `_dev/CHANGELOG.md` in plain words, ending with `Undo: revert to <previous commit>`.
5. Run the full test pass. Everything must be `rc=0`.
6. Fast-forward `main` to the branch and push. GitHub Pages rebuilds; the release is live when the latest run is `completed success` for the new commit (`gh run list --limit 1`).
7. Tell the owner what changed in plain words.

If a release breaks something, revert to the commit named in its changelog entry.

## Rules from the owner

- Never put tokens, keys or passwords in a file, commit or message. Name the secret only (for example `POLAR_ACCESS_TOKEN`); values live in Supabase.
- Never change without an explicit yes: the demo (`#try`), "Create your own", the `data-pv` areas, the iPhone offer under the demo, the hero price line and prices, or anything else on the landing page.
- Never touch the email DNS records (MX, SPF, DKIM, DMARC, the `send` and `rsend` records). Do not move the domain to Cloudflare until the owner says so.
- Terms and Privacy stay marked draft until a lawyer has reviewed them.
- Do not claim something was checked on a real phone unless it was.

## Known gaps

- The Steady backend (SQL, billing webhook, start-checkout, delete-account) is not in this repo.
- Open owner decisions: allow pinch zoom; whether an empty box counts toward the streak; whether connected apps and partner sharing are sold as Steady features; Google sign-in verification; Strava app approval; lawyer review; the date to switch the domain to Cloudflare.
