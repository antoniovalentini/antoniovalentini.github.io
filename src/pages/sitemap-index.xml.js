import { escapeXml } from "@lib/utils";
import { getCollection } from "astro:content";

// Named sitemap-index.xml to keep the URL search engines already know.
// ponytail: top-level pages are listed by hand, add new ones here.
export async function GET({ site }) {
  const blog = await getCollection("blog", ({ data }) => !data.draft);
  const projects = await getCollection("projects", ({ data }) => !data.draft);
  const tags = new Set(blog.flatMap((post) => post.data.tags ?? []));

  const paths = [
    "/",
    "/blog/",
    "/projects/",
    "/tags/",
    ...[...blog, ...projects].map((e) => `/${e.collection}/${e.id}/`),
    ...[...tags].map((tag) => `/tags/${tag}/`),
  ];
  const urls = paths.map(
    (path) => `<url><loc>${escapeXml(new URL(path, site).href)}</loc></url>`,
  );

  return new Response(
    `<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${urls.join("")}</urlset>`,
    { headers: { "Content-Type": "application/xml" } },
  );
}
