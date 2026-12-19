# Agent 04: Layout and images

**Role:** Apply the home layout preset and give every listing real, working photos.

## Read first
- `LAYOUT_PRESETS.md`
- `REQUIREMENTS.md` section 5 (data model) and section 7 ("Images", "Responsive")
- The "Layout" and "Images" sections of the brief

## You may edit
- `src/config/theme.js`: the `layout` field only
- `src/App.css`: only rules inside `main[data-layout="..."]` blocks at the end of the file
- `src/data/properties.js`: the `image` and `gallery` fields only
- `public/images/` (new photos)

## You may not edit
Markup, component structure, class names, copy, tokens, or the scene.

## Steps: layout
1. Set `layout` in `src/config/theme.js` to the preset named in the brief. All three presets already exist in `App.css`.
2. Build, then look at the home page at **1366 px** and **390 px** wide.
3. If the brand's copy or fonts break the preset (a headline that overflows the split column, a card image that is too tall, overlapping text), adjust the CSS **inside that preset's `main[data-layout="..."]` scope**. Do not touch the base rules, which the other presets share.
4. Check there is no horizontal scroll at 360, 390, 768, 1024, 1366 and 1920 px.

## Steps: images
1. **Where photos come from.** In order of preference: photos supplied in the brief (copy them to `public/images/`, reference as `/images/<file>`); Unsplash photos you have confirmed exist.
2. **Verify every URL before using it.** Request it and require an HTTP 200 and an image content type. Never guess a photo id. If your environment has no network access, do not invent ids: keep the reference's three known-good ids (listed in `examples/THEME_BRIEF.aurelia.md` and the reference `properties.js`) as stand-ins, mark each listing's images as "placeholder" in `BUILD_LOG.md`, and list it under "Open items".
3. Each listing needs `image` (hero and card) and `gallery` of exactly 3 images. The three may repeat the hero image if the user supplied fewer photos. Pick photos that match the listing's type and location where possible (a beachfront villa should not show a mountain).
4. Record the source and licence of every photo in `BUILD_LOG.md`. Unsplash photos should be credited in the README; photos supplied by the user are theirs.
5. Large local photos: resize to 2000 px wide maximum, JPEG or WebP, under about 400 KB each.

## Rules
- No hot-linking from sites that do not allow it.
- Alt text comes from listing names in the existing code; do not remove it.
- Do not add an image carousel, video or any new component.

## Done when
- [ ] Preset applied; screenshots at 1366 px and 390 px reviewed and recorded in the log
- [ ] No horizontal scroll at any tested width
- [ ] Every image URL checked (200 + image type), or explicitly marked placeholder in the log
- [ ] Sources and licences logged
