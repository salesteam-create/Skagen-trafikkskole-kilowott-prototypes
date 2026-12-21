// usage: node build.js <comma list of board files to include in canvas.json>
const fs = require('fs');
const path = require('path');
const ROOT = path.join(__dirname, '..', 'canvas');
const P = path.join(ROOT, 'project');
fs.mkdirSync(P, { recursive: true });

const { header, footer } = require('./chrome');
const files = { 'Header.dc.html': header, 'Footer.dc.html': footer, 'Main.dc.html': require('./main') };
for (const f of ['lic', 'tools', 'info', 'avdeling', 'foreldre', 'lappen', 'om', 'kontakt', 'mobile']) {
  const p = path.join(__dirname, f + '.js');
  if (fs.existsSync(p)) Object.assign(files, require(p));
}
for (const [k, v] of Object.entries(files)) fs.writeFileSync(path.join(P, k), v);

// Canvas layout: rows of frames
const H = JSON.parse(fs.readFileSync(path.join(__dirname, 'heights.json'), 'utf8'));
const rows = [
  { id: 'r1', title: 'Hovedsider (desktop)', boards: ['Main.dc.html', 'Priser.dc.html', 'Bestill.dc.html', 'Kurs.dc.html'] },
  { id: 'r2', title: 'Førerkort', boards: ['Bil.dc.html', 'Grunnkurs.dc.html', 'Mopedbil.dc.html', 'Motorsykkel.dc.html', 'Henger.dc.html'] },
  { id: 'r3', title: 'Informasjon og avdelinger', boards: ['Foreldre.dc.html', 'Lappen.dc.html', 'Om.dc.html', 'Kontakt.dc.html', 'Stavanger.dc.html', 'Sandnes.dc.html'] },
  { id: 'r4', title: 'Mobil (390 px) og felles komponenter', boards: ['MobilForside.dc.html', 'MobilPriser.dc.html', 'MobilBestill.dc.html', 'Header.dc.html', 'Footer.dc.html'] },
];
const include = new Set((process.argv[2] || '').split(',').filter(Boolean));
const boards = {}; const order = []; const notes = {};
let y = 0;
for (const r of rows) {
  let x = 0; let maxH = 0; let any = false;
  for (const b of r.boards) {
    if (!include.has(b)) continue;
    const w = b.startsWith('Mobil') ? 390 : 1440;
    const h = H[b] || 4000;
    const entry = { x, y, w, h };
    if (!['Header.dc.html', 'Footer.dc.html'].includes(b) && !b.startsWith('Mobil')) entry.expand = 'fill';
    entry.is_interactive = true;
    boards[b] = entry; order.push(b);
    x += w + 80; maxH = Math.max(maxH, h); any = true;
  }
  if (any) { notes[r.id] = { x: 0, y: y - 260, text: r.title, kind: 'title1', maxW: Math.max(x - 80, 1440) }; y += maxH + 120 + 300; }
}
const canvas = { v: 3, createdOnFiles: { v: 1, at: '2026-12-21T09:00:00Z' }, title: 'Skagen Trafikkskole website design', launch: { view: 'canvas' }, pages: [], boards, order, notes, designSystems: [] };
fs.writeFileSync(path.join(P, 'canvas.json'), JSON.stringify(canvas, null, 1));
for (const k of Object.keys(files)) console.log(k, files[k].length);
