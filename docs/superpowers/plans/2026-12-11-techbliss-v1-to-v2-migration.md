# TechBliss V1 → V2 Full Migration Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use `superpowers:subagent-driven-development` or `superpowers:executing-plans` to implement task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Migrate TechBliss's 103-page HTML/JS site (V1) to the React/TanStack Router V2 codebase, preserving all URLs, SEO metadata, and copy verbatim, while applying the V2 homepage design system.

**Architecture:** A single `LandingPage` component (already built in Phase 0) renders all service hub pages and city landing pages from typed TypeScript content files. Company pages get bespoke React components sharing the same design tokens. The WordPress blog stays as CMS; the React frontend fetches posts via the existing WP REST API (`https://techbliss.in/blog/wp-json/wp/v2/posts`).

**Tech Stack:** React 18, TanStack Router (file-based), Tailwind CSS v4 (oklch tokens), Framer Motion, Bun/Vite build, WordPress REST API v2 for blog.

**Spec:** `docs/superpowers/plans/2026-12-11-techbliss-v1-to-v2-migration.md` (this file)

---

## Global Constraints

- **CRITICAL — URL/slug preservation:** Every existing URL slug must be identical in V2 (drop `.html` suffix only). Zero slug changes. Site already ranks.
- **Copy preservation:** All heading, body, FAQ, CTA, and anchor text must be taken verbatim from V1 JSON source files. Do not paraphrase or rewrite.
- **Keyword density:** 2% of total page word count (match V1; do not adjust).
- **CTA pattern:** Every enquiry CTA calls `openLead(key)` from `src/content/home.ts`. No inline forms by default.
- **Design tokens:** Use only V2 tokens — `--primary`, `--deep`, `--amber`, `--mint`, `--violet`, `--ink`, `--surface`, `--background` — plus fonts Barlow (heading) + Roboto (body).
- **No GoHighLevel AI workflow builder.**
- **No rewriting pushed git history** (Lovable.dev connected — no force-push, rebase, amend of pushed commits).
- **SEO metadata sources:** `<title>`, `<meta description>`, `<meta keywords>`, canonical, og tags, JSON-LD taken verbatim from V1 HTML `<head>`.
- **LandingPage component:** Already built at `src/components/page/LandingPage.tsx`. Do not redesign it; extend only if a section type is missing.
- **Blog CMS:** WordPress stays at `techbliss.in/blog/`. React frontend fetches via REST API; do not migrate blog content.
- **Video slots:** All service pages get a poster/placeholder slot now. Actual videos added later after full site redesign.
- **`LandingPageData` type:** `src/types/landing.ts` — only extend, do not break existing fields.

## Review Focus

1. **301 redirects (.html → clean slug):** Every `.html` URL must 301 to its clean version; check Vite/host config covers all 103+ HTML paths before launch.
2. **City page programmatic generation:** 270 GW reseller cities share one JSON template with per-city substitution — verify city name, slug, canonical, and JSON-LD city field are injected correctly per page, not shared.
3. **WordPress blog fetch on SSR/static:** `wp-json` fetch must succeed at build time (or fall back gracefully) — verify CORS and network access from cloud build environment.
4. **Internal link integrity:** Every `related` section's hrefs and all nav links must resolve to actual V2 routes — a broken internal link is an SEO regression.
5. **`head()` JSON-LD scripts rendering:** TanStack Router's `scripts` in `head()` must emit `<script type="application/ld+json">` in the initial HTML for all page types — verify with `curl` on each page type, not just browser.

---

## Route Inventory

### Verified Page Counts (from V1 source)

| Page Type | Count | V1 Source | V2 Path Pattern |
|-----------|-------|-----------|-----------------|
| Service hub pages | 51 | `assets/data/services/*.json` + top-level HTML | `/{slug}` |
| GW plan detail pages | 8 | top-level HTML + landing JSON | `/google-workspace-{plan}` |
| M365 plan detail pages | 8 | top-level HTML + landing JSON | `/microsoft-365-{plan}` |
| GW reseller city pages | 270 | `assets/data/landing/google-workspace-reseller-*.json` | `/google-workspace/google-workspace-reseller-{city}` |
| GW renewal city pages | 8 | `assets/data/landing/google-workspace-renewal-*.json` | `/google-workspace/google-workspace-renewal-{city}` |
| M365 reseller city pages | 7 | `assets/data/landing/microsoft-365-reseller-*.json` | `/microsoft-365/microsoft-365-reseller-{city}` |
| M365 renewal city pages | 7 | `assets/data/landing/microsoft-365-renewal-*.json` | `/microsoft-365/microsoft-365-renewal-{city}` |
| AWS reseller city pages | 8 | `assets/data/landing/aws-reseller-*.json` | `/aws/aws-reseller-{city}` |
| AWS sub-service pages | 6 | top-level HTML | `/aws-{sub-service}` |
| Other landing pages | 23 | `assets/data/landing/*.json` | `/{slug}` |
| Ads landing pages | 5 | `ads-landing-page/*.html` | `/ads/{slug}` |
| Company/static pages | 4 | top-level HTML | `/{about|career|contact|partner}` |
| Utility pages | 7 | top-level HTML | `/{faq|gallery|customers|terms-and-conditions|error}` |
| Blog | WP-managed | `https://techbliss.in/blog/wp-json/wp/v2/posts` | `/blog` + `/blog/{slug}` |
| **TOTAL** | **~421** | | |

### Key URL Examples (V1 → V2, same slug)

