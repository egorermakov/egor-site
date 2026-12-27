import EleventyVitePlugin from "@11ty/eleventy-plugin-vite";
import tailwindcss from "@tailwindcss/vite";
import { minify } from "html-minifier-terser";

import { configureCollections } from "./src/_config/collections.js";
import { configureFilters } from "./src/_config/filters.js";
import { configurePosts } from "./src/_config/posts.js";

export default function (eleventyConfig) {
  eleventyConfig.addPlugin(EleventyVitePlugin, {
    viteOptions: {
      publicDir: "public",
      plugins: [tailwindcss()],
    },
  });

  eleventyConfig.addPassthroughCopy("src/assets");
  eleventyConfig.addWatchTarget("src/assets/scss/");
  eleventyConfig.addWatchTarget("src/assets/css/");
  eleventyConfig.addWatchTarget("src/assets/horizon/");

  eleventyConfig.addPassthroughCopy(
    "src/posts/**/*.{png,jpg,jpeg,webp,gif,svg}",
    {
      mode: "html-relative",
    },
  );

  // Минификация HTML
  eleventyConfig.addTransform("htmlmin", async (content, outputPath) => {
    if (outputPath && outputPath.endsWith(".html")) {
      return await minify(content, {
        collapseWhitespace: true,
        removeComments: true,
        removeRedundantAttributes: true,
        removeEmptyAttributes: true,
      });
    }

    return content;
  });

  configureCollections(eleventyConfig);
  configureFilters(eleventyConfig);
  configurePosts(eleventyConfig);

  eleventyConfig.addGlobalData("currentYear", () => {
    return new Date().getFullYear();
  });

  return {
    dir: {
      input: "src",
      output: "_site",
    },
  };
}
