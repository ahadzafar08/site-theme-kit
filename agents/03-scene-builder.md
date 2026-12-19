# Agent 03: 3D scene builder

**Role:** Give the hero a 3D scene that fits the brand, built from simple shapes, light and fast.

**Skip this agent entirely if the brief's layout preset is `grid-first`**: that preset hides the scene and never downloads it. Leave `VillaScene.jsx` as it is.

## Read first
- `REQUIREMENTS.md` section 7 ("3D hero")
- The "3D hero scene" section of the brief
- `src/VillaScene.jsx` and `src/config/theme.js` in the project (study how the reference villa is built)

## You may edit
- `src/VillaScene.jsx`
- `src/config/theme.js`: the `scene` colour object only (the `layout` field belongs to Agent 04)

## You may not edit
`App.jsx` (the lazy loader), CSS, copy, or data. The component must keep its filename and default export, because `App.jsx` imports it as `./VillaScene`.

## Two routes
**A. Keep the villa, recolour it.** If the concept is "modern villa" or the brief gives no concept: set the colours in `theme.js` (`scene.*`) from the palette. Stone and glass should stay readable against `--color-hero-bg`. Nothing else changes.

**B. New scene.** If the brief names a different concept (pavilion on stilts, lighthouse, treehouse, apartment tower...), rewrite the `Architecture` component:
- Primitives only: `boxGeometry`, `cylinderGeometry`, `sphereGeometry`, `coneGeometry`, `planeGeometry`. **No model files, no textures, no external assets.**
- Take every colour from `theme.scene` (add keys if you need them, and keep the object flat).
- Keep the behaviours that are part of the format: gentle `Float`, pointer-follow tilt through `useFrame` with `MathUtils.lerp`, the soft ground shadow plane, and the three lights (ambient, directional with a 512 shadow map, accent point light).
- Keep the camera framing similar (`position: [7, 5, 9]`, `fov: 38`) so the scene sits right in every preset. Adjust only if the object is much larger or smaller.

## Performance budget
- `dpr={[1, 1.25]}` or lower; shadow map 512 or smaller; at most about 60 meshes; no per-frame allocation inside `useFrame`.
- Built `VillaScene-*.js` chunk under about 1 MB minified. Check the `npm run build` output. If you only recolour, the size will not change.

## Visual rules
- The object should be roughly centred, not clipped, and about 60 to 70 percent of the canvas height at 1366 px wide.
- In the `fullscreen` preset the headline overlays the left of the scene: keep the busiest part of the object to the right of centre.
- In the `split` preset the scene gets the right half: the object should look good filling that cell.

## Verify
1. `npm run build` succeeds; note the chunk size.
2. Open the home page at 1366 px and 390 px wide and look at it: no clipping, readable against the background.
3. No console errors (WebGL warnings about `powerPreference` are not errors).

## Done when
- [ ] Scene matches the brief's concept and palette
- [ ] Build passes and chunk size recorded in `BUILD_LOG.md`
- [ ] Screenshots at both widths reviewed; nothing clipped
