// Builds a static copy of the prototype in site/ that runs in any browser (used for GitHub Pages).
// Run after build.js: node src/export-site.js
const fs = require('fs');
const path = require('path');
const R = path.join(__dirname, '..');
const src = path.join(R, 'canvas', 'project');
const out = path.join(R, 'site');
fs.rmSync(out, { recursive: true, force: true });
fs.mkdirSync(out, { recursive: true });
const map = JSON.parse(fs.readFileSync(path.join(__dirname, 'blobmap.json'), 'utf8'));
const { B } = require('./lib');
const blobs = {};
for (const [id, name] of Object.entries(map)) blobs[id] = `../assets/images/${name}.jpg`;
blobs[B('xmas').split('/_blob/')[1]] = '../assets/images/xmas_tree.webp';
blobs[B('sleigh').split('/_blob/')[1]] = '../assets/images/xmas_sleigh.webp';
blobs[B('h_vid').split('/_blob/')[1]] = '../assets/video/skagen-hero.mp4';
const runtime = `window.__DC_BLOBS=${JSON.stringify(blobs)};\n` + fs.readFileSync(path.join(__dirname, 'dc-runtime.js'), 'utf8');
fs.writeFileSync(path.join(out, 'support.js'), runtime);
for (const f of fs.readdirSync(src)) if (f.endsWith('.dc.html')) fs.writeFileSync(path.join(out, f), fs.readFileSync(path.join(src, f), 'utf8').replace(/\/_blob\/([0-9a-f]+)/g, (m, id) => blobs[id] || m).replace('<x-dc>', '<template id="dc-tpl"><x-dc>').replace('</x-dc>', '</x-dc></template>'));
fs.writeFileSync(path.join(out, 'index.html'), '<!doctype html><meta charset="utf-8"><meta http-equiv="refresh" content="0; url=Main.dc.html"><title>Skagen Trafikkskole</title><a href="Main.dc.html">Skagen Trafikkskole</a>');
fs.writeFileSync(path.join(R, 'index.html'), '<!doctype html><meta charset="utf-8"><meta http-equiv="refresh" content="0; url=site/Main.dc.html"><title>Skagen Trafikkskole</title><a href="site/Main.dc.html">Open the Skagen Trafikkskole prototype</a>');
fs.writeFileSync(path.join(R, '.nojekyll'), '');
console.log('site/ written:', fs.readdirSync(out).length, 'files');
