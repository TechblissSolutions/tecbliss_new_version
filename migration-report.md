# V1→V2 Migration Report — 2026-12-15

## Result
Migrated: 298 / 298. Build: PASS (✓ 2963 modules, 0 errors, 1.36s).

## Counts
| Family | URLs |
|---|---|
| google-workspace reseller cities | 269 |
| google-workspace renewal cities | 7 |
| microsoft-365 reseller cities | 7 |
| microsoft-365 renewal cities | 7 |
| aws reseller cities | 8 |
| **Total** | **298** |

## Per-URL files
src/content/pages/{family}/{slug}.ts — LandingPageData content
src/routes/{family}/{slug}.tsx — TanStack Router route + head() meta

## New file added
src/routes/aws.tsx — passthrough Outlet (required for /aws/* children)

## Keyword density
Copy verbatim from V1 JSON. No edits made. Density: unchanged.
V1→V2 count differences: 0. Pending density checks: 0.

## URL changes
V1: https://techbliss.in/google-workspace/google-workspace-reseller-{city}.html
V2: https://techbliss.in/google-workspace/google-workspace-reseller-{city}
Redirect required: .html → clean URL (deploy-time, not in local scope).

## Pending
- ads-landing-page/ (4 pages) — no matching JSON data files; manual migration required
- Root service hub pages — already in V2 or excluded this phase
- .html redirect rules — deploy-time
- Production deploy — not done per instruction

## Full manifest
migration-manifest.json (298 entries, all CREATED, 0 ERROR)
