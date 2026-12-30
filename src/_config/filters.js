const publicationDate = new Intl.DateTimeFormat("ru-RU", {
  month: "2-digit",
  year: "numeric",
  timeZone: "UTC",
});

export function configureFilters(eleventyConfig) {
  eleventyConfig.addFilter("relatedPosts", (posts, tags = [], url, limit = 3) => {
    const topics = new Set(tags.filter((tag) => tag !== "posts"));

    return posts
      .filter((post) => post.url !== url)
      .map((post) => ({
        post,
        matches: (post.data.tags ?? []).filter((tag) => topics.has(tag)).length,
      }))
      .filter(({ matches }) => matches > 0)
      .sort((a, b) => b.matches - a.matches || b.post.date - a.post.date)
      .slice(0, limit)
      .map(({ post }) => post);
  });

  eleventyConfig.addFilter("dateISO", (date) =>
    date.toISOString().slice(0, 10),
  );

  eleventyConfig.addFilter("date", (date) => {
    const parts = publicationDate.formatToParts(date);
    const month = parts.find((part) => part.type === "month").value;
    const year = parts.find((part) => part.type === "year").value;

    return `${month}/${year}`;
  });
}
