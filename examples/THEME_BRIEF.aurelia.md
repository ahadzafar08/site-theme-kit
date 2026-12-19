# Theme brief: Aurelia Estates (the reference site)

This brief describes the site in `reference/`, written in the brief format. Use it to see what a filled-in brief looks like.

## 1. Brand
- **Brand name:** Aurelia Estates
- **Short name for the logo:** AURELIA
- **Tagline:** Exceptional homes. Extraordinary living.
- **Audience:** High-net-worth buyers looking for premium villas and residences in India.
- **Tone of voice:** refined, calm, aspirational
- **Words to avoid:** cheap, deal, bargain

## 2. Market
- **Property type:** luxury villas and private estates
- **Region / cities:** Gurugram, New Delhi, Lonavala
- **Currency and price format:** `₹4.8 Cr`
- **Area unit:** sq. ft.
- **Language:** English

## 3. Visual direction
- **Mood in a sentence:** Warm, dark, gallery-like. Champagne-gold on near-black, with a soft cream section for the listings.

### Palette
| Token | Value |
| --- | --- |
| `--color-bg` | `#10110f` |
| `--color-bg-rgb` | `10 11 9` |
| `--color-surface` | `#171713` |
| `--color-hero-bg` | `#171814` |
| `--color-text` | `#f5f1e8` |
| `--color-text-soft` | `#eee9df` |
| `--color-accent` | `#c8a979` |
| `--color-accent-rgb` | `200 169 121` |
| `--color-accent-strong` | `#a88755` |
| `--color-accent-muted` | `#b69d7a` |
| `--color-accent-light` | `#e0c49b` |
| `--color-accent-deep` | `#80643d` |
| `--color-heading-accent` | `rgb(243 220 187)` |
| `--color-on-accent` | `#1c1b18` |
| `--color-paper` | `#f8f7f4` |
| `--color-cream` | `#f1ede5` |

### Fonts
- **Heading font:** Georgia (system serif), no web font
- **Body font:** Arial (system sans-serif), no web font

## 4. Layout
- **Home layout preset:** `fullscreen`
- **Why:** One dramatic 3D hero statement, then the collection.

## 5. 3D hero scene
- **Concept:** a modern two-storey villa with a glass ground floor
- **Elements:** pool, two garden trees, floating motion, pointer-follow tilt
- **Scene colours:** stone `#d8d2c5`, glass `#8babb0`, roof `#b69d7a`, pool `#5b9ca5`, foliage `#506b50` (see `src/config/theme.js`)

## 6. Listings
| id | Name | Location | Price | Type | Beds | Baths | Area |
| --- | --- | --- | --- | --- | --- | --- | --- |
| glass-residence | The Glass Residence | Gurugram, Haryana | ₹4.8 Cr | CONTEMPORARY VILLA | 4 | 5 | 4,200 sq. ft. |
| modern-sanctuary | The Modern Sanctuary | New Delhi | ₹6.2 Cr | LUXURY RESIDENCE | 5 | 6 | 5,500 sq. ft. |
| hillside-estate | The Hillside Estate | Lonavala, Maharashtra | ₹3.5 Cr | PRIVATE ESTATE | 4 | 4 | 3,800 sq. ft. |

## 7. Business and contact
Demo values only: see `src/config/business.js` in `reference/`.

## 8. Images
- **Source:** Unsplash (hot-linked photo ids; see `src/data/properties.js`).
