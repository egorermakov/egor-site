import path from "node:path";

function parsePostFilename(inputPath) {
  const parsed = path.parse(inputPath);

  const targetName =
    parsed.name === "index" ? path.basename(parsed.dir) : parsed.name;

  const match = targetName.match(/^(\d{4}-\d{2}-\d{2})-(.+)$/);

  if (!match) {
    throw new Error(
      `Неверное имя поста: ${targetName}. ` +
        `Ожидается формат: YYYY-MM-DD-title (файл или папка с index.md)`,
    );
  }

  return {
    date: new Date(`${match[1]}T00:00:00Z`),
    slug: match[2],
  };
}

function isPost(data) {
  const inputPath = data.page?.inputPath;
  if (!inputPath) return false;

  const normalizedPath = inputPath.replace(/\\/g, "/");
  // Проверяем, что файл лежит непосредственно в /posts/ или в подпапке как index.md
  return /\/posts\/(?:[^/]+\.md|[^/]+\/index\.md)$/.test(normalizedPath);
}

function getRelatedPosts(
  posts = [],
  currentTags = [],
  currentUrl = "",
  limit = 5,
  excludedUrl = "",
) {
  if (!Array.isArray(currentTags) || currentTags.length === 0) {
    return [];
  }

  return posts
    .filter((post) => post.url !== currentUrl && post.url !== excludedUrl)
    .map((post) => {
      const postTags = post.data?.tags ?? [];
      const matches = postTags.filter((tag) =>
        currentTags.includes(tag),
      ).length;

      return { post, matches };
    })
    .filter((item) => item.matches > 0)
    .sort((a, b) => {
      if (b.matches !== a.matches) {
        return b.matches - a.matches;
      }

      return new Date(b.post.date) - new Date(a.post.date);
    })
    .slice(0, limit)
    .map((item) => item.post);
}

export function configurePosts(eleventyConfig) {
  eleventyConfig.addFilter("relatedPosts", getRelatedPosts);

  eleventyConfig.addGlobalData("eleventyComputed", {
    date: (data) => {
      if (!isPost(data)) return data.date;
      return parsePostFilename(data.page.inputPath).date;
    },

    permalink: (data) => {
      if (!isPost(data)) return data.permalink;
      return `/posts/${parsePostFilename(data.page.inputPath).slug}/`;
    },
  });
}