| V1 URL | V2 URL | Notes |
|--------|--------|-------|
| `/google-workspace.html` | `/google-workspace` | Hub — DONE |
| `/google-workspace/google-workspace-reseller-bangalore.html` | `/google-workspace/google-workspace-reseller-bangalore` | City — DONE |
| `/microsoft-365.html` | `/microsoft-365` | Hub |
| `/about.html` | `/about` | Company |
| `/blog/` | `/blog` + `/blog/:slug` | WP frontend |
| `/ads-landing-page/google-workspace-best-price.html` | `/ads/google-workspace-best-price` | Ads landing |

**Bangalore is a standard city record** under `google-workspace/` — not special. All 270 GW reseller cities follow the same pattern.

---

## Phase 0: Template Pilot — COMPLETE ✅

**Status:** Google Workspace hub + Bangalore city page already built and committed.

**Files done:**
- `src/components/page/LandingPage.tsx`
- `src/components/page/PageWrapper.tsx`
- `src/components/page/PageHero.tsx`
- `src/components/page/InnerSections.tsx`
- `src/types/landing.ts`
- `src/content/pages/google-workspace.ts`
- `src/content/pages/google-workspace/reseller-bangalore.ts`
- `src/routes/google-workspace.tsx`
- `src/routes/google-workspace/google-workspace-reseller-bangalore.tsx`

---

## Phase 1: Service Hub Pages (48 services)

### Task 1.1: Content Generator Script

**Files:**
- Create: `scripts/gen-service-content.ts` — reads `assets/data/services/*.json`, outputs `src/content/pages/{slug}.ts`
- Create: `scripts/lib/service-to-landing.ts` — maps V1 service JSON shape → `LandingPageData`
- Create: `scripts/lib/extract-seo.ts` — parses V1 HTML `<head>` for title/description/keywords/canonical/og/json-ld

**Interfaces:**
- Produces: `src/content/pages/{slug}.ts` exporting `{camelCase}Data: LandingPageData`

- [ ] Read `assets/data/services/google-workspace.json` and `assets/data/services/microsoft365.json` to verify JSON shape (p-s-m.js renderer format: `serviceHub` block).
- [ ] Write `service-to-landing.ts` — `serviceJsonToLandingData(slug: string, json: ServiceJson, seoMeta: SeoMeta): LandingPageData`
- [ ] Write `extract-seo.ts` — `extractSeo(htmlPath: string): SeoMeta` using Node `fs` + regex on `<head>`.
- [ ] Write `gen-service-content.ts` — iterates `assets/data/services/*.json`, calls both lib functions, writes `src/content/pages/{slug}.ts`.
- [ ] Run script: `bun run scripts/gen-service-content.ts`
- [ ] Verify 48 content files generated with correct exports.
- [ ] Commit: `feat: generate service hub content files from v1 JSON`

### Task 1.2: Service Hub Routes

**Files:**
- Create: `src/routes/{service-slug}.tsx` — one per service (48 files); each is 10 lines importing `LandingPage` + content file
- Create: `scripts/gen-service-routes.ts` — generates route files from content file list

**Interfaces:**
- Consumes: `src/content/pages/{slug}.ts` → `{camelCase}Data: LandingPageData`
- Consumes: `src/components/page/LandingPage` → `LandingPage`

- [ ] Write `gen-service-routes.ts` — same pattern as `src/routes/google-workspace.tsx` for each slug.
- [ ] Run: `bun run scripts/gen-service-routes.ts`
- [ ] Run `tsc --noEmit` — zero errors.
- [ ] Run dev server, spot-check 3 services in browser.
- [ ] Commit: `feat: add 48 service hub routes using LandingPage template`

---

## Phase 2: GW City Pages (270 reseller + 8 renewal)

### Task 2.1: City Page Content Generator

**Files:**
- Create: `scripts/gen-city-content.ts` — reads `assets/data/landing/google-workspace-reseller-*.json`, outputs `src/content/pages/google-workspace/reseller-{city}.ts`
- Create: `scripts/lib/landing-to-content.ts` — maps V1 landing JSON (landing-render.js format) → `LandingPageData`

**Key data shape:** V1 landing JSON has: `hero`, `intro`, `services`, `pricing`, `tools`, `whyChoose`, `process`, `industries`, `testimonials`, `faqs`, `finalCta`, `achievements`, `related`. Already mapped in `src/types/landing.ts`.

- [ ] Verify `reseller-bangalore.ts` (Phase 0) matches output of `landing-to-content` on same JSON — use as golden file.
- [ ] Write `landing-to-content.ts` — `landingJsonToLandingData(slug: string, cityName: string, json: LandingJson, seoMeta: SeoMeta): LandingPageData`
- [ ] Write `gen-city-content.ts` — iterates `assets/data/landing/google-workspace-reseller-*.json`, extracts city name from filename, calls lib, writes content files.
- [ ] Run script, verify 270 files generated.
- [ ] Spot-check 3 city content files vs V1 JSON — copy must be identical.
- [ ] Repeat for `google-workspace-renewal-*.json` → 8 files.
- [ ] Commit: `feat: generate gw reseller and renewal city content files`

### Task 2.2: City Page Routes (programmatic)

**Files:**
- Create: `src/routes/google-workspace/google-workspace-reseller-$city.tsx` — TanStack Router dynamic segment
- **OR** Create one route file per city (278 files) using `gen-city-routes.ts` script

**Decision:** Use TanStack Router's dynamic `$city` param + `loader` to pick content file at runtime — avoids 278 route files.

