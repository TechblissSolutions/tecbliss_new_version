import { queryOptions } from "@tanstack/react-query";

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

async function loadPosts(search: URLSearchParams, signal: AbortSignal) {
  const response = await fetch(`/api/blog?${search}`, { signal });
  if (!response.ok) throw new Error(`Blog API ${response.status}`);

  return { posts: await response.json() as WPPost[], totalPages: Number(response.headers.get("x-wp-totalpages")) };
}

export function blogPostsQuery(page = 1) {
  return queryOptions({
    queryKey: ["wp-posts", page],
    queryFn: async ({ signal }) => {
      const result = await loadPosts(new URLSearchParams({ page: String(page) }), signal);
      return { ...result, totalPages: result.totalPages || page };
    },
    staleTime: 5 * 60 * 1000,
    retry: false,
  });
}

export function blogPostQuery(slug: string) {
  return queryOptions({
    queryKey: ["wp-post", slug],
    queryFn: async ({ signal }) => {
      const { posts } = await loadPosts(new URLSearchParams({ slug }), signal);
      return posts[0] ?? null;
    },
    staleTime: 5 * 60 * 1000,
    retry: false,
  });
}
