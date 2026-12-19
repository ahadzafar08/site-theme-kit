#!/usr/bin/env node
// Usage: node check-theme.mjs <path-to-project>
// Reads the :root tokens from <project>/src/App.css and checks:
//   1. every required token exists and the *-rgb tokens match their hex colour
//   2. WCAG contrast of the colour pairs the site actually uses
// Exit code 1 if anything fails.
import { readFileSync } from 'node:fs'
import { join } from 'node:path'

const project = process.argv[2]
if (!project) { console.error('Usage: node check-theme.mjs <project-dir>'); process.exit(2) }

const css = readFileSync(join(project, 'src/App.css'), 'utf8')
const root = css.match(/:root\s*\{([\s\S]*?)\n\}/)
if (!root) { console.error('FAIL: no :root block found in src/App.css'); process.exit(1) }

const tokens = {}
for (const m of root[1].matchAll(/(--[\w-]+)\s*:\s*([^;]+);/g)) tokens[m[1]] = m[2].trim()

const required = ['--color-bg','--color-bg-rgb','--color-surface','--color-text','--color-text-soft',
  '--color-accent','--color-accent-rgb','--color-accent-strong','--color-accent-muted','--color-accent-light',
  '--color-accent-deep','--color-heading-accent','--color-on-accent','--color-hero-bg','--color-paper',
  '--color-cream','--font-body','--font-heading']

function parse(v) {
  v = v.replace(/\/\*.*?\*\//g, '').trim()
  let m = v.match(/^#([0-9a-f]{6})$/i)
  if (m) return [0,2,4].map(i => parseInt(m[1].slice(i, i + 2), 16))
  m = v.match(/^#([0-9a-f]{3})$/i)
  if (m) return [...m[1]].map(c => parseInt(c + c, 16))
  m = v.match(/^rgb\(\s*(\d+)[\s,]+(\d+)[\s,]+(\d+)\s*\)$/i)
  if (m) return [+m[1], +m[2], +m[3]]
  m = v.match(/^(\d+)\s+(\d+)\s+(\d+)$/)
  if (m) return [+m[1], +m[2], +m[3]]
  return null
}
const lum = ([r,g,b]) => { const f = c => { c /= 255; return c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4 }
  return 0.2126 * f(r) + 0.7152 * f(g) + 0.0722 * f(b) }
const ratio = (a, b) => { const [x, y] = [lum(a), lum(b)].sort((p, q) => q - p); return (x + 0.05) / (y + 0.05) }

let fail = 0
const bad = (msg) => { console.log('FAIL  ' + msg); fail++ }
const ok = (msg) => console.log('ok    ' + msg)

for (const t of required) if (!(t in tokens)) bad(`missing token ${t}`)

// rgb triplets must match their hex colours
for (const [rgbTok, hexTok] of [['--color-bg-rgb','--color-bg'], ['--color-accent-rgb','--color-accent']]) {
  const a = parse(tokens[rgbTok] || ''), b = parse(tokens[hexTok] || '')
  if (!a || !b) continue
  const same = a.every((v, i) => v === b[i])
  if (rgbTok === '--color-bg-rgb') {
    // overlays use a slightly darker shade; only require it to be close
    const close = a.every((v, i) => Math.abs(v - b[i]) <= 12)
    close ? ok(`${rgbTok} is close to ${hexTok}`) : bad(`${rgbTok} (${a}) is far from ${hexTok} (${b})`)
  } else {
    same ? ok(`${rgbTok} matches ${hexTok}`) : bad(`${rgbTok} (${a}) does not match ${hexTok} (${b})`)
  }
}

// [label, foreground token, background token, minimum ratio]
const pairs = [
  ['body text on dark sections',          '--color-text',          '--color-bg',        4.5],
  ['soft text on dark sections',          '--color-text-soft',     '--color-bg',        4.5],
  ['body text on hero background',        '--color-text',          '--color-hero-bg',   4.5],
  ['eyebrow / accent text on dark',       '--color-accent',        '--color-bg',        4.5],
  ['accent text on hero background',      '--color-accent',        '--color-hero-bg',   4.5],
  ['headline accent on hero background',  '--color-heading-accent','--color-hero-bg',   4.5],
  ['hero eyebrow (accent-strong) on hero', '--color-accent-strong', '--color-hero-bg',   4.5],
  ['button label on accent button',       '--color-on-accent',     '--color-accent',    4.5],
  ['dark text on cream section',          '--color-surface',       '--color-cream',     4.5],
  ['small accent text on cream section',  '--color-accent-deep',   '--color-cream',     4.5],
  ['dark text on paper (property page)',  '--color-surface',       '--color-paper',     4.5],
  ['small accent text on paper',          '--color-accent-deep',   '--color-paper',     4.5],
  ['accent icons on paper (non-text)',    '--color-accent-strong', '--color-paper',     3.0],
  ['cream text on dark (about section)',  '--color-cream',         '--color-surface',   4.5],
]
for (const [label, fg, bg, min] of pairs) {
  const a = parse(tokens[fg] || ''), b = parse(tokens[bg] || '')
  if (!a || !b) { bad(`${label}: cannot read ${fg} or ${bg}`); continue }
  const r = ratio(a, b)
  const line = `${label}: ${r.toFixed(2)}:1 (needs ${min})`
  r >= min ? ok(line) : bad(line)
}

console.log(fail ? `\n${fail} problem(s)` : '\nTheme tokens OK')
process.exit(fail ? 1 : 0)
