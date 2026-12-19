# Theme brief

> Fill this in, then give it to the agents together with `REQUIREMENTS.md`. Delete the guidance in *italics* as you go.
> Anything left blank, the agents will decide and list in `BUILD_LOG.md` under "Assumptions".
> Worked examples: `examples/THEME_BRIEF.aurelia.md` (the reference site) and `examples/THEME_BRIEF.tidewater.md` (a different brand).

---

## 1. Brand

- **Brand name:** 
- **Short name for the logo** *(one word, uppercase, shown as `NAME.` with an accent dot; max about 10 letters)*: 
- **Tagline:** 
- **Audience** *(who buys, in a sentence)*: 
- **Tone of voice** *(3 to 5 words, e.g. "calm, confident, understated")*: 
- **Words to avoid** *(optional)*: 

## 2. Market

- **Property type** *(villas, apartments, farmhouses, penthouses, plots...)*: 
- **Region / cities:** 
- **Currency and price format** *(e.g. `₹4.8 Cr`, `$2.4M`, `£1.9m`)*: 
- **Area unit** *(sq. ft. or sq. m.)*: 
- **Language** *(copy language; default English)*: 

## 3. Visual direction

- **Mood in a sentence:** 
- **Reference sites or images** *(optional, links)*: 

### Palette
*Every value is a CSS variable in the `:root` block of `src/App.css`. You may give only the four main colours and let the designer derive the rest, but any value you do give is used as-is.*

| Token | Role | Your value |
| --- | --- | --- |
| `--color-bg` | Navbar and darkest background | |
| `--color-surface` | Dark surface; also the dark text colour on light sections | |
| `--color-hero-bg` | Hero background behind the 3D scene | |
| `--color-text` | Main light text on dark | |
| `--color-text-soft` | Secondary light text on dark | |
| `--color-accent` | Brand accent: buttons, highlights | |
| `--color-accent-strong` | Slightly deeper accent (small labels on dark) | |
| `--color-accent-muted` | Softer accent | |
| `--color-accent-light` | Hover / highlight tint | |
| `--color-accent-deep` | Dark accent for small text on light surfaces | |
| `--color-heading-accent` | Colour of the italic headline word | |
| `--color-on-accent` | Text on top of the accent | |
| `--color-paper` | Light background of property pages | |
| `--color-cream` | Light background of the home "properties" section | |
| `--color-bg-rgb`, `--color-accent-rgb` | Space-separated RGB of `--color-bg` / `--color-accent` (e.g. `10 11 9`) | |

### Fonts
- **Heading font:** *(name + where it loads from, e.g. Google Fonts "Fraunces"; keep a safe fallback such as `Georgia, serif`)*
- **Body font:** 

## 4. Layout

- **Home layout preset:** `fullscreen` | `split` | `grid-first` *(see `LAYOUT_PRESETS.md`)*
- **Why:** 

## 5. 3D hero scene

*Skipped automatically for `grid-first`, which hides the scene.*

- **Concept** *(what object/building is shown: "modern villa" keeps the reference scene; anything else is a new procedural scene)*: 
- **Elements** *(e.g. pavilion, deck, pier, trees, pool)*: 
- **Scene colours** *(optional; otherwise derived from the palette)*: 

## 6. Listings

*3 to 6 listings. Fields are defined in `REQUIREMENTS.md` section 5.*

| id (slug) | Name | Location | Price | Type label | Beds | Baths | Area | Key features (4 to 8) |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| | | | | | | | | |

*Leave descriptions to the writer, or add them here.*

## 7. Business and contact

- **Business name:** 
- **WhatsApp number** *(digits only, with country code)*: 
- **Email:** 
- **Phone** *(display format)*: 
- **Production URL** *(no trailing slash)*: 

## 8. Images

- **Source:** *(Unsplash / your own photos in `public/images/` / other)*
- **Licence notes:** 
- *If you supply your own photos, list the file names against the listings.*

## 9. Anything else