- [ ] Check TanStack Router docs: does `createFileRoute('/google-workspace/google-workspace-reseller-$city')` support dynamic content loading? If yes, use single dynamic route + `import()` map.
- [ ] Create `src/routes/google-workspace/google-workspace-reseller-$city.tsx` with `params.city` lookup in a static import map generated by `gen-city-import-map.ts`.
- [ ] Generate import map: `src/content/pages/google-workspace/_reseller-map.ts` — `export const RESELLER_MAP: Record<string, LandingPageData>` with all 270 cities.
- [ ] Run `tsc --noEmit` — zero errors.
- [ ] Dev server: open `/google-workspace/google-workspace-reseller-mumbai` and `/google-workspace/google-workspace-reseller-ahmedabad` — verify correct content.
- [ ] Repeat for renewal cities.
- [ ] Commit: `feat: add dynamic gw city routes with import map`

---

## Phase 3: M365 + AWS City Pages (22 pages)

### Task 3.1: M365 Content + Routes

Same script pattern as Phase 2, applied to:
- `assets/data/landing/microsoft-365-reseller-*.json` → 7 files → `/microsoft-365/microsoft-365-reseller-{city}`
- `assets/data/landing/microsoft-365-renewal-*.json` → 7 files → `/microsoft-365/microsoft-365-renewal-{city}`

- [ ] Run `gen-city-content.ts` for M365 paths.
- [ ] Create `src/routes/microsoft-365/` directory + 2 dynamic route files.
- [ ] Spot-check Delhi and Mumbai.
- [ ] Commit: `feat: add m365 reseller and renewal city pages`

### Task 3.2: AWS City + Sub-service Pages

- `assets/data/landing/aws-reseller-*.json` → 8 files → `/aws/aws-reseller-{city}`
- `aws-cloud-services.html`, `aws-database-services.html` etc. → 6 static routes under `/aws-*`

- [ ] Run generators for AWS reseller cities.
- [ ] Create content files + routes for 6 AWS sub-service pages (use `gen-service-content.ts` logic, source from `assets/data/services/amazon-web-services.json` + per-page HTML).
- [ ] Commit: `feat: add aws city and sub-service pages`

---

## Phase 4: Plan Detail Pages (GW + M365)

### Task 4.1: GW Plan Pages (8 pages)

Pages: `google-workspace-business-starter`, `google-workspace-business-standard`, `google-workspace-business-plus`, `google-workspace-enterprise-standard`, `google-workspace-enterprise-plus`, `google-workspace-frontline-starter`, `google-workspace-frontline-standard`, `google-workspace-essentials`.

V1 sources: `assets/data/landing/googleWorkspaceBusinessBasic...` etc.

- [ ] Run `gen-city-content.ts` (or dedicated `gen-plan-content.ts`) for these 8 JSON files.
- [ ] Create `src/routes/google-workspace-business-starter.tsx` etc. — 8 route files.
- [ ] Also create: `/google-workspace-pricing`, `/google-workspace-comparison`, `/google-workspace-renewal`, `/google-workspace-reseller` (4 hub/utility pages for GW).
- [ ] Commit: `feat: add gw plan detail and utility pages`

### Task 4.2: M365 Plan Pages (8 pages)

Same pattern for M365: `microsoft-365-business-basic`, `microsoft-365-business-standard`, `microsoft-365-business-premium`, `microsoft-365-enterprise-e1`, `microsoft-365-enterprise-e3`, `microsoft-365-enterprise-e5`, `microsoft-365-frontline-f1`, `microsoft-365-frontline-f3`.

- [ ] Generate content + routes for all 8.
- [ ] Also: `/m365-comparison`, `/m365-pricing`, `/m365-education`.
- [ ] Commit: `feat: add m365 plan detail and utility pages`

---

## Phase 5: Other Landing Pages (23 pages)

Pages like: `ai-automation-agency`, `cloud-business-automation`, `digital-marketing-agency`, `lead-generation-company`, `linkedin-automation-agency`, `performance-marketing-agency`, `seo-aeo-agency`, `social-media-management`, GW enterprise/cost-savings/zero-downtime landing pages.

- [ ] Run `gen-city-content.ts` for all 23 `assets/data/landing/*.json` entries not covered in Phases 2–4.
- [ ] Create content files + route files.
- [ ] Commit: `feat: add remaining landing pages`

---

## Phase 6: Company Pages (About, Career, Contact, Partner)

### Task 6.1: Design System for Company Pages

These pages need **bespoke layouts** (not `LandingPage`) but same design tokens.

**Files:**
- Create: `src/components/page/CompanyPage.tsx` — shell with `PageWrapper` + hero variant for company pages
- Create: `src/content/pages/about.ts`, `career.ts`, `contact.ts`, `partner.ts`

**Design reference:** V2 homepage `src/components/home/Sections.tsx` — apply same section spacing (`SECTION` constant), `MeshBg`, `Reveal`, `Eyebrow`, `SplitHeading`.

- [ ] Read V1 `about.html`, `career.html`, `contact.html`, `partner.html` — extract all visible text, headings, CTAs, team members, values sections.
- [ ] Design `CompanyPage` layout: hero (H1 + eyebrow + description) → main content sections → CTA bar.
- [ ] Create content files with verbatim V1 copy.
- [ ] Create 4 route files.
- [ ] Commit: `feat: add about, career, contact, partner company pages`

---

## Phase 7: WordPress Blog Frontend

