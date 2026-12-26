import { defineConfig } from "astro/config";

import mdx from "@astrojs/mdx";
import sitemap from "@astrojs/sitemap";
import pagefind from "astro-pagefind";
import tailwindcss from "@tailwindcss/vite";
import { unified } from "@astrojs/markdown-remark";

// https://astro.build/config
export default defineConfig({
  site: "https://lenar.dev",
  // keep in sync with astroCompressHTML in .prettierrc.mjs
  compressHTML: true,
  integrations: [sitemap(), mdx(), pagefind()],
  markdown: {
    processor: unified(),
    shikiConfig: {
      theme: "css-variables",
    },
  },
  redirects: {
    "/posts/validots-performance-explained":
      "https://github.com/bartoszlenar/Validot/blob/main/docs/articles/validots-performance-explained.md",
    "/posts/crafting-model-specifications-using-validot":
      "https://github.com/bartoszlenar/Validot/blob/main/docs/articles/crafting-model-specifications-using-validot.md",
  },
  vite: {
    plugins: [tailwindcss()],
    build: {
      // minimum browser versions, same as the Astro Milidev theme
      cssTarget: [
        "chrome111",
        "edge111",
        "firefox128",
        "safari16.4",
        "ios16.4",
      ],
    },
  },
});
