// Wada Sanzo palette definitions + route mappings
// Palette viewer: https://alexiswolfish.github.io/wada-sanzo-palettes/
// Color data: /Users/wolfe/code/color/node_modules/dictionary-of-colour-combinations/colors.json
//
// Roles:
//   background       — page/surface background
//   textPrimary      — headings, strong emphasis
//   textAccent       — links, highlights, interactive elements
//   textDecoration   — dividers, captions, muted labels
//   textDefault      — auto-computed: #111314 on light bg, rgba(255,255,255,0.8) on dark

function computeTextDefault(bgHex) {
  const r = parseInt(bgHex.slice(1, 3), 16) / 255
  const g = parseInt(bgHex.slice(3, 5), 16) / 255
  const b = parseInt(bgHex.slice(5, 7), 16) / 255
  const luminance = 0.2126 * r + 0.7152 * g + 0.0722 * b
  return luminance > 0.45 ? '#111314' : 'rgba(255,255,255,0.8)'
}

function palette(colors) {
  return { ...colors, textDefault: computeTextDefault(colors.background) }
}

// ---------------------------------------------------------------------------
// Named colors — each hex lives here exactly once
// ---------------------------------------------------------------------------

const hermosaPink  = '#f9c1ce'
const pansyPurple  = '#7d133a'
const sudanBrown   = '#a36752'
const neutralGray  = '#b6bfc1'

// ---------------------------------------------------------------------------
// Wada Sanzo palette groupings (2–5 colors each)
// These document which colors belong to a palette number — semantic palettes
// reference the color variables above directly.
// ---------------------------------------------------------------------------

// eslint-disable-next-line no-unused-vars
const p273 = { hermosaPink, pansyPurple, sudanBrown, neutralGray }

// ---------------------------------------------------------------------------
// Palettes
// ---------------------------------------------------------------------------

export const palettes = {
  // Palette #273 — dark bg, white textDefault
  home: palette({
    background:     pansyPurple,
    textPrimary:    neutralGray,
    textAccent:     sudanBrown,
    textDecoration: hermosaPink,
  }),

  // Palette #273 rotated — light bg, off-black textDefault
  about: palette({
    background:     '#ffffff',
    textPrimary:    neutralGray,
    textAccent:     pansyPurple,
    textDecoration: sudanBrown,
  }),

  // Fallback — neutral for any unmapped route
  default: palette({
    background:     '#ffffff',
    textPrimary:    '#111314',
    textAccent:     '#0055cc',
    textDecoration: '#888888',
  }),
}

// ---------------------------------------------------------------------------
// Route → palette mapping
// Prefix matching: '/blog/my-post' will match '/blog' if defined
// ---------------------------------------------------------------------------

export const routePalettes = {
  '/':             'default',
  '/about':        'about',
  '/work':         'default',
  '/code':         'default',
  '/blog':         'default',
  '/scent':        'default',
  '/holy-places':  'default',
  '/dollz':        'default',
  '/photos':       'home',
  '/fonts':        'home',
  '/old':          'home',
}

// ---------------------------------------------------------------------------
// Resolver (used by PaletteProvider)
// ---------------------------------------------------------------------------

export function getPaletteForRoute(pathname) {
  if (routePalettes[pathname]) {
    return palettes[routePalettes[pathname]] ?? palettes.default
  }
  // Prefix match for nested routes (e.g. /blog/my-post → /blog)
  const prefix = Object.keys(routePalettes)
    .filter(r => r !== '/' && pathname.startsWith(r))
    .sort((a, b) => b.length - a.length)[0] // longest prefix wins
  if (prefix) {
    return palettes[routePalettes[prefix]] ?? palettes.default
  }
  return palettes.default
}
