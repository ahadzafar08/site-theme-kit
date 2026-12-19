# Requirements: themed real-estate showcase site

This file defines **what every site built from this kit must be**. A new theme changes how the site *looks and reads*. It does not change how it *works or is structured*. When a rule here conflicts with a theme brief, this file wins, except for the items listed under "Theme-controlled".

The working example is `reference/` (the "Aurelia Estates" site). When this file is unclear, copy what the reference does.

---

## 1. Fixed vs theme-controlled

**Fixed (never changes between themes)**

- Tech stack (section 2)
- Routes and page structure (sections 3 and 4)
- Data model (section 5)
- WhatsApp enquiry flow, SEO tags, animation behaviour, responsive behaviour (section 7)
- File and folder layout of `src/`
- Class names and the overall markup of the pages (layout presets work by CSS only)

**Theme-controlled (the brief decides)**

- Brand name, tagline, tone and all page copy
- Colour palette and fonts (CSS variables)
- Home-page layout preset (`fullscreen`, `split` or `grid-first`)
- The 3D hero scene: its concept and colours
- Listings: property type, names, prices, specs, features, photos
- Contact details and production URL
- Favicon and default meta tags

**Constraint:** the surface scheme is fixed. The home page alternates **dark sections** (navbar, hero, about, footer) with one **light cream section** (the properties grid, `--color-cream`). Property pages use a light "paper" background (`--color-paper`) with the dark navbar. Themes may choose any dark palette and any light cream/paper tint. A fully light or fully dark scheme is out of scope, because the neutral greys in the CSS are tuned for this alternation.

---

## 2. Tech stack (fixed)

| Area | Choice |
| --- | --- |
| Framework | React 19 + React Router 7 (`BrowserRouter`) |
| Build | Vite 8 with `@vitejs/plugin-react` |
| Styling | `src/App.css` driven by CSS variables, plus Tailwind CSS 4 via `@tailwindcss/vite` (imported with `@import "tailwindcss"`) |
| 3D | `three`, `@react-three/fiber`, `@react-three/drei`; procedural geometry only, **no model files** |
| Animation | GSAP with ScrollTrigger |
| Icons | `lucide-react` |
| SEO | `react-helmet-async` |
| Lint | `oxlint` |
| Language | JavaScript (JSX), ES modules |

Do not add UI frameworks, state libraries or CSS-in-JS. Add a dependency only if the brief cannot be met without it, and record it in the project README.

---

## 3. Routes

| Path | Page |
| --- | --- |
| `/` | Home |
| `/property/:id` | Property details. `:id` is a listing's `id`. An unknown id shows a "Property Not Found" page with a link home. |

The site is a client-side SPA. `vercel.json` must keep the rewrite that serves `index.html` for every path.

---

## 4. Page structure

### 4.1 Home (`/`), sections in this order

1. **Navbar**: logo, three links (Properties, Story, Contact), a call-to-action button, and a mobile menu. Links point to `/#properties`, `/#about`, `/#contact` so they work from any page.
2. **Hero** (`.hero`): eyebrow line, two-line headline (second line styled as an emphasised span), description, primary button to `#properties`, footer strip with a counter (`01 / NN`) and a "scroll" link. The 3D scene sits in `.hero-3d` and is lazy-loaded when the hero scrolls into view.
3. **Properties** (`#properties`): section heading with eyebrow, headline with an emphasised phrase, and a "view all" link; then a grid of property cards. Each card shows image, number badge, type label, name, location and price, and links to `/property/<id>`.
4. **About** (`#about`): eyebrow, headline with an emphasised line, short paragraph.
5. **Footer / contact** (`#contact`): eyebrow, headline, a `mailto:` button using `business.email`, copyright line.
6. **Floating enquiry button** (`.whatsapp-float`) fixed on screen, opening WhatsApp to `business.whatsapp`.

The home `<main>` carries `data-layout="<preset>"`, read from `src/config/theme.js`.

### 4.2 Property details (`/property/:id`)

1. Navbar (same component)
2. "Back to Properties" link
3. Hero image with overlay: type label, name, location
4. Gallery: heading plus a grid of clickable images that open a **lightbox** (close button, previous/next arrows that wrap around, "n / total" counter)
5. Details: eyebrow, headline, description, three spec tiles (bedrooms, bathrooms, area), feature checklist
6. **Inquiry card**: price, name, and a form (full name, phone, optional message) that opens WhatsApp with a pre-filled message built from the form values and the listing

---

## 5. Data model

All listings live in **one file**: `src/data/properties.js`. Nothing else may contain listing data.

Each listing has exactly these fields:

| Field | Type | Notes |
| --- | --- | --- |
| `id` | string | URL slug: lowercase, hyphens, unique |
| `name` | string | |
| `location` | string | |
| `price` | string | Display string including currency, e.g. `₹4.8 Cr` or `$2.4M` |
| `type` | string | Short label, shown uppercase, e.g. `CONTEMPORARY VILLA` |
| `image` | string | Hero/card image: photo id, full URL, or local path |
| `bedrooms` | number | |
| `bathrooms` | number | |
| `area` | string | Display string with unit |
| `description` | string | 1 to 2 sentences |
| `features` | string[] | 4 to 8 short items |
| `gallery` | string[] | 3 images (the gallery grid is designed for 3) |

