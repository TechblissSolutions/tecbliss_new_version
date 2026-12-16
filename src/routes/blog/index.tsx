import { createFileRoute, Link } from "@tanstack/react-router";
import { useQuery } from "@tanstack/react-query";
import { motion } from "framer-motion";
import { Calendar, ChevronLeft, ChevronRight } from "lucide-react";
import { Breadcrumbs } from "@/components/page/Breadcrumbs";
import { PageWrapper } from "@/components/page/PageWrapper";
import { buildLocalBusinessLd, buildBreadcrumbLd } from "@/utils/json-ld";

export const Route = createFileRoute("/blog/")({
  component: BlogIndexPage,
  validateSearch: (search: Record<string, unknown>): { page?: number } => {
    const page = Number(search["page"]);
    return Number.isSafeInteger(page) && page > 1 ? { page } : {};
  },
  head: () => ({
    meta: [
      {
        title:
          "Blog | TechBliss — Cloud, IT & Digital Marketing Insights",
      },
      {
        name: "description",
        content:
          "Explore the TechBliss blog for expert insights on Google Workspace, Microsoft 365, cloud computing, digital marketing, and IT automation for Indian businesses.",
      },
      {
        name: "keywords",
        content:
          "TechBliss blog, cloud computing tips, Google Workspace guide, Microsoft 365 tips, IT automation, digital marketing India, technology blog",
      },
      { name: "robots", content: "index,follow" },
      { property: "og:title", content: "TechBliss Blog — Cloud & IT Insights" },
      {
        property: "og:description",
        content:
          "Expert insights on cloud computing, Google Workspace, Microsoft 365, digital marketing and automation for Indian businesses.",
      },
      { property: "og:url", content: "https://techbliss.in/blog" },
    ],
    links: [{ rel: "canonical", href: "https://techbliss.in/blog" }],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify(buildLocalBusinessLd()),
      },
      {
        type: "application/ld+json",
        children: JSON.stringify(
          buildBreadcrumbLd([{ label: "Blog", href: "/blog" }])
        ),
      },
    ],
  }),
});

const WP_API = "https://techbliss.in/blog/wp-json/wp/v2";

export interface WPPost {
  id: number;
  slug: string;
  date: string;
  title: { rendered: string };
  excerpt: { rendered: string };
  content: { rendered: string };
  _embedded?: {
    "wp:featuredmedia"?: Array<{
      source_url: string;
      alt_text: string;
      media_details?: { sizes?: { medium_large?: { source_url: string } } };
    }>;
    author?: Array<{ name: string }>;
    "wp:term"?: Array<Array<{ name: string; slug: string }>>;
  };
}

async function fetchPosts(page: number, signal: AbortSignal): Promise<{ posts: WPPost[]; totalPages: number }> {
  const response = await fetch(
    `${WP_API}/posts?per_page=10&page=${page}&_embed=wp:featuredmedia,wp:term&_fields=id,slug,date,title,excerpt,_embedded,_links`,
    { signal: AbortSignal.any([signal, AbortSignal.timeout(20_000)]) },
  );
  if (!response.ok) throw new Error(`WP API ${response.status}`);

  return { posts: await response.json(), totalPages: Number(response.headers.get("x-wp-totalpages")) || page };
}

function stripHtml(html: string) {
  return html.replace(/<[^>]*>/g, "").replace(/&[^;]+;/g, " ").trim();
}

function formatDate(iso: string) {
  return new Date(iso).toLocaleDateString("en-IN", {
    day: "numeric",
    month: "short",
    year: "numeric",
  });
}

function PostCard({ post, i }: { post: WPPost; i: number }) {
  const img =
    post._embedded?.["wp:featuredmedia"]?.[0]?.media_details?.sizes
      ?.medium_large?.source_url ??
    post._embedded?.["wp:featuredmedia"]?.[0]?.source_url;
  const alt =
    post._embedded?.["wp:featuredmedia"]?.[0]?.alt_text ??
    stripHtml(post.title.rendered);
  const categories = post._embedded?.["wp:term"]?.[0] ?? [];

  return (
    <motion.article
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.35, delay: i * 0.06 }}
      className="group bg-white rounded-2xl border border-slate-100 hover:border-[oklch(0.6_0.16_245)] hover:shadow-md transition-all overflow-hidden flex flex-col"
    >
      {img && (
        <Link to="/blog/$slug" params={{ slug: post.slug }}>
          <div className="aspect-video overflow-hidden bg-slate-100">
            <img
              src={img}
              alt={alt}
              loading="lazy"
              className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-500"
            />
          </div>
        </Link>
      )}
      <div className="p-5 flex flex-col flex-1">
        {categories.length > 0 && (
          <div className="flex flex-wrap gap-1.5 mb-3">
            {categories.slice(0, 2).map((cat) => (
              <span
                key={cat.slug}
                className="text-xs font-medium px-2.5 py-0.5 rounded-full bg-blue-50 text-[oklch(0.43_0.15_258)]"
              >
                {cat.name}
              </span>
            ))}
          </div>
        )}
        <Link to="/blog/$slug" params={{ slug: post.slug }}>
          <h2
            className="mb-2 font-heading text-lg font-bold leading-snug text-ink [overflow-wrap:anywhere] group-hover:text-deep"
            dangerouslySetInnerHTML={{ __html: post.title.rendered }}
          />
        </Link>
        <p className="text-slate-500 text-sm line-clamp-3 flex-1">
          {stripHtml(post.excerpt.rendered).slice(0, 160)}…
        </p>
        <time dateTime={post.date} className="mt-4 flex items-center gap-1.5 border-t border-border pt-4 text-xs text-muted-foreground">
          <Calendar aria-hidden="true" size={14} /> {formatDate(post.date)}
        </time>
      </div>
    </motion.article>
  );
}

