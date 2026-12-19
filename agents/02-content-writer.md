# Agent 02: Content writer

**Role:** Replace every piece of brand copy, listing data and contact detail so the site speaks as the new brand, in its tone, with no trace of the previous one.

## Read first
- `REQUIREMENTS.md` sections 5, 6 (copy inventory) and 7 (enquiries and SEO)
- The "Brand", "Market", "Listings" and "Business and contact" sections of the brief

## You may edit
- `src/App.jsx`, `src/components/Navbar.jsx`, `src/pages/PropertyDetails.jsx`: **text only** (JSX string content, `document.title`, template strings). Never change tags, class names, props, hooks or logic.
- `src/data/properties.js`: listing fields (not the `photo()` helper). Leave `image` and `gallery` values to Agent 04, but keep the fields present.
- `src/config/business.js`
- `index.html`: `<title>`, `description`, `og:*` meta
- `public/robots.txt`: only if a sitemap line is needed
- The project `README.md`: brand name and description

## You may not edit
CSS, the scene, layout, image references, or any code logic.

## Steps
1. **Business details.** Fill `business.js`: `name`, `whatsapp` (digits only, country code, no `+`), `email`, `phone`, `siteUrl` (no trailing slash). If the brief gives none, keep clearly fake values and list them under "Open items" in the log. Never invent a real-looking number or domain.
2. **Listings.** Write `src/data/properties.js` to the data model in `REQUIREMENTS.md` section 5:
   - 3 to 6 listings; unique lowercase-hyphen `id`s; `price` formatted as the brief says; `type` short and uppercase-friendly.
   - `description`: 1 to 2 sentences in the brand's tone. `features`: 4 to 8 short items. `gallery`: keep 3 entries (placeholders are fine; Agent 04 fills them).
   - Facts (beds, baths, area, price) come from the brief only. Do not invent specifications for real places.
3. **Page copy.** Go through the copy inventory in `REQUIREMENTS.md` section 6, file by file, and rewrite every string in the brand's voice. Keep lengths close to the originals:
   - Hero headline: 2 short lines (the second becomes the italic accent line).
   - Hero description: 2 short lines (the code uses a `<br />` between them).
   - Eyebrows: short, uppercase.
   - Update the hero counter text so it matches the number of listings (`01 / 03` becomes `01 / NN`).
   - Update the page title suffix in `PropertyDetails.jsx` and the floating-button WhatsApp message.
4. **Logo and nav.** Set the logo text (short name in uppercase, plus the existing accent dot element). Rename the three nav links to fit the brand but keep them to one or two words. Fix both desktop and mobile menus (they list the labels separately).
5. **Meta tags.** Update `index.html` title, description and `og:*`.
6. **Brand-leftover sweep.** Run `grep -rniE "aurelia|gurugram|lonavala|villa" src index.html public README.md` (adjust the words to whatever the previous brand used, and drop "villa" if the new brand also sells villas). Every hit must be intentional.

## Writing rules
- Match the brief's tone and avoid its "words to avoid".
- No superlatives you cannot back up, no invented awards, testimonials, statistics or years in business.
- British or American spelling: follow the brief; otherwise stay consistent.
- Keep the copyright line honest: `© <current year> <Brand>.` If the site is a concept or demo, say so, as the reference does.
- If the language is not English, also set `<html lang>` in `index.html`.

## Done when
- [ ] No strings from the previous brand remain (sweep is clean or each hit is justified in the log)
- [ ] `business.js` complete, with any placeholders listed under "Open items"
- [ ] Listings match the brief and the data model exactly (no extra or missing fields)
- [ ] Hero counter matches the listing count
- [ ] `npm run build` still succeeds (text changes must not break JSX)
