// Only for changing the built-in animations:
//   1. add or edit a file in animations/
//   2. run: node tools/bundle-animations.mjs
// It packs the files into js/animations.js, so the app opens without a server.
import { readdirSync, readFileSync, writeFileSync } from 'node:fs';
const root = new URL('../', import.meta.url);
const pick = (svg, tag) => (svg.match(new RegExp(`<${tag}>([^<]*)</${tag}>`)) || ['', ''])[1].trim().replace(/&amp;/g, '&');
const list = readdirSync(new URL('animations/', root)).filter((f) => f.endsWith('.svg')).sort().map((f) => {
  const src = readFileSync(new URL(`animations/${f}`, root), 'utf8').trim();
  return { id: f.slice(0, -4), name: pick(src, 'title'), tags: pick(src, 'desc'), src };
});
writeFileSync(new URL('js/animations.js', root), `// Made by tools/bundle-animations.mjs from the files in animations/. Don't edit this file by hand.\nCB.animations = [\n${list.map((a) => '  ' + JSON.stringify(a)).join(',\n')}\n];\n`);
console.log(`${list.length} animations packed`);