function BlogIndexPage() {
  const page = Route.useSearch().page ?? 1;
  const { data, isLoading, isError, refetch } = useQuery({
    queryKey: ["wp-posts", page],
    queryFn: ({ signal }) => fetchPosts(page, signal),
    staleTime: 5 * 60 * 1000,
    retry: false,
  });
  const posts = data?.posts;

  return (
    <PageWrapper>
      {/* Hero */}
      <section className="pt-28 pb-16 bg-gradient-to-br from-[oklch(0.43_0.15_258)] to-[oklch(0.6_0.16_245)]">
        <div className="container mx-auto px-4 max-w-6xl">
          <Breadcrumbs items={[{ label: "Blog" }]} className="mb-3 text-primary-foreground" />
          <h1 className="font-heading text-4xl font-bold text-primary-foreground md:text-5xl">TechBliss Blog</h1>
          <p className="mt-4 text-blue-100 max-w-2xl text-lg">
            Insights on cloud computing, Google Workspace, Microsoft 365,
            digital marketing, and IT automation for growing businesses.
          </p>
        </div>
      </section>

      {/* Posts grid */}
      <section className="bg-surface py-10 sm:py-16" aria-label="Blog posts" aria-busy={isLoading}>
        <div className="container mx-auto px-4 max-w-6xl">
          {isLoading && (
            <div aria-hidden="true" className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {Array.from({ length: 6 }).map((_, i) => (
                <div
                  key={i}
                  className="bg-white rounded-2xl border border-slate-100 overflow-hidden animate-pulse"
                >
                  <div className="aspect-video bg-slate-200" />
                  <div className="p-5 space-y-3">
                    <div className="h-4 bg-slate-200 rounded w-1/3" />
                    <div className="h-5 bg-slate-200 rounded w-5/6" />
                    <div className="h-4 bg-slate-200 rounded w-full" />
                    <div className="h-4 bg-slate-200 rounded w-4/5" />
                  </div>
                </div>
              ))}
            </div>
          )}

          {isError && (
            <div className="py-12 text-center">
              <p role="alert" className="mb-4 text-muted-foreground">This page of posts could not be loaded.</p>
              <button type="button" onClick={() => void refetch()} className="inline-flex min-h-11 items-center rounded-xl border border-border px-4 font-semibold text-deep hover:bg-background">Retry</button>
              {page > 1 && <Link to="/blog" search={{}} className="ml-4 font-semibold text-deep underline">Back to page 1</Link>}
              <a
                href="https://techbliss.in/blog/"
                target="_blank"
                rel="noopener noreferrer"
                className="ml-4 font-semibold text-deep underline"
              >
                Open the WordPress blog
              </a>
            </div>
          )}

          {posts && posts.length === 0 && (
            <p className="text-center text-slate-500 py-16">
              No posts yet — check back soon.
            </p>
          )}

          {posts && posts.length > 0 && (
            <>
              <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {posts.map((post, i) => (
                  <PostCard key={post.id} post={post} i={i} />
                ))}
              </div>
              {data && data.totalPages > 1 && (
                <nav aria-label="Blog pagination" className="mt-10 flex flex-wrap items-center justify-center gap-3 sm:gap-5">
                  {page > 1 && (
                    <Link to="/blog" search={page === 2 ? {} : { page: page - 1 }} className="inline-flex min-h-11 items-center gap-1 rounded-xl border border-border bg-background px-3 font-semibold text-deep hover:border-primary">
                      <ChevronLeft aria-hidden="true" size={16} /> Previous
                    </Link>
                  )}
                  <span className="text-sm text-muted-foreground">Page {page} of {data.totalPages}</span>
                  {page < data.totalPages && (
                    <Link to="/blog" search={{ page: page + 1 }} className="inline-flex min-h-11 items-center gap-1 rounded-xl border border-border bg-background px-3 font-semibold text-deep hover:border-primary">
                      Next <ChevronRight aria-hidden="true" size={16} />
                    </Link>
                  )}
                </nav>
              )}
              <p className="mt-6 text-center text-sm"><a href="https://techbliss.in/blog/" className="text-deep underline underline-offset-4">WordPress blog archive</a></p>
            </>
          )}
        </div>
      </section>
    </PageWrapper>
  );
}
