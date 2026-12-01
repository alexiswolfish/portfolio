# Admin route — technical spec

Status: planned, not yet built. Last updated 2026-06-18.

## 1. Purpose

A local, behind-the-scenes admin app for authoring portfolio projects. White background, Inter typography, isolated from the polished public site. Acts as a content dump — projects + images go in, decisions about what to publish happen later.

## 2. Architecture

**Two Vite entry points.** Public app and admin app are separate bundles sharing only the API layer.

- Public: `index.html` → `src/main.jsx` → `src/App.jsx` (existing, untouched)
- Admin: `admin.html` → `src/admin/main.jsx` → `src/admin/App.jsx`

Rationale:
- Prevents accidental regressions to the polished public side
- Admin code and deps (Supabase, pica, dropzone) never ship in the public bundle
- Public code and design-system imports stay completely out of admin

URLs:
- Dev: `http://localhost:5173/admin.html`
- Prod (later): `/admin/*` via a host-level rewrite to `/admin.html`

Admin opts out of:
- `PaletteProvider` (public color system) — admin background is always white
- `src/styles/global.css`, `typography.css`, `spacing.css` (public design system) — admin uses its own scoped styles
- Public `Nav` component

## 3. File layout

```
portfolio/
├── index.html
├── admin.html                        # NEW — admin entry
├── vite.config.js                    # configured with both inputs
├── docs/
│   └── admin-spec.md                 # this file
├── src/
│   ├── main.jsx                      # public (existing)
│   ├── App.jsx                       # public (existing)
│   ├── pages/ layouts/ components/   # public (untouched)
│   ├── styles/                       # public (untouched)
│   ├── lib/                          # NEW — shared by both apps
│   │   └── api/
│   │       ├── client.js             # Supabase client init
│   │       ├── core.js               # useQuery/useMutation wrappers
│   │       ├── ApiBoundary.jsx       # consistent loading/error UI
│   │       └── resources/
│   │           ├── projects.js
│   │           └── images.js
│   └── admin/                        # NEW — admin app
│       ├── main.jsx
│       ├── App.jsx
│       ├── routes/
│       │   ├── ProjectList.jsx
│       │   └── ProjectDetail.jsx
│       ├── components/
│       │   ├── Dropzone.jsx
│       │   ├── ImageTile.jsx
│       │   ├── ImageGrid.jsx
│       │   ├── DisplayModeToggle.jsx
│       │   └── EditableText.jsx
│       ├── lib/
│       │   ├── compressImage.js      # pica + WebP encode
│       │   └── slug.js
│       └── styles/
│           └── admin.css             # Inter, white bg
```

## 4. Routes (admin app)

| Path | Component | Purpose |
|---|---|---|
| `/` | `ProjectList` | All projects (non-archived by default) |
| `/:slug` | `ProjectDetail` | Project editor |

Paths are relative to the admin entry (`/admin.html`). Public routes are unaffected.

## 5. Tech stack additions

| Dep | Use |
|---|---|
| `@supabase/supabase-js` | DB + Storage |
| `@tanstack/react-query` | Used inside `src/lib/api/core.js` only (swappable later) |
| `react-dropzone` | Drag-drop target |
| `pica` | Lanczos image resampling (high-quality downsizing) |

`react-router-dom` (v7) already installed — reused in admin.

## 6. Data model

A single Postgres table. Image metadata lives in Storage paths and Storage object metadata — no per-image DB row.

```sql
create table projects (
  id                uuid primary key default gen_random_uuid(),
  slug              text unique not null,
  title             text not null default 'Untitled',
  description       text default '',
  display_mode      text not null default 'squares'
                    check (display_mode in ('squares', 'columns', 'rows')),
  cover_image_path  text,
  archived_at       timestamptz,
  created_at        timestamptz default now(),
  updated_at        timestamptz default now()
);

create index projects_archived_idx on projects (archived_at);
```

`updated_at` auto-bumps via standard Supabase trigger.

RLS: open for v1 (local only). Locked down before public deploy.

## 7. Storage layout

- Bucket: `project-images` (public read)
- Path convention: `{project_id}/{uuid}.webp`
- Listing project images: `supabase.storage.from('project-images').list(projectId)`
- Image ordering: by `created_at` from Storage object metadata
- Source of truth for image set = bucket folder, not a DB table

## 8. Features

### 8.1 Project list — `/`

- Header: "Projects" label + big primary `+ New project` button
- Body: vertical list of non-archived projects, title only, in Inter
- Row click → navigate to `/:slug`
- Empty state: "No projects yet" with arrow pointing at the + button
- Footer: toggle "Show archived (N)" → reveals archived rows in muted style with an "Unarchive" hover action

### 8.2 Project detail — `/:slug`

- Top bar: `← Projects` link
- Editable title (click-to-edit, saves on blur or Enter)
- Display-mode toggle: 3 icons (squares, columns, rows). Selected state visible.
- Description field: auto-expanding textarea, live save on blur
- Drag-drop zone (also click-to-browse)
- Image grid rendered in the current `display_mode` for live preview
- Per-image tile hover actions:
  - **Star** — sets cover; unsets any previous cover
  - **Trash** — confirm → remove from Storage
