#!/usr/bin/env node
/**
 * prerender-routes.mjs — standalone static identity for SPA money pages.
 *
 * Problem this solves (verified July 18 2026): 4everland serves the same
 * index.html for /, /portfolio and /api, and its canonical points to the
 * homepage — so non-JS AI crawlers (GPTBot, ClaudeBot, PerplexityBot) saw
 * /portfolio as a homepage duplicate and could only ever cite aideazz.xyz/.
 *
 * Fix: after vite build, generate dist/portfolio.html and dist/api.html from the
 * built template, swapping ONLY head identity (title/canonical/og/hreflang),
 * the homepage WebPage JSON-LD block, and the <noscript> crawler article.
 * The React bundle stays identical, so human visitors get the exact same SPA.
 * dist/index.html (homepage) is never written — the homepage that Cursor's
 * portfolio-first rewrite shipped stays byte-identical.
 *
 * Same host mechanism as the static blog pages (public/blog/<slug>/index.html),
 * which are proven to be served per-path on 4everland.
 *
 * Every replacement is anchored and counted — if the template drifts and an
 * anchor stops matching, the build FAILS instead of silently shipping
 * homepage identity on the money pages.
 */

import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const DIST = path.join(__dirname, '..', 'dist');
const TEMPLATE = path.join(DIST, 'index.html');

// Shared with src/pages/BusinessCard.tsx. Google renders JS, so the runtime value
// there is what gets indexed — if this file and that component disagree, the
// prerendered title is silently discarded. One file, one truth. /api is
// deliberately not in here: its runtime title is ranking and stays untouched.
const ROUTE_SEO = JSON.parse(
  fs.readFileSync(path.join(__dirname, '..', 'src', 'config', 'route-seo.json'), 'utf8'),
);

const TODAY = new Date().toISOString().slice(0, 10);
const TODAY_HUMAN = new Date().toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' });

// ---------------------------------------------------------------------------
// Route definitions
// ---------------------------------------------------------------------------

const CONTACT_LINKS = `
          <p><strong>Contact & hire:</strong>
            <a href="mailto:aipa@aideazz.xyz">aipa@aideazz.xyz</a> ·
            <a href="https://wa.me/50761666716">WhatsApp +507 6166 6716</a> ·
            <a href="https://calendly.com/elena_revicheva/coffee-chat">Book a call (Calendly)</a> ·
            <a href="https://linkedin.com/in/elenarevicheva">LinkedIn</a> ·
            <a href="https://github.com/ElenaRevicheva">GitHub</a> ·
            <a href="https://x.com/reviceva">X</a> ·
            <a href="https://aideazz.xyz/Elena_Revicheva_Resume.pdf">Resume (PDF)</a>
          </p>`;

