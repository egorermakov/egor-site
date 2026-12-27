import { readFileSync, readdirSync } from "node:fs";
import { createRequire } from "node:module";
import { fileURLToPath } from "node:url";
import { compile as compileSass } from "sass";
import { compile as compileTailwind } from "tailwindcss";

const require = createRequire(import.meta.url);
const assets = new URL("./assets/", import.meta.url);
const source = new URL("./", import.meta.url);

function readAsset(path) {
  return readFileSync(new URL(path, assets), "utf8");
}

function templateClasses(directory) {
  const candidates = [];

  for (const entry of readdirSync(directory, { withFileTypes: true })) {
    const path = new URL(entry.name + (entry.isDirectory() ? "/" : ""), directory);

    if (entry.isDirectory()) {
      candidates.push(...templateClasses(path));
    } else if (/\.(njk|md)$/.test(entry.name)) {
      const content = readFileSync(path, "utf8");
      for (const match of content.matchAll(/class=["']([^"']*)["']/g)) {
        candidates.push(...match[1].split(/\s+/));
      }
    }
  }

  return candidates;
}

export default class {
  data() {
    return {
      permalink: "/assets/site.css",
      eleventyExcludeFromCollections: true,
    };
  }

  async render() {
    const fonts = readAsset("horizon/fonts.css").replaceAll(
      'url("./fonts/',
      'url("./horizon/fonts/',
    );
    const styles = compileSass(fileURLToPath(new URL("scss/styles.scss", assets))).css;
    const tailwind = await compileTailwind(readAsset("css/tailwind.css"), {
      loadStylesheet: async (id) => {
        const path = require.resolve(id);
        return { path, base: fileURLToPath(assets), content: readFileSync(path, "utf8") };
      },
    });

    return [
      readAsset("horizon/tokens.css"),
      readAsset("horizon/graphite.css"),
      fonts,
      tailwind.build(templateClasses(source)),
      styles,
    ].join("\n");
  }
}
