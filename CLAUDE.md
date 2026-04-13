# Portfolio — Project Notes

## Stack
Vite + React 18 + React Router v7 + CSS Modules + MDX

## Color System

### Files
- `src/styles/palettes.js` — all palette definitions + route mappings. **This is the only file to edit when changing colors.**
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

### Current palettes
| Route      | Palette | Colors |
|------------|---------|--------|
| `/`        | home    | Wada Sanzo #273: Pansy Purple `#7d133a` bg, Neutral Gray `#b6bfc1` primary, Sudan Brown `#a36752` accent+decoration — textDefault white |
| `/photos`  | home    | (same as home, placeholder) |
| `/blog`    | default | Neutral white |
| `/about`   | about   | Wada Sanzo #273 rotated: white bg, Neutral Gray `#b6bfc1` primary, Pansy Purple `#7d133a` accent, Sudan Brown `#a36752` decoration — textDefault off-black |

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

## Blog posts
MDX files in `src/posts/`. Frontmatter fields: `title`, `date`, `layout`, `description`.
Available layouts: `default` (680px column), `wide` (1100px, prose constrained to 680px, images full-width).
Layout components in `src/layouts/`.

## Figma MCP
`figma-desktop` is configured for this project (`http://127.0.0.1:3845/mcp`).
Added to `~/.claude.json` — active on restart.