const PORTFOLIO_ARTICLE = `
      <main>
      <article>
        <header>
          <h1>Elena Revicheva — AI Products Portfolio: Live Agents, AI Audits &amp; Fractional AI Lead</h1>
          <p>Working portfolio with live demos. Elena Revicheva, Applied AI &amp; Implementation Lead and former Deputy CEO &amp; Chief Legal Officer, in Panama (UTC-5, remote; bilingual English / Spanish): production WhatsApp/Telegram agents, end-to-end AI automation, GEO/AEO/tech-SEO for AI search, AI research, and AI reliability.</p>
          <p>15 repositories · 3 live products · 8 AI agents in production. Designed, directed and operated by Elena Revicheva. She translates business needs into working AI systems, defines their architecture and workflows, selects and integrates the tools, sets requirements, reviews and tests the results, and oversees performance in production. AI coding agents, including Claude Code and Cursor, generate and run the code under her direction.</p>
          <p><small>Live = running and serving people today. Agents = the AI workers that run the products and the lab.</small></p>
          ${CONTACT_LINKS}
        </header>

        <nav aria-label="Portfolio quick links">
          <ul>
            <li><a href="https://aideazz.xyz/api">Free AI Visibility Audit — score any site 0–100 in seconds (live API + widget)</a></li>
            <li><a href="https://aideazz.xyz/portfolio#portfolio-inquiry-form">Start a project — inquiry form that writes straight into the CRM</a></li>
            <li><a href="https://aideazz.xyz/atlas">WHITESPACE / Atlas — live creative-angle intelligence board</a></li>
            <li><a href="https://aideazz.xyz/sop-ai-ops.html">AI ops &amp; marketing engine SOP — how the whole system actually runs</a></li>
            <li><a href="https://aideazz.xyz/blog">Engineering blog</a> · <a href="https://dev.to/elenarevicheva">Dev.to</a></li>
            <li><a href="https://podcast.aideazz.xyz/">Building in Public — the AIdeazz podcast</a></li>
            <li><a href="https://aideazz.xyz/portfolio#portfolio-newsletter">Building in public by email — the AIdeazz newsletter (double opt-in)</a></li>
            <li><a href="https://calendly.com/elena_revicheva/coffee-chat">Book an intro call</a></li>
          </ul>
        </nav>

        <section>
          <h2>What can Elena build for you? Six services at AIdeazz AI Lab</h2>

          <h3>1. End-to-end AI Automation</h3>
          <p>Every project starts with an evaluation: where automation makes business sense, what it should improve, and whether the expected value justifies the effort. Then I build the right solution with Make, n8n or custom code written with AI coding agents. One workflow, end to end: trigger → AI → action in your existing tools. Tested, documented and handed over, so you own it.</p>

          <h3>2. AI Search Visibility: GEO · AEO · Technical SEO</h3>
          <p>When potential customers ask ChatGPT, Perplexity or Google for what you sell, your business should be visible, understood and ready to be cited. I optimize your website for AI crawlers and answer engines, so AI assistants find accurate information about your business and use it in their answers. Start with a <a href="https://aideazz.xyz/api">free audit of your site</a>: you get a score and the exact fixes.</p>

          <h3>3. AI Agents for Business &amp; Everyday Life</h3>
          <p>Deploy AI agents that do more than chat. For businesses: automate customer conversations, qualify leads, manage bookings and connect workflows to your CRM. For individuals: get a personal AI assistant that knows your context, remembers what matters and helps you get things done. Available on WhatsApp and Telegram.</p>

          <h3>4. AI Research &amp; Due Diligence</h3>
          <p>Need to understand a market, a partner or a risk before you commit money? We research it across several AI engines and live sources, check every number against its original source, and deliver a report and a presentation your board can act on.</p>

          <!-- hidden 26 Dec 2026 (Elena): video ads not promoted on the portfolio
          <h3>5. AI brand films &amp; video ads</h3>
          <p>Short promo films and video ads for your business, made with AI for a fraction of a film crew's cost — on our own AI film-making machinery: script, generated shots, voice-over, music and the finished edit. Samples: real estate, yacht charter, island villas, dental tourism. See the <a href="https://atuona.xyz/aifilmstudio">AI Film Studio</a> (9 published films).</p>

          -->
          <h3>5. AI Reliability &amp; Rescue</h3>
          <p>Already have AI that gives wrong answers, breaks when a provider retires a model, or costs too much to run? I test it against your real cases and set up task-specific routing across Claude, OpenAI, Gemini, Perplexity, Grok and Groq. Routine tasks run on a waterfall ranked by cost and quality, which switches providers automatically when one fails. Deep research runs several models in parallel and compares their answers before you see them. When a provider retires a model, one configuration change replaces a rewrite. You keep the tests, so quality drops are caught before your customers notice.</p>

          <h3>6. AI Growth Operator</h3>
          <p>One AI operating loop that gets you found, answers every inquiry and follows up with prospects. Your next customer may find you through ChatGPT, Google or a competitor. I connect the whole journey into one operating loop, built around the tools your business already uses: improve how AI assistants find and cite you, research the right prospects, respond to WhatsApp and website inquiries in English or Spanish, follow up on time and keep your CRM up to date. You stay in control: every important message goes out with your approval. The AI operator handles the daily work. We start with a short diagnostic to identify where automation can make the biggest commercial difference. <a href="https://aideazz.xyz/AIdeazz_AI_Growth_Operator_2026.pdf">See how it works (PDF)</a>.</p>


          <p><strong>How to start a project:</strong> email <a href="mailto:aipa@aideazz.xyz">aipa@aideazz.xyz</a>, message <a href="https://wa.me/50761666716">WhatsApp</a>, or <a href="https://calendly.com/elena_revicheva/coffee-chat">book a call</a>. Fractional AI leadership and implementation: typically $3,500–5,000/month. Full-time roles and longer-term engagements welcome. Other arrangements can be discussed.</p>
        </section>

        <section>
          <h2>Which AI products are live right now?</h2>
          <ul>
            <li><a href="https://t.me/EspaLuzFamily_bot">EspaLuz on Telegram</a> and <a href="https://wa.me/50766623757">EspaLuz on WhatsApp</a> — bilingual AI Spanish tutor with 2-layer persistent memory (LangChain + pgvector RAG), on WhatsApp, Telegram and the web.</li>
            <li><a href="https://t.me/Influencer_EspaLuz_bot">EspaLuz Influencer</a> — autonomous content agent for the EspaLuz brand.</li>
            <li><a href="https://aideazz.xyz/api">AI Visibility Audit API</a> — free public AEO/GEO/tech-SEO scoring endpoint with weekly self-audit CI.</li>
            <li><a href="https://x.com/reviceva">ALGOM Alpha</a> — crypto education for beginners and transparent paper trading.</li>
            <li><a href="https://atuona.xyz">Atuona</a> — AI creative co-founder: poetry → images → films → NFTs (<a href="https://atuona.xyz/aifilmstudio">AI Film Studio</a>).</li>
            <li><a href="https://aideazz.xyz/atlas">WHITESPACE / Atlas</a> — agentic creative-angle intelligence for media buying.</li>
            <li><a href="https://github.com/ElenaRevicheva/VibeJobHunterAIPA_AIMCF">VibeJobHunter</a> — job-search agent: finds and scores jobs, drafts the letter and CV; a person submits. LangGraph pipeline with its own evaluation tests.</li>
            <li><a href="https://github.com/ElenaRevicheva/AIPA_AITCF">CTO AIPA</a> — AI technical co-founder: code review, webhooks, Oracle-backed memory.</li>
            <li><a href="https://github.com/ElenaRevicheva/aideazz">This site</a> — bilingual React/Vite with automated daily blog and stacked GEO surfaces.</li>
          </ul>
        </section>

        <section>
          <h2>Why work with Elena Revicheva?</h2>
          <ul>
            <li>15 repositories · 3 live products · 8 AI agents in production — designed, directed and operated by Elena; AI coding agents (Claude Code, Cursor) generate and run the code under her direction.</li>
            <li>7 years Deputy CEO/CLO before AI implementation: she ships systems AND explains them to boards.</li>
            <li>Bilingual English / Spanish. Based in Panama (UTC-5), remote-friendly.</li>
            <li>She ships in days what agencies quote in months.</li>
          </ul>
        </section>

        <section lang="es">
          <h2>¿Qué construye Elena? (Español)</h2>
          <p>Líder de IA aplicada e implementación en Panamá, ex Vice-CEO y Directora Jurídica: agentes de IA para WhatsApp y Telegram (bilingües EN/ES), automatización de extremo a extremo, visibilidad en búsqueda con IA (GEO · AEO · SEO técnico), generación de video con IA y fiabilidad de sistemas de IA. Empieza con la <a href="https://aideazz.xyz/api">auditoría gratuita de visibilidad IA</a> o escribe por <a href="https://wa.me/50761666716">WhatsApp</a>.</p>
        </section>

        <footer>
          ${CONTACT_LINKS}
          <p>Last updated <time datetime="${TODAY}">${TODAY_HUMAN}</time>. Canonical URL: <a href="https://aideazz.xyz/portfolio">https://aideazz.xyz/portfolio</a></p>
        </footer>
      </article>
      </main>`;

