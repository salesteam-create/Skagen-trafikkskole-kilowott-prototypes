import json, re
R = '/home/user/skagen-trafikkskole-kilowott-prototypes/'
s = open(R + 'src/main.js').read()
i = s.index("${head('{{t.locEb}}'")
a = s.rfind('<section', 0, i)
b = s.index('</section>', i) + len('</section>')
new = r'''<section style="${sec}">
<style>
.om-grid{display:grid;grid-template-columns:minmax(0,1.35fr) minmax(0,1fr);gap:14px;align-items:stretch}
.om-map{position:relative;border-radius:24px;overflow:hidden;background:#E8EDF2;min-height:420px}
.om-map svg.om-det{position:absolute;inset:0;width:100%;height:100%;display:block}
.om-ctx{fill:#fff;stroke:#DCE2E8;stroke-width:1;vector-effect:non-scaling-stroke}
.om-reg{fill:#C5CCD4;stroke:#fff;stroke-width:1.2;vector-effect:non-scaling-stroke;cursor:pointer;transition:fill .45s var(--me,ease),filter .45s ease;outline:none}
.om-reg:hover{fill:#AAB3BD}
.om-reg.on{fill:#E31119;filter:drop-shadow(0 8px 18px rgba(227,17,25,0.35))}
.om-reg:focus-visible{stroke:#000;stroke-width:3}
.om-pin{cursor:pointer}
.om-pin .om-dot{fill:#fff;stroke:#111;stroke-width:2;transition:fill .3s ease,stroke .3s ease}
.om-pin.on .om-dot{fill:#111;stroke:#fff}
.om-pin .om-ring{fill:#fff;opacity:0;transform-box:fill-box;transform-origin:center}
.om-pin.on .om-ring{animation:omPing 2.2s var(--me,ease) infinite}
@keyframes omPing{0%{opacity:.7;transform:scale(1)}80%,100%{opacity:0;transform:scale(3.4)}}
.om-lab{font:600 15px Google Sans Flex,system-ui,sans-serif;text-anchor:end;paint-order:stroke;stroke:#fff;stroke-width:4px;stroke-linejoin:round;fill:#111;pointer-events:none}
.om-pin.on .om-lab{fill:#E31119}
.om-ov{position:absolute;right:16px;bottom:16px;width:112px;padding:10px;border-radius:16px;background:rgba(255,255,255,0.94);box-shadow:0 10px 30px rgba(0,0,0,0.08);display:flex;flex-direction:column;gap:6px}
.om-ov svg{display:block;width:100%;height:auto;overflow:visible}
.om-ov span{font-size:12px;line-height:1.2;color:#6B6B6B}.om-ovr{transform-box:fill-box;transform-origin:center;animation:omPing 2.6s var(--me,ease) infinite}
.om-gm{position:absolute;top:16px;right:16px;display:inline-flex;align-items:center;gap:8px;height:44px;padding:0 18px;border-radius:999px;background:#fff;color:#000;font:500 16px Google Sans Flex,system-ui,sans-serif;text-decoration:none;box-shadow:0 6px 20px rgba(0,0,0,0.10);transition:transform .3s var(--me,ease),box-shadow .3s ease}.om-gm:hover{transform:translateY(-2px);box-shadow:0 10px 28px rgba(0,0,0,0.14)}.om-gm:focus-visible{outline:2px solid #E31119;outline-offset:2px}.om-gm svg{width:18px;height:18px;color:#E31119}
.om-attr{position:absolute;left:14px;bottom:10px;font-size:11px;color:#7A8591}
.om-side{display:flex;flex-direction:column;gap:12px;min-width:0}
.om-seg{display:grid;grid-template-columns:1fr 1fr;gap:4px;padding:4px;border-radius:999px;background:#F2F2F2}
.om-seg button{height:44px;border:0;border-radius:999px;background:transparent;font:500 16px Google Sans Flex,system-ui,sans-serif;color:#3D3D3D;cursor:pointer;transition:background .3s ease,color .3s ease,box-shadow .3s ease}
.om-seg button[aria-pressed="true"]{background:#fff;color:#000;box-shadow:0 2px 8px rgba(0,0,0,0.08)}
.om-seg button:focus-visible{outline:2px solid #E31119;outline-offset:2px}
.om-stack{display:grid;flex:1}
.om-card{grid-area:1/1;opacity:0;visibility:hidden;transform:translateY(12px);transition:opacity .5s ease,transform .6s var(--me,ease),visibility 0s linear .5s}
.om-card.on{opacity:1;visibility:visible;transform:none;transition:opacity .5s ease .05s,transform .6s var(--me,ease) .05s,visibility 0s}
.om-card .om-img img{transform:scale(1.06);transition:transform 1.2s var(--me,ease)}
.om-card.on .om-img img{transform:none}
@media (max-width:900px){.om-grid{grid-template-columns:1fr}.om-map{min-height:0;aspect-ratio:800 / 621}.om-ov{width:60px;padding:6px;right:10px;bottom:10px;border-radius:12px}.om-ov span{display:none}.om-lab{font-size:28px;stroke-width:7px}.om-pin circle{r:12px}.om-attr{font-size:10px}.om-gm{top:10px;right:10px;padding:0 14px}}
@media (prefers-reduced-motion:reduce){.om-card,.om-card.on,.om-card .om-img img,.om-reg{transition:none}.om-pin.on .om-ring{animation:none}}
</style>
<div class="wrap" style="display:flex;flex-direction:column;gap:44px">
${head('{{t.locEb}}', '{{t.locH}}', '{{t.locLead}}', false, false, '{{t.locH2}}')}
<div class="om-grid">
<div class="om-map">
<svg class="om-det" viewBox="0 0 DW DH" preserveAspectRatio="xMidYMid slice" role="group" aria-label="{{t.mapLabel}}">
<path class="om-ctx" d="CTX"></path>
<path class="{{offStvCls}}" d="STV" onClick="{{selStv}}" onKeyDown="{{keyStv}}" tabindex="0" role="button" aria-pressed="{{offPS}}" aria-label="Stavanger"></path>
<path class="{{offSnsCls}}" d="SNS" onClick="{{selSns}}" onKeyDown="{{keySns}}" tabindex="0" role="button" aria-pressed="{{offPN}}" aria-label="Sandnes"></path>
<g class="{{pinStvCls}}" onClick="{{selStv}}"><circle class="om-ring" cx="SX" cy="SY" r="7"></circle><circle class="om-dot" cx="SX" cy="SY" r="7"></circle><text class="om-lab" x="SLX" y="SLY">Stavanger</text></g>
<g class="{{pinSnsCls}}" onClick="{{selSns}}"><circle class="om-ring" cx="NX" cy="NY" r="7"></circle><circle class="om-dot" cx="NX" cy="NY" r="7"></circle><text class="om-lab" x="NLX" y="NLY">Sandnes</text></g>
</svg>
<div class="om-ov" aria-hidden="true"><svg viewBox="0 0 OW OH"><path d="NOR" fill="#D5DBE1"></path><circle cx="BX" cy="BY" r="15" fill="none" stroke="#E31119" stroke-width="3"></circle><circle class="om-ovr" cx="BX" cy="BY" r="7" fill="#E31119"></circle><circle cx="BX" cy="BY" r="7" fill="#E31119"></circle></svg><span>{{t.mapInset}}</span></div>
<a class="om-gm" href="{{gmHref}}" target="_blank" rel="noopener" aria-label="{{gmAria}}">${I.pin}{{t.mapOpen}}</a>
<span class="om-attr">{{t.mapAttr}}</span>
</div>
<div class="om-side">
<div class="om-seg" role="group" aria-label="{{t.locEb}}"><button onClick="{{selStv}}" aria-pressed="{{offPS}}">Stavanger</button><button onClick="{{selSns}}" aria-pressed="{{offPN}}">Sandnes</button></div>
<div class="om-stack">
<div class="{{cardStvCls}}" aria-hidden="{{offPN}}"><div class="dcard" style="padding:0 0 24px;overflow:hidden;display:flex;flex-direction:column;gap:20px;height:100%;box-sizing:border-box">
<div class="om-img" style="overflow:hidden;aspect-ratio:16 / 9;background:#F6F6F6"><img src="${B('h_stv')}" alt="{{t.stvAlt}}" style="width:100%;height:100%;object-fit:cover;display:block"></div>
<div style="padding:0 24px;display:flex;flex-direction:column;gap:8px"><h3 style="font-size:26px">Stavanger</h3>
<span style="display:flex;align-items:center;gap:8px;color:#6B6B6B;font-size:16px">${I.pin}Kannikgata 22, 4008 Stavanger</span>
<a href="tel:+4751567310" style="display:flex;align-items:center;gap:8px;color:#000;text-decoration:none;min-height:32px;font-size:16px">${I.phone}51 56 73 10</a>
<a href="mailto:kontor@skagentrafikkskole.no" style="display:flex;align-items:center;gap:8px;color:#000;text-decoration:none;min-height:32px;font-size:16px">${I.mail}kontor@skagentrafikkskole.no</a></div>
<div style="padding:0 24px;margin-top:auto;display:flex;gap:8px;flex-wrap:wrap"><a class="btn btn-red" href="Stavanger.dc.html">{{t.see}}${I.arrow}</a><a class="btn btn-line" href="tel:+4751567310">${I.phone}{{t.call}}</a></div>
</div></div>
<div class="{{cardSnsCls}}" aria-hidden="{{offPS}}"><div class="dcard" style="padding:0 0 24px;overflow:hidden;display:flex;flex-direction:column;gap:20px;height:100%;box-sizing:border-box">
<div class="om-img" style="position:relative;overflow:hidden;aspect-ratio:16 / 9;background:#F6F6F6"><img src="${B('h_sns')}" alt="{{t.snsAlt}}" style="width:100%;height:100%;object-fit:cover;display:block"><span style="position:absolute;top:12px;left:12px;padding:7px 12px;border-radius:999px;background:#E31119;color:#fff;font-size:14px;font-weight:600">{{t.offer}}</span></div>
<div style="padding:0 24px;display:flex;flex-direction:column;gap:8px"><h3 style="font-size:26px">Sandnes</h3>
<span style="display:flex;align-items:center;gap:8px;color:#6B6B6B;font-size:16px">${I.pin}Jærveien 15, 4319 Sandnes</span>
<a href="tel:+4751662184" style="display:flex;align-items:center;gap:8px;color:#000;text-decoration:none;min-height:32px;font-size:16px">${I.phone}51 66 21 84</a>
<a href="mailto:sandnes@skagentrafikkskole.no" style="display:flex;align-items:center;gap:8px;color:#000;text-decoration:none;min-height:32px;font-size:16px">${I.mail}sandnes@skagentrafikkskole.no</a></div>
<div style="padding:0 24px;margin-top:auto;display:flex;gap:8px;flex-wrap:wrap"><a class="btn btn-red" href="Sandnes.dc.html">{{t.see}}${I.arrow}</a><a class="btn btn-line" href="tel:+4751662184">${I.phone}{{t.call}}</a></div>
</div></div>
</div>
</div>
</div>
</div>
</section>'''
m = json.load(open(R + 'src/mapdata.json'))
o, d = m['ov'], m['det']
bx = o['pt']
sx, sy = d['pins']['stv']; nx, ny = d['pins']['sns']
rep = {'DW': str(d['w']), 'DH': str(d['h']), 'CTX': d['ctx'], 'STV': d['stv'], 'SNS': d['sns'], 'OW': str(o['w']), 'OH': str(o['h']), 'NOR': o['nor'], 
       'BX': f'{bx[0]:.1f}', 'BY': f'{bx[1]:.1f}', 'SLX': f'{sx-14:.1f}', 'SLY': f'{sy+5:.1f}', 'NLX': f'{nx-14:.1f}', 'NLY': f'{ny+5:.1f}', 'SX': str(sx), 'SY': str(sy), 'NX': str(nx), 'NY': str(ny)}