### Task 7.1: Blog Listing Page (`/blog`)

**Files:**
- Create: `src/routes/blog/index.tsx`
- Create: `src/components/blog/BlogCard.tsx` — post card with featured image, title, excerpt, date, author
- Create: `src/lib/wp-api.ts` — `fetchPosts(page, perPage)`, `fetchPost(slug)`, `fetchCategories()` using WP REST API

**API base:** `https://techbliss.in/blog/wp-json/wp/v2/`
**Existing permalink structure:** match V1's `post.link` — these are WP canonical URLs, do not change.

- [ ] Write `wp-api.ts` — typed fetch functions, `WPPost`, `WPCategory` interfaces matching REST API response shape.
- [ ] Write `BlogCard.tsx` — matches V2 design system: `Reveal`, `Eyebrow`, card shadow tokens.
- [ ] Build `/blog` route: grid of `BlogCard`, pagination using `?page=N` query param, TanStack Router `useSearch()`.
- [ ] Run dev server — verify cards render with real WP data from `techbliss.in`.
- [ ] Commit: `feat: add blog listing page with wp rest api`

### Task 7.2: Blog Article Page (`/blog/$slug`)

**Files:**
- Create: `src/routes/blog/$slug.tsx`
- Create: `src/components/blog/BlogArticle.tsx` — renders WP post HTML with prose styles

**Note:** WP post URLs live at `techbliss.in/blog/{slug}` — the React route `/blog/$slug` is a frontend mirror. Canonical tag must point to the WP URL to avoid duplicate content.

- [ ] Write `fetchPost(slug)` in `wp-api.ts`.
- [ ] Build article route with `head()` using WP post's `yoast_head_json` or `title`/`excerpt` for meta.
- [ ] Set canonical to `post.link` (the WP URL), not the React URL.
- [ ] `BlogArticle` renders `post.content.rendered` safely via `dangerouslySetInnerHTML` with `prose` Tailwind styles.
- [ ] Commit: `feat: add blog article page`

### Task 7.3: Homepage Blog Widget

**Files:**
- Modify: `src/components/home/Sections.tsx` — replace static blog placeholder with live `LatestPosts` component
- Create: `src/components/blog/LatestPosts.tsx` — fetches 3 latest posts, renders as cards

V1 reference: `assets/js/latest-blog.js` — `fetch('https://techbliss.in/blog/wp-json/wp/v2/posts?per_page=3&_embed')`.

- [ ] Write `LatestPosts.tsx` — `useEffect` fetch (or TanStack Query if already in project), fallback to static placeholder on error.
- [ ] Wire into homepage `Sections.tsx` where blog section is.
- [ ] Commit: `feat: wire live wp blog posts to homepage widget`

---

## Phase 8: Ads Landing Pages (5 pages)

**Files:** `ads-landing-page/*.html` in V1:
- `google-workspace-best-price.html`
- `google-workspace-cost-savings.html`
- `google-workspace-enterprise-partner.html`
- `google-workspace-zero-downtime-migration.html`
- `google-workspace-reseller-india.html`

**V2 path:** `/ads/{slug}` (new clean path; no `.html`).

- [ ] Create `src/routes/ads/` directory.
- [ ] Extract content from V1 HTML files (these are standalone HTML, not JSON-driven).
- [ ] Create `src/content/pages/ads/*.ts` content files.
- [ ] Create 5 route files.
- [ ] Commit: `feat: add ads landing pages`

---

## Phase 9: Utility & Static Pages

Pages: `faq`, `customers`, `gallery`, `terms-and-conditions`, `error` (404).

- [ ] Create content files + routes for `faq.tsx`, `customers.tsx`, `gallery.tsx`, `terms-and-conditions.tsx`.
- [ ] Create `src/routes/404.tsx` or configure TanStack Router's `notFoundComponent`.
- [ ] Commit: `feat: add utility and static pages`

---

## Phase 10: 301 Redirects (.html → clean slugs)

**Files:**
- Create: `public/_redirects` (Netlify format) OR configure in `vite.config.ts` plugin OR hosting rewrite rules

Every `.html` URL must 301 to the clean version. This covers all 103 top-level HTML files + subdirectory pages.

- [ ] Generate `public/_redirects` file: one line per HTML URL → clean URL, `301`.
- [ ] Also add: trailing slash redirects if applicable.
- [ ] Verify with `curl -I https://techbliss.in/google-workspace.html` after deploy — expect `HTTP/1.1 301`.
- [ ] Commit: `feat: add 301 redirects for all html to clean slug urls`

---

## Phase 11: SEO Production Tests

- [ ] `curl` each page type (service hub, city, plan, company, blog) — verify `<title>`, `<meta name="description">`, canonical `<link>`, `<script type="application/ld+json">` in raw HTML.
- [ ] Validate JSON-LD with Google Rich Results Test on 5 sample pages.
- [ ] Check sitemap.xml covers all routes (generate with TanStack Router sitemap plugin or custom script).
- [ ] Confirm no duplicate canonical URLs.
- [ ] Run Lighthouse on 3 pages — target ≥90 Performance, 100 SEO.
- [ ] Commit: `chore: seo production verification`

---

## Design Direction (from V2 Homepage + frontend-design skill)

### Applied Design System

**Palette** (V2 tokens, no changes):
- `--primary`: oklch(0.6 0.16 245) — blue CTA
- `--deep`: oklch(0.43 0.15 258) — dark blue headings
- `--amber`: oklch(0.77 0.17 66) — accent/highlight
- `--ink`, `--surface`, `--background` — text/card/page

