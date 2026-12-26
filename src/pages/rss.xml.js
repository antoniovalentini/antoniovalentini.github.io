import { SITE } from "@consts";
import { escapeXml } from "@lib/utils";
import { getCollection } from "astro:content";

export async function GET({ site }) {
  const blog = (await getCollection("blog")).filter((post) => !post.data.draft);

  const projects = (await getCollection("projects")).filter(
    (project) => !project.data.draft,
  );

  const items = [...blog, ...projects]
    .sort((a, b) => b.data.date.valueOf() - a.data.date.valueOf())
    .map(({ collection, id, data }) => {
      const url = escapeXml(new URL(`/${collection}/${id}/`, site).href);
      const description =
        data.description &&
        `<description>${escapeXml(data.description)}</description>`;
      return `<item><title>${escapeXml(data.title)}</title><link>${url}</link><guid isPermaLink="true">${url}</guid>${description}<pubDate>${data.date.toUTCString()}</pubDate></item>`;
    });

  return new Response(
    `<?xml version="1.0" encoding="UTF-8"?><rss version="2.0"><channel><title>${escapeXml(SITE.TITLE)}</title><description>${escapeXml(SITE.DESCRIPTION)}</description><link>${site.href}</link>${items.join("")}</channel></rss>`,
    { headers: { "Content-Type": "application/xml" } },
  );
}
