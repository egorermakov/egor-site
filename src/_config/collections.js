function getPublishedPosts(collectionApi) {
  return collectionApi
    .getFilteredByGlob(["./src/posts/*.md", "./src/posts/*/index.md"])
    .filter((item) => item.data.status !== "draft");
}

function getTagPosts(collectionApi) {
  const posts = getPublishedPosts(collectionApi);
  const tagPosts = {};

  for (const post of posts) {
    for (const tag of post.data.tags ?? []) {
      if (tag === "posts") continue;

      if (!tagPosts[tag]) tagPosts[tag] = [];

      tagPosts[tag].push(post);
    }
  }

  return tagPosts;
}

export function configureCollections(eleventyConfig) {
  eleventyConfig.addCollection("posts", function (collectionApi) {
    return getPublishedPosts(collectionApi);
  });

  eleventyConfig.addCollection("tagList", function (collectionApi) {
    const posts = getPublishedPosts(collectionApi);
    const tags = new Map();

    for (const post of posts) {
      for (const tag of post.data.tags ?? []) {
        if (tag === "posts") {
          continue;
        }

        tags.set(tag, (tags.get(tag) ?? 0) + 1);
      }
    }

    return [...tags.entries()]
      .map(([name, count]) => ({ name, count }))
      .sort((a, b) => a.name.localeCompare(b.name, "ru"));
  });

  eleventyConfig.addCollection("tagPosts", function (collectionApi) {
    const posts = getPublishedPosts(collectionApi);
    const tagPosts = {};

    for (const post of posts) {
      for (const tag of post.data.tags ?? []) {
        if (tag === "posts") {
          continue;
        }

        if (!tagPosts[tag]) {
          tagPosts[tag] = [];
        }

        tagPosts[tag].push(post);
      }
    }

    return tagPosts;
  });

  eleventyConfig.addCollection("tagPages", function (collectionApi) {
    const tagPosts = getTagPosts(collectionApi);

    return Object.entries(tagPosts).flatMap(([name, posts]) => {
      const totalPages = Math.ceil(posts.length / 10);

      return Array.from({ length: totalPages }, (_, pageNumber) => ({
        name,
        posts: posts.slice(pageNumber * 10, (pageNumber + 1) * 10),
        pageNumber,
        totalPages,
        pageNumbers: Array.from({ length: totalPages }, (_, i) => i),
      }));
    });
  });
}