- Bottom of page:
  - "Archive project" (toggle)
  - "Delete project permanently" (destructive, confirmed)

### 8.3 Image upload pipeline

For each file dropped (up to 4 concurrent; rest queued):

1. Show tile immediately with `URL.createObjectURL(file)` + uploading overlay
2. Read EXIF orientation; apply rotation via canvas before resize
3. **Resize via `pica`**: long edge → 2560px (skip if already smaller). Lanczos filter, Web Worker.
4. Encode resized canvas to WebP: `canvas.toBlob(blob, 'image/webp', 0.85)`
5. Generate path: `{project_id}/{crypto.randomUUID()}.webp`
6. `supabase.storage.from('project-images').upload(path, blob)`
7. On success: revoke blob URL, swap tile to public Supabase URL
8. On failure: tile shows retry button

Concurrency cap (4) avoids hammering Supabase and keeps memory bounded.

### 8.4 Cover image

- Star icon on a tile triggers: `update projects set cover_image_path = $1 where id = $2`
- Single-selection: starring a new tile overwrites the field
- Unstarring (clicking the active star): sets `cover_image_path = null`
- Fallback when null: first image by `created_at` from Storage list

### 8.5 Display modes

Stored on `projects.display_mode`:
- `squares` — cropped to squares, equal size, spaced grid
- `columns` — 3 vertical columns, equal width, varying heights (masonry)
- `rows` — equal height, varying widths, flowing in rows

The admin shows a live preview using the same `ImageGrid` component the public side will eventually reuse.

### 8.6 Archive vs hard delete

- **Archive**: sets `archived_at = now()`. Filtered out of default list. Reversible.
- **Hard delete**: removes all Storage objects under `{project_id}/`, then deletes the row. Confirmation modal. Irreversible.

## 9. API layer (sketch)

> A full spec for the API layer is being designed separately. This section captures only the agreed shape.

Three layers, all in `src/lib/api/`:

1. **`core.js`** — the only file that imports `@tanstack/react-query`. Wraps `useQuery` / `useMutation` with our defaults (staleTime, retry policy, error normalization). When we eventually write our own runtime, only this file changes.
2. **`resources/*.js`** — prescriptive per-resource hooks. Components never touch Supabase or React Query directly. Expected surface:
   - `useProjects()`, `useProject(slug)`
   - `useCreateProject()`, `useUpdateProject()`, `useArchiveProject()`, `useDeleteProject()`
   - `useProjectImages(projectId)`
   - `useUploadImage()`, `useDeleteImage()`, `useSetCoverImage()`
3. **`<ApiBoundary>`** — drop-in component for consistent Loading / Error / Empty UI. Used everywhere data is rendered.

## 10. Styling

`src/admin/styles/admin.css`:
- Inter loaded from Google Fonts (or self-hosted under `src/admin/fonts/`)
- `body { background: #fff; color: #111; font-family: 'Inter', system-ui, sans-serif; }`
- Does **not** import `global.css`, `typography.css`, or `spacing.css`
- Component-local styles use CSS modules colocated with components

Admin is visually and structurally isolated from the public type system. No accidental crossover.

## 11. Out of scope (v1)

- Authentication
- Public-facing project pages
- Per-image alt text / captions
- Per-image archive (archive whole projects only)
- Drag-to-reorder images
- Image categories / tags
- Public-side image transforms / responsive sizing
- Migration tooling (Supabase SQL editor is fine for v1)

## 12. Decisions log

| Decision | Choice | Rationale |
|---|---|---|
| Architecture | Multi-entry Vite | Isolate admin from public bundle and code |
| Data model | Single `projects` table; bucket-only for images | Avoid Storage/DB sync bugs; image metadata not needed yet |
| Image resize | `pica` (Lanczos) | Better quality than default canvas; portfolio quality matters |
| Image format | WebP @ 0.85 quality | Best size/quality tradeoff for photography |
| Image size | 2560px long edge | Sharp on retina, reasonable file sizes |
| Slug | Auto-generate from title at creation, never updates | Safer — URLs don't break when titles change |
| Image order | Storage `created_at`, no `position` column | Keeps schema simple; reorder is UI-only when added |
| Cover image | Single `cover_image_path` field on project | Simpler than per-image `is_cover` flag |
| Cover fallback | First image by `created_at` | Sensible default |
| Archive | `archived_at` timestamp, reversible | Soft hide; data dump friendly |
| Delete | Hard delete cascades Storage objects | Matches "delete permanently" intent |
| API layer | Custom wrapper over React Query | Consistent loading/error; swappable later |
| Auth | Deferred (local-only for now) | Decide at deploy time |
| Archived list UI | Toggle at bottom of list, not separate page | Lower friction; one-glance overview |

## 13. Open questions deferred to future specs

- Full API layer design (separate doc)
- Auth model when going public
- Public-facing project page templates (gallery, longform, case study)
- Where standalone experiences (`src/experiences/<name>/`) plug into the project model
