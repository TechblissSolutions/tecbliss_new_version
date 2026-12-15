# Welcome to your Lovable project

This project was built with [Lovable](https://lovable.dev).

## Build with Lovable

Open your project in the [Lovable editor](https://lovable.dev) and keep building.

- **Ship faster**: describe what you want to build and Lovable handles the code.
- **Stay in sync**: connect the project to GitHub and every change made in Lovable is committed straight to your repository.
- **Full ownership**: this code is yours. Push to your repository and your changes sync back into Lovable, ready for your next prompt.

## Development

Prefer working locally? You need Node.js and npm — [install with nvm](https://github.com/nvm-sh/nvm#installing-and-updating).

```sh
git clone <this-repository-url>
cd <repository-name>
npm i
npm run dev
```

## Built with

- TanStack Start
- TypeScript
- React
- Tailwind CSS

## Page data schema

Every service/landing page exports a `LandingPageData` object (typed in
`src/types/landing.ts`). The table below lists which JSON-LD schemas are
required per page type. See `src/utils/json-ld.ts` for ready-made helpers.

| Page type         | Required JSON-LD schemas                                    |
| ----------------- | ----------------------------------------------------------- |
| Hub page          | `LocalBusiness`, `BreadcrumbList`, `Service`, `FAQPage`     |
| City landing page | `LocalBusiness`, `BreadcrumbList`, `Service`, `FAQPage`     |
| Pricing page      | `LocalBusiness`, `BreadcrumbList`, `Product` (per plan)     |
| Blog post         | `Article`, `BreadcrumbList`                                 |
| About page        | `LocalBusiness`, `BreadcrumbList`                           |
| Contact page      | `LocalBusiness`, `BreadcrumbList`                           |

### CI check

Run the landing-page readiness gate before merging:

```sh
bun run check:landing
```

This checks every file under `src/content/pages/` for required `meta.*`
fields, breadcrumb presence, and hero completeness. Exit 0 = all pass.
