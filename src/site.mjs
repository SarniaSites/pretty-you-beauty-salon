// One file makes every page, so the header, footer and SEO tags can never drift apart. Run: npm run build
// This is wiring only. The look, the sections and the words are yours to design for this business.
import fs from 'node:fs';
import path from 'node:path';
import { build } from './pages.mjs';

export const S = {
  url: 'https://sarniasites.github.io/pretty-you-beauty-salon/',
  name: 'Pretty You Beauty Salon', area: 'Jersey', type: 'BeautySalon',
  tel: '+447700343710', telShow: '07700 343710', wa: '447700343710', email: 'prettyyoubyana@hotmail.com', facebook: 'https://www.facebook.com/prettyyoubyana',
  address: { streetAddress: '10 David Place', addressLocality: 'St Helier', addressRegion: 'Jersey', postalCode: 'JE2 4TD', addressCountry: 'JE' },
  hours: null,     // not in the Facebook pack. [{ days: ['Monday', ...], opens: '09:00', closes: '17:00' }]
  formEmail: process.env.FORM_EMAIL || '',   // never written here: run  FORM_EMAIL=<address> npm run build  to switch the form on
  transition: 'fade',
  fonts: ['assets/fonts/familjen-grotesk.woff2'],
};
const V = Date.now().toString(36);
const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;');

// ---- helpers every page gets -------------------------------------------------------------------
const ctx = (p) => {
  const depth = p.file.split('/').length - 1, r = depth ? '../'.repeat(depth) : './';
  const to = (slug) => (slug === '' ? r : `${r}${slug}/`);
  // <img> with two sizes. name is 'work/brakes' or 'stock/slate-valley'; expects name.webp and name-sm.webp
  const img = (name, alt, { sizes = '(min-width: 768px) 50vw, 100vw', cls = '', eager = false, vt = '' } = {}) => {
    const [w, h] = size(`images/${name}.webp`), [sw] = size(`images/${name}-sm.webp`);
    return `<img src="${r}images/${name}.webp" srcset="${r}images/${name}-sm.webp ${sw}w, ${r}images/${name}.webp ${w}w" sizes="${sizes}" width="${w}" height="${h}" alt="${esc(alt)}" class="${vt ? 'pic ' : ''}${cls}"${vt ? ` style="view-transition-name:pic-${vt}"` : ''} ${eager ? 'fetchpriority="high"' : 'loading="lazy"'} decoding="async">`;
  };
  const lines = (...l) => l.map((t) => `<span class="ln"><span>${t}</span></span>`).join(' ');
  return { r, to, img, lines, S, page: p };
};
// width and height straight from the WebP header, so nothing shifts while loading
function size(f) {
  const b = fs.readFileSync(f), k = b.toString('latin1', 12, 16);
  if (k === 'VP8 ') return [b.readUInt16LE(26) & 0x3fff, b.readUInt16LE(28) & 0x3fff];
  if (k === 'VP8L') { const n = b.readUInt32LE(21); return [(n & 0x3fff) + 1, ((n >> 14) & 0x3fff) + 1]; }
  return [b.readUIntLE(24, 3) + 1, b.readUIntLE(27, 3) + 1];
}

// ---- pages: the words live in src/pages.mjs ------------------------------------------------------
const B = build(S);
export const pages = B.pages;

// ---- header, footer, head ----------------------------------------------------------------------
const MARK = '<svg viewBox="302 405 1310 1048" fill="currentColor" aria-hidden="true"><path d="M1357 405h255v247h-255zM862 641h296v246H862zM568 885h294v265H568zM1158 885h282v265h-282zM302 1072h278v246H302zM867 1180h288v273H867z"/></svg>';
export const credit = `<a class="credit" href="https://sarniasites.com" target="_blank" rel="noopener">${MARK}<span>Made by Sarnia Sites</span></a>`;
const header = B.header, footer = (c) => B.footer(c, credit);

