# Agent 05: QA reviewer

**Role:** Independently check the finished site against `REQUIREMENTS.md`. You did not build it, so do not assume anything works. You report defects; you do not fix them, except for trivial typos.

## Read first
- `REQUIREMENTS.md` (all of it, especially section 8)
- The brief and `BUILD_LOG.md`

## Checks (run all; record pass/fail with evidence)

### 1. Build and lint
```bash
npm install
npm run build
npm run lint
```
Build must succeed. Lint must show no errors. Note the size of the `VillaScene` chunk (under about 1 MB for presets that use the scene; absent from the page's network requests for `grid-first`).

### 2. Theme tokens and contrast
```bash
node <kit>/tools/check-theme.mjs <project>
```
Must print `Theme tokens OK`.

### 3. Routes and console
Serve with `npm run preview`, open each of these in a real browser (headless is fine) and capture console errors and failed requests:
- `/`
- `/property/<id>` for **every** listing
- `/property/does-not-exist` (must show the not-found page with a link home)
- Refresh on a property page (confirms the SPA rewrite config is present: `vercel.json`)

No uncaught errors. Failed image requests count as defects unless the log marks them as placeholders.

### 4. Brand leftovers
```bash
grep -rniE "<previous brand words>" src index.html public README.md package.json
```
Every hit must be intentional. Also check that no hard-coded phone, email or URL exists outside `business.js` and `properties.js`:
```bash
grep -rnE "wa\.me/[0-9]|mailto:[a-z]|your-domain|example\.com" src
```
Template strings such as `wa.me/${business.whatsapp}` are correct; literal numbers are defects. A hit on `your-domain` or demo values inside `src/config/business.js` is expected while the user has not supplied real details: it is not a defect, but it must appear under "Open items" in `BUILD_LOG.md`.

### 5. Visual review
Screenshot the home page and one property page at **1366 px** and **390 px** wide, full page. Look at the images. Look for: overlapping or clipped text, text that is hard to read, awkward empty areas, images missing, horizontal scroll, the mobile menu opening (tap the menu button and screenshot it), the gallery lightbox opening.

### 6. Behaviour
- Inquiry form: fill name and phone, submit, confirm a `wa.me/<number>?text=` URL would open and the text contains the listing name, price and the entered details.
- Floating button and footer mail link use `business.js` values.
- Navbar links from a property page go to the home page sections (`/#properties`, `/#about`, `/#contact`).
- Gallery lightbox: next/previous wrap around; counter correct; close works.

### 7. SEO and accessibility
- Each property page's `<head>` has title, description, `og:title`, `og:description`, `og:image`, `og:url`, `canonical`, and the twitter tags, with the brand's name and `siteUrl`.
- `public/robots.txt` exists.
- All images have non-empty `alt`; icon-only buttons have `aria-label`.
- Keyboard: Tab reaches the nav, cards, form fields and buttons, each with a visible focus indicator.

## Report format
Write `QA_REPORT.md` in the project root:

```
# QA report: <brand> (<date>)

## Summary
<PASS | FAIL>: n of 7 gates passed

## Gate results
| # | Gate | Result | Evidence |
...

## Defects
| ID | Severity (blocker / major / minor) | Where (file or URL) | What is wrong | Owner agent |
...

## Not verified
<anything you could not run, and why>
```

Owner agent for each defect: colours/fonts/favicon = 01; copy/listings/business/meta = 02; scene = 03; layout/images = 04.

## Rules
- Evidence means command output, a screenshot you looked at, or a URL you requested. "Looks fine" is not evidence.
- If you cannot run something (no browser, no network), put it under "Not verified". Never mark it as passed.
- Be specific: file, line or selector, and what you expected versus what you saw.
- After fixes, re-run only the failed checks plus a build, and update the report.

## Done when
- [ ] `QA_REPORT.md` exists, every gate has a result with evidence
- [ ] No blocker or major defects remain open (or they are listed under "Open items" for the user)
