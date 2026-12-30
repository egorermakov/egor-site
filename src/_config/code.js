import { createHighlighter } from "shiki";

function paperTheme(type, foreground, background, comment, string, number, punctuation) {
  return {
    name: `paper-${type}`,
    type,
    colors: { "editor.foreground": foreground, "editor.background": background },
    tokenColors: [
      { scope: ["keyword", "storage"], settings: { foreground, fontStyle: "bold" } },
      { scope: "string", settings: { foreground: string } },
      { scope: ["constant", "constant.numeric"], settings: { foreground: number } },
      { scope: "punctuation", settings: { foreground: punctuation } },
      { scope: ["comment", "punctuation.definition.comment"], settings: { foreground: comment, fontStyle: "italic" } },
    ],
  };
}

export async function configureCodeBlocks(eleventyConfig) {
  const highlighter = await createHighlighter({
    themes: [
      paperTheme(
        "light",
        "#000000",
        "#c2c2c2",
        "#6e6e6e",
        "#3d3d3d",
        "#5a5a5a",
        "#4a4a4a",
      ),
      paperTheme(
        "dark",
        "#e8e8e8",
        "#1c1c1c",
        "#929292",
        "#c8c8c8",
        "#a6a6a6",
        "#949494",
      ),
    ],
    langs: ["php", "html", "css", "javascript", "typescript", "json", "bash"],
  });
  const supported = new Set(highlighter.getLoadedLanguages());
  eleventyConfig.amendLibrary("md", (markdown) => {
    markdown.set({
      highlight(source, language) {
        return highlighter.codeToHtml(source, {
          lang: supported.has(language) ? language : "text",
          transformers: [{
            pre(node) {
              if (language) node.properties["data-language"] = language;
            },
          }],
          themes: { light: "paper-light", dark: "paper-dark" },
        });
      },
    });
  });
}
