import MarkdownIt from "markdown-it";

export default function (eleventyConfig) {
  eleventyConfig.addWatchTarget("./src/_data/references.bib");
  eleventyConfig.addWatchTarget("./src/_includes/csl/american-mathematical-society-numeric.csl");
  const markdown = new MarkdownIt({ html: false });
  eleventyConfig.addFilter("markdownInline", (text) => markdown.renderInline(text));
  eleventyConfig.addPassthroughCopy({ "src/assets": "assets" });
  eleventyConfig.addPassthroughCopy({
    "node_modules/bootstrap/dist/css/bootstrap.min.css": "assets/vendor/bootstrap.min.css",
    "node_modules/bootstrap/dist/js/bootstrap.bundle.min.js": "assets/vendor/bootstrap.bundle.min.js",
    "node_modules/bootstrap/LICENSE": "assets/vendor/bootstrap-LICENSE.txt"
  });
  eleventyConfig.addFilter("selected", (items) => items.filter((item) => item.selected));
  eleventyConfig.addFilter("displayDate", (value) => {
    const date = new Date(`${value.length === 7 ? `${value}-01` : value}T00:00:00Z`);
    return new Intl.DateTimeFormat("en-GB", {
      day: value.length === 10 ? "numeric" : undefined,
      month: "short",
      year: "numeric",
      timeZone: "UTC"
    }).format(date);
  });
  eleventyConfig.addFilter("numbered", (items) => [...items]
    .sort((a, b) => b.year - a.year)
    .map((item, index) => ({ ...item, number: items.length - index })));
  eleventyConfig.addFilter("years", (items) => [...new Set(items.map((item) => item.year))].sort((a, b) => b - a));
  eleventyConfig.addFilter("inYear", (items, year) => items.filter((item) => item.year === year));
  eleventyConfig.addGlobalData("currentYear", () => new Date().getFullYear());
  return {
    dir: { input: "src", output: "dist", includes: "_includes", data: "_data" },
    templateFormats: ["njk"],
    htmlTemplateEngine: "njk"
  };
}