The file also exports `photo(ref, width)`, which resolves an image reference to a URL. Keep it.

Use **3 to 6 listings**. The hero counter (`01 / NN`) must show the real count.

Other config files:

- `src/config/business.js`: `name`, `whatsapp` (country code + number, digits only), `email`, `phone`, `siteUrl` (production URL, no trailing slash)
- `src/config/theme.js`: `layout` (preset name) and `scene` (colours for the 3D hero)

---

## 6. Theme surface: the only places a theme may touch

| Concern | File |
| --- | --- |
| Colours, fonts | the `:root` block at the top of `src/App.css` |
| Layout preset CSS | new rules appended to `src/App.css`, scoped with `main[data-layout="..."]` (see `LAYOUT_PRESETS.md`) |
| 3D scene geometry and colours | `src/VillaScene.jsx` and `src/config/theme.js` |
| Listings | `src/data/properties.js` |
| Business details | `src/config/business.js` |
| Page copy | text inside `src/App.jsx`, `src/components/Navbar.jsx`, `src/pages/PropertyDetails.jsx` (inventory below) |
| Default meta, fonts link | `index.html` |
| Favicon | `public/favicon.svg` |

Hard-coded brand leftovers are a defect. After theming, `grep -ri aurelia src index.html public` must return nothing (except where the new brand is genuinely called that).

### Copy inventory (strings the content writer replaces)

**`src/App.jsx`**: `document.title`; hero eyebrow, headline (two lines), description, button label; hero footer text (`01 / 03 — THE ART OF LIVING`) and "SCROLL TO DISCOVER"; properties eyebrow, headline, "View all properties"; about eyebrow, headline, paragraph; footer eyebrow, headline, button label, copyright line; floating button label and its pre-filled WhatsApp text.

**`src/components/Navbar.jsx`**: logo text (`AURELIA` + accent dot), three link labels (desktop and mobile), call-to-action label, mobile menu eyebrow and the two-line footer tagline.

**`src/pages/PropertyDetails.jsx`**: page title suffix (`| Aurelia Luxury Properties`), SEO description sentence, "Back to Properties", gallery eyebrow and headline, details eyebrow and headline, spec labels, "Property Features", inquiry card strings (eyebrow, heading, helper text, field labels and placeholders, button, small print), "Property Not Found" text, and the WhatsApp message templates.

**`index.html`**: `<title>`, `description`, `og:title`, `og:description`, `theme-color` (match `--color-bg`).

Keep copy lengths close to the reference so layouts do not break: headlines of 2 short lines, descriptions of 1 to 2 sentences.

---

## 7. Behaviour requirements

**Enquiries**
- Floating button, inquiry form and footer mail link must all use values from `business.js`. No hard-coded phone numbers or emails anywhere else.
- WhatsApp links use `https://wa.me/<digits>?text=<url-encoded message>`.

**SEO**
- Each property page sets title, description, `og:*`, `twitter:*` and `canonical` through `react-helmet-async`, built from the listing and `business.siteUrl`.
- `public/robots.txt` exists.

**Animation**
- GSAP entrance animations on the hero, property cards, gallery, details and inquiry card, as in the reference. Must clean up with `gsap.context(...).revert()` on unmount.
- Respect reduced motion: if you add new animation, skip or shorten it under `prefers-reduced-motion`.

**3D hero**
- Lazy-loaded (dynamic `import`) and only mounted once the hero is near the viewport.
- Procedural meshes only. Pixel ratio capped (`dpr={[1, 1.25]}` or lower). Shadow map 512 or smaller.
- Pointer-follow tilt and gentle float kept, since they are part of the format.
- The built scene chunk should stay under about 1 MB (minified).

**Responsive**
- Works from 360 px to 1920 px wide with no horizontal scroll.
- Existing breakpoints in `App.css` are kept. Mobile menu behaves as in the reference (Escape closes, scroll lock, `inert` when closed).

**Accessibility**
- All images have alt text; icon-only buttons have `aria-label`.
- Text contrast of at least 4.5:1 for body text and 3:1 for large text, on both the dark home surfaces and the light property pages.
- Visible focus outline on interactive elements.

**Images**
- Use only images that are verified to load (HTTP 200), or files stored in `public/images/`. Never invent photo ids. Always give the user the source/licence for any non-Unsplash image.

---

## 8. Quality gates (every theme must pass)

1. `npm install` and `npm run build` succeed with no errors.
2. `npm run lint` reports no errors (warnings in code you did not touch may remain).
3. Both routes render with no console errors: `/` and `/property/<each id>`. `/property/does-not-exist` shows the not-found page.
4. The brand-leftover grep in section 6 is clean.
5. Screenshots at 1366 px and 390 px wide for the home page and one property page look intentional: no overlapping text, no unreadable text, no horizontal scroll.
6. Contrast checks in section 7 pass for the palette's main text/background pairs.
7. The project README is updated for the new brand (name, how to run, where the theme lives).