const API_ARTICLE = `
      <main>
      <article>
        <header>
          <h1>AI Visibility Audit — free API: is your site quotable by ChatGPT, Perplexity, Claude and Gemini?</h1>
          <p>Free instant audit by <a href="https://aideazz.xyz/portfolio">Elena Revicheva (AIdeazz AI Lab)</a>: 34 evidence-backed checks that tell you whether AI search engines can find, understand, and quote your website — with a 0–100 score, per-engine access verdicts, and a prioritized fix list. No signup. Bot-blocked or JavaScript-only sites get a scored diagnosis instead of an error.</p>
        </header>

        <section>
          <h2>What does the audit check?</h2>
          <ul>
            <li><strong>AI Crawler Access</strong> — can GPTBot, OAI-SearchBot, ClaudeBot, PerplexityBot, Google-Extended and CCBot reach your pages? robots.txt, llms.txt, sitemap, indexability.</li>
            <li><strong>Structured Data (GEO)</strong> — JSON-LD schema, Organization/Person identity, Open Graph, canonical, metadata.</li>
            <li><strong>Answer-Readiness (AEO)</strong> — titles, headings, question-style content, depth, extractable facts.</li>
            <li><strong>Technical Foundation</strong> — HTTPS, speed, mobile viewport, and content present in raw HTML (JS-only SPAs are invisible to most AI crawlers).</li>
          </ul>
        </section>

        <section>
          <h2>How do I use the API?</h2>
          <p>Try it in the browser at <a href="https://aideazz.xyz/api">aideazz.xyz/api</a>, or call it directly:</p>
          <p><code>POST https://webhook.aideazz.xyz/cto/v1/visibility</code> with header <code>X-API-Key: aidz_demo_visibility_2026</code> (public demo key) and JSON body <code>{"url":"https://example.com"}</code>. A plain GET on the endpoint serves full documentation.</p>
          <p>The engine audits its own properties weekly in CI and fails below grade B — this site scores A+ 100/100 on it.</p>
        </section>

        <section>
          <h2>Who built this?</h2>
          <p><a href="https://aideazz.xyz/portfolio">Elena Revicheva</a> — applied AI engineer (Panama, bilingual EN/ES): production AI agents, automation, and GEO/AEO/tech-SEO services. Want your score fixed, or AI visibility wired into your product? <a href="mailto:aipa@aideazz.xyz">aipa@aideazz.xyz</a> · <a href="https://wa.me/50761666716">WhatsApp</a> · <a href="https://calendly.com/elena_revicheva/coffee-chat">book a call</a>.</p>
        </section>

        <footer>
          <p>Last updated <time datetime="${TODAY}">${TODAY_HUMAN}</time>. Canonical URL: <a href="https://aideazz.xyz/api">https://aideazz.xyz/api</a> · Portfolio: <a href="https://aideazz.xyz/portfolio">aideazz.xyz/portfolio</a></p>
        </footer>
      </article>
      </main>`;

