#!/usr/bin/env node
/**
 * Schema (JSON-LD) for a bilingual project page written in the seo-agent page format, plus length checks.
 *
 *   node skills/seo-agent/scripts/project-schema.mjs <project.md> [--org https://site/#org]
 *
 * Reads the settings table (URL, `<title>`, Meta description, Project, Location, Role, Status: each "| AR | EN |"),
 * each language's breadcrumb line, and the Images table (| Place | File | EN alt | AR alt |).
 * Writes <project>.schema.en.json and <project>.schema.ar.json: WebPage + CreativeWork (the project, with its images,
 * location, status and Landvora's role) + BreadcrumbList. Fails on a title over 60 or a meta description outside 120–155.
 */
import { readFileSync, writeFileSync } from 'node:fs';

const [file, ...rest] = process.argv.slice(2);
if (!file) { console.error('Usage: project-schema.mjs <project.md> [--org <url#org>]'); process.exit(1); }
const md = readFileSync(file, 'utf8').replace(/\r\n?/g, '\n');
const cells = (line) => line.replace(/\\\|/g, '\u0000').split('|').slice(1, -1).map(s => s.replace(/\u0000/g, '|').replace(/`/g, '').trim());
const row = (label) => {
  const line = md.split('\n').find(l => l.startsWith(`| ${label} |`));
  if (!line) throw Error(`No "${label}" row in ${file}`);
  const [, ar, en] = cells(line); return { ar, en };
};
const url = row('URL'), title = row('`<title>`'), meta = row('Meta description');
const name = row('Project'), location = row('Location'), role = row('Role'), status = row('Status');
const origin = new URL(url.en).origin;
const i = process.argv.indexOf('--org'); const orgId = i > 0 ? process.argv[i + 1] : origin + '/#org';

const images = md.split(/\n## Images\n/)[1]?.split('\n').filter(l => /^\| [^-]/.test(l) && !l.startsWith('| Place')).map(cells)
  .map(([, path, en, ar]) => ({ url: new URL(path, origin).href, en, ar })) || [];
const part = {
  en: md.split('## English page copy')[1].split('## النص العربي')[0],
  ar: md.split('## النص العربي للصفحة')[1].split(/\n## Images|\n## Schema/)[0],
};
const crumbs = (p) => (/\*\*(?:Breadcrumb|مسار التنقل):\*\*\s*(.+)/.exec(p)[1]).split('›').map(s => s.trim());
const inProgress = /on-going|ongoing|in progress/i.test(status.en);

const problems = [];
for (const code of ['en', 'ar']) {
  const home = code === 'en' ? origin + '/en/' : origin + '/';
  const c = crumbs(part[code]);
  const graph = { '@context': 'https://schema.org', '@graph': [
    { '@type': 'WebPage', '@id': url[code] + '#page', url: url[code], name: title[code], description: meta[code],
      inLanguage: code, isPartOf: { '@id': origin + '/#site' }, mainEntity: { '@id': url[code] + '#project' },
      breadcrumb: { '@id': url[code] + '#breadcrumb' }, ...(images[0] ? { primaryImageOfPage: { '@id': images[0].url } } : {}) },
    { '@type': 'CreativeWork', '@id': url[code] + '#project', name: name[code], description: meta[code], inLanguage: code,
      creator: { '@id': orgId }, creativeWorkStatus: inProgress ? 'InProgress' : 'Completed',
      locationCreated: { '@type': 'Place', name: location[code] },
      ...(role[code] ? { abstract: role[code] } : {}),
      image: images.map(im => ({ '@type': 'ImageObject', '@id': im.url, contentUrl: im.url, caption: im[code] })) },
    { '@type': 'BreadcrumbList', '@id': url[code] + '#breadcrumb', itemListElement: c.map((n, k) => ({
      '@type': 'ListItem', position: k + 1, name: n,
      item: k === 0 ? home : k === 1 ? home + 'projects/' : url[code] })) },
  ] };
  const out = file.replace(/\.md$/, `.schema.${code}.json`);
  writeFileSync(out, JSON.stringify(graph, null, 2) + '\n');
  JSON.parse(readFileSync(out, 'utf8'));
  const words = part[code].replace(/[#*\[\]()|→←·\-]/g, ' ').split(/\s+/).filter(Boolean).length;
  console.log(`${code.toUpperCase()}  title ${title[code].length}  meta ${meta[code].length}  words ${words}  images ${images.length}  → ${out}`);
  if (title[code].length > 60) problems.push(`${code} title over 60`);
  if (meta[code].length > 155 || meta[code].length < 120) problems.push(`${code} meta description ${meta[code].length} (aim 120–155)`);
  if (!images.length) problems.push('no images in the Images table');
  if (words < 250) problems.push(`${code} only ${words} words`);
}
if (problems.length) { console.error('Fix: ' + problems.join('; ')); process.exit(1); }
console.log('OK');
