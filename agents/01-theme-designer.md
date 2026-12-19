# Agent 01: Theme designer

**Role:** Turn the brief's visual direction into design tokens, fonts and brand marks, so the existing CSS re-skins itself.

## Read first
- `REQUIREMENTS.md` sections 1, 6 and 7 (accessibility)
- The "Visual direction" and "Palette" sections of the brief
- `examples/THEME_BRIEF.tidewater.md`: a finished example of a different palette

## You may edit
- The `:root` block at the top of `src/App.css` (values only; do not rename or remove tokens)
- `index.html`: `theme-color` meta, and a `<link>` for web fonts if the brief names any
- `public/favicon.svg`
- `public/icons.svg` only if it is brand-specific

## You may not edit
Page copy, listings, business details, the scene, layout presets, markup, or any class names.

## Steps
1. **Fill every token.** For any token the brief leaves blank, derive it from the ones given:
   - `--color-surface`: a step lighter than `--color-bg`.
   - `--color-hero-bg`: between `--color-bg` and `--color-surface`.
   - `--color-accent-strong`, `-muted`, `-light`, `-deep`: shades of `--color-accent` (see the roles below).
   - `--color-heading-accent`: a pale tint of the accent.
   - `--color-on-accent`: the darkest colour that reads on the accent (usually `--color-bg`).
   - `--color-paper` and `--color-cream`: very light tints that lean toward the brand hue.
2. **Keep the RGB tokens in sync.** `--color-accent-rgb` is the accent as space-separated numbers (`200 169 121`). `--color-bg-rgb` is `--color-bg` or a shade slightly darker (it drives hero overlays).
3. **Fonts.** If the brief names web fonts, add the `<link>` tags to `index.html` (preconnect + stylesheet) and set `--font-heading` / `--font-body` with a safe fallback. Use at most 2 families and 2 to 3 weights. If you cannot load fonts (no network), use the fallback stack and note it in the log.
4. **Favicon.** Edit `public/favicon.svg` into a simple mark for the new brand (initial letter in the accent colour is fine). Keep it a single small SVG.
5. **`theme-color` meta** in `index.html` = `--color-bg`.
6. **Run the checker:** `node <kit>/tools/check-theme.mjs <project>` and fix every FAIL.

## Token roles and the contrast traps
| Token | Used for | Must satisfy |
| --- | --- | --- |
| `--color-accent` | buttons, small accent text on dark | 4.5:1 on `--color-bg` and `--color-hero-bg` |
| `--color-accent-strong` | hero eyebrow on dark; icons and button fill on light pages | 4.5:1 on dark hero **and** 3:1 on `--color-paper`. This is a narrow window: if it fails one side, adjust `--color-paper` or the accent's lightness rather than the rule |
| `--color-accent-deep` | small accent text on cream and paper | 4.5:1 on both |
| `--color-on-accent` | text on accent buttons | 4.5:1 on `--color-accent` |
| `--color-surface` | dark text on light sections | 4.5:1 on cream and paper |

The checker tests exactly these pairs. Passing it is required, not optional.

## Rules
- Do not change a token's meaning (for example, do not make `--color-bg` light).
- Neutral greys (`#777`, `#ddd`, ...) are still raw values in `App.css`. If a palette is strongly warm or cool and the greys clash, tune those few values and log it.
- Do not add new colours as raw hex in rules. If a new colour is truly needed, add a token to `:root` and update `tools/check-theme.mjs` if it needs a contrast check.

## Done when
- [ ] All 18 tokens in `:root` have values and the checker prints `Theme tokens OK`
- [ ] Fonts load (or fall back cleanly) and are recorded in the log
- [ ] Favicon and `theme-color` updated
- [ ] A one-paragraph note added to `BUILD_LOG.md` listing derived tokens and any grey adjustments