/**
 * /blog was the last money page still served as the homepage: it is a React route
 * with no prerender entry, so 4everland's SPA fallback handed crawlers the apex
 * template — same title, same description, same 1,274 words. 85 published articles
 * existed that no non-JS crawler could reach from /blog, and the visibility audit
 * scored it A+ 100/100 because it *was* the A+ homepage.
 *
 * The index is built from the per-article static pages that cto-aipa's
 * blog-static-pages.ts already generates, so it needs no API call at build time and
 * cannot claim a post that was never published.
 */
const BLOG_INDEX_LIMIT = 40;

function decodeEntities(s) {
  return s
    .replace(/&amp;/g, '&')
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'");
}

function readPublishedPosts() {
  const candidates = [path.join(DIST, 'blog'), path.join(__dirname, '..', 'public', 'blog')];
  const root = candidates.find((dir) => fs.existsSync(dir));
  if (!root) return [];

  const posts = [];
  for (const entry of fs.readdirSync(root, { withFileTypes: true })) {
    if (!entry.isDirectory()) continue;
    const file = path.join(root, entry.name, 'index.html');
    if (!fs.existsSync(file)) continue;
    const html = fs.readFileSync(file, 'utf8');
    const rawTitle = (html.match(/<title>([\s\S]*?)<\/title>/) || [])[1] || '';
    const title = rawTitle.replace(/\s*\|\s*AIdeazz\s*$/, '').trim();
    if (!title) continue;
    const published = (html.match(/"datePublished"\s*:\s*"([^"]+)"/) || [])[1] || '';
    posts.push({ slug: entry.name, title, published });
  }
  // Newest first; posts with no date sink to the bottom rather than jumping the queue.
  return posts.sort((a, b) => (b.published || '').localeCompare(a.published || ''));
}

