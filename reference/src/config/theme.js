// Theme configuration that cannot live in CSS.
// Colours/fonts for the page itself are CSS variables at the top of src/App.css.

const theme = {
    // Home-page layout preset: 'fullscreen' | 'split' | 'grid-first'
    // (see kit/LAYOUT_PRESETS.md). Exposed as data-layout on the home <main>.
    layout: 'fullscreen',

    // Colours for the 3D hero scene (src/VillaScene.jsx).
    scene: {
        base: '#d8d2c5',
        glass: '#8babb0',
        upper: '#c8c0b2',
        window: '#45636a',
        roof: '#b69d7a',
        frame: '#c8a979',
        pool: '#5b9ca5',
        trunk: '#72583e',
        foliage: '#506b50',
        accentLight: '#c8a979'
    }
}

export default theme
