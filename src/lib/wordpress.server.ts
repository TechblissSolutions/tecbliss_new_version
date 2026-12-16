import type { WPPost } from "./wordpress";

const wordpressPostsUrl = "https://techbliss.in/blog/wp-json/wp/v2/posts";
const freshFor = 5 * 60 * 1000;
const staleFor = 60 * 60 * 1000;
const maxEntries = 96;

type CachedPosts = { body: string; totalPages: string | null; savedAt: number };

const cache = new Map<string, CachedPosts>();
const pending = new Map<string, Promise<CachedPosts>>();

function compactPost({ id, slug, date, title, content, excerpt, _embedded }: WPPost) {
  const media = _embedded?.["wp:featuredmedia"]?.[0];
  const medium = media?.media_details?.sizes?.medium_large;

  return {
    id, slug, date, title, content, excerpt,
    _embedded: _embedded && {
      author: _embedded.author?.slice(0, 1).map(({ name }) => ({ name })),
      "wp:term": _embedded["wp:term"]?.map((group) => group.map(({ name, slug }) => ({ name, slug }))),
      "wp:featuredmedia": media && [{
        source_url: media.source_url,
        alt_text: media.alt_text,
        media_details: medium && { sizes: { medium_large: { source_url: medium.source_url } } },
      }],
    },
  };
}

function refreshPosts(url: URL) {
  const key = url.href;
  const existing = pending.get(key);
  if (existing) return existing;

  const refresh = (async () => {
    const response = await fetch(url, { signal: AbortSignal.timeout(18_000), redirect: "error" });
    if (!response.ok) throw new Error(`WordPress returned ${response.status}`);
    const posts = await response.json() as WPPost[];
    const entry = {
      body: JSON.stringify(posts.map(compactPost)),
      totalPages: response.headers.get("x-wp-totalpages"),
      savedAt: Date.now(),
    };
    cache.delete(key);
    cache.set(key, entry);
    if (cache.size > maxEntries) {
      const oldest = cache.keys().next().value;
      if (oldest !== undefined) cache.delete(oldest);
    }
    return entry;
  })().finally(() => pending.delete(key));

  pending.set(key, refresh);
  return refresh;
}

function postsResponse(entry: CachedPosts, status: "hit" | "miss" | "stale") {
  const headers = new Headers({
    "content-type": "application/json; charset=utf-8",
    "cache-control": "public, max-age=60",
    "x-blog-cache": status,
  });
  if (entry.totalPages) headers.set("x-wp-totalpages", entry.totalPages);
  return new Response(entry.body, { headers });
}

export async function serveWordPressPosts(request: Request) {
  if (request.method !== "GET") return new Response(null, { status: 405, headers: { allow: "GET" } });

  const { searchParams } = new URL(request.url);
  const slug = searchParams.get("slug");
  const page = Number(searchParams.get("page") ?? 1);
  if (slug !== null ? !slug || slug.length > 200 || /[\s/\\?#]/u.test(slug) : !Number.isSafeInteger(page) || page < 1) {
    return new Response(null, { status: 400 });
  }

  const url = new URL(wordpressPostsUrl);
  url.search = new URLSearchParams(slug === null ? {
    page: String(page), per_page: "10", _embed: "wp:featuredmedia,wp:term",
    _fields: "id,slug,date,title,excerpt,_embedded,_links",
  } : {
    slug, per_page: "1", _embed: "author,wp:featuredmedia,wp:term",
    _fields: "id,slug,date,title,content,_embedded,_links",
  }).toString();

  const cached = cache.get(url.href);
  if (cached) {
    const age = Date.now() - cached.savedAt;
    if (age < freshFor) return postsResponse(cached, "hit");
    if (age < staleFor) {
      void refreshPosts(url).catch(() => {});
      return postsResponse(cached, "stale");
    }
  }

  try {
    return postsResponse(await refreshPosts(url), "miss");
  } catch {
    return new Response(null, { status: 502, headers: { "cache-control": "no-store" } });
  }
}
