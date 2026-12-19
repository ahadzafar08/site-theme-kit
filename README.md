# Site theme kit

A set of plain markdown files, a working reference site and one small tool. Together they let any AI tool (or a person) produce a **new real-estate showcase site with a different brand and look, but the same structure**, as the reference "Aurelia Estates" site.

## What you get

```
site-theme-kit/
├── README.md                    this file
├── START_PROMPT.md              paste-in prompt that starts a build in any AI tool
├── REQUIREMENTS.md              what every site must be: stack, pages, data model, behaviour, quality gates
├── THEME_BRIEF.template.md      the form you fill in for each new site
├── LAYOUT_PRESETS.md            the three home-page layouts and how they work
├── TASKS.md                     ordered checklist (T0 to T8) with "done when" checks
├── agents/
│   ├── 00-orchestrator.md       runs the build, keeps the log, decides when done
│   ├── 01-theme-designer.md     colours, fonts, favicon
│   ├── 02-content-writer.md     copy, listings, contact details, meta tags
│   ├── 03-scene-builder.md      3D hero scene
│   ├── 04-layout-and-images.md  layout preset, photos
│   └── 05-qa-reviewer.md        independent check against the quality gates
├── examples/
│   ├── THEME_BRIEF.aurelia.md   the reference site, written as a brief
│   └── THEME_BRIEF.tidewater.md a different, fictional brand (coastal, split layout)
├── tools/
│   └── check-theme.mjs          checks theme tokens and colour contrast
└── reference/                   the working Aurelia Estates project (never edited by a build)
```

## How to use it

1. **Fill in the brief.** Copy `THEME_BRIEF.template.md` to `THEME_BRIEF.md` and complete it. Look at the two examples first. Anything you leave blank, the agents will decide and log.
2. **Start the build.** Open your AI tool on this folder and paste `START_PROMPT.md`. It copies `reference/` to a new project folder and works through `TASKS.md`.
3. **Review the result.** You get the new project, a `BUILD_LOG.md` (assumptions, decisions) and a `QA_REPORT.md` (evidence for each quality gate), plus a list of things only you can supply: the WhatsApp number, email, production URL, and photos if the tool could not verify any.

You can also use the files by hand: `REQUIREMENTS.md` is the spec, and each agent file doubles as a checklist for one kind of work.

## What a theme can change, and what it cannot

| Changes per theme | Stays the same |
| --- | --- |
| Brand name, tagline, all copy | React + Vite + Tailwind + three.js + GSAP stack |
| Colours and fonts (18 CSS variables) | Routes, page sections, class names |
| Home layout: `fullscreen`, `split` or `grid-first` | Data model and the WhatsApp enquiry flow |
| 3D hero scene (recolour or a new object) | SEO, animation and responsive behaviour |
| Listings, photos, contact details | Dark and light section alternation |

## What has been tested

These were run in the sandbox where the kit was built:

- `reference/` installs, lints (one warning, in code unrelated to theming) and builds.
- All three layout presets were built and loaded at 1366 px and 390 px wide: no horizontal scroll and no console errors. With `grid-first`, the 3D chunk is never requested.
- `tools/check-theme.mjs` passes on the reference and on the Tidewater palette.
- A manual dry run of a theme swap: a fresh copy of `reference/` got a clean `npm install`, then the Tidewater palette, the `split` layout and a new logo name. It built, the home page (desktop and mobile) and a property page loaded with no console errors and no horizontal scroll, and the QA greps found the leftover brand strings as intended. Copy, listings, scene and photos were not changed in that run.
- While building the kit, the checker found a real contrast problem in the original design (small accent text on the cream section at 2.87:1). It is fixed in `reference/`.

## What has not been tested

- A full end-to-end build of a second theme by an AI tool following these files. The Tidewater brief is the intended first trial; expect small gaps in the instructions to show up there and be worth fixing in the kit.
- The sandbox could not reach Unsplash, so property photos did not load in screenshots. Image URLs in `reference/` are the ones from the original project and were not re-verified.
- Scene rewrites (route B in `agents/03-scene-builder.md`) have not been tried.

## Running the checker

```bash
node tools/check-theme.mjs path/to/project
```

It reads the `:root` tokens in `src/App.css`, confirms all 18 exist, and tests the colour pairs the site really uses against WCAG contrast thresholds. It exits with an error code if anything fails.
