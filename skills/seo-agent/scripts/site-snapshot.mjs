#!/usr/bin/env node
/**
 * SEO snapshot of web pages: what each page tells search engines, side by side.
 *
 *   node skills/seo-agent/scripts/site-snapshot.mjs <url> [url …] [--sitemap] [--max 25] [--out file.json]
 *
 * --sitemap  also reads <origin>/sitemap.xml (and nested sitemaps) and snapshots up to --max pages per site.
 * Prints a short table and writes the full JSON (title, meta description, headings, canonical, hreflang, lang/dir,
 * JSON-LD types, Open Graph, word count, images without alt, internal/external links, robots meta, status).
 */
import { writeFileSync, mkdirSync } from 'node:fs';
import { dirname, resolve } from 'node:path';

const args = process.argv.slice(2);
const flag = (n) => args.includes(n);
const opt = (n, d) => { const i = args.indexOf(n); return i >= 0 ? args[i + 1] : d; };
const urls = args.filter((a, i) => !a.startsWith('--') && !['--max', '--out'].includes(args[i - 1]))
  .map(u => /^https?:\/\//.test(u) ? u : 'https://' + u);
if (!urls.length) { console.error('Usage: site-snapshot.mjs <url> [url …] [--sitemap] [--max 25] [--out file.json]'); process.exit(1); }
const max = Number(opt('--max', 25));
const UA = 'Mozilla/5.0 (compatible; seo-snapshot/1.0)';

async function get(url) {
  const t0 = Date.now();
  try {
    const r = await fetch(url, { headers: { 'user-agent': UA, 'accept-language': 'en,ar;q=0.8' }, redirect: 'follow', signal: AbortSignal.timeout(20000) });
    return { status: r.status, finalUrl: r.url, ms: Date.now() - t0, text: await r.text(), type: r.headers.get('content-type') || '' };
  } catch (e) { return { status: 0, error: String(e.message || e), ms: Date.now() - t0, text: '' }; }
}

const strip = (s) => s.replace(/<[^>]+>/g, ' ').replace(/&nbsp;/g, ' ').replace(/&amp;/g, '&').replace(/\s+/g, ' ').trim();
const attr = (tag, name) => { const m = new RegExp(`${name}\\s*=\\s*["']([^"']*)["']`, 'i').exec(tag); return m ? m[1] : null; };
const metas = (html) => [...html.matchAll(/<meta\b[^>]*>/gi)].map(m => m[0]);
const metaBy = (html, key, val) => { const t = metas(html).find(t => (attr(t, key) || '').toLowerCase() === val); return t ? attr(t, 'content') : null; };

function analyse(url, res) {
  const html = res.text;
  const origin = new URL(res.finalUrl || url).origin;
  const body = (/<body[\s\S]*<\/body>/i.exec(html) || [html])[0].replace(/<script[\s\S]*?<\/script>|<style[\s\S]*?<\/style>|<noscript[\s\S]*?<\/noscript>/gi, ' ');
  const heads = (n) => [...html.matchAll(new RegExp(`<h${n}\\b[^>]*>([\\s\\S]*?)<\\/h${n}>`, 'gi'))].map(m => strip(m[1])).filter(Boolean);
  const links = [...html.matchAll(/<a\b[^>]*href\s*=\s*["']([^"'#]+)["']/gi)].map(m => { try { return new URL(m[1], origin).href; } catch { return null; } }).filter(Boolean);
  const imgs = [...html.matchAll(/<img\b[^>]*>/gi)].map(m => m[0]);
  const ld = [...html.matchAll(/<script[^>]*application\/ld\+json[^>]*>([\s\S]*?)<\/script>/gi)].flatMap(m => {
    try { const j = JSON.parse(m[1]); const all = [].concat(j['@graph'] || j); return all.map(x => [].concat(x['@type'] || '?').join('/')); } catch { return ['(invalid JSON-LD)']; }
  });
  const links_ = [...html.matchAll(/<link\b[^>]*>/gi)].map(m => m[0]);
  const htmlTag = (/<html\b[^>]*>/i.exec(html) || [''])[0];
  const text = strip(body);
  return {
    url, finalUrl: res.finalUrl, status: res.status, ms: res.ms, error: res.error,
    lang: attr(htmlTag, 'lang'), dir: attr(htmlTag, 'dir'),
    title: strip((/<title[^>]*>([\s\S]*?)<\/title>/i.exec(html) || ['', ''])[1]),
    description: metaBy(html, 'name', 'description'),
    robots: metaBy(html, 'name', 'robots'),
    canonical: attr(links_.find(l => /rel\s*=\s*["']canonical/i.test(l)) || '', 'href'),
    hreflang: links_.filter(l => /hreflang/i.test(l)).map(l => `${attr(l, 'hreflang')} ${attr(l, 'href')}`),
    og: { title: metaBy(html, 'property', 'og:title'), description: metaBy(html, 'property', 'og:description'), image: metaBy(html, 'property', 'og:image') },
    h1: heads(1), h2: heads(2).slice(0, 20), h3: heads(3).slice(0, 20),
    schema: ld,
    words: text ? text.split(' ').length : 0,
    images: imgs.length, imagesNoAlt: imgs.filter(t => !(attr(t, 'alt') || '').trim()).length,
    internalLinks: new Set(links.filter(l => l.startsWith(origin))).size,
    externalLinks: new Set(links.filter(l => !l.startsWith(origin))).size,
    jsOnly: text.split(' ').length < 50 && /<script/i.test(html),
  };
}

async function sitemapUrls(origin) {
  const seen = new Set(); const pages = []; const queue = [origin + '/sitemap.xml', origin + '/sitemap_index.xml'];
  const robots = await get(origin + '/robots.txt');
  for (const m of robots.text.matchAll(/^sitemap:\s*(\S+)/gim)) queue.unshift(m[1]);
  while (queue.length && pages.length < max) {
    const sm = queue.shift(); if (seen.has(sm)) continue; seen.add(sm);
    const r = await get(sm); if (r.status !== 200) continue;
    for (const m of r.text.matchAll(/<loc>\s*([^<\s]+)\s*<\/loc>/gi)) {
      const u = m[1].replace(/&amp;/g, '&');
      if (/\.xml(\?|$)/i.test(u)) queue.push(u); else if (pages.length < max && !pages.includes(u)) pages.push(u);
    }
  }
  return pages;
}

const results = [];
for (const url of urls) {
  const targets = [url];
  if (flag('--sitemap')) for (const u of await sitemapUrls(new URL(url).origin)) if (!targets.includes(u)) targets.push(u);
  for (const t of targets.slice(0, flag('--sitemap') ? max : 1)) results.push(analyse(t, await get(t)));
}

const cut = (s, n) => (s || '—').length > n ? s.slice(0, n - 1) + '…' : (s || '—');
for (const r of results) {
  console.log(`\n${r.url}  [${r.status}${r.error ? ' ' + r.error : ''}, ${r.ms} ms, lang=${r.lang || '—'} dir=${r.dir || '—'}]`);
  console.log(`  title (${(r.title || '').length}): ${cut(r.title, 90)}`);
  console.log(`  description (${(r.description || '').length}): ${cut(r.description, 110)}`);
  console.log(`  h1: ${cut(r.h1.join(' | '), 100)}   h2: ${r.h2.length}   words: ${r.words}${r.jsOnly ? '  (little text without JavaScript)' : ''}`);
  console.log(`  schema: ${r.schema.join(', ') || '—'}   hreflang: ${r.hreflang.length}   canonical: ${r.canonical ? 'yes' : 'no'}   og:image: ${r.og.image ? 'yes' : 'no'}`);
  console.log(`  images: ${r.images} (${r.imagesNoAlt} without alt)   links: ${r.internalLinks} internal / ${r.externalLinks} external`);
}
const out = opt('--out');
if (out) { mkdirSync(dirname(resolve(out)), { recursive: true }); writeFileSync(out, JSON.stringify(results, null, 2)); console.log(`\nFull data: ${resolve(out)}`); }
