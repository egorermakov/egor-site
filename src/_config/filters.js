export function configureFilters(eleventyConfig) {
    eleventyConfig.addFilter("dateISO", (date) => new Date(date).toISOString().slice(0, 10));

    eleventyConfig.addFilter("monthYear", (date) => {
        const value = new Date(date);
        return String(value.getUTCMonth() + 1).padStart(2, "0") + "/" + value.getUTCFullYear();
    });

    eleventyConfig.addFilter("date", (date) => {
        const formatter = new Intl.DateTimeFormat("ru-RU", {
            day: "2-digit",
            month: "2-digit",
            year: "numeric",
        });

        return formatter.format(date).replace(/\./g, "/");
    });

    eleventyConfig.addFilter("readingTime", (content) => {
        const text = content
            .replace(/<[^>]*>/g, " ")
            .replace(/&nbsp;/g, " ")
            .replace(/\s+/g, " ")
            .trim();

        const words = text ? text.split(" ").length : 0;

        return Math.max(1, Math.ceil(words / 200));
    });
}