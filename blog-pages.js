import fs from 'node:fs';
import path from 'node:path';

/**
 * Vite plugin that gives every page its SEO without running JavaScript, and
 * keeps the old site's URLs working.
 *
 * - dev: the old blog URLs (/blogs.php, /<article>.php) are served the app
 *   shell, like any other route.
 * - build:
 *   - every page gets its own HTML file at its URL (/about → about.html,
 *     /office-furniture.php → office-furniture.php, / → index.html) carrying
 *     its <title>, description, keywords, Open Graph/Twitter, canonical
 *     (https://www.furniconcepts.com/…) and JSON-LD tags from src/lib/seo.js,
 *     plus the finished page itself inside #root, rendered from the app's own
 *     components, so search engines and AI tools that don't run JavaScript
 *     read the full text. Browsers show the loading logo over it until the app
 *     mounts and takes its place. A _headers entry makes the host serve .php as HTML.
 *   - old URLs that moved (/about.php, /cavaletti.php, …) get 301 redirects
 *     ahead of the app's catch-all rule in _redirects.
 *   - addresses that are not pages get 404.html (server.js sends it with a 404).
 *   - sitemap.xml lists every page on the www address, with the priorities and
 *     dates in src/data/sitemap.js; robots.txt points to it
 *     and names the search and AI crawlers it welcomes; llms.txt sums up the
 *     site and its pages for AI search engines.
 */
const esc = (s) => String(s)
  .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

function headTags(seo) {
  const out = [];
  for (const m of seo.meta ?? []) {
    if (m.name === 'description') continue; // replaces the shell's own description
    const key = m.name ? `name="${esc(m.name)}"` : `property="${esc(m.property)}"`;
    out.push(`<meta ${key} content="${esc(m.content)}" data-seo>`);
  }
  if (seo.canonical) out.push(`<link rel="canonical" href="${esc(seo.canonical)}" data-seo>`);
  for (const a of seo.alternates ?? []) {
    out.push(`<link rel="alternate" hreflang="${esc(a.hreflang)}" href="${esc(a.href)}" data-seo>`);
  }
  for (const d of seo.jsonld ?? []) {
    const json = (d.__raw ?? JSON.stringify(d)).replace(/<\/script/gi, '<\\/script');
    out.push(`<script type="application/ld+json" data-seo>${json}</script>`);
  }
  return out.join('\n');
}

function page(shell, seo, body) {
  const description = seo.meta?.find((m) => m.name === 'description')?.content;
  let html = shell.replace(/<title>[\s\S]*?<\/title>/, `<title>${esc(seo.title)}</title>`);
  if (description) {
    html = html.replace(/<meta name="description" content="[^"]*">/, `<meta name="description" content="${esc(description)}">`);
  }
  html = html.replace('</head>', () => `${headTags(seo)}\n</head>`);
  // readable content for crawlers and visitors without JavaScript; browsers
  // running the app see the loading screen over it until the app is ready
  // (main.jsx removes it)
  return html.replace('<div id="root">', () => `<div id="root">${body}`);
}

/**
 * Renders the app's page for a route to plain HTML, or returns null when it
 * can't. The components run in Node here: effects don't run, and the only
 * browser object they may read while rendering is window.location.
 */