for k in sorted(rep, key=len, reverse=True):
    new = re.sub(r'(?<=["\s])' + k + r'(?=["\s])', lambda _: rep[k], new)
s = s[:a] + new + s[b:]
# texts
if 'mapLabel' not in s: s = s.replace("offer: '15 % rabatt", "mapLabel: 'Kart over Stavanger og Sandnes. Velg en avdeling.', mapInset: 'Stavanger-regionen i Rogaland', mapAttr: 'Kart: Kartverket (CC BY 4.0)', offer: '15 % rabatt", 1)
if s.count('mapLabel') < 2: s = s.replace("offer: '15% off", "mapLabel: 'Map of Stavanger and Sandnes. Choose an office.', mapInset: 'The Stavanger region in Rogaland', mapAttr: 'Map: Kartverket (CC BY 4.0)', offer: '15% off", 1)
if "mapOpen: '" not in s:
    s = s.replace("mapLabel: 'Kart over", "mapOpen: 'Åpne i Google Maps', mapLabel: 'Kart over", 1)
    s = s.replace("mapLabel: 'Map of", "mapOpen: 'Open in Google Maps', mapLabel: 'Map of", 1)
# logic
lg = "const off=s.off||'stv';const selStv=()=>this.setState({off:'stv'});const selSns=()=>this.setState({off:'sns'});const kk=(f)=>(e)=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();f();}};const offIsStv=off==='stv',offIsSns=off==='sns';const offStvCls='om-reg'+(offIsStv?' on':''),offSnsCls='om-reg'+(offIsSns?' on':''),pinStvCls='om-pin'+(offIsStv?' on':''),pinSnsCls='om-pin'+(offIsSns?' on':''),cardStvCls='om-card'+(offIsStv?' on':''),cardSnsCls='om-card'+(offIsSns?' on':''),keyStv=kk(selStv),keySns=kk(selSns),offPS=offIsStv?'true':'false',offPN=offIsSns?'true':'false';"
a2 = "const ex={rev,"
if 'const off=s.off' not in s: s = s.replace(a2, lg + "const ex={offPS,offPN,selStv,selSns,keyStv,keySns,offIsStv,offIsSns,offStvCls,offSnsCls,pinStvCls,pinSnsCls,cardStvCls,cardSnsCls,rev,")
open(R + 'src/main.js', 'w').write(s)
if 'const gmHref' not in s:
    s = s.replace("const ex={offPS,", "const gmHref='https://www.google.com/maps/search/?api=1&query='+(offIsStv?'Skagen+Trafikkskole+Kannikgata+22+4008+Stavanger':'Skagen+Trafikkskole+J%C3%A6rveien+15+4319+Sandnes');const gmAria=t.mapOpen+': '+(offIsStv?'Stavanger':'Sandnes');const ex={gmHref,gmAria,offPS,", 1)
open(R + 'src/main.js', 'w').write(s)
print('ok', 'DW' in new, len(new))
