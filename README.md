# Antonio Valentini’s blog

Source for [antoniovalentini.com](https://antoniovalentini.com), my personal blog about software engineering, electronics, and experiments with old hardware. Built with Astro, Markdown/MDX, and Tailwind CSS. Hosted on GitHub Pages.

## Run locally

With Node.js 22.23.4 or newer and npm installed, run these commands from the repository root:

```sh
npm ci
npm run dev
```

Open the local URL printed in the terminal. To check the site and preview the production build, including Pagefind search, run:

```sh
npm run build   # Runs astro check, then builds into dist/
npm run preview
```

## Write a post

Create `src/content/blog/NNNN-short-title/index.md` using the next four-digit number. Use `index.mdx` if the post needs components such as `Callout`. Write formulas as [MathML](https://developer.mozilla.org/en-US/docs/Web/MathML), which browsers render natively.

```yaml
---
title: "Bringing an old radio back to life"
description: "How I traced an intermittent fault to a cracked solder joint."
date: "2026-08-20"
slug: bringing-an-old-radio-back-to-life
tags: [electronics, repair]
draft: true
---
```

- `title`, `description`, and `date` are required by the [content schema](src/content.config.ts). The `slug` keeps the folder number out of the URL: `/blog/bringing-an-old-radio-back-to-life/`.
- Put images beside the post in `images/` and reference them with `![Cracked solder joint](./images/joint.jpg)`.
- Put downloads and videos in `public/blog/NNNN-short-title/` and link to them as `/blog/NNNN-short-title/manual.pdf` (without `public`).
- `draft: true` hides the post even during local development. Set it to `false` to preview the post, and switch it back before pushing if it isn't ready. A future date does **not** delay publication.

## Publish

Pushing to `main` triggers the [GitHub Pages workflow](.github/workflows/deploy.yml). You can also run it manually from the Actions tab. The [RSS feed](src/pages/rss.xml.js) includes published posts and projects, newest first.

## Personal customizations

### [astro.config.mjs](./astro.config.mjs)

Keep site name and redirects.

### [consts.ts](./src/consts.ts)

Keep site metadata.

### [Container.astro](src/components/Container.astro)
```xml
<div class="mx-auto max-w-(--breakpoint-md) px-3"><slot /></div> <!-- intead of breakpoint-sm -->
```

### [global.css](src/styles/global.css)

```css
main {
  @apply flex-1 py-28; /* instead of 32 */
}

/* Styles for YouTube iframe */
.video-container {
    position: relative;
    padding-bottom: 56.25%; /* 16:9 */
    height: 0;
}
.video-container iframe {
    position: absolute;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
}
```

### [index.astro](src/pages/index.astro)

```xml
<div class="space-y-16"> <!-- intead of 10 -->
```

### [[...id].astro](./src/pages/blog/[...id].astro)
```xml
<!-- wrap tags inside each article using flex-wrap -->
<div class="animate flex flex-wrap gap-2 pt-1">
  <!-- tags here -->
</div>
```
