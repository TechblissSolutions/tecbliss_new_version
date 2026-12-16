# TechBliss V2 — Design System
> Source of truth: `src/styles.css :root` — never put literal hex/oklch/rgb in components.
> When a token changes, update `:root` **and** this file together.

---

## Identity

| Key | Value |
|-----|-------|
| product | TechBliss Solutions |
| tagline | Google Workspace · Microsoft 365 · Growth Services |
| genre | modern-minimal (B2B services, Delhi NCR) |
| surface mode | **Persuade** — landing pages, pricing, service pages |

---

## Typography

| Role | Family | Notes |
|------|--------|-------|
| `--font-heading` | `"Barlow"`, system-ui, sans-serif | h1–h4; `letter-spacing: -0.02em` |
| `--font-sans` | `"Roboto"`, system-ui, sans-serif | body, labels, nav |

---

## Colour Palette (OKLCH, defined in `:root`)

### Brand colours
| Token | OKLCH | Use |
|-------|-------|-----|
| `--primary` | `oklch(0.6 0.16 245)` | TechBliss blue — CTAs, links, focus rings |
| `--deep` | `oklch(0.43 0.15 258)` | Dark blue — nav, section headings, navy panels |
| `--amber` | `oklch(0.77 0.17 66)` | Gold — WhatsApp, highlighted text, trust chips |
| `--mint` | `oklch(0.86 0.10 170)` | Green — success states, feature chips |
| `--violet` | `oklch(0.78 0.10 295)` | Purple — growth / AI section accents |
| `--ink` | `oklch(0.22 0.05 270)` | Near-black — body text, headings |

### Surface colours
| Token | OKLCH | Use |
|-------|-------|-----|
| `--background` | `oklch(1 0 0)` | White — page background |
| `--surface` | `oklch(0.973 0.009 260)` | Light blue-grey — alternating section bg |
| `--border` | `oklch(0.92 0.015 255)` | Card outlines, input borders |
| `--muted` | `oklch(0.96 0.01 255)` | Muted fills |
| `--muted-foreground` | `oklch(0.5 0.03 265)` | Secondary text |

---

## Radius scale

| Token | Value |
|-------|-------|
| `--radius` | `1rem` (base) |
| `--radius-sm` | `0.75rem` |
| `--radius-md` | `0.875rem` |
| `--radius-lg` | `1rem` |
| `--radius-xl` | `1.25rem` |
| `--radius-2xl` | `1.5rem` |
| `--radius-3xl` | `1.875rem` |

---

## Shadows

| Token | Description |
|-------|-------------|
| `--shadow-soft` | Layered: 1px raise + 32px primary halo + 80px deep fog |
| `--shadow-glow` | 40px spread primary glow (button/card hover) |

---

## Gradients

| Token | Direction | Description |
|-------|-----------|-------------|
| `--gradient-amber` | 100deg | amber → warm gold |
| `--gradient-blue` | 110deg | primary → deep (primary CTA button fill) |
| `--gradient-panel` | radial+linear | primary+amber over deep base (navy panels, FinalCta) |

---

## Easing

| Token | Value |
|-------|-------|
| `--ease-out` | `cubic-bezier(0.22, 1, 0.36, 1)` |

---

## CSS utilities (defined in `src/styles.css`)

| Class | Effect |
|-------|--------|
| `text-amber-grad` | Gradient text using `--gradient-amber` |
| `text-blue-grad` | Gradient text using `--gradient-blue` |
| `glass` | Frosted glass card — backdrop-blur 24px + 65% bg opacity |
| `shadow-soft` | Apply `--shadow-soft` |
| `bg-panel` | Apply `--gradient-panel` |
| `btn-primary` | Gradient-blue fill + `--shadow-glow` on hover |

---

## Page contract (all pages must satisfy)

1. **Wrap in `<PageWrapper>`** — includes Header and Footer. The root owns the shared LeadModal.
2. **All enquiry CTAs call `openLead(key)`** from `src/content/home.ts` — no custom modal implementations
3. **Colours via CSS vars only** — no literal hex/oklch/rgb in components
4. **`font-heading` on headings, `font-sans` on body** — no inline `font-family`
5. **`overflow-x: clip` on html+body** — `PageWrapper` sets it; never override with `hidden`
6. **`:focus-visible`** on every interactive element (appears instantly, no delay)
7. **`prefers-reduced-motion: reduce`** disables all transitions and animations
8. **Animate `transform` and `opacity` only** — never `width`, `height`, `top`, `left`
9. **No invented metrics, testimonials or logos** — use real data from `src/content/`
10. **No eyebrows, no tracked-capitals labels** — labels are sentence-case body text

---

## Schema requirements (every page)

| Page type | Required schemas |
|-----------|-----------------|
| All pages (except home) | `BreadcrumbList` |
| Service / hub pages | `Service` |
| City landing pages | `LocalBusiness` + `Service` |
| Pages with FAQ section | `FAQPage` |
| Contact page | `ContactPage` |
| About page | `AboutPage` + `Organization` |

Use utilities in `src/utils/json-ld.ts`.

---

## Environment variables

| Variable | Purpose |
|----------|---------|
| `GHL_WEBHOOK_URL` | Server runtime secret for the GoHighLevel inbound workflow webhook. Browser forms POST to `/api/enquiry`. |

Set privately in the local server environment or in the hosting provider's runtime secrets before going live. See `.env.example`.
