// Minimal browser runtime for the .dc.html pages, so the prototype runs as a plain static site (GitHub Pages).
// Supports what these pages use: {{holes}}, sc-for, sc-if, dc-import, helmet, on* handlers, setState, componentDidMount.
(function () {
  var hide = document.createElement('style'); hide.textContent = 'x-dc{display:none!important}'; document.head.appendChild(hide);
  var BLOB = window.__DC_BLOBS || {};
  var SVG_NS = 'http://www.w3.org/2000/svg';
  var SVGT = { svg: 1, path: 1, circle: 1, rect: 1, line: 1, polyline: 1, polygon: 1, g: 1, defs: 1, lineargradient: 1, stop: 1, clippath: 1, ellipse: 1, text: 1, tspan: 1, use: 1 };
  var RX = /\{\{([^}]+)\}\}/g;
  var templates = {}, helmetDone = {}, instances = [], mounted = [], root, pending = false;

  function DCLogic(props) { this.props = props || {}; this.state = {}; }
  DCLogic.prototype.setState = function (o) { this.state = Object.assign({}, this.state, typeof o === 'function' ? o(this.state) : o); schedule(); };
  DCLogic.prototype.forceUpdate = function () { schedule(); };
  window.DCLogic = DCLogic;

  function blob(v) { return v.replace(/\/_blob\/([0-9a-f]+)/g, function (m, id) { return BLOB[id] || m; }); }
  function look(scope, p) {
    p = p.trim();
    if (p === 'true') return true; if (p === 'false') return false;
    if (/^-?\d+(\.\d+)?$/.test(p)) return +p;
    var v = scope, ks = p.split('.');
    for (var i = 0; i < ks.length; i++) { if (v == null) return undefined; v = v[ks[i]]; }
    return v;
  }
  function interp(s, scope) { return s.replace(RX, function (_, p) { var v = look(scope, p); return v == null ? '' : String(v); }); }

  function parse(name, src) {
    var doc = new DOMParser().parseFromString(src, 'text/html');
    var scr = doc.querySelector('script[data-dc-script]');
    var Cls = scr ? new Function('DCLogic', scr.textContent + '\n;return Component;')(DCLogic) : DCLogic;
    var tpl = doc.querySelector('template#dc-tpl');
    var x = tpl ? tpl.content.querySelector('x-dc') : doc.querySelector('x-dc');
    return { Cls: Cls, x: x, helmet: x && x.querySelector('helmet') };
  }
  function imports(x, out) { x.querySelectorAll('dc-import').forEach(function (n) { out.push(n.getAttribute('name')); }); return out; }
  function load(name) {
    if (templates[name]) return Promise.resolve();
    return fetch(name + '.dc.html').then(function (r) { return r.text(); }).then(function (src) {
      templates[name] = parse(name, src);
      return Promise.all(imports(templates[name].x, []).map(load));
    });
  }

  var counter;
  function renderComp(name, props, parent) {
    var tp = templates[name], idx = counter++;
    var inst = instances[idx];
    if (!inst || inst.__name !== name) { inst = new tp.Cls(props); if (!inst.state) inst.state = {}; inst.__name = name; instances[idx] = inst; mounted[idx] = false; }
    inst.props = props;
    if (tp.helmet && !helmetDone[name]) { helmetDone[name] = 1; Array.prototype.forEach.call(tp.helmet.children, function (el) { document.head.appendChild(document.importNode(el, true)); }); }
    var vals = inst.renderVals ? inst.renderVals() : {};
    Array.prototype.forEach.call(tp.x.childNodes, function (ch) { if (ch !== tp.helmet) expand(ch, vals, parent); });
  }
  function on(el, evt) {
    el.__l = el.__l || {};
    if (el.__l[evt]) return; el.__l[evt] = 1;
    el.addEventListener(evt, function (e) { var f = el.__h && el.__h[evt]; if (typeof f === 'function') f(e); });
  }
  function evtName(attr, el) {
    var e = attr.slice(2).toLowerCase();
    if (e === 'change' && (el.tagName === 'INPUT' || el.tagName === 'TEXTAREA')) return 'input';
    return e;
  }
  function expand(node, scope, parent) {
    if (node.nodeType === 3) { parent.appendChild(document.createTextNode(interp(node.textContent, scope))); return; }
    if (node.nodeType !== 1) return;
    var tag = node.tagName.toLowerCase(), i;
    if (tag === 'sc-for') {
      var list = look(scope, node.getAttribute('list').replace(/[{}]/g, '')) || [], as = node.getAttribute('as');
      list.forEach(function (it, k) { var s2 = Object.create(scope); s2[as] = it; s2.$index = k; Array.prototype.forEach.call(node.childNodes, function (c) { expand(c, s2, parent); }); });
      return;
    }
    if (tag === 'sc-if') { if (look(scope, node.getAttribute('value').replace(/[{}]/g, ''))) Array.prototype.forEach.call(node.childNodes, function (c) { expand(c, scope, parent); }); return; }
    if (tag === 'dc-import') {
      var props = {};
      Array.prototype.forEach.call(node.attributes, function (a) {
        if (a.name === 'name' || a.name.indexOf('hint-') === 0) return;
        var k = a.name.replace(/-([a-z])/g, function (_, c) { return c.toUpperCase(); });
        var m = a.value.match(/^\{\{([^}]+)\}\}$/);
        props[k] = m ? look(scope, m[1]) : a.value;
      });
      renderComp(node.getAttribute('name'), props, parent); return;
    }
    var svg = SVGT[tag] || parent.namespaceURI === SVG_NS;
    var el = svg ? document.createElementNS(SVG_NS, tag) : document.createElement(tag);
    el.__ta = {}; el.__h = {};
    for (i = 0; i < node.attributes.length; i++) {
      var a = node.attributes[i], m2 = a.value.match(/^\{\{([^}]+)\}\}$/);
      if (/^on/i.test(a.name)) { var ev = evtName(a.name, el); el.__h[ev] = m2 ? look(scope, m2[1]) : null; on(el, ev); continue; }
      var v;
      if (m2) { v = look(scope, m2[1]); if (v === false || v == null || typeof v === 'function') continue; v = String(v); }
      else v = interp(a.value, scope);
      v = blob(v);
      el.setAttribute(a.name, v); el.__ta[a.name] = v;
    }
    if (tag === 'video' && el.hasAttribute('muted')) el.muted = true;
    Array.prototype.forEach.call(node.childNodes, function (c) { expand(c, scope, el); });
    parent.appendChild(el);
  }

  // Patch the live DOM to match a freshly rendered tree, so videos, focus and script-set styles survive re-renders.
  function same(a, b) { return a.nodeType === b.nodeType && (a.nodeType !== 1 || (a.tagName === b.tagName && a.namespaceURI === b.namespaceURI)); }
  function morph(oldP, newP) {
    var news = Array.prototype.slice.call(newP.childNodes), i;
    for (i = 0; i < news.length; i++) {
      var o = oldP.childNodes[i], n = news[i];
      if (!o) { oldP.appendChild(n); continue; }
      if (!same(o, n)) { oldP.replaceChild(n, o); continue; }
      if (o.nodeType === 3) { if (o.data !== n.data) o.data = n.data; continue; }
      if (o.nodeType !== 1) continue;
      var ota = o.__ta || {}, nta = n.__ta || {}, k;
      for (k in ota) if (!(k in nta)) o.removeAttribute(k);
      for (k in nta) if (o.getAttribute(k) !== nta[k]) {
        o.setAttribute(k, nta[k]);
        if (k === 'value' && 'value' in o && document.activeElement !== o) o.value = nta[k];
        if (k === 'checked') o.checked = true;
      }
      if ('checked' in ota && !('checked' in nta)) o.checked = false;
      o.__ta = nta; o.__h = n.__h || {};
      for (k in o.__h) on(o, k);
      morph(o, n);
    }
    while (oldP.childNodes.length > news.length) oldP.removeChild(oldP.lastChild);
  }

  var pageName;
  function render() {
    pending = false; counter = 0;
    var frag = document.createElement('div');
    renderComp(pageName, {}, frag);
    morph(root, frag);
    instances.forEach(function (inst, i) { if (!mounted[i]) { mounted[i] = true; if (inst.componentDidMount) { try { inst.componentDidMount(); } catch (e) { console.error(e); } } } });
  }
  function schedule() { if (pending || !root) return; pending = true; Promise.resolve().then(render); }

  function start() {
    if (!document.querySelector('meta[name=viewport]')) { var mv = document.createElement('meta'); mv.name = 'viewport'; mv.content = 'width=device-width, initial-scale=1'; document.head.appendChild(mv); }
    var x = document.querySelector('template#dc-tpl') || document.querySelector('x-dc'); if (!x) return;
    pageName = (location.pathname.split('/').pop() || 'Main.dc.html').replace(/\.dc\.html$/, '');
    templates[pageName] = parse(pageName, document.documentElement.outerHTML);
    x.parentNode.removeChild(x);
    root = document.createElement('div'); root.id = 'dc-root'; document.body.appendChild(root);
    Promise.all(imports(templates[pageName].x, []).map(load)).then(render).catch(function (e) { console.error(e); root.textContent = 'Could not load the page.'; });
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start); else start();
})();
