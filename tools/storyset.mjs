#!/usr/bin/env node
// Builds scenes from Storyset illustrations (https://storyset.com, free with attribution).
// Entries default to the "bro" style; set "style" (rafiki, amico, pana, cuate) for full-color art.
// List layers you don't want (backgrounds, characters, props) in "drop". "recolor" maps hex colors to
// others (e.g. {"#BA68C8": "#FF725E"} brings an amico scene into the pana palette).
//
//   node tools/storyset.mjs            build every entry in tools/storyset.json
//   node tools/storyset.mjs <name>     build one entry
//   node tools/storyset.mjs --search "query" [--style pana]   list results and their layer ids
//
// Each output keeps the layer ids as data-layer attributes for CSS animation, prefixes every
// other id so several inline SVGs can share a page, and swaps the Bro palette for CSS variables:
//   #92E3A9 -> var(--ss-accent)   #263238 -> var(--ss-ink)   #fff -> var(--ss-paper)
//   grays   -> var(--ss-gray)
import fs from 'node:fs';
import path from 'node:path';

const ROOT = path.resolve(import.meta.dirname, '..');
const MANIFEST = path.join(ROOT, 'tools/storyset.json');
const CACHE = path.join(ROOT, 'tools/.cache/storyset');
const OUT = path.join(ROOT, 'src/assets/storyset');
const API = 'https://stories.freepiklabs.com/api/vectors';

async function search(query, style = 'bro') {
  const response = await fetch(`${API}?style=${style}&query=${encodeURIComponent(query)}`);
  if (!response.ok) throw new Error(`Storyset search failed: ${response.status}`);
  return (await response.json()).data.filter((v) => v.style === style);
}

async function source(entry) {
  fs.mkdirSync(CACHE, { recursive: true });
  const cached = path.join(CACHE, `${entry.id}.svg`);
  if (fs.existsSync(cached)) return fs.readFileSync(cached, 'utf8');
  const match = (await search(entry.query, entry.style)).find((v) => String(v.id) === String(entry.id));
  if (!match) throw new Error(`Storyset id ${entry.id} not found for "${entry.query}"`);
  const svg = await (await fetch(match.src)).text();
  fs.writeFileSync(cached, svg);
  return svg;
}

const slug = (id) => id.replace(/^freepik--/, '').replace(/--inject-\d+$/, '').toLowerCase();

/** Remove top-level <g id="..."> layers whose id is listed in drop. */
function dropLayers(svg, drop) {
  const wanted = new Set(drop.map((d) => d.toLowerCase()));
  let out = '';
  let index = 0;
  const open = /<g id="([^"]+)"/g;
  let match;
  while ((match = open.exec(svg))) {
    if (!wanted.has(slug(match[1]))) continue;
    // Find the matching </g> by counting nested groups.
    let depth = 0;
    const tag = /<g[\s>]|<\/g>/g;
    tag.lastIndex = match.index;
    let end = -1;
    let t;
    while ((t = tag.exec(svg))) {
      depth += t[0] === '</g>' ? -1 : 1;
      if (depth === 0) { end = tag.lastIndex; break; }
    }
    out += svg.slice(index, match.index);
    index = end;
    open.lastIndex = end;
  }
  return out + svg.slice(index);
}

const GRAYS = /#(?:a8a8a8|8c8c8c|d4d4d4|9c9c9c|b0b0b0|e3e3e3|515b60|757575|5c5c5c|bfbfbf|999|949494|bdbdbd|c9c9c9|e4f8e9)\b/gi;

export function transform(svg, entry) {
  let s = dropLayers(svg, entry.drop ?? []);
  const prefix = `ss-${entry.name}-`;
  s = s.replace(/<\?xml[^>]*>/, '');
  s = s.replace(/<g id="([^"]+)"/g, (_, id) => `<g data-layer="${slug(id)}"`);
  s = s.replace(/\bid="([^"]+)"/g, (_, id) => `id="${prefix}${id}"`);
  s = s.replace(/url\(#([^)]+)\)/g, (_, id) => `url(#${prefix}${id})`);
  s = s.replace(/xlink:href="#([^"]+)"/g, (_, id) => `xlink:href="#${prefix}${id}"`);
  for (const [from, to] of Object.entries(entry.recolor ?? {})) {
    s = s.replace(new RegExp(from.replace('#', '#?'), 'gi'), to);
  }
  s = s.replace(/#92E3A9/gi, 'var(--ss-accent)');
  s = s.replace(/#263238/gi, 'var(--ss-ink)');
  s = s.replace(/(fill|stroke):\s*#fff(?:fff)?\b/gi, '$1:var(--ss-paper)');
  s = s.replace(/(fill|stroke):\s*white\b/gi, '$1:var(--ss-paper)');
  s = s.replace(GRAYS, 'var(--ss-gray)');
  s = s.replace(/opacity:0\.(\d{3})\d+/g, 'opacity:0.$1');
  const viewBox = entry.viewBox ?? s.match(/viewBox="([^"]+)"/)[1];
  s = s.replace(/<svg[^>]*>/, `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${viewBox}" class="storyset" data-storyset="${entry.name}" aria-hidden="true" focusable="false">`
    + `<!-- Storyset "${entry.slug ?? entry.query}" (${entry.style ?? 'bro'}), https://storyset.com — illustration by Storyset -->`);
  return s;
}

async function build(entry) {
  const svg = transform(await source(entry), entry);
  fs.mkdirSync(OUT, { recursive: true });
  fs.writeFileSync(path.join(OUT, `${entry.name}.svg`), svg);
  const layers = [...svg.matchAll(/data-layer="([^"]+)"/g)].map((m) => m[1]);
  console.log(`${entry.name}: ${(svg.length / 1024).toFixed(1)} KB · layers ${layers.join(', ')}`);
}

const args = process.argv.slice(2);
if (args[0] === '--search') {
  const styleAt = args.indexOf('--style');
  const style = styleAt > 0 ? args[styleAt + 1] : 'bro';
  const words = styleAt > 0 ? args.slice(1, styleAt) : args.slice(1);
  for (const v of await search(words.join(' '), style)) {
    const svg = await (await fetch(v.src)).text();
    const layers = [...svg.matchAll(/<g id="([^"]+)"/g)].map((m) => slug(m[1]));
    console.log(`${v.id}\t${v.slug}\t${layers.join(', ')}\n\t${v.preview}`);
  }
} else {
  const manifest = JSON.parse(fs.readFileSync(MANIFEST, 'utf8'));
  const entries = args.length ? manifest.filter((e) => args.includes(e.name)) : manifest;
  for (const entry of entries) await build(entry);
}
