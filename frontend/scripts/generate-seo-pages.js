const fs = require("fs");
const path = require("path");
const article = require("../src/data/articleSeo.json");

const root = path.resolve(__dirname, "..");
const buildDir = path.join(root, "build");
const indexPath = path.join(buildDir, "index.html");
const siteUrl = article.siteUrl.replace(/\/$/, "");
const canonicalUrl = `${siteUrl}${article.path}`;

if (!fs.existsSync(indexPath)) {
  throw new Error("CRA build output is missing: " + indexPath);
}

const escapeAttribute = (value) => String(value)
  .replace(/&/g, "&amp;")
  .replace(/"/g, "&quot;")
  .replace(/</g, "&lt;")
  .replace(/>/g, "&gt;");

const setMeta = (html, attribute, key, value) => {
  const escapedKey = key.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  const matcher = new RegExp(`<meta\\s+${attribute}="${escapedKey}"[^>]*>`, "i");
  const tag = `<meta ${attribute}="${escapeAttribute(key)}" content="${escapeAttribute(value)}" />`;
  if (matcher.test(html)) return html.replace(matcher, tag);
  return html.replace("</head>", `  ${tag}\n  </head>`);
};

const schema = {
  "@context": "https://schema.org",
  "@type": "BlogPosting",
  mainEntityOfPage: { "@type": "WebPage", "@id": canonicalUrl },
  headline: article.title,
  description: article.excerpt,
  image: article.images.map((image) => new URL(image, siteUrl).href),
  datePublished: article.datePublished,
  dateModified: article.datePublished,
  author: { "@type": "Person", name: "Kishan Rana Ghosh", url: siteUrl },
  publisher: { "@type": "Person", name: "Kishan Rana Ghosh", url: siteUrl },
  articleSection: article.category,
  keywords: article.keywords,
  timeRequired: "PT6M",
  inLanguage: "en",
  isAccessibleForFree: true,
};

let html = fs.readFileSync(indexPath, "utf8");
html = html.replace(/<title>[^<]*<\/title>/i, `<title>${escapeAttribute(article.seoTitle)}</title>`);
[
  ["name", "description", article.excerpt],
  ["name", "author", "Kishan Rana Ghosh"],
  ["name", "robots", "index,follow,max-image-preview:large,max-snippet:-1,max-video-preview:-1"],
  ["property", "og:type", "article"],
  ["property", "og:title", article.seoTitle],
  ["property", "og:description", article.excerpt],
  ["property", "og:url", canonicalUrl],
  ["property", "og:image", new URL(article.coverImage, siteUrl).href],
  ["property", "og:image:alt", "Diagram showing the journey from entering a URL to a rendered webpage"],
  ["property", "og:site_name", "Kishan Rana Ghosh"],
  ["property", "article:published_time", article.datePublished],
  ["property", "article:author", "Kishan Rana Ghosh"],
  ["property", "article:section", article.category],
  ["name", "twitter:card", "summary_large_image"],
  ["name", "twitter:title", article.seoTitle],
  ["name", "twitter:description", article.excerpt],
  ["name", "twitter:image", new URL(article.coverImage, siteUrl).href],
].forEach(([attribute, key, value]) => {
  html = setMeta(html, attribute, key, value);
});

const canonicalTag = `<link rel="canonical" href="${escapeAttribute(canonicalUrl)}" />`;
if (/<link\s+rel="canonical"[^>]*>/i.test(html)) {
  html = html.replace(/<link\s+rel="canonical"[^>]*>/i, canonicalTag);
} else {
  html = html.replace("</head>", `  ${canonicalTag}\n  </head>`);
}

const articleTags = article.tags.map((tag) => `  <meta property="article:tag" content="${escapeAttribute(tag)}" />`).join("\n");
const schemaTag = `  <script id="blogposting-jsonld" type="application/ld+json">${JSON.stringify(schema)}</script>`;
html = html.replace("</head>", `${articleTags}\n${schemaTag}\n</head>`);

const routeDirectory = path.join(buildDir, ...article.path.split("/").filter(Boolean));
fs.mkdirSync(routeDirectory, { recursive: true });
fs.writeFileSync(path.join(routeDirectory, "index.html"), html);

const sitemap = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n  <url><loc>${siteUrl}/</loc><changefreq>weekly</changefreq><priority>1.0</priority></url>\n  <url><loc>${canonicalUrl}</loc><lastmod>${article.datePublished.slice(0, 10)}</lastmod><changefreq>monthly</changefreq><priority>0.8</priority></url>\n</urlset>\n`;
fs.writeFileSync(path.join(buildDir, "sitemap.xml"), sitemap);

console.log("Generated SEO route: " + path.relative(root, path.join(routeDirectory, "index.html")));
console.log("Generated sitemap: " + path.relative(root, path.join(buildDir, "sitemap.xml")));
