import { createFileRoute, Link } from "@tanstack/react-router";
import { useQuery } from "@tanstack/react-query";
import { motion } from "framer-motion";
import { Calendar, Clock, ArrowLeft, User, Tag } from "lucide-react";
import { PageWrapper } from "@/components/page/PageWrapper";
import { Breadcrumbs } from "@/components/page/Breadcrumbs";
import { openLead } from "@/content/home";
import { buildLocalBusinessLd, buildBreadcrumbLd } from "@/utils/json-ld";
import type { WPPost } from "./index";

export const Route = createFileRoute("/blog/$slug")({
  component: BlogPostPage,
  head: ({ params }) => ({
    meta: [
      { name: "robots", content: "index,follow" },
      {
        property: "og:url",
        content: `https://techbliss.in/blog/${params.slug}`,
      },
    ],
    links: [
      {
        rel: "canonical",
        href: `https://techbliss.in/blog/${params.slug}`,
      },
    ],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify(buildLocalBusinessLd()),
      },
      {
        type: "application/ld+json",
        children: JSON.stringify(
          buildBreadcrumbLd([
            { label: "Blog", href: "/blog" },
            { label: params.slug, href: `/blog/${params.slug}` },
          ])
        ),
      },
    ],
  }),
});

const WP_API = "https://techbliss.in/blog/wp-json/wp/v2";

function fetchPost(slug: string, signal: AbortSignal): Promise<WPPost | null> {
  return fetch(
    `${WP_API}/posts?slug=${encodeURIComponent(slug)}&per_page=1&_embed=author,wp:featuredmedia,wp:term&_fields=id,slug,date,title,content,_embedded,_links`,
    { signal: AbortSignal.any([signal, AbortSignal.timeout(20_000)]) }
  )
    .then((r) => {
      if (!r.ok) throw new Error(`WP API ${r.status}`);
      return r.json() as Promise<WPPost[]>;
    })
    .then((arr) => arr[0] ?? null);
}

function fetchRecent(signal: AbortSignal): Promise<WPPost[]> {
  return fetch(
    `${WP_API}/posts?per_page=4&_embed=wp:featuredmedia&_fields=id,slug,date,title,_embedded,_links`,
    { signal: AbortSignal.any([signal, AbortSignal.timeout(20_000)]) }
  ).then((r) => {
    if (!r.ok) throw new Error(`WP API ${r.status}`);
    return r.json();
  });
}

function stripHtml(html: string) {
  return html.replace(/<[^>]*>/g, "").replace(/&[^;]+;/g, " ").trim();
}

function formatDate(iso: string) {
  return new Date(iso).toLocaleDateString("en-IN", {
    day: "numeric",
    month: "long",
    year: "numeric",
  });
}

function readMins(html: string) {
  const words = stripHtml(html).split(/\s+/).length;
  return Math.max(1, Math.round(words / 200));
}

