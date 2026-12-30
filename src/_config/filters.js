const publicationDate = new Intl.DateTimeFormat("ru-RU", {
  month: "2-digit",
  year: "numeric",
  timeZone: "UTC",
});

export function configureFilters(eleventyConfig) {
  eleventyConfig.addFilter("dateFull", (date) =>
    date.toISOString().slice(0, 10).split("-").reverse().join("/"),
  );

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
