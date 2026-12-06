import markdownItAnchor from "markdown-it-anchor";

export default function (eleventyConfig) {
  eleventyConfig.amendLibrary("md", (md) => {
    md.set({ html: true, typographer: false });
    md.use(markdownItAnchor, { level: [2, 3, 4], tabIndex: false });
  });

  eleventyConfig.addPassthroughCopy("src/css");
  eleventyConfig.addPassthroughCopy("src/img");
  eleventyConfig.addPassthroughCopy("src/files");

  eleventyConfig.addFilter("monthYear", (iso) => iso ? new Date(iso + "T12:00:00Z").toLocaleDateString("en-US", { year: "numeric", month: "long", timeZone: "UTC" }) : "");

  eleventyConfig.addFilter("longDate", (iso) => {
    if (!iso) return "";
    const d = new Date(iso + "T12:00:00Z");
    return d.toLocaleDateString("en-US", { year: "numeric", month: "long", day: "numeric", timeZone: "UTC" });
  });

  eleventyConfig.addCollection("proposals", (api) =>
    api.getFilteredByTag("proposal").sort((a, b) => String(a.data.posted).localeCompare(String(b.data.posted))));
  eleventyConfig.addCollection("pata", (api) =>
    api.getFilteredByTag("pata").sort((a, b) => a.data.order - b.data.order));

  return { dir: { input: "src", output: "_site" }, markdownTemplateEngine: false };
}
