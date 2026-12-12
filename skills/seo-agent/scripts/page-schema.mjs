#!/usr/bin/env node
/**
 * Schema (JSON-LD) for a bilingual service page written in the seo-agent page format, plus length checks.
 *
 *   node skills/seo-agent/scripts/page-schema.mjs <page.md> [--org https://site/#org]
 *
 * Reads from the page file: the URL row (AR | EN), the meta description row, the breadcrumb line of each language,
 * and the FAQ section ("Frequently asked questions" / "الأسئلة الشائعة", questions in **bold** ending in ? or ؟).
 * Writes <page>.schema.en.json and <page>.schema.ar.json (Service + FAQPage + BreadcrumbList), so the schema always
 * matches the copy. Prints title / meta description lengths and word counts, and fails on anything out of range.
 */
import { readFileSync, writeFileSync } from 'node:fs';

const [file, ...rest] = process.argv.slice(2);
if (!file) { console.error('Usage: page-schema.mjs <page.md> [--org <url#org>]'); process.exit(1); }
const org = rest[rest.indexOf('--org') + 1] && rest.includes('--org') ? rest[rest.indexOf('--org') + 1] : null;
const md = readFileSync(file, 'utf8').replace(/\r\n?/g, '\n');

const row = (label) => {
  const line = md.split('\n').find(l => l.startsWith(`| ${label}`));
  if (!line) throw Error(`No "${label}" row in ${file}`);
  return line.replace(/\\\|/g, '\u0000').split('|').slice(2, 4).map(s => s.replace(/\u0000/g, '|').replace(/`/g, '').trim());
};
const [urlAr, urlEn] = row('URL');
const [titleAr, titleEn] = row('`<title>`');
const [metaAr, metaEn] = row('Meta description');
const origin = new URL(urlEn).origin;
const orgId = org || origin + '/#org';

const en = md.split('## English page copy')[1].split('## النص العربي')[0];
const ar = md.split('## النص العربي للصفحة')[1].split(/\n## Images|\n## Schema/)[0];

const crumbs = (part) => (/\*\*(?:Breadcrumb|مسار التنقل):\*\*\s*(.+)/.exec(part)[1]).split('›').map(s => s.trim());
const faqs = (part) => {
  const sec = part.split(/## (?:Frequently asked questions|الأسئلة الشائعة)/)[1].split(/\n## /)[0];
  return [...sec.matchAll(/\*\*([^*]+[?؟])\*\*\n([\s\S]*?)(?=\n\n|$)/g)].map(m => [m[1].trim(), m[2].replace(/\s*\n\s*/g, ' ').trim()]);
};

const problems = [];
const lang = { en: { part: en, url: urlEn, home: origin + '/en/', meta: metaEn, title: titleEn },
               ar: { part: ar, url: urlAr, home: origin + '/', meta: metaAr, title: titleAr } };
for (const [code, x] of Object.entries(lang)) {
  const c = crumbs(x.part); const name = c.at(-1); const f = faqs(x.part);
  const graph = { '@context': 'https://schema.org', '@graph': [
    { '@type': 'Service', '@id': x.url + '#service', name, serviceType: name, description: x.meta,
      provider: { '@id': orgId }, areaServed: code === 'ar'
        ? [{ '@type': 'City', name: 'الرياض' }, { '@type': 'Country', name: 'المملكة العربية السعودية' }]
        : [{ '@type': 'City', name: 'Riyadh' }, { '@type': 'Country', name: 'Saudi Arabia' }],
      url: x.url, inLanguage: code },
    { '@type': 'FAQPage', '@id': x.url + '#faq', inLanguage: code,
      mainEntity: f.map(([q, a]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } })) },
    { '@type': 'BreadcrumbList', '@id': x.url + '#breadcrumb', itemListElement: c.map((n, i) => ({
      '@type': 'ListItem', position: i + 1, name: n,
      ...(i === 0 ? { item: x.home } : i === 1 ? { item: x.home + '#services' } : { item: x.url }) })) },
  ] };
  const out = file.replace(/\.md$/, `.schema.${code}.json`);
  writeFileSync(out, JSON.stringify(graph, null, 2) + '\n');
  JSON.parse(readFileSync(out, 'utf8'));
  const words = x.part.replace(/[#*\[\]()|→←·\-]/g, ' ').split(/\s+/).filter(Boolean).length;
  console.log(`${code.toUpperCase()}  title ${x.title.length}  meta ${x.meta.length}  words ${words}  faqs ${f.length}  → ${out}`);
  if (x.title.length > 60) problems.push(`${code} title over 60`);
  if (x.meta.length > 155 || x.meta.length < 120) problems.push(`${code} meta description ${x.meta.length} (aim 120–155)`);
  if (f.length < 4) problems.push(`${code} only ${f.length} FAQs`);
  if (words < 600) problems.push(`${code} only ${words} words`);
}
if (lang.en.part && faqs(en).length !== faqs(ar).length) problems.push('EN and AR have a different number of FAQs');
if (problems.length) { console.error('Fix: ' + problems.join('; ')); process.exit(1); }
console.log('OK');
