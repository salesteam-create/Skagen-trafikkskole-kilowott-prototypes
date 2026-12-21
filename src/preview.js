// Local approximate renderer for .dc.html artboards: node preview.js File.dc.html width [lang] [out.png]
const { chromium } = require('playwright');
const fs = require('fs');
const path = require('path');
const dir = path.join(__dirname, '..', 'canvas', 'project');
const [file, width = '1440', lang = 'no', out] = process.argv.slice(2);
const files = {};
for (const f of fs.readdirSync(dir)) if (f.endsWith('.dc.html')) files[f] = fs.readFileSync(path.join(dir, f), 'utf8');
const blobDir = path.join(__dirname, '..', 'assets', 'images');

(async () => {
  const browser = await chromium.launch();
  const page = await browser.newPage({ viewport: { width: +width, height: 900 } });
  // serve /_blob/<id> from local files via route
  const map = JSON.parse(fs.readFileSync(path.join(__dirname, 'blobmap.json'), 'utf8'));
  await page.route('**/_blob/*', (r) => { const id = r.request().url().split('/_blob/')[1]; const f = map[id]; if (!f) return r.fulfill({ status: 404, body: '' }); r.fulfill({ path: path.join(blobDir, f + '.jpg'), contentType: 'image/jpeg' }); });
  await page.route('https://fonts.googleapis.com/**', (r) => r.abort());
  await page.route('http://localhost/', (r) => r.fulfill({ body: '<!doctype html><html><head><meta charset="utf-8"></head><body></body></html>', contentType: 'text/html' }));
  await page.goto('http://localhost/');
  const errs = [];
  page.on('pageerror', (e) => errs.push(e.message));
  const res = await page.evaluate(({ files, file, lang }) => {
    const warn = [];
    try { localStorage.setItem('skagen-lang', lang); } catch (e) {}
    class DCLogic { constructor(p) { this.props = p; } setState(o) { this.state = Object.assign({}, this.state, o); } forceUpdate() {} }
    window.DCLogic = DCLogic;
    function load(name) {
      const src = files[name];
      const doc = new DOMParser().parseFromString(src, 'text/html');
      const scr = doc.querySelector('script[data-dc-script]').textContent;
      const Cls = new Function('DCLogic', scr + '\n;return Component;')(DCLogic);
      const x = doc.querySelector('x-dc');
      const helmet = x.querySelector('helmet');
      return { Cls, x, helmet };
    }
    function look(scope, p) {
      p = p.trim();
      if (p === 'true') return true; if (p === 'false') return false;
      if (/^-?\d+(\.\d+)?$/.test(p)) return +p;
      let v = scope; for (const k of p.split('.')) { if (v == null) { warn.push('miss ' + p); return undefined; } v = v[k]; }
      if (v === undefined) warn.push('undef ' + p);
      return v;
    }
    const RX = /\{\{([^}]+)\}\}/g;
    const interp = (s, scope) => s.replace(RX, (_, p) => { const v = look(scope, p); return v == null ? '' : String(v); });
    function render(name, props) {
      const { Cls, x, helmet } = load(name);
      const inst = new Cls(props);
      if (inst.componentDidMount) { try { inst.componentDidMount(); } catch (e) { warn.push('cdm ' + e.message); } }
      const vals = inst.renderVals();
      if (helmet) for (const el of helmet.children) document.head.appendChild(el.cloneNode(true));
      const frag = document.createDocumentFragment();
      for (const ch of x.childNodes) if (ch !== helmet) expand(ch, vals, frag);
      return frag;
    }
    function expand(node, scope, parent) {
      if (node.nodeType === 3) { parent.appendChild(document.createTextNode(interp(node.textContent, scope))); return; }
      if (node.nodeType !== 1) return;
      const tag = node.tagName.toLowerCase();
      if (tag === 'sc-for') {
        const list = look(scope, node.getAttribute('list').replace(/[{}]/g, '')) || [];
        const as = node.getAttribute('as');
        list.forEach((it, i) => { const s2 = Object.assign(Object.create(scope), { [as]: it, $index: i }); for (const c of node.childNodes) expand(c, s2, parent); });
        return;
      }
      if (tag === 'sc-if') { if (look(scope, node.getAttribute('value').replace(/[{}]/g, ''))) for (const c of node.childNodes) expand(c, scope, parent); return; }
      if (tag === 'dc-import') {
        const props = {};
        for (const a of node.attributes) { if (a.name === 'name' || a.name.startsWith('hint-')) continue; const k = a.name.replace(/-([a-z])/g, (_, c) => c.toUpperCase()); const m = a.value.match(/^\{\{([^}]+)\}\}$/); props[k] = m ? look(scope, m[1]) : a.value; }
        parent.appendChild(render(node.getAttribute('name') + '.dc.html', props)); return;
      }
      const SVGT=['svg','path','circle','rect','line','polyline','g'];const el = (SVGT.includes(tag)||parent.namespaceURI==='http://www.w3.org/2000/svg') ? document.createElementNS('http://www.w3.org/2000/svg', tag) : document.createElement(tag);
      for (const a of node.attributes) {
        if (/^on/i.test(a.name)) continue;
        const m = a.value.match(/^\{\{([^}]+)\}\}$/);
        if (m) { const v = look(scope, m[1]); if (v === false || v == null || typeof v === 'function') continue; el.setAttribute(a.name, String(v)); }
        else el.setAttribute(a.name, interp(a.value, scope));
      }
      for (const c of node.childNodes) expand(c, scope, el);
      parent.appendChild(el);
    }
    document.body.appendChild(render(file, {}));
    return { warn: [...new Set(warn)].slice(0, 40) };
  }, { files, file, lang });
  await page.waitForTimeout(800);
  await page.evaluate(async () => { for (const img of document.images) { if (!img.complete) await new Promise((r) => { img.onload = img.onerror = r; }); } });
  const h = await page.evaluate(() => document.documentElement.scrollHeight);
  const sw = await page.evaluate(() => document.documentElement.scrollWidth);
  console.log(JSON.stringify({ file, width, height: h, scrollWidth: sw, warn: res.warn, errs }));
  if (out) await page.screenshot({ path: out, fullPage: true });
  await browser.close();
})();
