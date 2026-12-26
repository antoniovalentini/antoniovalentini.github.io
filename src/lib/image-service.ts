import type { LocalImageService } from "astro";
import sharp from "astro/assets/services/sharp";

// Content column: Container.astro's max width (768px) minus its padding (2 x 12px)
const COLUMN = 744;

// Astro assumes images can fill the screen. Tell the browser how wide the column
// really is, so it doesn't download larger files than it needs.
export default {
  ...sharp,
  async getHTMLAttributes(options, config, logger) {
    const attributes = await sharp.getHTMLAttributes!(options, config, logger);
    if (attributes.sizes) {
      const width = Math.min(attributes.width, COLUMN);
      attributes.sizes = `(min-width: 768px) ${width}px, 100vw`;

      // Keep portrait images within 80% of the screen height. Limiting the width
      // instead of the height keeps the proportions and the space reserved on load.
      const ratio = attributes.width / attributes.height;
      if (ratio < 0.85 && !attributes.style) {
        const maxWidth = `${(80 * ratio).toFixed(2)}vh`;
        attributes.style = `max-width: min(100%, ${maxWidth})`;
        attributes.sizes = `(min-width: 768px) min(${width}px, ${maxWidth}), min(100vw, ${maxWidth})`;
      }
    }
    return attributes;
  },
} satisfies LocalImageService;