const POSTS = readPublishedPosts();
const RECENT_POSTS = POSTS.slice(0, BLOG_INDEX_LIMIT);

const BLOG_ARTICLE = `
      <main>
      <article>
        <header>
          <h1>AIdeazz Engineering Blog — building AI agents, automation and AI search in public</h1>
          <p>${POSTS.length} published articles by <a href="https://aideazz.xyz/portfolio">Elena Revicheva (AIdeazz AI Lab)</a> — an applied AI engineer in Panama shipping production agents solo. Written from live systems, not theory: what broke, what it cost, and what actually moved a number. Published daily and mirrored to <a href="https://dev.to/elenarevicheva">Dev.to</a>.</p>
          ${CONTACT_LINKS}
        </header>

        <nav aria-label="Blog quick links">
          <ul>
            <li><a href="https://aideazz.xyz/portfolio">Portfolio — live AI products, AI audits and fractional CTO work</a></li>
            <li><a href="https://aideazz.xyz/api">Free AI Visibility Audit — 34 checks, instant 0–100 score</a></li>
            <li><a href="https://aideazz.xyz/sop-ai-ops.html">AI ops &amp; marketing engine SOP</a></li>
            <li><a href="https://podcast.aideazz.xyz/">Building in Public — the AIdeazz podcast</a></li>
            <li><a href="https://aideazz.xyz/portfolio#portfolio-inquiry-form">Start a project</a></li>
          </ul>
        </nav>

        <section>
          <h2>What does this blog cover?</h2>
          <p>Four recurring threads: building WhatsApp and Telegram AI agents that survive real users; end-to-end marketing and content automation; GEO, AEO and technical SEO for AI answer engines; and AI reliability — fallbacks, evals, and what to do when a provider retires the model you shipped on.</p>
        </section>

        <section>
          <h2>Who writes it?</h2>
          <p>Elena Revicheva — applied AI engineer and fractional CTO based in Panama (UTC-5, remote, bilingual EN/ES). Ten AI systems, nine running 24/7 at $0/month infrastructure. Seven years as Deputy CEO before engineering, so the writing explains systems to builders and to boards. Full detail on the <a href="https://aideazz.xyz/portfolio">portfolio</a>.</p>
        </section>

        <section>
          <h2>Latest articles</h2>
          <ul>
${RECENT_POSTS.map((p) => `            <li><a href="https://aideazz.xyz/blog/${p.slug}/">${p.title}</a>${p.published ? ` — <time datetime="${p.published.slice(0, 10)}">${p.published.slice(0, 10)}</time>` : ''}</li>`).join('\n')}
          </ul>
        </section>

        <footer>
          ${CONTACT_LINKS}
          <p>Last updated <time datetime="${TODAY}">${TODAY_HUMAN}</time>. Canonical URL: <a href="https://aideazz.xyz/blog">https://aideazz.xyz/blog</a> · Portfolio: <a href="https://aideazz.xyz/portfolio">aideazz.xyz/portfolio</a></p>
        </footer>
      </article>
      </main>`;