function BlogPostPage() {
  const { slug } = Route.useParams();

  const {
    data: post,
    isLoading,
    isError,
    refetch,
  } = useQuery({
    queryKey: ["wp-post", slug],
    queryFn: ({ signal }) => fetchPost(slug, signal),
    staleTime: 5 * 60 * 1000,
    retry: false,
  });

  const { data: recent } = useQuery({
    queryKey: ["wp-posts-recent"],
    queryFn: ({ signal }) => fetchRecent(signal),
    staleTime: 5 * 60 * 1000,
    enabled: Boolean(post),
    retry: false,
  });

  const img =
    post?._embedded?.["wp:featuredmedia"]?.[0]?.source_url;
  const author =
    post?._embedded?.author?.[0]?.name ?? "TechBliss Team";
  const categories = post?._embedded?.["wp:term"]?.[0] ?? [];
  const tags = post?._embedded?.["wp:term"]?.[1] ?? [];

  return (
    <PageWrapper>
      {isLoading && (
        <div aria-label="Loading article" aria-busy="true" className="container mx-auto max-w-3xl space-y-4 px-4 pb-20 pt-32 motion-safe:animate-pulse">
          <div className="h-6 bg-slate-200 rounded w-1/4" />
          <div className="h-10 bg-slate-200 rounded w-5/6" />
          <div className="h-4 bg-slate-200 rounded w-1/3" />
          <div className="aspect-video bg-slate-200 rounded-2xl mt-6" />
          <div className="space-y-3 mt-8">
            {Array.from({ length: 8 }).map((_, i) => (
              <div key={i} className="h-4 bg-slate-200 rounded w-full" />
            ))}
          </div>
        </div>
      )}

      {isError && (
        <div className="pt-32 pb-20 container mx-auto px-4 max-w-3xl text-center">
          <p role="alert" className="mb-4 text-muted-foreground">This article could not be loaded.</p>
          <button type="button" onClick={() => void refetch()} className="mr-4 inline-flex min-h-11 items-center rounded-xl border border-border px-4 font-semibold text-deep hover:bg-surface">Retry</button>
          <Link
            to="/blog"
            className="text-[oklch(0.6_0.16_245)] font-semibold hover:underline"
          >
            ← Back to Blog
          </Link>
        </div>
      )}

      {!isLoading && !isError && post === null && (
        <div className="pt-32 pb-20 container mx-auto px-4 max-w-3xl text-center">
          <h1 className="text-3xl font-bold text-slate-900 mb-3">
            Post not found
          </h1>
          <Link
            to="/blog"
            className="text-[oklch(0.6_0.16_245)] font-semibold hover:underline"
          >
            ← Back to Blog
          </Link>
        </div>
      )}

      {post && (
        <>
          {/* Hero */}
          <section className="pt-28 pb-10 bg-gradient-to-br from-[oklch(0.43_0.15_258)] to-[oklch(0.6_0.16_245)]">
            <div className="container mx-auto px-4 max-w-4xl">
              <Breadcrumbs items={[{ label: "Blog", href: "/blog" }, { label: stripHtml(post.title.rendered) }]} className="mb-4 text-primary-foreground" />

              {categories.length > 0 && (
                <div className="flex flex-wrap gap-2 mb-4">
                  {categories.map((cat) => (
                    <span
                      key={cat.slug}
                      className="text-xs font-medium px-3 py-1 rounded-full bg-white/20 text-white"
                    >
                      {cat.name}
                    </span>
                  ))}
                </div>
              )}

              <h1
                className="min-w-0 font-heading text-3xl font-bold leading-tight text-primary-foreground [overflow-wrap:anywhere] md:text-4xl"
                dangerouslySetInnerHTML={{ __html: post.title.rendered }}
              />

              <div className="flex flex-wrap items-center gap-4 mt-5 text-blue-200 text-sm">
                <span className="flex items-center gap-1.5">
                  <User size={14} /> {author}
                </span>
                <span className="flex items-center gap-1.5">
                  <Calendar size={14} /> {formatDate(post.date)}
                </span>
                <span className="flex items-center gap-1.5">
                  <Clock size={14} /> {readMins(post.content.rendered)} min read
                </span>
              </div>
            </div>
          </section>

          {/* Featured image */}
          {img && (
            <div className="bg-[oklch(0.43_0.15_258)]">
              <div className="container mx-auto px-4 max-w-4xl pb-0">
                <img
                  src={img}
                  alt={stripHtml(post.title.rendered)}
                  className="w-full rounded-t-2xl object-cover max-h-96"
                />
              </div>
            </div>
          )}

          {/* Content + sidebar */}
          <section className="py-16 bg-slate-50">
            <div className="container mx-auto px-4 max-w-6xl">
              <div className="grid items-start gap-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,20rem)]">
                {/* Article body */}
                <motion.article
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.4 }}
                  className="min-w-0 rounded-2xl border border-border bg-background p-4 shadow-sm sm:p-8"
                >
                  <div
                    className="wordpress-article min-w-0 overflow-x-auto"
                    dangerouslySetInnerHTML={{ __html: post.content.rendered }}
                  />

                  {/* Tags */}
                  {tags.length > 0 && (
                    <div className="mt-8 pt-6 border-t border-slate-100 flex flex-wrap gap-2">
                      <Tag size={14} className="text-slate-400 mt-0.5 shrink-0" />
                      {tags.map((tag) => (
                        <span
                          key={tag.slug}
                          className="text-xs px-2.5 py-1 rounded-full bg-slate-100 text-slate-600"
                        >
                          {tag.name}
                        </span>
                      ))}
                    </div>
                  )}

                  {/* Back link */}
                  <div className="mt-8 pt-6 border-t border-slate-100">
                    <Link
                      to="/blog"
                      className="inline-flex items-center gap-2 text-sm text-[oklch(0.6_0.16_245)] font-semibold hover:gap-3 transition-all"
                    >
                      <ArrowLeft size={14} /> Back to Blog
                    </Link>
                  </div>
                </motion.article>

                {/* Sidebar */}
                <aside className="flex min-w-0 flex-col gap-6 lg:sticky lg:top-28">
                  {/* CTA card */}
                  <div className="bg-gradient-to-br from-[oklch(0.43_0.15_258)] to-[oklch(0.6_0.16_245)] rounded-2xl p-6 text-white">
                    <h3 className="font-bold text-lg mb-2">
                      Cloud and IT support
                    </h3>
                    <p className="text-blue-100 text-sm mb-5">
                      Our experts help you implement Google Workspace,
                      Microsoft 365 and cloud automation.
                    </p>
                    <button
                      onClick={() => openLead("Blog Post - Talk to Expert")}
                      className="w-full bg-white text-[oklch(0.43_0.15_258)] font-semibold py-2.5 rounded-xl hover:bg-blue-50 transition-colors text-sm"
                    >
                      Ask about cloud support
                    </button>
                  </div>

                  {/* Recent posts */}
                  {recent && recent.filter((r) => r.slug !== slug).length > 0 && (
                    <div className="bg-white rounded-2xl p-5 border border-slate-100 shadow-sm">
                      <h3 className="font-bold text-slate-900 mb-4 text-sm">
                        Recent Posts
                      </h3>
                      <div className="flex flex-col gap-4">
                        {recent
                          .filter((r) => r.slug !== slug)
                          .slice(0, 3)
                          .map((r) => {
                            const thumb =
                              r._embedded?.["wp:featuredmedia"]?.[0]
                                ?.media_details?.sizes?.medium_large
                                ?.source_url ??
                              r._embedded?.["wp:featuredmedia"]?.[0]
                                ?.source_url;
                            return (
                              <Link
                                key={r.id}
                                to="/blog/$slug"
                                params={{ slug: r.slug }}
                                className="flex gap-3 group"
                              >
                                {thumb && (
                                  <img
                                    src={thumb}
                                    alt=""
                                    className="w-14 h-14 rounded-lg object-cover shrink-0"
                                  />
                                )}
                                <div className="min-w-0">
                                  <p
                                    className="text-sm font-medium text-slate-800 group-hover:text-[oklch(0.43_0.15_258)] line-clamp-2 transition-colors"
                                    dangerouslySetInnerHTML={{
                                      __html: r.title.rendered,
                                    }}
                                  />
                                  <p className="text-xs text-slate-400 mt-0.5">
                                    {formatDate(r.date)}
                                  </p>
                                </div>
                              </Link>
                            );
                          })}
                      </div>
                    </div>
                  )}
                </aside>
              </div>
            </div>
          </section>
        </>
      )}
    </PageWrapper>
  );
}
