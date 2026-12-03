function escapeHtml(value) {
  return String(value)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");
}

export const data = {
  layout: "base.njk",
  pagination: {
    data: "routes",
    size: 1,
    alias: "route",
    before(paginationData) {
      return paginationData.filter((route) => route.stub);
    },
  },
  permalink(data) {
    return data.route.path;
  },
  eleventyComputed: {
    title(data) {
      return data.route.label;
    },
  },
};

export function render(data) {
  const label = escapeHtml(data.route.label);
  return `<h1>${label}</h1>\n<p class="stub-note">This page will be added in a later slice.</p>\n`;
}