const ROUTES = [
  {
    dir: 'portfolio',
    url: 'https://aideazz.xyz/portfolio',
    title: ROUTE_SEO.portfolio.en.title,
    description: ROUTE_SEO.portfolio.en.description,
    ogType: 'website',
    article: PORTFOLIO_ARTICLE,
    jsonLd: {
      '@context': 'https://schema.org',
      '@type': 'ProfilePage',
      '@id': 'https://aideazz.xyz/portfolio#profilepage',
      url: 'https://aideazz.xyz/portfolio',
      name: 'Elena Revicheva — AI Products Portfolio',
      dateModified: TODAY,
      inLanguage: ['en', 'es'],
      isPartOf: { '@type': 'WebSite', name: 'AIdeazz', url: 'https://aideazz.xyz/' },
      mainEntity: { '@type': 'Person', name: 'Elena Revicheva', url: 'https://aideazz.xyz/portfolio' },
      breadcrumb: {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'AIdeazz', item: 'https://aideazz.xyz/' },
          { '@type': 'ListItem', position: 2, name: 'Portfolio', item: 'https://aideazz.xyz/portfolio' },
        ],
      },
      mainEntityOfPage: {
        '@type': 'OfferCatalog',
        name: 'AIdeazz AI Lab services',
        itemListElement: [
          { '@type': 'Offer', itemOffered: { '@type': 'Service', name: 'End-to-end AI automation', description: 'Make, n8n, or custom code. One workflow, end to end: trigger → AI → action in your tools.' } },
          { '@type': 'Offer', itemOffered: { '@type': 'Service', name: 'AI search visibility — GEO · AEO · tech SEO', description: 'Optimized for AI crawlers, answer engines, and LLM retrieval. Free instant audit at aideazz.xyz/api.' } },
          { '@type': 'Offer', itemOffered: { '@type': 'Service', name: 'AI Agents for Business & Everyday Life', description: 'AI agents on WhatsApp and Telegram: for businesses they automate customer conversations, qualify leads, manage bookings and connect to your CRM; for individuals, a personal AI assistant that remembers what matters.' } },
          { '@type': 'Offer', itemOffered: { '@type': 'Service', name: 'AI research & due diligence', description: 'Multi-engine research with every number checked against its source; report and presentation.' } },
          // hidden 26 Dec 2026 (Elena): video ads not promoted
          // { '@type': 'Offer', itemOffered: { '@type': 'Service', name: 'AI brand films & video ads', description: 'Promo films and video ads made on our own AI film-making machinery: script, generated shots, voice-over, music, finished edit.' } },
          { '@type': 'Offer', itemOffered: { '@type': 'Service', name: 'AI reliability & rescue', description: 'Testing against real cases, provider-outage fallbacks, and regression tests handed to you.' } },
        ],
      },
    },
  },
  {
    dir: 'api',
    url: 'https://aideazz.xyz/api',
    title: 'AI Visibility Audit — free API & instant score | AIdeazz Lab',
    description:
      'Free AEO/GEO/tech-SEO audit: 34 checks that tell you if ChatGPT, Perplexity, Claude and Gemini can find, understand and quote your site. Instant 0-100 score.',
    ogType: 'website',
    article: API_ARTICLE,
    jsonLd: {
      '@context': 'https://schema.org',
      '@type': 'WebPage',
      '@id': 'https://aideazz.xyz/api#webpage',
      url: 'https://aideazz.xyz/api',
      name: 'AI Visibility Audit — free API (AEO · GEO · Tech SEO)',
      dateModified: TODAY,
      inLanguage: ['en', 'es'],
      isPartOf: { '@type': 'WebSite', name: 'AIdeazz', url: 'https://aideazz.xyz/' },
      breadcrumb: {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'AIdeazz', item: 'https://aideazz.xyz/' },
          { '@type': 'ListItem', position: 2, name: 'AI Visibility Audit API', item: 'https://aideazz.xyz/api' },
        ],
      },
      mainEntity: {
        '@type': 'SoftwareApplication',
        name: 'AIdeazz AI Visibility Audit API',
        applicationCategory: 'DeveloperApplication',
        operatingSystem: 'Web',
        url: 'https://aideazz.xyz/api',
        offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' },
        author: { '@type': 'Person', name: 'Elena Revicheva', url: 'https://aideazz.xyz/portfolio' },
      },
    },
  },
  {
    dir: 'blog',
    // Trailing slash for the same reason alsoWrite exists below: /blog is a real
    // directory in the IPFS build, so the gateway 301s /blog -> /blog/. Declaring
    // the slashless form as canonical points Google at a URL that redirects away.
    url: 'https://aideazz.xyz/blog/',
    title: 'AIdeazz Blog — AI agents, automation and AI search, in public',
    description:
      'Engineering notes from Elena Revicheva: building production AI agents, end-to-end automation, and GEO/AEO visibility for AI search — shipped and measured in public.',
    ogType: 'website',
    article: BLOG_ARTICLE,
    // The real fix. cto-aipa writes public/blog/<slug>/index.html, which makes /blog a
    // REAL directory in the IPFS build, and the gateway resolves real directories
    // BEFORE _redirects — so a rewrite rule alone never reaches /blog. fix-blog-index.mjs
    // fills that directory with the homepage template; this overwrites it with blog
    // identity. Same bundle, so humans still get the SPA.
    alsoWrite: ['blog/index.html'],
    jsonLd: {
      '@context': 'https://schema.org',
      '@type': 'Blog',
      '@id': 'https://aideazz.xyz/blog#blog',
      url: 'https://aideazz.xyz/blog/',
      name: 'AIdeazz Engineering Blog',
      description:
        'Building AI agents, automation and AI search visibility in public — written from live production systems.',
      dateModified: TODAY,
      inLanguage: ['en', 'es'],
      isPartOf: { '@type': 'WebSite', name: 'AIdeazz', url: 'https://aideazz.xyz/' },
      author: { '@type': 'Person', name: 'Elena Revicheva', url: 'https://aideazz.xyz/portfolio' },
      publisher: { '@type': 'Organization', name: 'AIdeazz', url: 'https://aideazz.xyz/' },
      breadcrumb: {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'AIdeazz', item: 'https://aideazz.xyz/' },
          { '@type': 'ListItem', position: 2, name: 'Blog', item: 'https://aideazz.xyz/blog/' },
        ],
      },
      blogPost: RECENT_POSTS.map((p) => ({
        '@type': 'BlogPosting',
        headline: decodeEntities(p.title),
        url: `https://aideazz.xyz/blog/${p.slug}/`,
        ...(p.published ? { datePublished: p.published } : {}),
        author: { '@type': 'Person', name: 'Elena Revicheva', url: 'https://aideazz.xyz/portfolio' },
      })),
    },
  },
];