**Typography:** Barlow (700/800 for headings, condensed feel) + Roboto (400/500 for body).

**Motion:** One orchestrated page-load sequence via `Reveal` + `useInView`. No per-card animations. `useReducedMotion()` respected throughout.

**React Bits effect in use:** `ProcessSection` scroll-driven active step (IntersectionObserver → state → motion.div opacity/background transition) — applied to process/how-it-works sections on all service pages.

### Section Order per Page Type

**Service Hub (`serviceHub` data):**
Breadcrumbs → H1 + overview → comparisonTable (if present) → keyBenefits → keyFeatures → benefitsWithProduct → FAQs → Related links

**City/Reseller Page (`hero` + sections):**
Breadcrumbs → Hero (H1 + stats + CTA + video poster) → Achievements strip → Intro cards → Services grid → Pricing → Tools strip → Why Choose (split) → Process (React Bits active step) → Industries → Testimonials → FAQs → Final CTA → Related links

**Company Page:**
Hero (H1 + eyebrow) → Mission/Values → Team/Grid → Proof/stats → CTA bar

**Blog Listing:**
Page hero → 3-col post grid → Pagination

**Blog Article:**
Breadcrumb → Article title + meta → Featured image → Content → Related posts CTA

---

## Data Example: City Page Resolution

**How city page content is selected at runtime:**

```
Route: /google-workspace/google-workspace-reseller-mumbai
params.city = "mumbai"

Import map (generated): 
  RESELLER_MAP["mumbai"] = gwResellerMumbaiData  ← from reseller-mumbai.ts
  RESELLER_MAP["bangalore"] = gwResellerBangaloreData
  ...270 entries

Component:
  const data = RESELLER_MAP[params.city]
  if (!data) throw notFound()
  return <LandingPage data={data} ctaKey={`GW Reseller ${cityName}`} />
```

**How service-specific vs page-specific content resolves:**
- `hero.heading`, `hero.subheading`, `faqs` → page-specific (from city JSON)
- `pricing.plans` → page-specific (prices may vary by city JSON)
- `services.items` → shared from parent service's JSON, overridden if city JSON has own value
- `meta.title`, `meta.canonical`, `meta.jsonLd[*].areaServed` → always page-specific

---

---

## Phase 12: Lead System — GHL Form + WhatsApp Tracking + Chatbot

### What V1 Does (source: `assets/js/form.js`, `assets/js/layout.js`)

| Mechanism | V1 Implementation |
|-----------|-------------------|
| Auto-popup | `setTimeout(5000)` → iframe modal (`AUTO_POPUP_FORM_URL`), once per session (`sessionStorage`) |
| CTA click desktop | `window.open(FORM_URL, 956×375)` → real popup window (bypasses GHL iframe layout bug) |
| CTA click mobile | `≤1024px` → full-screen iframe modal (same `FORM_URL`) |
| Fallback | 4s timeout, if iframe blocked → show Call/WhatsApp links |
| GA4 tracking | `cta_click` + `cta_key` on button click; `generate_lead` on `window.postMessage` submit |
| Chatbot | LeadConnector (GHL) widget ID `6985afb7e64c736555927eea` via `widgets.leadconnectorhq.com/loader.js` |
| Floating social bar | Instagram, Facebook, LinkedIn, WhatsApp links — docked right edge |
| WhatsApp direct | `https://wa.me/919716813099` |
| GHL sub-domain | `deca.techbliss.in` |

**Form URLs (verified from V1 `form.js`):**
- `AUTO_POPUP_FORM_URL = "https://deca.techbliss.in/widget/form/grvMjdQoKHzDsq7jttNo"` (auto-open iframe)
- `FORM_URL = "https://deca.techbliss.in/widget/form/lcvZq2Qpgjkfx6CUAOBK"` (CTA popup window)

**Current V2 `openLead(key)` (src/content/home.ts:86) is a stub** — fires GA4 and DOM event, nothing opens. GHL form not yet wired.

### Task 12.1: Wire `openLead` to GHL Form Popup

**Files:**
- Create: `src/lib/lead-form.ts` — GHL URL constants + `openFormDesktop()` + `openFormMobile()` + GA4
- Create: `src/components/lead/LeadFormPortal.tsx` — React portal with desktop fallback iframe + mobile full-screen iframe
- Modify: `src/content/home.ts` — update `openLead` to dispatch `"open-lead"` with key
- Modify: `src/routes/__root.tsx` — mount `<LeadFormPortal />` in `RootComponent`

**`src/lib/lead-form.ts` constants (verbatim from V1):**
```ts
export const GHL_AUTO_POPUP_URL = "https://deca.techbliss.in/widget/form/grvMjdQoKHzDsq7jttNo";
export const GHL_CTA_FORM_URL   = "https://deca.techbliss.in/widget/form/lcvZq2Qpgjkfx6CUAOBK";
export const GHL_WHATSAPP_NUMBER = "919716813099";
export const isMobile = () => window.matchMedia("(max-width: 1024px)").matches;
```

**Popup behavior (match V1 exactly):**
- Desktop: `window.open(GHL_CTA_FORM_URL, "techblissForm", "width=956,height=375,left=…,top=…")` — if blocked → fallback iframe modal
- Mobile: full-screen iframe portal, `overflow: hidden` on body
- `window.addEventListener("message")` → payload contains `"submit"/"success"` → `gtag("event", "generate_lead", { method: "popup_form" })`

