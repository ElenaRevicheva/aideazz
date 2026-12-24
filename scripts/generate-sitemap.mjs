/**
 * Build-time: static routes + every prerendered blog post → public/sitemap.xml + sitemap.txt
 *
 * Blog URLs come from the pages that actually ship in public/blog/<slug>/index.html,
 * not from a publishing API. Asking dev.to what the blog contains produced a sitemap
 * that was wrong in both directions: it listed dev.to slugs with no page on this
 * domain (aideazz.xyz/blog/ai-language-learning-5cd4 → 404) while omitting posts that
 * exist here with 1,500+ words of prerendered content. The filesystem is the only
 * source that agrees with what a crawler will actually fetch.
 *
 * Hashnode is gone — that publication was retired months ago, so the old GraphQL
 * fetch could only ever fail. No network calls here now, which also makes the
 * sitemap reproducible instead of dependent on a third party being up at build time.
 */
import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.join(__dirname, "..");
const PUBLIC = path.join(ROOT, "public");
const BLOG_DIR = path.join(PUBLIC, "blog");

const SITE = "https://aideazz.xyz";

/** Smoke tests and stubs that should never reach a crawler. */
const EXCLUDED_SLUGS = new Set([
  "cto-aipa-hashnode-api-smoke-test-2026-04-09t0041-utc",
]);

// Portfolio-first, deliberately. /portfolio is the commercial page — what Elena
// sells and how to hire her — while the apex is the vision site. Sitemap priority
// is relative *within* a site, which makes it the correct place to state that
// preference rather than leaving both at 1.0 and letting engines guess. Order
// matches: the first entry a parser sees is the page we most want ranked.
const STATIC_PAGES = [
  { path: "/portfolio", changefreq: "weekly", priority: "1.0" },
  // The free audit API — a proof surface linked from /portfolio, and the page
  // directory listings will point at. It was missing from the sitemap entirely.
  { path: "/api", changefreq: "weekly", priority: "0.95" },
  // EspaLuz shop window - the product page parents and answer engines can read (1 Nov 2026).
  { path: "/espaluz", changefreq: "weekly", priority: "0.9" },
  // One page per Spanish-speaking country (scripts/build-espaluz-countries.py, 2 Nov 2026).
  { path: "/espaluz/panama", changefreq: "monthly", priority: "0.7" },
  { path: "/espaluz/mexico", changefreq: "monthly", priority: "0.7" },
  { path: "/espaluz/colombia", changefreq: "monthly", priority: "0.7" },
  { path: "/espaluz/argentina", changefreq: "monthly", priority: "0.7" },
  { path: "/espaluz/spain", changefreq: "monthly", priority: "0.7" },
  { path: "/espaluz/costa-rica", changefreq: "monthly", priority: "0.7" },
  { path: "/espaluz/chile", changefreq: "monthly", priority: "0.7" },
  { path: "/espaluz/peru", changefreq: "monthly", priority: "0.7" },
  { path: "/espaluz/ecuador", changefreq: "monthly", priority: "0.7" },
  { path: "/espaluz/dominican-republic", changefreq: "monthly", priority: "0.7" },
  { path: "/espaluz/uruguay", changefreq: "monthly", priority: "0.7" },
  { path: "/espaluz/guatemala", changefreq: "monthly", priority: "0.7" },
  { path: "/espaluz/honduras", changefreq: "monthly", priority: "0.7" },
  { path: "/espaluz/el-salvador", changefreq: "monthly", priority: "0.7" },
  { path: "/espaluz/nicaragua", changefreq: "monthly", priority: "0.7" },
  { path: "/espaluz/cuba", changefreq: "monthly", priority: "0.7" },
  { path: "/espaluz/bolivia", changefreq: "monthly", priority: "0.7" },
  { path: "/espaluz/paraguay", changefreq: "monthly", priority: "0.7" },
  { path: "/espaluz/venezuela", changefreq: "monthly", priority: "0.7" },
  { path: "/espaluz/puerto-rico", changefreq: "monthly", priority: "0.7" },
  { path: "/espaluz/equatorial-guinea", changefreq: "monthly", priority: "0.7" },
  // Atlas radar + WHITESPACE finder (flat shell pages framing the live app; see public/_redirects).
  { path: "/atlas", changefreq: "weekly", priority: "0.85" },
  { path: "/atlas/finder", changefreq: "weekly", priority: "0.8" },
  { path: "/", changefreq: "weekly", priority: "0.9" },
  { path: "/about", changefreq: "monthly", priority: "0.8" },
  // Trailing slash: /blog is a real directory, so the host 301s /blog -> /blog/.
  { path: "/blog/", changefreq: "weekly", priority: "0.85" },
  { path: "/pitch.html", changefreq: "monthly", priority: "0.7" },
  { path: "/pitch-es.html", changefreq: "monthly", priority: "0.6" },
  { path: "/sop-ai-ops.html", changefreq: "weekly", priority: "0.72" },
  { path: "/ai-ops-wiki.html", changefreq: "weekly", priority: "0.72" },
  { path: "/sop-ai-ops-es.html", changefreq: "weekly", priority: "0.72" },
  /* GEO — explicit in sitemap so crawlers discover machine-readable surfaces */
  { path: "/llms.txt", changefreq: "monthly", priority: "0.55" },
  { path: "/.well-known/llms.txt", changefreq: "monthly", priority: "0.55" },
  { path: "/geo-manifest.json", changefreq: "monthly", priority: "0.55" },
  { path: "/humans.txt", changefreq: "yearly", priority: "0.35" },
  { path: "/CITATION.cff", changefreq: "yearly", priority: "0.35" },
  { path: "/robots.txt", changefreq: "yearly", priority: "0.3" },
];

