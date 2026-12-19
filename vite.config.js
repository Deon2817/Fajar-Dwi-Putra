import { defineConfig, loadEnv } from 'vite';
import { siteConfig } from './config/site.js';
import { faqs } from './app/Data/portfolio.js';

function withTrailingSlash(url) {
  return url.endsWith('/') ? url : `${url}/`;
}

function buildSeoFiles(siteUrl) {
  const base = withTrailingSlash(siteUrl);
  const absolute = (path) => new URL(path, base).href;
  const today = new Date().toISOString().slice(0, 10);

  const robots = ['User-agent: *', 'Allow: /', '', `Sitemap: ${absolute('sitemap.xml')}`, ''].join('\n');

  const sitemap = [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
    '  <url>',
    `    <loc>${absolute('./')}</loc>`,
    `    <lastmod>${today}</lastmod>`,
    '    <changefreq>weekly</changefreq>',
    '    <priority>1.0</priority>',
    '  </url>',
    '</urlset>',
    '',
  ].join('\n');

  const jsonLd = (data) => JSON.stringify(data).replace(/</g, '\\u003c');

  const personLd = {
    '@context': 'https://schema.org',
    '@type': 'Person',
    name: siteConfig.name,
    alternateName: [siteConfig.handle.replace('@', ''), 'Fajar'],
    jobTitle: 'IT Infrastructure & R&D Engineer',
    description: siteConfig.description,
    url: absolute('./'),
    image: absolute('og-image.png'),
    email: `mailto:${siteConfig.email}`,
    address: { '@type': 'PostalAddress', addressLocality: 'Jakarta', addressCountry: 'ID' },
    worksFor: { '@type': 'Organization', name: 'PT Lima Dua Satu Teknologi Mandiri' },
    alumniOf: { '@type': 'CollegeOrUniversity', name: 'Institut Teknologi Tangerang Selatan (ITTS)' },
    sameAs: [siteConfig.github, siteConfig.linkedin].filter(Boolean),
    knowsAbout: [
      'IT Infrastructure',
      'Network Architecture',
      'VLAN Segmentation',
      'Proxmox VE',
      'Wazuh SIEM',
      'Cybersecurity',
      'DevOps',
      'n8n Automation',
      'Local LLMs',
      'Web Development',
    ],
  };

  const websiteLd = {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    name: `${siteConfig.brand} — ${siteConfig.name} Portfolio`,
    url: absolute('./'),
    inLanguage: 'en',
    author: { '@type': 'Person', name: siteConfig.name },
  };

  const faqLd = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqs.map(([question, answer]) => ({
      '@type': 'Question',
      name: question,
      acceptedAnswer: { '@type': 'Answer', text: answer },
    })),
  };

  return {
    robots,
    sitemap,
    tags: [
      { tag: 'link', attrs: { rel: 'canonical', href: absolute('./') }, injectTo: 'head' },
      { tag: 'meta', attrs: { property: 'og:url', content: absolute('./') }, injectTo: 'head' },
      { tag: 'meta', attrs: { property: 'og:image', content: absolute('og-image.png') }, injectTo: 'head' },
      { tag: 'meta', attrs: { property: 'og:image:type', content: 'image/png' }, injectTo: 'head' },
      { tag: 'meta', attrs: { property: 'og:image:width', content: '1200' }, injectTo: 'head' },
      { tag: 'meta', attrs: { property: 'og:image:height', content: '630' }, injectTo: 'head' },
      { tag: 'meta', attrs: { property: 'og:image:alt', content: 'FAJAR_ — IT Infrastructure, DevOps & Cybersecurity Portfolio' }, injectTo: 'head' },
      { tag: 'meta', attrs: { name: 'twitter:title', content: siteConfig.title }, injectTo: 'head' },
      { tag: 'meta', attrs: { name: 'twitter:description', content: siteConfig.description }, injectTo: 'head' },
      { tag: 'meta', attrs: { name: 'twitter:image', content: absolute('og-image.png') }, injectTo: 'head' },
      { tag: 'meta', attrs: { name: 'twitter:image:alt', content: 'FAJAR_ — IT Infrastructure, DevOps & Cybersecurity Portfolio' }, injectTo: 'head' },
      { tag: 'script', attrs: { type: 'application/ld+json' }, children: jsonLd([personLd, websiteLd]), injectTo: 'head' },
      { tag: 'script', attrs: { type: 'application/ld+json' }, children: jsonLd(faqLd), injectTo: 'head' },
    ],
  };
}

function seoPlugin(siteUrl) {
  const files = buildSeoFiles(siteUrl);

  const middleware = (req, res, next) => {
    const path = (req.url || '').split('?')[0];
    const file = path.endsWith('/robots.txt') ? ['robots.txt', 'text/plain; charset=utf-8', files.robots]
      : path.endsWith('/sitemap.xml') ? ['sitemap.xml', 'application/xml; charset=utf-8', files.sitemap]
        : null;
    if (!file) return next();
    res.statusCode = 200;
    res.setHeader('Content-Type', file[1]);
    res.end(file[2]);
  };

  return {
    name: 'portfolio-seo',
    transformIndexHtml(html) {
      return { html, tags: files.tags };
    },
    generateBundle() {
      this.emitFile({ type: 'asset', fileName: 'robots.txt', source: files.robots });
      this.emitFile({ type: 'asset', fileName: 'sitemap.xml', source: files.sitemap });
    },
    configureServer(server) {
      server.middlewares.use(middleware);
    },
    configurePreviewServer(server) {
      server.middlewares.use(middleware);
    },
  };
}

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), '');
  const base = withTrailingSlash(env.VITE_BASE || '/');
  const siteUrl = env.VITE_SITE_URL || siteConfig.url;

  return {
    base,
    plugins: [seoPlugin(siteUrl)],
    server: {
      port: 5173,
      open: true,
    },
    build: {
      outDir: 'dist',
      emptyOutDir: true,
    },
    test: {
      environment: 'jsdom',
      include: ['tests/**/*.test.js'],
    },
  };
});