**Auto-popup:**
- `setTimeout(5000)` → `sessionStorage.getItem("popupShown")` check → show `GHL_AUTO_POPUP_URL` iframe modal → set `"popupShown"` flag
- 4s iframe load fallback → show Call/WhatsApp links

**Updated `openLead`:**
```ts
export function openLead(key: string) {
  window.gtag?.("event", "cta_click", { cta_key: key });
  window.dispatchEvent(new CustomEvent("open-lead", { detail: { key } }));
}
```

- [ ] Write `src/lib/lead-form.ts` with constants + helpers.
- [ ] Write `LeadFormPortal.tsx` — portal with full iframe logic, auto-popup, `postMessage` listener, ESC close.
- [ ] Update `openLead` in `src/content/home.ts`.
- [ ] Mount `<LeadFormPortal />` in `__root.tsx` `RootComponent`.
- [ ] Verify CTA click → popup opens (desktop window.open, mobile full-screen).
- [ ] Verify `cta_click` GA4 event fires per click with `cta_key`.
- [ ] Commit: `feat: wire openLead to ghl form popup with ga4 tracking`

### Task 12.2: GHL Chatbot Widget (LeadConnector)

**Files:**
- Modify: `src/routes/__root.tsx` — inject GHL chat widget script once in `RootComponent` via `useEffect`

**Script (verbatim from V1 `layout.js:721`):**
```ts
useEffect(() => {
  if (document.querySelector('[data-widget-id="6985afb7e64c736555927eea"]')) return;
  const s = document.createElement("script");
  s.src = "https://widgets.leadconnectorhq.com/loader.js";
  s.setAttribute("data-resources-url", "https://widgets.leadconnectorhq.com/chat-widget/loader.js");
  s.setAttribute("data-widget-id", "6985afb7e64c736555927eea");
  document.body.appendChild(s);
}, []);
```

- [ ] Add `useEffect` in `RootComponent` for GHL chat widget.
- [ ] Dev server: verify chat widget appears bottom-right on all pages.
- [ ] Commit: `feat: add ghl leadconnector chat widget`

### Task 12.3: WhatsApp Click Tracking + Pre-filled Message

**Files:**
- Create: `src/lib/whatsapp.ts` — `buildWhatsAppUrl(source: string): string`
- Create: `src/components/lead/WhatsAppCTA.tsx` — tracked `<a>` wrapper

```ts
export function buildWhatsAppUrl(source: string) {
  const msg = `Hi, I'm interested in ${source}. Please get in touch.`;
  return `https://wa.me/919716813099?text=${encodeURIComponent(msg)}`;
}
```

GA4 on click: `gtag("event", "whatsapp_click", { source })`

- [ ] Write `whatsapp.ts` + `WhatsAppCTA.tsx`.
- [ ] Wire into `PageHero` WhatsApp buttons (replace bare `wa.me` href).
- [ ] Verify pre-filled message text on click.
- [ ] Commit: `feat: add whatsapp tracking with pre-filled message per page`

### Task 12.5: GHL Conversion Tracking — Hidden Fields + UTM Pass-through

**Goal:** Every lead captured in GHL carries: which CTA triggered it, which page, which service/city, and all UTM params (Google Ads, Meta Ads, etc.). This lets GHL pipeline show exactly where each lead came from — no manual tagging.

**How GHL form URL param injection works:**
GHL form embeds accept `?fieldSlug=value` query params — these pre-fill or silently populate hidden custom fields in the submitted contact record. No GHL API key needed, no extra script — just build the URL correctly before passing it to `window.open()` or `iframe.src`.

**Files:**
- Modify: `src/lib/lead-form.ts` — add `buildTrackedFormUrl(key: string): string`

**`buildTrackedFormUrl(key)` logic:**
```ts
export function buildTrackedFormUrl(key: string): string {
  const url = new URL(GHL_CTA_FORM_URL);
  // CTA identity
  url.searchParams.set("cta_key", key);
  // Page context
  url.searchParams.set("source_page_url", window.location.href);
  url.searchParams.set("source_page_title", document.title);
  // UTM pass-through — carry any Google Ads / Meta Ads params from landing URL
  const sp = new URLSearchParams(window.location.search);
  ["utm_source","utm_medium","utm_campaign","utm_content","utm_term","gclid","fbclid"].forEach(p => {
    const v = sp.get(p);
    if (v) url.searchParams.set(p, v);
  });
  return url.toString();
}
```

**GHL side — custom fields to create (one-time setup in GHL sub-account `deca.techbliss.in`):**

| GHL Custom Field Slug | Maps To |
|-----------------------|---------|
| `cta_key` | Which button was clicked (e.g. "Get a Quote", "GW Hub", "GW Reseller Bangalore") |
| `source_page_url` | Full URL of the page the lead came from |
| `source_page_title` | Page `<title>` |
| `utm_source` | Google Ads / Meta Ads / organic |
| `utm_medium` | cpc / organic / referral |
| `utm_campaign` | Campaign name |
| `utm_content` | Ad variation |
| `utm_term` | Keyword |
| `gclid` | Google Ads click ID |
| `fbclid` | Meta Ads click ID |

**GA4 events fired from React (not GHL):**
- `cta_click` → `{ cta_key, page_url }` — fires on every CTA click
- `generate_lead` → `{ method: "popup_form", cta_key }` — fires on `window.postMessage` submit signal
- `whatsapp_click` → `{ source, page_url }` — fires on WhatsApp link click

**Implementation steps:**
- [ ] Add `buildTrackedFormUrl(key)` to `src/lib/lead-form.ts`.
- [ ] Update `LeadFormPortal.tsx`: replace bare `GHL_CTA_FORM_URL` with `buildTrackedFormUrl(currentKey)` for both desktop `window.open` and mobile `iframe.src`.
- [ ] In GHL sub-account (`deca.techbliss.in`): create the custom fields listed above with matching slugs (one-time manual step — note in plan as MANUAL).
- [ ] Test: submit form from `/google-workspace/google-workspace-reseller-bangalore` with `?utm_source=google&utm_campaign=test` → verify GHL contact record shows all 10 field values.
- [ ] Commit: `feat: add ghl hidden field tracking with utm pass-through`

> **MANUAL STEP (not automatable):** In GHL sub-account, go to Settings → Custom Fields → Contacts → create each field with the slug matching the table above. Field type: Text for all. This needs to be done once before testing.

### Task 12.4: Floating Social Bar

**Files:**
- Create: `src/components/layout/FloatingSocialBar.tsx` — right-edge sticky bar

**Links (verbatim from V1 `layout.js:732`):**
- Instagram: `https://www.instagram.com/techblisssolutions`
- Facebook: `https://www.facebook.com/GoGApps`
- LinkedIn: `https://www.linkedin.com/company/techbliss-solutions/posts/`
- WhatsApp: `buildWhatsAppUrl("TechBliss Solutions")`

