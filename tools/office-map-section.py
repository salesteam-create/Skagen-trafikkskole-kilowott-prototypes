import json, re
R = '/home/user/skagen-trafikkskole-kilowott-prototypes/'
s = open(R + 'src/main.js').read()
i = s.index("${head('{{t.locEb}}'")
a = s.rfind('<section', 0, i)
b = s.index('</section>', i) + len('</section>')
new = r'''<section style="${sec}">
<style>
.om-grid{display:grid;grid-template-columns:minmax(0,1.25fr) minmax(0,1fr);gap:clamp(28px,5vw,72px);align-items:center}
.om-left{display:flex;flex-direction:column;gap:8px;min-width:0}
.om-map{position:relative}
.om-map svg.om-det{display:block;width:100%;height:auto;-webkit-mask-image:radial-gradient(ellipse closest-side at 50% 50%,#000 68%,transparent 100%);mask-image:radial-gradient(ellipse closest-side at 50% 50%,#000 68%,transparent 100%)}
.om-ctx{fill:#EDEDED;stroke:#fff;stroke-width:1;vector-effect:non-scaling-stroke}
.om-reg{fill:#D3D3D3;stroke:#fff;stroke-width:1;vector-effect:non-scaling-stroke;cursor:pointer;transition:fill .6s cubic-bezier(.22,1,.36,1);outline:none}
.om-reg:hover{fill:#BDBDBD}
.om-reg.on,.om-reg.on:hover{fill:#E31119}
.om-reg:focus-visible{stroke:#000;stroke-width:2}
.om-pin{cursor:pointer}
.om-pin .om-dot{fill:#fff;stroke:#9A9A9A;stroke-width:1.5;transition:fill .4s ease,stroke .4s ease}
.om-pin.on .om-dot{fill:#fff;stroke:#fff}
.om-pin .om-ring{fill:#fff;opacity:0;transform-box:fill-box;transform-origin:center}
.om-pin.on .om-ring{animation:omPing 2.4s cubic-bezier(.22,1,.36,1) infinite}
@keyframes omPing{0%{opacity:.8;transform:scale(1)}80%,100%{opacity:0;transform:scale(3)}}
.om-lab{font:500 14px Google Sans Flex,system-ui,sans-serif;letter-spacing:.02em;text-anchor:end;fill:#6B6B6B;paint-order:stroke;stroke:#fff;stroke-width:4px;stroke-linejoin:round;pointer-events:none;transition:fill .4s ease}
.om-pin.on .om-lab{fill:#E31119;font-weight:600}
.om-ov{position:absolute;left:4%;top:6%;width:58px;pointer-events:none}
.om-ov svg{display:block;width:100%;height:auto;overflow:visible}
.om-ovr{transform-box:fill-box;transform-origin:center;animation:omPing 2.8s cubic-bezier(.22,1,.36,1) infinite}
.om-line{position:relative;display:grid;grid-template-columns:1fr 1fr;max-width:420px;width:100%;margin:0 auto}
.om-line::before{content:"";position:absolute;left:0;right:0;bottom:21px;height:1px;background:#E31119;opacity:.35}
.om-knob{position:absolute;bottom:13px;left:25%;width:18px;height:18px;margin-left:-9px;border-radius:50%;background:#E31119;box-shadow:0 0 0 6px rgba(227,17,25,0.12);transition:left .7s cubic-bezier(.22,1,.36,1);pointer-events:none}
.om-line.sns .om-knob{left:75%}
.om-stop{display:flex;flex-direction:column;align-items:center;gap:14px;min-height:44px;padding:0 0 16px;border:0;background:transparent;cursor:pointer;font:500 16px Google Sans Flex,system-ui,sans-serif;color:#E31119;opacity:.6;transition:opacity .4s ease}
.om-stop[aria-pressed="true"]{opacity:1;font-weight:600}
.om-stop:hover{opacity:1}
.om-stop i{display:block;width:10px;height:10px;border-radius:50%;background:#E31119}
.om-stop:focus-visible{outline:2px solid #E31119;outline-offset:4px;border-radius:8px}
.om-attr{display:block;text-align:center;font-size:11px;color:#A0A0A0;margin-top:4px}
.om-stack{display:grid}
.om-card{grid-area:1/1;display:flex;flex-direction:column;gap:22px;opacity:0;visibility:hidden;transform:translateY(14px);transition:opacity .5s ease,transform .7s cubic-bezier(.22,1,.36,1),visibility 0s linear .5s}
.om-card.on{opacity:1;visibility:visible;transform:none;transition:opacity .6s ease .08s,transform .7s cubic-bezier(.22,1,.36,1) .08s,visibility 0s}
.om-img{position:relative;overflow:hidden;aspect-ratio:16 / 10;border-radius:20px;background:#F6F6F6}
.om-img img{width:100%;height:100%;object-fit:cover;display:block;transform:scale(1.06);transition:transform 1.4s cubic-bezier(.22,1,.36,1)}
.om-card.on .om-img img{transform:none}
.om-info{display:flex;flex-direction:column;gap:6px}
.om-info h3{font-size:28px;margin:0 0 4px}
.om-info a,.om-info span{display:flex;align-items:center;gap:10px;min-height:32px;font-size:16px;color:#000;text-decoration:none}
.om-info span{color:#6B6B6B}
.om-act{display:flex;gap:8px;flex-wrap:wrap}
@media (max-width:900px){.om-grid{grid-template-columns:1fr;gap:28px}.om-ov{width:44px}.om-lab{font-size:26px;stroke-width:7px}.om-pin circle{r:11px}}
@media (prefers-reduced-motion:reduce){.om-card,.om-card.on,.om-img img,.om-reg,.om-knob{transition:none}.om-pin.on .om-ring,.om-ovr{animation:none}}
</style>
<div class="wrap" style="display:flex;flex-direction:column;gap:44px">
${head('{{t.locEb}}', '{{t.locH}}', '{{t.locLead}}', false, false, '{{t.locH2}}')}
<div class="om-grid">
<div class="om-left">
<div class="om-map">
<svg class="om-det" viewBox="0 0 DW DH" role="group" aria-label="{{t.mapLabel}}">
<path class="om-ctx" d="CTX"></path>
<path class="{{offStvCls}}" d="STV" onClick="{{selStv}}" onKeyDown="{{keyStv}}" tabindex="0" role="button" aria-pressed="{{offPS}}" aria-label="Stavanger"></path>
<path class="{{offSnsCls}}" d="SNS" onClick="{{selSns}}" onKeyDown="{{keySns}}" tabindex="0" role="button" aria-pressed="{{offPN}}" aria-label="Sandnes"></path>
<g class="{{pinStvCls}}" onClick="{{selStv}}"><circle class="om-ring" cx="SX" cy="SY" r="5"></circle><circle class="om-dot" cx="SX" cy="SY" r="5"></circle><text class="om-lab" x="SLX" y="SLY">Stavanger</text></g>
<g class="{{pinSnsCls}}" onClick="{{selSns}}"><circle class="om-ring" cx="NX" cy="NY" r="5"></circle><circle class="om-dot" cx="NX" cy="NY" r="5"></circle><text class="om-lab" x="NLX" y="NLY">Sandnes</text></g>
</svg>
<div class="om-ov" aria-hidden="true"><svg viewBox="0 0 OW OH"><path d="NOR" fill="#E3E3E3"></path><circle class="om-ovr" cx="BX" cy="BY" r="9" fill="#E31119"></circle><circle cx="BX" cy="BY" r="9" fill="#E31119"></circle></svg></div>
</div>
<div class="{{lineCls}}" role="group" aria-label="{{t.locEb}}"><button class="om-stop" onClick="{{selStv}}" aria-pressed="{{offPS}}">Stavanger<i></i></button><button class="om-stop" onClick="{{selSns}}" aria-pressed="{{offPN}}">Sandnes<i></i></button><span class="om-knob"></span></div>
<span class="om-attr">{{t.mapAttr}}</span>
</div>
<div class="om-stack">
<div class="{{cardStvCls}}" aria-hidden="{{offPN}}">
<div class="om-img"><img src="${B('h_stv')}" alt="{{t.stvAlt}}"></div>
<div class="om-info"><h3>Stavanger</h3>
<span>${I.pin}Kannikgata 22, 4008 Stavanger</span>
<a href="tel:+4751567310">${I.phone}51 56 73 10</a>
<a href="mailto:kontor@skagentrafikkskole.no">${I.mail}kontor@skagentrafikkskole.no</a></div>
<div class="om-act"><a class="btn btn-red" href="Stavanger.dc.html">{{t.see}}${I.arrow}</a><a class="btn btn-line" href="https://www.google.com/maps/search/?api=1&amp;query=Skagen+Trafikkskole+Kannikgata+22+4008+Stavanger" target="_blank" rel="noopener">${I.pin}{{t.mapOpen}}</a></div>
</div>
<div class="{{cardSnsCls}}" aria-hidden="{{offPS}}">
<div class="om-img"><img src="${B('h_sns')}" alt="{{t.snsAlt}}"><span style="position:absolute;top:12px;left:12px;padding:7px 12px;border-radius:999px;background:#E31119;color:#fff;font-size:14px;font-weight:600">{{t.offer}}</span></div>
<div class="om-info"><h3>Sandnes</h3>
<span>${I.pin}Jærveien 15, 4319 Sandnes</span>
<a href="tel:+4751662184">${I.phone}51 66 21 84</a>
<a href="mailto:sandnes@skagentrafikkskole.no">${I.mail}sandnes@skagentrafikkskole.no</a></div>
<div class="om-act"><a class="btn btn-red" href="Sandnes.dc.html">{{t.see}}${I.arrow}</a><a class="btn btn-line" href="https://www.google.com/maps/search/?api=1&amp;query=Skagen+Trafikkskole+J%C3%A6rveien+15+4319+Sandnes" target="_blank" rel="noopener">${I.pin}{{t.mapOpen}}</a></div>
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
       'BX': f'{bx[0]:.1f}', 'BY': f'{bx[1]:.1f}', 'SLX': f'{sx-12:.1f}', 'SLY': f'{sy+5:.1f}', 'NLX': f'{nx-12:.1f}', 'NLY': f'{ny+5:.1f}', 'SX': str(sx), 'SY': str(sy), 'NX': str(nx), 'NY': str(ny)}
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
if 'const lineCls' not in s:
    s = s.replace("const ex={gmHref,gmAria,offPS,", "const ex={offPS,", 1)
    s = re.sub(r"const gmHref=[^;]*;const gmAria=[^;]*;", "", s, 1)
    s = s.replace("const ex={offPS,", "const lineCls='om-line'+(offIsSns?' sns':'');const ex={lineCls,offPS,", 1)
open(R + 'src/main.js', 'w').write(s)
print('ok', 'DW' in new, len(new))