// ---------------------------------------------------------------------------
// Anchored replacement helpers — every miss is a build failure.
// ---------------------------------------------------------------------------

let failures = 0;

function replaceExactlyOnce(html, pattern, replacement, label, route) {
  const matches = html.match(pattern);
  const count = matches ? matches.length : 0;
  if (count !== 1) {
    console.error(`prerender FAIL [${route}]: anchor "${label}" matched ${count} times (expected 1). Template drifted — fix scripts/prerender-routes.mjs.`);
    failures += 1;
    return html;
  }
  return html.replace(pattern, replacement);
}

function buildRoute(template, route) {
  let html = template;

  html = replaceExactlyOnce(html, /<title>[^<]*<\/title>/, `<title>${route.title}</title>`, 'title', route.dir);
  html = replaceExactlyOnce(
    html,
    /<meta name="description" content="[^"]*" \/>/,
    `<meta name="description" content="${route.description}" />`,
    'meta description',
    route.dir,
  );
  html = replaceExactlyOnce(
    html,
    /<link rel="canonical" href="https:\/\/aideazz\.xyz\/" \/>/,
    `<link rel="canonical" href="${route.url}" />`,
    'canonical',
    route.dir,
  );
  html = replaceExactlyOnce(
    html,
    /<meta property="og:url" content="https:\/\/aideazz\.xyz\/" \/>/,
    `<meta property="og:url" content="${route.url}" />`,
    'og:url',
    route.dir,
  );
  html = replaceExactlyOnce(
    html,
    /<meta property="og:type" content="website" \/>/,
    `<meta property="og:type" content="${route.ogType}" />`,
    'og:type',
    route.dir,
  );
  html = replaceExactlyOnce(
    html,
    /<meta property="og:title" content="[^"]*" \/>/,
    `<meta property="og:title" content="${route.title}" />`,
    'og:title',
    route.dir,
  );
  html = replaceExactlyOnce(
    html,
    /<meta property="og:description" content="[^"]*" \/>/,
    `<meta property="og:description" content="${route.description}" />`,
    'og:description',
    route.dir,
  );
  html = replaceExactlyOnce(
    html,
    /<meta name="twitter:title" content="[^"]*" \/>/,
    `<meta name="twitter:title" content="${route.title}" />`,
    'twitter:title',
    route.dir,
  );
  html = replaceExactlyOnce(
    html,
    /<meta name="twitter:description" content="[^"]*" \/>/,
    `<meta name="twitter:description" content="${route.description}" />`,
    'twitter:description',
    route.dir,
  );

  // hreflang alternates → this route's URL (must match exactly 3: en, es, x-default)
  const hreflang = html.match(/<link rel="alternate" hreflang="[^"]+" href="https:\/\/aideazz\.xyz\/" \/>/g);
  if (!hreflang || hreflang.length !== 3) {
    console.error(`prerender FAIL [${route.dir}]: expected 3 hreflang anchors, found ${hreflang ? hreflang.length : 0}.`);
    failures += 1;
  } else {
    html = html.replace(
      /(<link rel="alternate" hreflang="[^"]+" href=")https:\/\/aideazz\.xyz\/(" \/>)/g,
      `$1${route.url}$2`,
    );
  }

  // Homepage WebPage JSON-LD block → route-specific block (anchored on #home-webpage id)
  html = replaceExactlyOnce(
    html,
    /<script type="application\/ld\+json">\s*\{[^<]*"@id": "https:\/\/aideazz\.xyz\/#home-webpage"[\s\S]*?<\/script>/,
    `<script type="application/ld+json">\n    ${JSON.stringify(route.jsonLd, null, 2).replace(/\n/g, '\n    ')}\n    </script>`,
    'home-webpage JSON-LD',
    route.dir,
  );

  // Swap the whole crawler article (noscript block)
  html = replaceExactlyOnce(
    html,
    /<noscript>[\s\S]*<\/noscript>/,
    `<noscript>${route.article}\n    </noscript>`,
    'noscript article',
    route.dir,
  );

  return html;
}

