# Layout presets (home page)

A preset changes the **arrangement of the home page only**. The property details page is identical in every theme.

**How presets work**

- The preset name is set once in `src/config/theme.js` (`layout`).
- `HomePage` renders `<main data-layout="<name>">`.
- A preset is implemented **with CSS only**, in rules scoped to `main[data-layout="<name>"]`, appended at the end of `src/App.css`. Do not change the markup, component structure or class names. That is what keeps every theme "the same format".
- **All three presets are already implemented and tested in `reference/`**: `fullscreen` is the base styling, and the `split` and `grid-first` rules are at the end of `src/App.css`. A new theme only has to set `layout` in `theme.js` and then check the result. If a theme's copy or type size breaks a preset, adjust the preset's CSS (inside its `main[data-layout=...]` scope), not the markup.

**Existing class names you can target**

`.hero`, `.hero-overlay`, `.hero-3d`, `.hero-3d canvas`, `.hero-content`, `.hero-footer`, `.properties`, `.section-heading`, `.property-grid`, `.property-card`, `.property-image`, `.property-info`, `.about`, `footer`, `.whatsapp-float`.

Hero stacking order in the reference: `.hero-3d` (z-index 1, absolutely fills the hero) sits under `.hero-content` (z-index 3). `.hero-overlay` is a gradient between them for text legibility.

---

## 1. `fullscreen` (implemented in the reference)

- The hero fills the viewport below the navbar (`min-height: 690px`, `height: calc(100vh - 82px)`, `max-height: 950px`).
- The 3D scene is a full-bleed background; the headline overlays it on the left, protected by the gradient overlay.
- Property grid: 3 columns on desktop, collapsing on narrower screens.

Best for: dramatic, single-hero-statement brands.

## 2. `split`

**Desktop (above 900 px)**
- `.hero` becomes a two-column grid, 50/50: text on the left, scene on the right. Same height rules as `fullscreen`.
- `.hero-3d` stops being absolute. It becomes the right-hand grid cell, filling its height.
- `.hero-overlay` is hidden (text no longer sits on the scene).
- `.hero-content` sits on the solid hero background (`--color-hero-bg`) with its padding intact.
- Property grid unchanged (3 columns).

**Mobile (900 px and below)**
- Single column. Text first, then the scene as a block about 320 px tall.
- Never place the headline over the scene on mobile.

Best for: brands that want text to be fully legible and the 3D object to be a visible "feature".

## 3. `grid-first`

**Hero**
- Compact: `min-height: 0`, `height: auto`, about 40vh of vertical padding. No full-viewport height.
- Hide the 3D scene (`.hero-3d { display: none }`). The scene mounts only when its container intersects the viewport, and a `display: none` container never does, so the 3D chunk is never downloaded (checked in testing: no request for the scene file).
- `.hero-footer` hidden. `.hero-overlay` hidden.

**Properties**
- Section starts immediately below the hero.
- Grid: 2 columns on desktop, with the first card spanning both columns (`.property-card:first-child { grid-column: 1 / -1 }`) and taller images; 1 column on mobile.

Best for: brands that lead with inventory rather than atmosphere, and for cheaper/faster pages.

---

## Rules for all presets

- Keep every existing breakpoint working (900 px, 700 px, 600 px, 480 px).
- The hero counter text, buttons and links stay in the DOM in all presets (hiding with CSS is fine).
- After applying a preset, run the quality gates in `REQUIREMENTS.md` section 8, with particular attention to screenshots at 1366 px and 390 px.
- To add a new preset, add its name to `theme.js` comments, specify it here in the same form (desktop / mobile / best for), and implement it in CSS only.