const jsonld = (p) => {
  const id = S.url + '#business', out = [];
  const biz = { '@type': S.type, '@id': id, name: S.name, url: S.url, image: S.url + 'images/og-image.jpg', areaServed: S.area };
  if (S.tel) biz.telephone = S.tel; if (S.email) biz.email = S.email; if (S.facebook) biz.sameAs = [S.facebook];
  if (S.address) biz.address = { '@type': 'PostalAddress', ...S.address };
  if (S.hours) biz.openingHoursSpecification = S.hours.map((h) => ({ '@type': 'OpeningHoursSpecification', dayOfWeek: h.days, opens: h.opens, closes: h.closes }));
  out.push(biz);
  if (p.service) out.push({ '@type': 'Service', name: p.service, provider: { '@id': id }, areaServed: S.area, url: S.url + p.slug + '/' });
  if (p.slug) out.push({ '@type': 'BreadcrumbList', itemListElement: [{ '@type': 'ListItem', position: 1, name: 'Home', item: S.url }, { '@type': 'ListItem', position: 2, name: p.crumb || p.nav || p.title, item: S.url + p.slug + '/' }] });
  return JSON.stringify({ '@context': 'https://schema.org', '@graph': out });
};
const head = (c) => { const p = c.page, url = S.url + (p.slug ? p.slug + '/' : ''), og = S.url + (p.og || 'images/og-image.jpg'); return `<meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">
<script>document.documentElement.classList.add('js')</script>${p.base ? `<base href="${new URL(S.url).pathname}">` : ''}
<title>${esc(p.title)}</title><meta name="description" content="${esc(p.desc)}">${p.noindex ? '<meta name="robots" content="noindex">' : `<link rel="canonical" href="${url}">`}
<meta property="og:type" content="website"><meta property="og:site_name" content="${esc(S.name)}"><meta property="og:locale" content="en_GB"><meta property="og:url" content="${url}"><meta property="og:title" content="${esc(p.title)}"><meta property="og:description" content="${esc(p.desc)}"><meta property="og:image" content="${og}"><meta property="og:image:width" content="1200"><meta property="og:image:height" content="630"><meta property="og:image:alt" content="Orange and navy nail art done at Pretty You Beauty Salon"><meta name="theme-color" content="#660636"><meta name="twitter:card" content="summary_large_image">
<link rel="icon" href="${c.r}images/favicon.ico" sizes="32x32"><link rel="icon" href="${c.r}images/favicon.svg" type="image/svg+xml"><link rel="apple-touch-icon" href="${c.r}images/apple-touch-icon.png"><link rel="manifest" href="${c.r}images/site.webmanifest">
${S.fonts.map((f) => `<link rel="preload" as="font" type="font/woff2" href="${c.r}${f}" crossorigin>`).join('')}${p.heroPhone ? `<link rel="preload" as="image" media="(max-width: 767px), (max-aspect-ratio: 1/1)" href="${c.r}images/${p.heroPhone}.webp" fetchpriority="high">` : ''}${p.hero ? `<link rel="preload" as="image"${p.heroPhone ? ' media="(min-width: 768px) and (min-aspect-ratio: 1001/1000)"' : ''} href="${c.r}images/${p.hero}.webp" imagesrcset="${c.r}images/${p.hero}-sm.webp ${size(`images/${p.hero}-sm.webp`)[0]}w, ${c.r}images/${p.hero}.webp ${size(`images/${p.hero}.webp`)[0]}w" imagesizes="${p.heroSizes || '100vw'}" fetchpriority="high">` : ''}
<link rel="stylesheet" href="${c.r}assets/css/styles.css?v=${V}">
<script type="speculationrules">{"prefetch":[{"where":{"and":[{"href_matches":"/*"},{"not":{"selector_matches":"[target],[download]"}}]},"eagerness":"moderate"}]}</script>
${p.noindex ? '' : `<script type="application/ld+json">${jsonld(p)}</script>`}`; };

// ---- write everything --------------------------------------------------------------------------
const extra = B.extra;
for (const p of pages) p.file = p.slug ? `${p.slug}/index.html` : 'index.html';
for (const p of [...pages, ...extra]) {
  const c = ctx(p), body = p.body(c);
  fs.mkdirSync(path.dirname(p.file), { recursive: true });
  fs.writeFileSync(p.file, `<!doctype html>
<html lang="en-GB" data-pt="${S.transition}"><head>${head(c)}</head>
<body>${p.base ? '' : '<a class="sr-only focus:not-sr-only" href="#main">Skip to content</a>'}${header(c)}<main id="main">${body}</main>${footer(c)}
<script type="module" src="${c.r}assets/js/main.js?v=${V}"></script></body></html>\n`);
}
fs.writeFileSync('sitemap.xml', `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${pages.map((p) => `  <url><loc>${S.url}${p.slug ? p.slug + '/' : ''}</loc></url>`).join('\n')}\n</urlset>\n`);
fs.writeFileSync('robots.txt', `User-agent: *\nAllow: /\nSitemap: ${S.url}sitemap.xml\n`);
fs.writeFileSync('.gitignore', 'node_modules/\n.DS_Store\n');
console.log(`${pages.length} pages + thanks + 404`);
