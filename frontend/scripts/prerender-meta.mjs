// After `vite build`: write dist/<page>/index.html for every page in PAGE_META with
// that page's title, description, share image and canonical link already in the HTML.
// Crawlers that do not run JavaScript (WhatsApp, Facebook, LinkedIn) read these.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { DEFAULT_IMAGE, PAGE_META, SITE, titleFor } from "../src/data/pageMeta.js";

const base = readFileSync("dist/index.html", "utf8");
const esc = (s) => s.replace(/&/g, "&amp;").replace(/"/g, "&quot;");

function setTag(html, pattern, replacement) {
  if (!pattern.test(html)) throw new Error(`index.html is missing ${pattern}`);
  return html.replace(pattern, () => replacement);
}

for (const [name, meta] of Object.entries(PAGE_META)) {
  const title = esc(titleFor(name));
  const url = SITE + meta.path;
  const image = SITE + (meta.image || DEFAULT_IMAGE);
  let html = base;
  html = setTag(html, /<title>.*?<\/title>/, `<title>${title}</title>`);
  html = setTag(html, /<meta property="og:title" content="[^"]*"/, `<meta property="og:title" content="${title}"`);
  html = setTag(html, /<meta name="twitter:title" content="[^"]*"/, `<meta name="twitter:title" content="${title}"`);
  html = setTag(html, /<meta property="og:url" content="[^"]*"/, `<meta property="og:url" content="${url}"`);
  html = setTag(html, /<link rel="canonical" href="[^"]*"/, `<link rel="canonical" href="${url}"`);
  html = setTag(html, /<meta property="og:image" content="[^"]*"/, `<meta property="og:image" content="${image}"`);
  html = setTag(html, /<meta name="twitter:image" content="[^"]*"/, `<meta name="twitter:image" content="${image}"`);
  // The 1200x630 size in index.html describes only the default image.
  if (meta.image) html = html.replace(/\s*<meta property="og:image:(width|height)" content="\d+" \/>/g, "");
  if (meta.description) {
    const d = esc(meta.description);
    html = setTag(html, /<meta name="description" content="[^"]*"/, `<meta name="description" content="${d}"`);
    html = setTag(html, /<meta property="og:description" content="[^"]*"/, `<meta property="og:description" content="${d}"`);
  }
  mkdirSync(`dist${meta.path}`, { recursive: true });
  writeFileSync(`dist${meta.path}/index.html`, html);
}
console.log(`prerender-meta: wrote ${Object.keys(PAGE_META).length} pages`);
