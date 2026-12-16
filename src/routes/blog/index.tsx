import { createFileRoute, Link } from "@tanstack/react-router";
import { useQuery } from "@tanstack/react-query";
import { motion } from "framer-motion";
import { Calendar, Clock, ArrowRight, Rss } from "lucide-react";
import { PageWrapper } from "@/components/page/PageWrapper";
import { buildLocalBusinessLd, buildBreadcrumbLd } from "@/utils/json-ld";

export const Route = createFileRoute("/blog/")({
  component: BlogIndexPage,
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

function fetchPosts(page = 1): Promise<WPPost[]> {
  return fetch(
    `${WP_API}/posts?per_page=10&page=${page}&_embed&_fields=id,slug,date,title,excerpt,_embedded,_links`,
    { signal: AbortSignal.timeout(8000) }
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
    month: "short",
    year: "numeric",
  });
}

function readMins(html: string) {
  const words = stripHtml(html).split(/\s+/).length;
  return Math.max(1, Math.round(words / 200));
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
            className="font-bold text-slate-900 text-lg leading-snug mb-2 group-hover:text-[oklch(0.43_0.15_258)] transition-colors line-clamp-2"
            dangerouslySetInnerHTML={{ __html: post.title.rendered }}
          />
        </Link>
        <p className="text-slate-500 text-sm line-clamp-3 flex-1">
          {stripHtml(post.excerpt.rendered).slice(0, 160)}…
        </p>
        <div className="flex items-center justify-between mt-4 pt-4 border-t border-slate-100">
          <div className="flex items-center gap-3 text-xs text-slate-400">
            <span className="flex items-center gap-1">
              <Calendar size={12} />
              {formatDate(post.date)}
            </span>
            <span className="flex items-center gap-1">
              <Clock size={12} />
              {readMins(post.excerpt.rendered)} min read
            </span>
          </div>
          <Link
            to="/blog/$slug"
            params={{ slug: post.slug }}
            className="text-xs font-semibold text-[oklch(0.6_0.16_245)] flex items-center gap-1 hover:gap-2 transition-all"
          >
            Read <ArrowRight size={12} />
          </Link>
        </div>
      </div>
    </motion.article>
  );
}

function BlogIndexPage() {
  const { data: posts, isLoading, isError } = useQuery({
    queryKey: ["wp-posts", 1],
    queryFn: () => fetchPosts(1),
    staleTime: 5 * 60 * 1000,
  });

  return (
    <PageWrapper>
      {/* Hero */}
      <section className="pt-28 pb-16 bg-gradient-to-br from-[oklch(0.43_0.15_258)] to-[oklch(0.6_0.16_245)]">
        <div className="container mx-auto px-4 max-w-6xl">
          <p className="text-sm text-blue-200 mb-2">
            <a href="/" className="hover:text-white transition-colors">
              Home
            </a>{" "}
            / <span className="text-white">Blog</span>
          </p>
          <div className="flex items-center gap-3">
            <Rss className="text-[oklch(0.77_0.17_66)]" size={32} />
            <h1 className="text-4xl md:text-5xl font-bold text-white">
              TechBliss Blog
            </h1>
          </div>
          <p className="mt-4 text-blue-100 max-w-2xl text-lg">
            Insights on cloud computing, Google Workspace, Microsoft 365,
            digital marketing, and IT automation for growing businesses.
          </p>
        </div>
      </section>

      {/* Posts grid */}
      <section className="py-20 bg-slate-50">
        <div className="container mx-auto px-4 max-w-6xl">
          {isLoading && (
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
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
            <div className="text-center py-16">
              <p className="text-slate-500 mb-4">
                Could not load posts right now.
              </p>
              <a
                href="https://techbliss.in/blog"
                target="_blank"
                rel="noopener noreferrer"
                className="text-[oklch(0.6_0.16_245)] font-semibold hover:underline"
              >
                Visit the blog directly →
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
              <div className="mt-10 text-center">
                <a
                  href="https://techbliss.in/blog"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 border-2 border-[oklch(0.6_0.16_245)] text-[oklch(0.6_0.16_245)] font-semibold px-8 py-3 rounded-xl hover:bg-blue-50 transition-colors"
                >
                  View all posts on WordPress <ArrowRight size={16} />
                </a>
              </div>
            </>
          )}
        </div>
      </section>
    </PageWrapper>
  );
}