function escapeXml(s) {
  return s
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function locUrl(pathname) {
  if (pathname === "/") return `${SITE}/`;
  return `${SITE}${pathname.startsWith("/") ? pathname : `/${pathname}`}`;
}

function dateOnly(iso) {
  if (!iso || typeof iso !== "string") return new Date().toISOString().slice(0, 10);
  return iso.slice(0, 10);
}

/**
 * Prefer the post's own declared publish date over file mtime, because a repo
 * checkout or a reformat rewrites mtime and would otherwise tell Google every
 * post changed today.
 */
function publishDateFor(html) {
  const jsonLd = html.match(/"datePublished"\s*:\s*"([^"]+)"/);
  if (jsonLd) return dateOnly(jsonLd[1]);
  const meta = html.match(
    /<meta[^>]+property=["']article:published_time["'][^>]+content=["']([^"']+)["']/i
  );
  if (meta) return dateOnly(meta[1]);
  return null;
}

/** Every blog post that actually ships as a prerendered page on this domain. */
function readPublishedPosts() {
  if (!fs.existsSync(BLOG_DIR)) return [];
  const out = [];
  for (const entry of fs.readdirSync(BLOG_DIR, { withFileTypes: true })) {
    if (!entry.isDirectory()) continue;
    const slug = entry.name;
    if (EXCLUDED_SLUGS.has(slug)) continue;
    const file = path.join(BLOG_DIR, slug, "index.html");
    if (!fs.existsSync(file)) continue;
    const html = fs.readFileSync(file, "utf8");
    out.push({
      slug,
      publishedAt: publishDateFor(html) || dateOnly(fs.statSync(file).mtime.toISOString()),
    });
  }
  out.sort((a, b) => b.publishedAt.localeCompare(a.publishedAt));
  return out;
}

async function main() {
  const posts = readPublishedPosts();
  const fallbackDate = new Date().toISOString().slice(0, 10);

  const entries = [];

  for (const p of STATIC_PAGES) {
    entries.push({
      loc: locUrl(p.path),
      lastmod: fallbackDate,
      changefreq: p.changefreq,
      priority: p.priority,
    });
  }

  for (const post of posts) {
    // Trailing slash matters: the post ships as public/blog/<slug>/index.html, and
    // the host 301s the slashless form to it. A sitemap should list the URL that
    // answers 200, not the one that redirects to it.
    entries.push({
      loc: locUrl(`/blog/${post.slug}/`),
      lastmod: dateOnly(post.publishedAt),
      changefreq: "monthly",
      priority: "0.75",
    });
    // 24 Dec 2026 (Elena): the Spanish twin, when the publisher shipped one (public/blog/<slug>/es/index.html).
    if (fs.existsSync(path.join(BLOG_DIR, post.slug, "es", "index.html"))) {
      entries.push({
        loc: locUrl(`/blog/${post.slug}/es/`),
        lastmod: dateOnly(post.publishedAt),
        changefreq: "monthly",
        priority: "0.7",
      });
    }
  }

  const urlElements = entries
    .map(
      (e) => `  <url>
    <loc>${escapeXml(e.loc)}</loc>
    <lastmod>${e.lastmod}</lastmod>
    <changefreq>${e.changefreq}</changefreq>
    <priority>${e.priority}</priority>
  </url>`
    )
    .join("\n");

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urlElements}
</urlset>
`;

  const txt = entries.map((e) => e.loc).join("\n") + "\n";

  fs.mkdirSync(PUBLIC, { recursive: true });
  fs.writeFileSync(path.join(PUBLIC, "sitemap.xml"), xml, "utf8");
  fs.writeFileSync(path.join(PUBLIC, "sitemap.txt"), txt, "utf8");

  // GSC URL-prefix property needs /portfolio/sitemap.* via _redirects → FLAT files.
  // NEVER write public/portfolio/ (IPFS DirIndex breaks /portfolio/ → portfolio.html).
  const portfolioLastmod = new Date().toISOString().slice(0, 10);
  const portfolioXml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
  <url>
    <loc>https://aideazz.xyz/portfolio</loc>
    <lastmod>${portfolioLastmod}</lastmod>
    <changefreq>weekly</changefreq>
    <priority>1.0</priority>
  </url>
</urlset>
`;
  fs.writeFileSync(path.join(PUBLIC, "portfolio-sitemap.xml"), portfolioXml, "utf8");
  fs.writeFileSync(path.join(PUBLIC, "portfolio-sitemap.txt"), "https://aideazz.xyz/portfolio\n", "utf8");

  console.log(
    `generate-sitemap: wrote ${entries.length} URLs (${STATIC_PAGES.length} static + ${posts.length} prerendered blog posts) → public/sitemap.xml, public/sitemap.txt`
  );
  console.log("generate-sitemap: wrote public/portfolio-sitemap.xml + .txt (rewritten from /portfolio/sitemap.*)");
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
});
