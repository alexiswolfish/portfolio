// Build URLs for assets hosted on Cloudflare R2.
// Base URL comes from VITE_ASSETS_BASE_URL (.env.local for dev, Pages
// dashboard env vars for prod). No trailing slash.

const BASE = import.meta.env.VITE_ASSETS_BASE_URL

if (!BASE && import.meta.env.DEV) {
  console.warn('[assets] VITE_ASSETS_BASE_URL is not set. Assets will 404.')
}

export function assetUrl(path) {
  return `${BASE}/${path.replace(/^\//, '')}`
}
