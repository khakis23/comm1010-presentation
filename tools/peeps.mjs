#!/usr/bin/env node
// Writes every pose and group in tools/peeps/cast.mjs to src/assets/peeps/<name>.svg.
//   node tools/peeps.mjs           build all
//   node tools/peeps.mjs jack-wave build some
// Characters are Open Peeps by Pablo Stanley (CC0), via @opeepsfun/open-peeps.
import fs from 'node:fs';
import path from 'node:path';
import { composePeep } from './peeps/compose.mjs';
import { GROUPS, POSES } from './peeps/cast.mjs';

const OUT = path.resolve(import.meta.dirname, '../src/assets/peeps');
const CREDIT = '<!-- Open Peeps by Pablo Stanley (CC0), composed by tools/peeps.mjs -->';

const defs = (id) => `<defs><radialGradient id="${id}-glow"><stop offset="0" stop-color="#BFE3FF" stop-opacity="0.55"/>`
  + `<stop offset="0.6" stop-color="#8CC8FF" stop-opacity="0.18"/><stop offset="1" stop-color="#8CC8FF" stop-opacity="0"/></radialGradient></defs>`;

function svg(name, viewBox, inner) {
  const scoped = inner.replaceAll('url(#peep-screen-glow)', `url(#${name}-glow)`);
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${viewBox}" class="peep" data-peep="${name}" aria-hidden="true" focusable="false">`
    + `${CREDIT}${defs(name)}${scoped}</svg>\n`;
}

async function pose(name) {
  const p = await composePeep({ id: name, ...POSES[name] });
  return svg(name, p.viewBox, `<g class="peep-figure">${p.inner}</g>`);
}

async function group(name) {
  const g = GROUPS[name];
  const parts = [];
  for (const [i, f] of g.figures.entries()) {
    const spec = { ...POSES[f.pose], id: `${name}-${i}` };
    if (f.headTilt !== undefined) spec.headTilt = f.headTilt;
    if (f.face !== undefined) spec.faces = [(spec.faces ?? [spec.face])[f.face]];
    const p = await composePeep(spec);
    const place = `translate(${f.x} ${f.y}) scale(${f.flip ? -(f.scale ?? 1) : f.scale ?? 1} ${f.scale ?? 1})`;
    parts.push({ pose: f.pose, place, ...p });
  }
  const bodies = parts.map((p) => `<g class="peep-figure" data-figure="${p.pose}" transform="${p.place}">${p.body}</g>`).join('');
  const heads = parts.map((p) => `<g class="peep-figure-head" data-figure="${p.pose}" transform="${p.place}">${p.head}</g>`).join('');
  return svg(name, g.viewBox, (g.back ?? '') + bodies + (g.between ?? '') + heads + (g.front ?? ''));
}

fs.mkdirSync(OUT, { recursive: true });
const wanted = process.argv.slice(2);
for (const name of [...Object.keys(POSES), ...Object.keys(GROUPS)]) {
  if (wanted.length && !wanted.includes(name)) continue;
  const markup = name in POSES ? await pose(name) : await group(name);
  fs.writeFileSync(path.join(OUT, `${name}.svg`), markup);
  console.log(`${name}: ${(markup.length / 1024).toFixed(0)} KB`);
}
