# Portfolio — Project Notes

## Stack
Vite + React 18 + React Router v7 + CSS Modules + MDX

## Core principle — one file per variable category

Every design token lives as a semantic CSS variable in a single category file. Component CSS references the variables only — never hard-coded hex, px, or font-family values. Edit the variable file; every consumer updates.

| Category | File | Owns |
|---|---|---|
| Colors | `src/styles/colors.css` + `src/styles/palettes.js` | Semantic color vars; palette definitions and route mappings in JS |
| Fonts | `src/styles/fonts.css` | Font families + shared size tokens |
| Spacing | `src/styles/spacing.css` | Padding, gap, layout constants (e.g. `--nav-height`) |
| Breakpoints | `src/styles/breakpoints.css` | Breakpoint width tokens (mirrored into `@media` queries) |

`src/styles/global.css` is the single stylesheet entry point — it `@import`s every variable file plus `typography.css`, then declares `@font-face` and base element styles. `main.jsx` imports only `global.css`.

### Variable naming
Name for the property and UI role, not a vague size label (`--gap-navigation`, not `--space-tiny`). One dash between terms (`--padding-roomy`, `--fontSize-small`). Add a new variable only when a value is shared or semantically meaningful — don't var-ify every one-off literal.

### Classes stay high in the tree
Apply typography and layout classes to the nearest semantic parent and let children inherit. Add a class to a child only when it intentionally differs. This keeps markup minimal.

## Color System

### Files
- `src/styles/colors.css` — defaults for the 5 semantic color vars (overridden per route)
- `src/styles/palettes.js` — all palette definitions + route mappings. **The only file to edit when changing colors.**
- `src/components/PaletteProvider.jsx` — reads route, stamps CSS vars onto `:root`

### Palette source
Wada Sanzo's *Dictionary of Colour Combinations*.
Data at: `/Users/wolfe/code/color/node_modules/dictionary-of-colour-combinations/colors.json`
Palette viewer: https://alexiswolfish.github.io/wada-sanzo-palettes/

### CSS variables
```
--color-background
--color-text-primary
--color-text-accent
--color-text-decoration   (muted — captions, dividers, nav links)
--color-text-default      (auto-computed from bg luminance)
```

### Adding a new palette
```js
// In palettes.js:
myPage: palette({
  background:     '#hex',
  textPrimary:    '#hex',
  textAccent:     '#hex',
  textDecoration: '#hex',
  // textDefault is auto-computed — don't set it
}),

// In routePalettes:
'/my-route': 'myPage',
```

## Typography System

### Files
- `src/styles/fonts.css` — font family vars + shared size tokens
- `src/styles/typography.css` — all `.type-{name}` classes. Consumes font vars. Never define font-family, font-size, font-weight, line-height, or letter-spacing in component CSS modules.

### Convention
- Classes use `.type-{name}` prefix
- Apply as plain strings in JSX: `className="type-heroGothic"` or combined: `className={\`type-heroGothic ${styles.name}\`}`
- Type classes handle font geometry only — family, size, weight, line-height, letter-spacing, text-transform
- Color, spacing, layout stay in component CSS modules
- Apply inherited typography classes to the nearest semantic parent, not every child
- **Font sizes are always fixed px — no `clamp()`, no `vw`**. Sizes snap at breakpoints: `>1024px` desktop, `≤1024px` tablet, `≤640px` mobile
- **All values in px** — pixel-perfect to Figma. Line heights, font sizes, everything. No `em`, no `rem`, no `vw`, no `clamp`

### Adding a new type style
Add a `.type-{name}` class to `src/styles/typography.css`. Include breakpoint overrides in the same file. Reference font vars from `fonts.css` for family/size tokens; only declare a new var when the value is shared.

## Spacing System
`src/styles/spacing.css` — semantic padding + gap + layout tokens. Use these in component CSS rather than numbered scales or atomic utility classes. Add a component-specific custom property only when a layout requires a distinct value.

## Breakpoints
`src/styles/breakpoints.css` — token values for tablet (1024px) and mobile (640px). Native `@media` cannot interpolate CSS variables, so mirror these values in media queries and treat this file as the source of truth.

## Blog posts
MDX files in `src/posts/`. Frontmatter fields: `title`, `date`, `layout`, `description`.
Available layouts: `default` (680px column), `wide` (1100px, prose constrained to 680px, images full-width).
Layout components in `src/layouts/`.

## Figma MCP
`figma-desktop` is configured for this project (`http://127.0.0.1:3845/mcp`).
Added to `~/.claude.json` — active on restart.
