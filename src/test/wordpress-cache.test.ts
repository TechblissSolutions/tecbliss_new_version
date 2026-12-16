import { afterEach, beforeEach, expect, test, vi } from "vitest";

const listUrl = "http://localhost/api/blog?page=1";
const post = {
  id: 1,
  slug: "test-post",
  date: "2026-12-01T09:00:00",
  title: { rendered: "Test post" },
  excerpt: { rendered: "<p>Summary</p>" },
  _embedded: {
    "wp:featuredmedia": [{
      source_url: "https://example.test/image.jpg",
      alt_text: "Example",
      media_details: { sizes: { medium_large: { source_url: "https://example.test/image-768.jpg" }, full: { width: 3000 } } },
    }],
    "wp:term": [[{ name: "Cloud", slug: "cloud", _links: {} }]],
  },
  _links: { self: [{ href: "https://example.test/api/posts/1" }] },
};

beforeEach(() => vi.resetModules());
afterEach(() => {
  vi.unstubAllGlobals();
  vi.restoreAllMocks();
});

test("shares concurrent reads and caches the compact content and pagination", async () => {
  const fetch = vi.fn(async () => Response.json([post], { headers: { "x-wp-totalpages": "23" } }));
  vi.stubGlobal("fetch", fetch);
  const { serveWordPressPosts } = await import("../lib/wordpress.server");
  const [one, two] = await Promise.all([
    serveWordPressPosts(new Request(listUrl)),
    serveWordPressPosts(new Request(listUrl)),
  ]);
  const cached = await serveWordPressPosts(new Request(listUrl));
  const result = await cached.json();

  expect(fetch).toHaveBeenCalledTimes(1);
  expect([one.status, two.status, cached.status]).toEqual([200, 200, 200]);
  expect(cached.headers.get("x-blog-cache")).toBe("hit");
  expect(cached.headers.get("x-wp-totalpages")).toBe("23");
  expect(result[0]._embedded["wp:featuredmedia"][0].media_details.sizes).toEqual({
    medium_large: { source_url: "https://example.test/image-768.jpg" },
  });
  expect(result[0]._embedded["wp:term"][0]).toEqual([{ name: "Cloud", slug: "cloud" }]);
  expect(result[0]).not.toHaveProperty("_links");
});

test("serves stale posts while a failed refresh runs in the background", async () => {
  const date = vi.spyOn(Date, "now").mockReturnValue(10_000);
  const fetch = vi.fn()
    .mockResolvedValueOnce(Response.json([post]))
    .mockRejectedValue(new Error("WordPress unavailable"));
  vi.stubGlobal("fetch", fetch);
  const { serveWordPressPosts } = await import("../lib/wordpress.server");
  await serveWordPressPosts(new Request(listUrl));
  date.mockReturnValue(10_000 + 6 * 60 * 1000);

  const stale = await serveWordPressPosts(new Request(listUrl));
  expect(stale.headers.get("x-blog-cache")).toBe("stale");
  expect((await stale.json())[0].slug).toBe(post.slug);
  expect(fetch).toHaveBeenCalledTimes(2);
});

test("rejects invalid input and retries uncached upstream failures", async () => {
  const fetch = vi.fn()
    .mockResolvedValueOnce(new Response(null, { status: 503 }))
    .mockResolvedValueOnce(Response.json([{ ...post, content: { rendered: "<p>Original article</p>" } }]));
  vi.stubGlobal("fetch", fetch);
  const { serveWordPressPosts } = await import("../lib/wordpress.server");

  expect((await serveWordPressPosts(new Request("http://localhost/api/blog?page=NaN"))).status).toBe(400);
  expect((await serveWordPressPosts(new Request(listUrl, { method: "POST" }))).status).toBe(405);
  expect(fetch).not.toHaveBeenCalled();

  const url = "http://localhost/api/blog?slug=test-post";
  expect((await serveWordPressPosts(new Request(url))).status).toBe(502);
  const article = await serveWordPressPosts(new Request(url));
  expect((await article.json())[0].content.rendered).toBe("<p>Original article</p>");
  expect(fetch).toHaveBeenCalledTimes(2);
});