**Animation:** default `x: 36` (half-visible), `whileHover`/`onFocus` → `x: 0`. `useReducedMotion()` → skip.

- [ ] Write `FloatingSocialBar.tsx`.
- [ ] Mount in `RootComponent`.
- [ ] Commit: `feat: add floating social bar`

---

## Phase 13: Header, Footer, Mega Menu, Mobile Menu

### What V1 Has (source: `assets/js/layout.js`)

**Header nav (5 top-level items):**
1. **Company** → About Us, Partners, Careers, Contact Us (simple dropdown)
2. **Product** → mega menu: Communication (GW sub-menu, M365 sub-menu, Zoho, Hybrid), Security, Cloud, Enterprise
3. **Services** → mega menu: Design & Develop, Digital Marketing, Technical Support, AI Automation
4. **More** → mega menu: Business Growth, Telecom, Public Relations, Video Production
5. **Resources** → Blog

**Header CTAs:** Phone `+91 9716813099` + "Get a Quote" → `openLead("Get a Quote")`

**Footer:** 4 columns (About+social, Product 16 links, Services 16 links, More 16 links) + copyright bar.

### Task 13.1: `SiteFooter` Component

**Files:**
- Create: `src/components/layout/SiteFooter.tsx`
- Create: `src/components/layout/footer-links.ts` — 4 columns' link data (verbatim from `layout.js`)

**Design:** `--deep` background, Barlow column headings, 4-col grid (2×2 tablet, 1-col mobile). Social: Lucide icons (no FontAwesome). Bottom bar: copyright + Terms link.

- [ ] Copy all footer link data verbatim from `layout.js` → clean URLs (drop `.html`).
- [ ] Build `SiteFooter.tsx`.
- [ ] Mount below `<Outlet />` in `RootComponent`.
- [ ] `tsc --noEmit` — zero errors.
- [ ] Commit: `feat: add site footer component`

### Task 13.2: `SiteHeader` — Sticky + Scroll-shrink

**Files:**
- Create: `src/components/layout/SiteHeader.tsx`
- Create: `src/hooks/useScrolled.ts` — `useScrolled(threshold = 60): boolean`

**Behavior:**
- `useScrolled(60)` → Framer Motion `animate={{ height: scrolled ? 56 : 80 }}`, `useReducedMotion()` → snap
- Desktop (≥1024px): Logo | Nav center | Phone + "Get a Quote" CTA
- Mobile (<1024px): Logo | Hamburger → opens `MobileMenu`

- [ ] Write `useScrolled.ts`.
- [ ] Build `SiteHeader.tsx` with logo + desktop CTA + hamburger.
- [ ] Mount above `<Outlet />` in `RootComponent`.
- [ ] Commit: `feat: add site header with scroll-shrink`

### Task 13.3: Mega Menu (Desktop)

**Files:**
- Create: `src/components/layout/MegaMenu.tsx`
- Create: `src/components/layout/nav-data.ts` — full nav tree (verbatim from `layout.js`, clean URLs)

**Animation (Framer Motion):** hover → `AnimatePresence` panel `y: -8→0`, `opacity: 0→1`, `duration: 0.18`. `glass` utility + `shadow-soft`. 4-column grid for Product/Services/More. `useReducedMotion()` → no animation.

**Nav data shape:**
```ts
{ label: "Product", type: "mega", columns: [
  { heading: "Communication", items: [
    { label: "Google Workspace", href: "/google-workspace", children: [...] },
    ...
  ]},
  ...
]},
```

- [ ] Write `nav-data.ts` (full nav tree, clean URLs).
- [ ] Build `MegaMenu.tsx` with Framer Motion panels.
- [ ] Wire into `SiteHeader.tsx` desktop nav.
- [ ] Dev server: all mega menu panels open/close correctly.
- [ ] Commit: `feat: add desktop mega menu with framer motion`

### Task 13.4: Mobile Menu Drawer

**Files:**
- Create: `src/components/layout/MobileMenu.tsx`
- Create: `src/hooks/useScrollLock.ts` — `useScrollLock(active: boolean)`

