# Tasks: build a themed site from the brief

Work top to bottom. Tick each box only after its "Done when" check has actually been run. `<kit>` means this folder; `<project>` means the new project folder created in T0.

Owners refer to files in `agents/`. If you are a single AI, play each owner in turn and respect its file limits.

---

## Phase 0: Setup

### T0. Create the project (Orchestrator)
- [ ] Copy `<kit>/reference/` to `<project>/` (a new folder named after the brand, e.g. `tidewater-homes`). Do **not** copy `node_modules`. Never edit `<kit>/reference/`.
- [ ] Set `"name"` in `package.json` to the brand slug.
- [ ] Create `<project>/BUILD_LOG.md` with headings: Assumptions, Decisions, Defects, Open items, Unverified.
- [ ] Run `npm install` and `npm run build` on the untouched copy.

**Done when:** the baseline build succeeds, proving the toolchain works before any change.

### T1. Review the brief (Orchestrator)
- [ ] Copy `THEME_BRIEF.template.md` to `<project>/THEME_BRIEF.md` and make sure it is filled in (or use the user's file).
- [ ] List missing or conflicting items. Ask the user in one batch if they are available; otherwise decide and log under Assumptions.
- [ ] Confirm the preset (`fullscreen`, `split`, `grid-first`) and whether the scene is needed.

**Done when:** every section of the brief has a value or a logged assumption.

---

## Phase 1: Theme (may run in parallel: T2 and T3 touch different files)

### T2. Design tokens, fonts, favicon (Agent 01)
- [ ] Fill all 18 tokens in `:root` of `src/App.css`.
- [ ] Add fonts to `index.html` and `--font-*` tokens (or fallbacks).
- [ ] Update `public/favicon.svg` and the `theme-color` meta.
- [ ] Run `node <kit>/tools/check-theme.mjs <project>`.

**Done when:** the checker prints `Theme tokens OK`.

### T3. Copy, listings, business details (Agent 02)
- [ ] `src/config/business.js`
- [ ] `src/data/properties.js` (text fields)
- [ ] Every string in the copy inventory (`REQUIREMENTS.md` section 6)
- [ ] `index.html` title and meta
- [ ] Hero counter matches the listing count
- [ ] Brand-leftover grep is clean

**Done when:** `npm run build` passes and the grep returns only intentional hits.

---

## Phase 2: Experience (may run in parallel once T2 is done)

### T4. 3D scene (Agent 03), skip for `grid-first`
- [ ] Recolour the reference villa **or** build the new scene from the brief
- [ ] Chunk size noted; under about 1 MB
- [ ] Looked at the result at 1366 px and 390 px

**Done when:** the scene matches the concept, nothing is clipped, and the build passes.

### T5. Layout preset and images (Agent 04)
- [ ] `layout` set in `src/config/theme.js`
- [ ] Preset CSS adjusted only inside its own `main[data-layout]` scope, if needed
- [ ] Every listing has a verified `image` and 3-item `gallery` (or is logged as placeholder)
- [ ] No horizontal scroll at 360, 390, 768, 1024, 1366, 1920 px
- [ ] Image sources and licences logged

**Done when:** screenshots at 1366 px and 390 px have been looked at, and all image URLs return 200 with an image type.

---

## Phase 3: Verify and hand over

### T6. Quality review (Agent 05)
- [ ] All seven checks in `agents/05-qa-reviewer.md`
- [ ] `QA_REPORT.md` written with evidence

**Done when:** the report exists and each of the seven gates in `REQUIREMENTS.md` section 8 has a result.

### T7. Fix and re-check (Orchestrator + owner agents)
- [ ] Each blocker/major defect sent to its owner agent and fixed
- [ ] Failed checks re-run; report updated
- [ ] Stop after 3 rounds; list anything still open

**Done when:** no blocker or major defects remain, or they are written under "Open items".

### T8. Hand over (Orchestrator)
- [ ] Update `<project>/README.md` for the new brand (name, how to run, where the theme lives)
- [ ] Remove `node_modules/`, `dist/` if packaging
- [ ] Give the user the final summary (see `agents/00-orchestrator.md`): what was built, run commands, gate results, open items

**Done when:** the user has the project folder (or zip), the QA report, and a plain list of anything they must still supply (WhatsApp number, email, production URL, any placeholder photos).
