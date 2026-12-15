/**
 * CI gate: verify every landing/city page data file is "publish-ready".
 *
 * Checks performed:
 *   1. meta.title      — present, non-empty, ≤ 65 chars
 *   2. meta.description — present, 100–165 chars
 *   3. meta.canonical  — starts with "https://techbliss.in/"
 *   4. breadcrumbs     — at least one item with a non-empty label
 *   5. hero.titleHtml  — present and non-empty (if hero is defined)
 *   6. hero.primaryCta — present (if hero is defined)
 *
 * Usage (from project root):
 *   bun scripts/check-landing-ready.ts
 *   # or via package.json script: bun run check:landing
 *
 * Exit code 0 = all pages pass. Exit code 1 = one or more failures.
 */

import { readdirSync, statSync } from "node:fs"
import { join, relative } from "node:path"

const CONTENT_PAGES = new URL("../src/content/pages", import.meta.url).pathname

type Failure = { file: string; rule: string; detail?: string }

const failures: Failure[] = []

function fail(file: string, rule: string, detail?: string) {
  failures.push({ file, rule, detail })
}

async function checkFile(absPath: string) {
  const rel = relative(CONTENT_PAGES, absPath)
  let mod: { [key: string]: unknown }
  try {
    mod = await import(absPath)
  } catch (e) {
    fail(rel, "import-error", String(e))
    return
  }

  // Collect every exported LandingPageData shape (duck-typed by meta + breadcrumbs)
  for (const [exportName, value] of Object.entries(mod)) {
    if (
      typeof value !== "object" ||
      value === null ||
      !("meta" in value) ||
      !("breadcrumbs" in value)
    ) {
      continue
    }

    const data = value as {
      meta: {
        title?: string
        description?: string
        canonical?: string
      }
      breadcrumbs: { label: string; href?: string }[]
      hero?: {
        titleHtml?: string
        primaryCta?: { text?: string; href?: string }
      }
    }

    const ctx = `${rel}#${exportName}`

    // 1. meta.title
    const title = data.meta?.title ?? ""
    if (!title) fail(ctx, "meta.title-missing")
    else if (title.length > 65)
      fail(ctx, "meta.title-too-long", `${title.length} chars (max 65)`)

    // 2. meta.description
    const desc = data.meta?.description ?? ""
    if (!desc) fail(ctx, "meta.description-missing")
    else if (desc.length < 100 || desc.length > 165)
      fail(ctx, "meta.description-length", `${desc.length} chars (want 100-165)`)

    // 3. meta.canonical
    const canonical = data.meta?.canonical ?? ""
    if (!canonical.startsWith("https://techbliss.in/"))
      fail(ctx, "meta.canonical-invalid", canonical || "(empty)")

    // 4. breadcrumbs
    if (!Array.isArray(data.breadcrumbs) || data.breadcrumbs.length === 0)
      fail(ctx, "breadcrumbs-empty")
    else if (!data.breadcrumbs[0]?.label)
      fail(ctx, "breadcrumbs-label-missing")

    // 5–6. hero (optional section)
    if (data.hero) {
      if (!data.hero.titleHtml) fail(ctx, "hero.titleHtml-missing")
      if (!data.hero.primaryCta) fail(ctx, "hero.primaryCta-missing")
    }
  }
}

function walkTs(dir: string): string[] {
  const files: string[] = []
  for (const entry of readdirSync(dir)) {
    const full = join(dir, entry)
    if (statSync(full).isDirectory()) {
      files.push(...walkTs(full))
    } else if (entry.endsWith(".ts") && !entry.endsWith(".d.ts")) {
      files.push(full)
    }
  }
  return files
}

const tsFiles = walkTs(CONTENT_PAGES)
await Promise.all(tsFiles.map(checkFile))

if (failures.length === 0) {
  console.log(`✓ ${tsFiles.length} page file(s) checked — all pass.`)
  process.exit(0)
} else {
  console.error(`✗ ${failures.length} issue(s) found:\n`)
  for (const { file, rule, detail } of failures) {
    console.error(`  ${file}  [${rule}]${detail ? `  — ${detail}` : ""}`)
  }
  process.exit(1)
}