**Behavior:** Full-screen slide-in (`x: "100%"→0`, `duration: 0.25`). Accordion sub-items (Framer Motion `AnimateHeight`, `height: 0→"auto"`). ESC closes. Scroll locked when open. Bottom: Phone + "Get a Quote" `openLead`. `useReducedMotion()` → no slide.

- [ ] Write `useScrollLock.ts`.
- [ ] Build `MobileMenu.tsx` with accordion + Framer Motion.
- [ ] Wire hamburger ↔ close via shared state in `SiteHeader.tsx`.
- [ ] Dev server: test 375px viewport — smooth, all links work.
- [ ] Commit: `feat: add mobile menu drawer with animated accordion`

### Task 13.5: Product Contact Strip

V1 injects a contact strip below hero on GW/M365 pages (`layout.js:630`).

**Files:**
- Create: `src/components/page/ContactStrip.tsx` — product name + phone + email bar
- Modify: `src/components/page/LandingPage.tsx` — render `<ContactStrip>` after hero for GW/M365/AWS pages

- [ ] Write `ContactStrip.tsx`.
- [ ] Wire into `LandingPage` for GW/M365/AWS service families.
- [ ] Commit: `feat: add product contact strip for gw and m365 pages`

---

## Phase Order Summary

| Phase | Deliverable | Tasks/Pages | Priority |
|-------|-------------|-------------|----------|
| 0 | LandingPage template + GW pilot | 2 pages | DONE ✅ |
| 12 | Lead system: GHL popup + tracking + chatbot + WhatsApp + social bar | 5 tasks | **FIRST** |
| 13 | Header + Footer + Mega Menu + Mobile Menu | 5 tasks | **FIRST** |
| 1 | 48 service hub pages (scripted) | 48 pages | HIGH |
| 2 | GW city pages (270+8) | 278 pages | HIGH |
| 3 | M365 + AWS city pages | 22 pages | HIGH |
| 4 | Plan detail pages (GW+M365) | 16 pages | MEDIUM |
| 5 | Other landing pages | 23 pages | MEDIUM |
| 6 | Company pages (About/Career/Contact/Partner) | 4 pages | MEDIUM |
| 7 | WordPress blog frontend | 2 routes + widget | MEDIUM |
| 8 | Ads landing pages | 5 pages | LOW |
| 9 | Utility/static pages | 5 pages | LOW |
| 10 | 301 redirects (`.html` → clean slug) | config | HIGH (before launch) |
| 11 | SEO production tests | — | HIGH (before launch) |

**Execution order:** 12 → 13 → 1 → 2 → 3 → 4 → 5 → 6 → 7 → 8 → 9 → 10 → 11

Phases 12 and 13 ship first — every content page needs the lead form + header/footer before going live. No page should launch without the GHL form wired.

**GHL MANUAL SETUP (do before Phase 12 implementation):** In `deca.techbliss.in` → Settings → Custom Fields → Contacts — create fields: `cta_key`, `source_page_url`, `source_page_title`, `utm_source`, `utm_medium`, `utm_campaign`, `utm_content`, `utm_term`, `gclid`, `fbclid`.

---

## Checklist

| Item | Status | Source |
|------|--------|--------|
| V1 service hub JSON count | VERIFIED: 51 | `assets/data/manifest.json` |
| V1 landing page JSON count | VERIFIED: 335 | `assets/data/landing-manifest.json` |
| Total V1 HTML files | VERIFIED: 103 | `ls *.html \| wc -l` |
| GW reseller city count | VERIFIED: 270 | `assets/data/landing/google-workspace-reseller-*.json` |
| GW renewal city count | VERIFIED: 8 | `assets/data/landing/google-workspace-renewal-*.json` |
| M365 reseller/renewal city count | VERIFIED: 7+7 | `assets/data/landing/microsoft-365-*.json` |
| AWS reseller city count | VERIFIED: 8 | `assets/data/landing/aws-reseller-*.json` |
| Bangalore is ordinary city record | VERIFIED | Same JSON format as 269 other GW reseller cities |
| WordPress API endpoint | VERIFIED: `https://techbliss.in/blog/wp-json/wp/v2/posts` | `assets/js/latest-blog.js:3` |
| V2 LandingPage component | VERIFIED: built | `src/components/page/LandingPage.tsx` |
| V2 TypeScript types | VERIFIED: built | `src/types/landing.ts` |
| V2 design tokens | VERIFIED: oklch palette | `src/styles.css:53-76` |
| V2 Google Workspace hub route | VERIFIED: live | `src/routes/google-workspace.tsx` |
| V2 Bangalore city route | VERIFIED: live | `src/routes/google-workspace/google-workspace-reseller-bangalore.tsx` |
| Ads landing pages V1 source | VERIFIED | `ads-landing-page/*.html` (5 files) |
| Company pages V1 source | VERIFIED | `about.html`, `career.html`, `contact.html`, `partner.html` |
| 301 redirect config | PROPOSED | Needs host/Vite config |
| Sitemap generation | PROPOSED | TanStack Router plugin or custom script |
| Blog article canonical strategy | PROPOSED | Point to WP URL to avoid duplicate content |
| Video poster slots | PROPOSED | Labelled placeholder in LandingPage hero |
| `useReducedMotion` coverage | VERIFIED: in LandingPage | `src/components/page/LandingPage.tsx` |
| `openLead(key)` CTA pattern | VERIFIED: in LandingPage | All CTAs call `openLead` |