// ---------------------------------------------------------------------------
// Main
// ---------------------------------------------------------------------------

if (!fs.existsSync(TEMPLATE)) {
  console.error('prerender FAIL: dist/index.html not found — run vite build first.');
  process.exit(1);
}
const template = fs.readFileSync(TEMPLATE, 'utf8');
const templateBefore = template;

for (const route of ROUTES) {
  const out = buildRoute(template, route);
  if (failures > 0) break;
  // Flat .html at dist root — IPFS treats /portfolio as a directory when portfolio/index.html
  // exists, returning 301 before _redirects runs. Crawlers (WhatsApp) need 200 on first fetch.
  const flat = path.join(DIST, `${route.dir}.html`);
  fs.writeFileSync(flat, out);
  console.log(`prerender: wrote dist/${route.dir}.html (${(out.length / 1024).toFixed(1)} KB) — canonical ${route.url}`);

  for (const rel of route.alsoWrite ?? []) {
    const target = path.join(DIST, rel);
    fs.mkdirSync(path.dirname(target), { recursive: true });
    fs.writeFileSync(target, out);
    console.log(`prerender: wrote dist/${rel} (same identity — a real directory outranks _redirects)`);
  }
}

// Paranoia: the homepage template must never be modified by this script.
if (fs.readFileSync(TEMPLATE, 'utf8') !== templateBefore) {
  console.error('prerender FAIL: dist/index.html changed — this script must never touch the homepage.');
  process.exit(1);
}

if (failures > 0) {
  console.error(`prerender: ${failures} anchor failure(s) — build aborted.`);
  process.exit(1);
}
console.log('prerender: OK — money pages have standalone identity; homepage untouched.');