async function pageRenderer(server, site) {
  const [{ createElement }, { renderToStaticMarkup }] = await Promise.all([import('react'), import('react-dom/server')]);
  const at = (route) => {
    const { pathname, search, hash, href, origin } = new URL(encodeURI(route), site);
    globalThis.window = { location: { pathname, search, hash, href, origin } };
  };
  at('/');
  const { default: App } = await server.ssrLoadModule('/src/App.jsx');
  return {
    render(route) {
      at(route);
      try {
        return renderToStaticMarkup(createElement(App))
          // the app starts the video and the map itself: don't fetch them twice
          .replace(/<video\b[^>]*>/g, (tag) => tag.replace(/ (autoplay|preload)="[^"]*"/gi, '').replace('<video', '<video preload="none"'))
          .replace(/<iframe\b(?![^>]*\bloading=)/g, '<iframe loading="lazy"');
      } catch (e) {
        console.warn(`[blog-pages] ${route}: full text not rendered, using the summary instead (${e.message})`);
        return null;
      }
    },
    done() { delete globalThis.window; },
  };
}

const summary = (seo) => {
  const description = seo.meta?.find((m) => m.name === 'description')?.content;
  return `<main><h1>${esc(seo.title)}</h1>${description ? `<p>${esc(description)}</p>` : ''}</main>`;
};

/**
 * Crawlers named one by one so AI search and assistant tools (ChatGPT,
 * Claude, Perplexity, Gemini, Copilot, …) know they may read and cite the site.
 */
const CRAWLERS = [
  // search engines
  'Googlebot', 'Bingbot', 'Slurp', 'DuckDuckBot', 'Baiduspider', 'YandexBot', 'Applebot',
  // OpenAI (ChatGPT search, browsing, training)
  'GPTBot', 'OAI-SearchBot', 'ChatGPT-User',
  // Anthropic (Claude)
  'ClaudeBot', 'Claude-User', 'Claude-SearchBot', 'anthropic-ai',
  // Google Gemini / AI Overviews, Apple Intelligence
  'Google-Extended', 'Applebot-Extended',
  // Perplexity
  'PerplexityBot', 'Perplexity-User',
  // Microsoft Copilot, Meta AI, Amazon, Mistral, DuckDuckGo AI, You.com, others
  'meta-externalagent', 'meta-externalfetcher', 'FacebookBot', 'Amazonbot', 'MistralAI-User',
  'DuckAssistBot', 'YouBot', 'cohere-ai', 'cohere-training-data-crawler', 'Bytespider',
  'CCBot', 'Diffbot', 'AI2Bot', 'PhindBot', 'Timpibot', 'ImagesiftBot',
];

const robotsTxt = (site) => [
  '# Furniconcepts welcomes search engines and AI assistants.',
  '# Summary of the site for AI tools: ' + site + '/llms.txt',
  '',
  'User-agent: *',
  'Allow: /',
  '',
  ...CRAWLERS.flatMap((bot) => [`User-agent: ${bot}`, 'Allow: /', '']),
  `Sitemap: ${site}/sitemap.xml`,
  '',
].join('\n');

const plain = (s) => String(s ?? '').replace(/\s+/g, ' ').trim();
const llmsTxt = (site, home, groups) => {
  const about = plain(home?.meta?.find((m) => m.name === 'description')?.content);
  const list = (rows) => rows.map(([route, title, desc]) => {
    const d = plain(desc);
    return `- [${plain(title)}](${site}${encodeURI(route)})${d ? `: ${d}` : ''}`;
  }).join('\n');
  return [
    '# Furniconcepts',
    '',
    `> ${about || 'Commercial furniture manufacturer and supplier with teams in Dubai, India and Singapore.'}`,
    '',
    'Furniconcepts designs, supplies and installs furniture for offices, hotels, restaurants, healthcare, education, airports and auditoriums, with teams in Dubai (UAE), India and Singapore.',
    '',
    '## Main pages', '', list(groups.main), '',
    '## Projects', '', list(groups.projects), '',
    '## Catalogues', '', list(groups.catalogs), '',
    '## Blog', '', list(groups.blog), '',
    `Sitemap: ${site}/sitemap.xml`, '',
  ].join('\n');
};

/** Where a route's HTML file goes: .php URLs keep their name, others gain .html. */
const fileFor = (route) => {
  if (route === '/') return 'index.html';
  const clean = decodeURI(route).replace(/^\//, '');
  return clean.endsWith('.php') ? clean : `${clean}.html`;
};

export default function blogPages() {
  let routes = null; // blog URL path -> article (or the index)
  const loadBlog = async (root) => {
    const { ARTICLES } = await import(path.join(root, 'src/data/blog.js'));
    routes = new Map(ARTICLES.map((a) => [a.path, a]));
    return ARTICLES;
  };

  let root;
  return {
    name: 'blog-pages',
    configResolved(config) { root = config.root; },

    async configureServer(server) {
      await loadBlog(root);
      server.middlewares.use((req, _res, next) => {
        const url = decodeURI((req.url ?? '').split('?')[0]);
        if (url === '/blogs.php' || routes.has(url)) req.url = '/index.html';
        next();
      });
    },

    async closeBundle() {
      const dist = path.join(root, 'dist');
      const shellPath = path.join(dist, 'index.html');
      if (!fs.existsSync(shellPath)) return;
      const shell = fs.readFileSync(shellPath, 'utf8');

      // lib/seo.js imports the app's data (JSON included), so it is loaded
      // through a bare Vite server rather than plain Node
      const { createServer } = await import('vite');
      const server = await createServer({
        root, configFile: false, logLevel: 'error', appType: 'custom',
        server: { middlewareMode: true, hmr: false, watch: null },
        esbuild: { jsx: 'automatic', jsxDev: false },
      });
      let seoLib; let redirects; let gone; let articles; let sitemapEntries;
      const bodies = new Map(); // route -> the finished page's HTML
      const content = (slug) => JSON.parse(fs.readFileSync(path.join(root, 'public/blog-content', `${slug}.json`), 'utf8'));
      try {
        seoLib = await server.ssrLoadModule('/src/lib/seo.js');
        ({ REDIRECTS: redirects, GONE: gone } = await server.ssrLoadModule('/src/data/redirects.js'));
        ({ ARTICLES: articles } = await server.ssrLoadModule('/src/data/blog.js'));
        ({ sitemapEntries } = await server.ssrLoadModule('/src/data/sitemap.js'));

        const { setBlogContent } = await server.ssrLoadModule('/src/lib/head.js');
        for (const a of articles) setBlogContent(a.slug, content(a.slug));
        const renderer = await pageRenderer(server, seoLib.SITE);
        try {
          for (const route of [...articles.map((a) => a.path), '/blogs.php', ...seoLib.seoRoutes(), '/404']) {
            const body = renderer.render(route);
            if (body) bodies.set(route, body);
          }
        } finally {
          renderer.done();
        }
      } finally {
        await server.close();
      }

      const headers = [];
      const servedAsHtml = (urlPath) => {
        headers.push(`${encodeURI(urlPath)}\n  Content-Type: text/html; charset=utf-8`);
        if (encodeURI(urlPath) !== urlPath) headers.push(`${urlPath}\n  Content-Type: text/html; charset=utf-8`);
      };
      const write = (route, html) => {
        const file = path.join(dist, fileFor(route));
        fs.mkdirSync(path.dirname(file), { recursive: true });
        fs.writeFileSync(file, html);
        if (route.endsWith('.php')) servedAsHtml(route);
      };
      const sitemap = [];
      // llms.txt: a plain summary of the site for AI search engines
      const llms = { main: [], projects: [], catalogs: [], blog: [] };

      // blog: the old article text and tags
      for (const a of articles) {
        const { seo, html } = content(a.slug);
        const body = `<main><article><h1>${esc(a.heading ?? a.title)}</h1>${html}</article></main>`;
        write(a.path, page(shell, seoLib.finalizeSeo(seo, a.path), bodies.get(a.path) ?? body));
        sitemap.push(a.path);
        llms.blog.push([a.path, a.title, a.excerpt]);
      }
      const index = content('_index');
      const list = articles.map((a) => `<li><a href="${esc(encodeURI(a.path))}">${esc(a.title)}</a><p>${esc(a.excerpt)}</p></li>`).join('');
      write('/blogs.php', page(shell, seoLib.finalizeSeo(index.seo, '/blogs.php'), bodies.get('/blogs.php') ?? `<main><h1>Our Blog</h1><ul>${list}</ul></main>`));
      sitemap.push('/blogs.php');

      // every other page; the home page's tags go into index.html itself
      for (const route of seoLib.seoRoutes()) {
        const seo = seoLib.staticSeo(route);
        if (!seo) continue;
        write(route, page(shell, seo, bodies.get(route) ?? summary(seo)));
        if (route === '/home-old' || route === '/thank-you') continue; // noindex pages
        sitemap.push(route);
        const group = route.startsWith('/projects/') ? 'projects' : route.startsWith('/catalogs/') ? 'catalogs' : 'main';
        llms[group].push([route, seo.title, seo.meta?.find((m) => m.name === 'description')?.content]);
      }

      // second addresses of a page: the same HTML, canonical to the main address
      for (const [alias, route] of Object.entries(seoLib.ALIASES)) {
        fs.copyFileSync(path.join(dist, fileFor(route)), path.join(dist, fileFor(alias)));
      }
      // sent with status 404 for every address that is not a page
      fs.writeFileSync(path.join(dist, '404.html'), page(shell, seoLib.NOT_FOUND_SEO, bodies.get('/404') ?? summary(seoLib.NOT_FOUND_SEO)));

      const headersFile = path.join(dist, '_headers');
      const existing = fs.existsSync(headersFile) ? `${fs.readFileSync(headersFile, 'utf8').trimEnd()}\n\n` : '';
      fs.writeFileSync(headersFile, `${existing}# old .php URLs are static HTML pages\n${headers.join('\n')}\n`);

      // moved pages redirect before the app's catch-all rule
      const redirectsFile = path.join(dist, '_redirects');
      const rules = fs.existsSync(redirectsFile) ? fs.readFileSync(redirectsFile, 'utf8') : '/*  /index.html  200\n';
      const moved = redirects.map(([from, to]) => `${encodeURI(from)}  ${encodeURI(to)}  301`)
        .concat(gone.map((from) => `${encodeURI(from)}  /404.html  410`)).join('\n');
      fs.writeFileSync(redirectsFile, `# old furniconcepts.com URLs that moved\n${moved}\n\n${rules}`);

      const urls = sitemapEntries(sitemap).map(({ path: p, lastmod, priority }) =>
        `  <url><loc>${esc(seoLib.SITE + encodeURI(p))}</loc>${lastmod ? `<lastmod>${lastmod}</lastmod>` : ''}<priority>${priority}</priority></url>`).join('\n');
      fs.writeFileSync(path.join(dist, 'sitemap.xml'), `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`);
      fs.writeFileSync(path.join(dist, 'robots.txt'), robotsTxt(seoLib.SITE));
      fs.writeFileSync(path.join(dist, 'llms.txt'), llmsTxt(seoLib.SITE, seoLib.staticSeo('/'), llms));
    },
  };
}
