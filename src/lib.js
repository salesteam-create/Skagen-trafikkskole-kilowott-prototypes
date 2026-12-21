// Shared helpers for the Skagen canvas artboards
const B = (k) => '/_blob/' + ({
  am_hero:'ef44b2bd4e5eb5df40233d36945e24ba', b_gear:'ca47745f4630cd3e8ec9b6241b11f650', b_hero:'215309f5ad3945d56beef665ca72b872',
  be_hero:'ec4300b28cccec110ca3ad83f785c68d', book:'11c27d435621618c0162d790c48a6dc3', f_drive:'a225201b10c18776dd92ca4c1adc8692',
  f_hero:'1a3cd4c14ffea356f73b4a9c473f964d', gift:'c34e8a2e558c67ad0dbae149aa984d04', xmas:'ca241783e63ceee06ed530645ff59e9c', sleigh:'d5d9cc56db71335d3e634e1530ac9554', h_am:'0630821a8b5e5afe7dc581d873986de4',
  h_b:'671cd735d607f47cee4369c3526def24', h_be:'c740ade462ca7226eae0fceef01adc22', h_cta:'7d92c3edb964dea639effbc04aba0f55',
  h_hero:'71338fb60947222e40a95102028302c0', h_vid:'4c0a50df3096eaf7a7e2d10e419b9a4a', h_vposter:'1a3b7faa421c4e21f6a3602d1f20bac5', h_mc:'43297dfff2da23f6f05c480da42a4919', h_par:'ebc99b3239e3f2b37e733c546f3fa79f',
  h_sns:'03d084e27b6aca39d30e49241d9e5a13', h_stv:'2a02167efdd5df5804b023bfcd421fbf', h_tg:'0e385cd5554a557b7eb58b2add956296',
  h_why:'d506b26278aaf3f9a5805d821b3cec13', k_bane:'738063633c260a1207cd66aa57591cab', k_night:'9e9f446f93049f91e7a521759085e664',
  kontakt:'b8a8862af96b726b22ce15d541f40c47', kurs_hero:'0c64a3db2a9cd5ee9767c787468862b9', l_hero:'68102db03f60b5e007d9b60256940575',
  l_test:'495e79dc4fe13470f3e3f558ee93b534', mc_hero:'9e9022fccfd88626c50a6608ce4fb699', om_fleet:'93632185cc003b37b183268e013fcdb1',
  om_hero:'7f9dde959dae5af34b08837dd5dc3163', p_hero:'2bdce7ea3e05c9ae2d12ebd3b0fe2112', sns_hero:'ee60cec5e2c17a2e7d152d125d54883f',
   h_theory:'52bdc531a6c52e1261d951e89e72fbb6', h_prac:'186801ed1b2193ac59cf770cb278c823', fl_i4:'77aa68c2703c4cd2797fc370e8e54ae0', h_theory4:'84a1ff26263ae48b37c5c0cffb04ab23', h_prac4:'02fd4aef2aaf388900bba40efd2e7060', h_cta2:'ae5752be5b3e8d15ea6aeb5bff428003', h_par2:'f1d1937335cacfbdfbec94ce051b959c', k_night:'482e48b4ea8ac0d015530c7fa6e7f85f', k_online:'f9895222d11af0b97c4946da8eaba917', r_teen1:'603ab0c4d93f2a7800454e2cc6607aab', r_teen2:'f58e289f2ada1af9f28c6924a8603899', k_tg:'bfe879859fad0828e63c633ae6c19113', k_dark:'fa3344f8e0672977132bc522e127de44', k_teams:'acc203edc4c3d8fc13f64f3cdaeb8b82', r_b:'52b0e9aca3cdbf811d0e8ba48fc44a1e', r_mc:'cdfe17563d50e36aba79a5e90e955d34', r_par:'f8dcfa74ece1684716da1f4c913dbb48', fl_polestar:'0bd4a2d364e8fa2b69c008a0a507255a', fl_golf:'67e75db37f54ed24fe8c40141f20f1ee', fl_mt07:'235a4133b23bcceb5a6ef1d6fd50570c', w_film:'910d00c3e01cd7df3653255d0fcb97be', w_toll:'0db0de38d899124034d2bb0ec24226ee', w_office:'756efd9fe92bc65990dd0770e627bd92', w_app:'19111440df6ab907b598244d2f625580', w_eng:'d92cd2037bf7acdc37462d55b24b502e', w_pass:'081ec9e46b2aeaf3d6f408a8b9995760', fl_bmw:'509bd8e760ac471d3506cb614172f7e4', fl_mc:'67b7a2a60796b960539fbcd52bff690d', in_k:'4ff805091062596844b10465885410cf', in_a:'056d0ee00d5bc3a9c4aa187c5f077fed', bl_gear:'667e5dcbd7ea910f24ac188c66e77fb7', bl_nerv:'25b60ab55860c11aac4e8367bea8810d',
  stv_hero:'5a4a7d2e368073dc1055936bdc7ea7c4', tg_hero:'52f6e8decbb46a3c5ff38cb4e81bb38f'
})[k];

const sv = (d, size = 18, extra = '') => `<svg width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"${extra}>${d}</svg>`;
const I = {
  arrow: sv('<path d="M5 12h14"></path><path d="m13 6 6 6-6 6"></path>'),
  check: sv('<path d="M20 6 9 17l-5-5"></path>', 16),
  phone: sv('<path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1.9.4 1.9.7 2.8a2 2 0 0 1-.5 2.1L8.1 9.9a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.9.3 1.9.6 2.8.7a2 2 0 0 1 1.7 2z"></path>', 16),
  mail: sv('<rect x="2" y="4" width="20" height="16" rx="2"></rect><path d="m22 7-10 6L2 7"></path>', 16),
  pin: sv('<path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z"></path><circle cx="12" cy="10" r="3"></circle>', 16),
  cal: sv('<rect x="3" y="4" width="18" height="18" rx="2"></rect><path d="M16 2v4M8 2v4M3 10h18"></path>', 16),
  clock: sv('<circle cx="12" cy="12" r="10"></circle><path d="M12 6v6l4 2"></path>', 16),
  ext: sv('<path d="M15 3h6v6"></path><path d="M10 14 21 3"></path><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"></path>', 16),
  play: sv('<circle cx="12" cy="12" r="10"></circle><path d="m10 8 6 4-6 4z"></path>'),
  tag: sv('<path d="M12 2H2v10l9.3 9.3a1 1 0 0 0 1.4 0l8.6-8.6a1 1 0 0 0 0-1.4z"></path><circle cx="7" cy="7" r="1.5"></circle>'),
  user: sv('<circle cx="12" cy="8" r="4"></circle><path d="M4 21a8 8 0 0 1 16 0"></path>'),
  mobile: sv('<rect x="6" y="2" width="12" height="20" rx="2"></rect><path d="M11 18h2"></path>'),
  globe: sv('<circle cx="12" cy="12" r="10"></circle><path d="M2 12h20"></path><path d="M12 2a15 15 0 0 1 0 20a15 15 0 0 1 0-20"></path>'),
  shield: sv('<path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"></path><path d="m9 12 2 2 4-4"></path>'),
  users: sv('<circle cx="9" cy="8" r="4"></circle><path d="M2 21a7 7 0 0 1 14 0"></path><path d="M16 4a4 4 0 0 1 0 8"></path><path d="M22 21a7 7 0 0 0-4-6.3"></path>', 22),
  award: sv('<circle cx="12" cy="9" r="6"></circle><path d="m8.5 14 -1.5 8 5-3 5 3-1.5-8"></path>', 22),
  car: sv('<path d="M5 17H3v-5l2-5h14l2 5v5h-2"></path><circle cx="7.5" cy="17" r="2"></circle><circle cx="16.5" cy="17" r="2"></circle><path d="M9.5 17h5"></path>', 22),
  build: sv('<path d="M3 21h18"></path><path d="M5 21V7l7-4 7 4v14"></path><path d="M9 21v-6h6v6"></path>', 22),
  checkC: sv('<circle cx="12" cy="12" r="10"></circle><path d="m8 12 3 3 5-6"></path>'),
  star: '<svg width="18" height="18" viewBox="0 0 24 24" fill="#E31119" aria-hidden="true"><path d="m12 2 3.1 6.3 6.9 1-5 4.9 1.2 6.8-6.2-3.2-6.2 3.2L7 14.1 2 9.3l6.9-1z"></path></svg>',
  starG: '<svg width="18" height="18" viewBox="0 0 24 24" fill="#D9D9D9" aria-hidden="true"><path d="m12 2 3.1 6.3 6.9 1-5 4.9 1.2 6.8-6.2-3.2-6.2 3.2L7 14.1 2 9.3l6.9-1z"></path></svg>',
};

// Google rating badge: G logo, "Google Rating", score and five stars (last one filled to the decimal)
const GLOGO = '<svg width="44" height="44" viewBox="0 0 48 48" aria-hidden="true"><path fill="#FFC107" d="M43.6 20.5H42V20H24v8h11.3C33.7 32.7 29.2 36 24 36c-6.6 0-12-5.4-12-12s5.4-12 12-12c3.1 0 5.8 1.2 7.9 3.1l5.7-5.7C34 6.1 29.3 4 24 4 13 4 4 13 4 24s9 20 20 20 20-9 20-20c0-1.3-.1-2.4-.4-3.5z"></path><path fill="#FF3D00" d="m6.3 14.7 6.6 4.8C14.7 15.1 19 12 24 12c3.1 0 5.8 1.2 7.9 3.1l5.7-5.7C34 6.1 29.3 4 24 4 16.3 4 9.7 8.3 6.3 14.7z"></path><path fill="#4CAF50" d="M24 44c5.2 0 9.9-2 13.4-5.2l-6.2-5.2A11.9 11.9 0 0 1 24 36c-5.2 0-9.6-3.3-11.3-8l-6.5 5C9.5 39.6 16.2 44 24 44z"></path><path fill="#1976D2" d="M43.6 20.5H42V20H24v8h11.3a12 12 0 0 1-4.1 5.6l6.2 5.2C37 39.2 44 34 44 24c0-1.3-.1-2.4-.4-3.5z"></path></svg>';
const STAR = (fill) => `<svg width="22" height="22" viewBox="0 0 24 24" aria-hidden="true"><path fill="${fill}" d="m12 1.8 3.1 6.6 7.2.9-5.3 5 1.4 7.1L12 17.9l-6.4 3.5L7 14.3l-5.3-5 7.2-.9z"></path></svg>`;
const gBadge = (label, score, full, part) => `<span style="display:inline-flex;align-items:center;gap:12px;text-align:left" role="img" aria-label="${label} ${score} / 5">${GLOGO}<span style="display:flex;flex-direction:column;gap:2px"><span style="font:400 16px/1.2 Google Sans Flex,system-ui,sans-serif;color:#222">${label}</span><span style="display:flex;align-items:center;gap:9px"><span style="font:400 21px/1 Google Sans Flex,system-ui,sans-serif;color:#E7711B">${score}</span><span style="display:flex;gap:3px">${STAR('#E7711B').repeat(full)}${part ? `<span style="position:relative;display:flex">${STAR('#DADADA')}<span style="position:absolute;left:0;top:0;width:${part}%;height:22px;overflow:hidden;display:block;white-space:nowrap">${STAR('#E7711B').replace('<svg ','<svg style="display:block;flex:none;max-width:none;width:22px;height:22px" ')}</span></span>` : ''}${STAR('#DADADA').repeat(Math.max(0, 5 - full - (part ? 1 : 0)))}</span></span></span></span>`;
// Small Google badge for dark sections
const gBadgeSm = (label, score, full, part) => { const st = (f) => `<svg width="14" height="14" viewBox="0 0 24 24" aria-hidden="true" style="display:block;flex:none"><path fill="${f}" d="m12 1.8 3.1 6.6 7.2.9-5.3 5 1.4 7.1L12 17.9l-6.4 3.5L7 14.3l-5.3-5 7.2-.9z"></path></svg>`; return `<span style="display:inline-flex;align-items:center;gap:10px;padding:8px 14px 8px 10px;border-radius:12px;background:#fff;text-align:left" role="img" aria-label="${label} ${score} / 5">${GLOGO.replace('width="44" height="44"', 'width="28" height="28"')}<span style="display:flex;flex-direction:column;gap:2px"><span style="font:500 12px/1.2 Google Sans Flex,system-ui,sans-serif;color:#444">${label}</span><span style="display:flex;align-items:center;gap:6px"><span style="font:600 15px/1 Google Sans Flex,system-ui,sans-serif;color:#E7711B">${score}</span><span style="display:flex;gap:2px">${st('#E7711B').repeat(full)}${part ? `<span style="position:relative;display:block;width:14px;height:14px">${st('#DADADA')}<span style="position:absolute;left:0;top:0;width:${part}%;height:14px;overflow:hidden;display:block">${st('#E7711B')}</span></span>` : ''}${st('#DADADA').repeat(Math.max(0, 5 - full - (part ? 1 : 0)))}</span></span></span></span>`; };
const stars = (n) => `<span style="display:inline-flex;gap:2px">${I.star.repeat(n)}${I.starG.repeat(5 - n)}</span>`;

const FONT = `<link rel="preconnect" href="https://fonts.googleapis.com"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin><link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Google+Sans+Flex:opsz,wght@6..144,300..800&amp;display=swap">`;
// Merged visual language: DriveX light cards + two-tone headings, Gozy dark split hero, bar buttons and divider grids. Skagen colours only.
const CSS = `
body{margin:0;background:#fff}
@property --p{syntax:'<number>';inherits:true;initial-value:1}
.vbox{--p:1;--t:clamp(0,calc((var(--p) - 0.45) * 4.5),1);position:relative;width:100%;min-height:clamp(640px,94vh,880px);display:flex;align-items:center;justify-content:center;overflow:hidden;color:#fff;background:#111;clip-path:inset(0 calc((1 - var(--p)) * max(16px,(100vw - 1240px) / 2 + 20px)) round calc((1 - var(--p)) * 20px));transition:--p .22s linear}
.vbox .vv{transform:translateY(calc((var(--p) - 0.5) * -6%)) scale(calc(1.22 - var(--p) * 0.22));transform-origin:50% 50%;will-change:transform}
.vsh{position:absolute;inset:0;background:linear-gradient(90deg,rgba(0,0,0,0.7) 0%,rgba(0,0,0,0.35) 45%,rgba(0,0,0,0) 72%),linear-gradient(0deg,rgba(0,0,0,0.82) 0%,rgba(0,0,0,0.45) 22%,rgba(0,0,0,0) 42%),linear-gradient(180deg,rgba(0,0,0,0.35) 0%,rgba(0,0,0,0) 22%);opacity:var(--t);pointer-events:none}
.vtx{position:absolute;inset:0;z-index:1;display:flex;flex-direction:column;justify-content:space-between;gap:32px;padding-top:clamp(40px,6vw,88px)!important;padding-bottom:clamp(28px,3.4vw,48px)!important;opacity:var(--t);transform:translateY(calc((1 - var(--t)) * 28px));pointer-events:none;text-shadow:0 1px 14px rgba(0,0,0,0.45)}.vtx a{pointer-events:auto}.vtop{display:flex;flex-direction:column;align-items:flex-start;gap:22px}.vst{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:clamp(12px,2vw,28px)}
.vbox[data-j]:not([data-x]) .vtx{pointer-events:none}.vbox[data-j]:not([data-x]) .vtx a{visibility:hidden}
.vbox .vc{z-index:2}
.vk{z-index:2;border-radius:50%;border:1px solid rgba(255,255,255,0.28);background:rgba(255,255,255,0.14);-webkit-backdrop-filter:blur(8px);backdrop-filter:blur(8px);display:flex;align-items:center;justify-content:center;cursor:pointer;padding:0;opacity:var(--t);transition:background .2s}.vk:hover{background:rgba(255,255,255,0.26)}.vbox[data-j]:not([data-x]) .vk{visibility:hidden}.vk:focus-visible{outline:3px solid #fff;outline-offset:3px}
.dk .vbox .st>div{background:transparent!important;border-color:rgba(255,255,255,0.32)!important}.dk .vbox .st span{color:#fff!important}.dk .vbox .st span+span{color:rgba(255,255,255,0.88)!important;font-size:14px!important}
@media (max-width:720px){.vtx{position:relative;inset:auto;width:100%;min-height:clamp(640px,94vh,880px)}.vst{grid-template-columns:repeat(2,minmax(0,1fr))!important;row-gap:20px!important}.vst>*{padding:0!important}}
@media (prefers-reduced-motion:reduce){.vbox{transition:none}.vbox .vv{transform:none}}
@media (max-width:560px){.hcta{grid-template-columns:1fr!important;justify-items:center}}
.tb,.btn{box-sizing:border-box!important;padding-top:2px!important}
.vbtn{opacity:0;transition:opacity .3s ease,transform .2s ease,background .2s ease}.vbtn.on,.vbtn:focus-visible{opacity:1}.vbtn:hover{opacity:1;background:rgba(255,255,255,0.24)!important;transform:translate(-50%,-50%) scale(1.06)!important}.vbtn:focus-visible{outline:3px solid #fff;outline-offset:3px}@media (hover:none){.vbtn{opacity:1}}
a{color:#E31119}a:hover{color:#B80D14}
.wrap{max-width:1240px;margin:0 auto;padding:0 clamp(16px,4vw,40px);box-sizing:border-box}
.wide{max-width:1440px;margin:0 auto;padding:0 clamp(8px,1vw,12px);box-sizing:border-box}
h1,h2,h3,h4{font-family:Google Sans Flex,system-ui,sans-serif;letter-spacing:-0.035em;color:inherit;margin:0;font-weight:500}
.btn{display:inline-flex;align-items:center;justify-content:center;gap:8px;height:44px;min-height:44px!important;padding:0 22px;border-radius:999px;font:500 16px/1.1 Google Sans Flex,system-ui,sans-serif;text-decoration:none;box-sizing:border-box;border:1px solid transparent;cursor:pointer}
.btn-red{background:#E31119;color:#fff;box-shadow:0 6px 16px rgba(227,17,25,0.22)}.btn-red:hover{background:#B80D14;color:#fff}
.btn-line{border-color:transparent;color:#000;background:#F2F2F2}.btn-line:hover{background:#E4E4E4;color:#000}
.btn-white{background:#fff;color:#000}.btn-white:hover{background:#F6F6F6;color:#000}
.btn-ghost{border-color:transparent;color:#fff;background:rgba(255,255,255,0.14)}.btn-ghost:hover{background:rgba(255,255,255,0.24);color:#fff}
.dk .btn-line{background:rgba(255,255,255,0.14);border-color:transparent;color:#fff}.dk .btn-line:hover{background:rgba(255,255,255,0.24)}
.bars{display:flex;flex-wrap:wrap;gap:8px}
.bars .btn{flex:1 1 auto;white-space:nowrap;gap:16px;justify-content:space-between;border-radius:6px;min-height:44px;padding:0 20px;font-size:16px;box-shadow:none}@media (max-width:400px){.bars .btn{white-space:normal;height:auto;padding:10px 18px;line-height:1.3;text-align:left}}
.pill{display:inline-flex;align-items:center;gap:8px;align-self:flex-start;padding:6px 12px;border-radius:999px;border:1px solid #E6E6E6;background:#fff;font:500 14px/1.2 Google Sans Flex,system-ui,sans-serif;color:#3D3D3D}
.pill i{width:6px;height:6px;border-radius:50%;background:#E31119;display:inline-block}
.pill-dk{border-color:#2B2B2B;background:#161616;color:#CFCFCF}
.ic{flex-shrink:0;width:36px;height:36px;border-radius:10px;background:#E31119;color:#fff;display:flex;align-items:center;justify-content:center}
.dcard{background:#fff;border:1px solid #EDEDED;border-radius:16px;box-shadow:0 1px 2px rgba(0,0,0,0.04),0 10px 30px rgba(0,0,0,0.04)}
.grid-dk{display:grid;gap:1px;background:#262626;border:1px solid #262626}.grid-dk>*{background:#0E0E0E}
.card{text-decoration:none;color:#000;display:flex;flex-direction:column}.card:hover{color:#000}.card:hover img{transform:scale(1.03)}
.card img{transition:transform .4s ease}
.lc:hover{background:#EAEAEA!important}.lcg>.lc:last-child:nth-child(odd){grid-column:1 / -1}
.dk .st>div{border-color:#2B2B2B!important;background:#161616}.dk .st span{color:#9A9A9A!important}.dk .st span+span{color:#fff!important}
@media (prefers-reduced-motion: reduce){.card img{transition:none}}
@media (max-width:640px){.lic{flex-direction:row!important;align-items:center;padding:8px!important;gap:14px!important}.lic .th{width:96px;flex-shrink:0;aspect-ratio:1 / 1!important}
.hs{display:grid!important;grid-auto-flow:column;grid-auto-columns:84%;grid-template-columns:none!important;overflow-x:auto;scroll-snap-type:x mandatory;padding-bottom:6px}.hs>*{scroll-snap-align:start}
.st{grid-template-columns:repeat(2,minmax(0,1fr))!important}.st>*{padding:16px!important}.pad-sm{padding:20px!important}.hero-img{min-height:300px!important}.hero-l{min-height:0!important;padding-top:40px!important}.lc{padding:16px!important}}
`;

// Motion layer: scroll reveals, hero intro, hover micro-interactions, menu entrances, scroll progress.
// Reveal state lives in data-m / data-mz attributes (never in the templates), so re-renders leave it alone.
// Only content below the first screen is hidden before it animates, so nothing visible ever flashes.
const MOTION_CSS = `
@media (max-width:1080px){.hero-l{min-height:0!important}}@media (max-width:389px){header .hlogo{font-size:12.5px!important;padding:0 9px!important}header .hin{padding-left:12px!important;padding-right:12px!important;gap:6px!important}header .lgb{min-width:38px!important;padding:0 8px!important}}@media (max-width:349px){header .hlogo{font-size:11px!important;padding:0 8px!important}}header{transition:transform .45s cubic-bezier(.22,1,.36,1),box-shadow .3s ease;will-change:transform}
header[data-hid="1"]{transform:translateY(-100%)}
header[data-sc="1"]{box-shadow:0 6px 24px rgba(0,0,0,0.06)}
@media (prefers-reduced-motion:reduce){header{transition:none}}

:root{--me:cubic-bezier(.16,1,.3,1)}
@media (prefers-reduced-motion:no-preference){html{scroll-behavior:smooth}}
#skm-prog{position:fixed;left:0;top:0;width:100%;height:3px;background:#E31119;transform-origin:0 50%;transform:scaleX(0);z-index:1000;pointer-events:none}
[data-m="0"]{opacity:0;translate:0 28px}
[data-m="1"]{opacity:1;translate:0 0;transition:opacity .9s var(--me),translate 1.1s var(--me),filter 1s var(--me)}
h2[data-m="0"],h3[data-m="0"]{filter:blur(8px)}
[data-m="1"][data-md="1"]{transition-delay:.08s}[data-m="1"][data-md="2"]{transition-delay:.16s}[data-m="1"][data-md="3"]{transition-delay:.24s}[data-m="1"][data-md="4"]{transition-delay:.32s}[data-m="1"][data-md="5"]{transition-delay:.4s}[data-m="1"][data-md="6"]{transition-delay:.48s}
img[data-mz="0"]{scale:1.14}
img[data-mz="1"]{scale:1;transition:scale 1.8s var(--me)}
@keyframes mUp{from{opacity:0;translate:0 26px}}
@keyframes mUpBlur{from{opacity:0;translate:0 30px;filter:blur(10px)}}
@keyframes mFade{from{opacity:0;translate:0 -6px}}
@keyframes mDrop{from{opacity:0;transform:translateY(-10px)}}
@keyframes mClip{from{clip-path:inset(0 0 100% 0 round 6px)}to{clip-path:inset(0 0 0 0 round 6px)}}
@keyframes mZoom{from{scale:1.18}}
@keyframes mPing{0%{transform:scale(1);opacity:.55}70%,100%{transform:scale(3.2);opacity:0}}
@keyframes mRing{0%,100%{transform:rotate(0)}20%{transform:rotate(-14deg)}40%{transform:rotate(12deg)}60%{transform:rotate(-8deg)}80%{transform:rotate(5deg)}}
.hero-l>*{animation:mUp .9s var(--me) both}
.hero-l>h1{animation-name:mUpBlur;animation-duration:1.1s}
.hero-l>:nth-child(2){animation-delay:.08s}.hero-l>:nth-child(3){animation-delay:.18s}.hero-l>:nth-child(4){animation-delay:.28s}.hero-l>:nth-child(5){animation-delay:.36s}.hero-l>:nth-child(6){animation-delay:.44s}
.hero-img{animation:mClip 1.3s var(--me) .1s both}.hero-img img{animation:mZoom 2s var(--me) .1s both}
.vtop>*{animation:mUp 1s var(--me) both}.vtop>:nth-child(2){animation-delay:.1s}.vtop>:nth-child(3){animation-delay:.2s}.vtop>:nth-child(4){animation-delay:.3s}
.vtop h1{animation-name:mUpBlur;animation-duration:1.2s}
.pill i{position:relative}
.pill i::after{content:'';position:absolute;inset:0;border-radius:50%;background:#E31119;animation:mPing 2.6s var(--me) infinite}
.btn,.hbk{transition:background-color .3s var(--me),color .3s var(--me),box-shadow .4s var(--me),transform .4s var(--me)}
.btn svg,.tb svg{transition:transform .4s var(--me)}
.btn-red,.hbk{position:relative;overflow:hidden;isolation:isolate}
.btn-red::after,.hbk::after{content:'';position:absolute;inset:0;z-index:-1;background:linear-gradient(110deg,transparent 30%,rgba(255,255,255,0.28) 50%,transparent 70%);transform:translateX(-120%);transition:transform .9s var(--me);pointer-events:none}
header nav .nl{position:relative}
header nav .nl::after{content:'';position:absolute;left:14px;right:14px;bottom:9px;height:2px;border-radius:2px;background:#E31119;transform:scaleX(0);transform-origin:100% 50%;transition:transform .45s var(--me)}
a.card,a.dcard,.lc{transition:transform .5s var(--me),box-shadow .5s var(--me),background-color .3s ease}
.card img,.mi-img img{transition:transform .9s var(--me)!important}
footer h3~a{transition:color .3s var(--me),translate .4s var(--me)}
.rvg .rnav{transition:background .2s ease,transform .35s var(--me)}
.mega{animation:mDrop .45s var(--me) both}
.mega .mi{animation:mUp .6s var(--me) both}.mega .mi:nth-child(2){animation-delay:.05s}.mega .mi:nth-child(3){animation-delay:.1s}.mega .mi:nth-child(4){animation-delay:.15s}.mega .mi:nth-child(5){animation-delay:.2s}
.mnav{animation:mDrop .4s var(--me) both}.mnav>*{animation:mUp .5s var(--me) both}
.mnav>:nth-child(2){animation-delay:.03s}.mnav>:nth-child(3){animation-delay:.06s}.mnav>:nth-child(4){animation-delay:.09s}.mnav>:nth-child(5){animation-delay:.12s}.mnav>:nth-child(6){animation-delay:.15s}.mnav>:nth-child(n+7){animation-delay:.18s}
.dcard>button+p{animation:mFade .45s var(--me) both}
.dcard>button>span:last-child{transition:transform .4s var(--me)}.dcard>button[aria-expanded="true"]>span:last-child{transform:rotate(180deg)}
@media (hover:hover){
.btn:hover,.hbk:hover{transform:translateY(-2px)}
.btn:active,.hbk:active{transform:translateY(0) scale(.97);transition-duration:.12s}
.btn:hover svg,a.tb:hover>svg:last-child{transform:translateX(3px)}
.btn-red:hover,.hbk:hover{box-shadow:0 12px 26px rgba(227,17,25,0.34)!important}
.btn-red:hover::after,.hbk:hover::after{transform:translateX(120%)}
a[href^="tel"]:hover svg{animation:mRing .6s ease;transform:none!important}
header nav .nl:hover::after{transform:scaleX(1);transform-origin:0 50%}
a.card:hover,a.dcard:hover{transform:translateY(-4px)}
a.dcard:hover{box-shadow:0 2px 4px rgba(0,0,0,0.04),0 24px 48px rgba(0,0,0,0.10)}
.card:hover img{transform:scale(1.05)}
.mi:hover .mi-img img{transform:scale(1.06)}
footer h3~a:hover{color:#fff!important;translate:4px 0}
.rvg .rnav:hover{transform:scale(1.08)}.rvg .rnav:active{transform:scale(.94)}
}
@media (prefers-reduced-motion:reduce){
[data-m],[data-mz]{opacity:1!important;translate:none!important;scale:none!important;filter:none!important;transition:none!important}
.hero-l>*,.hero-img,.hero-img img,.vtop>*,.mega,.mega .mi,.mnav,.mnav>*,.pill i::after,.dcard>button+p,a[href^="tel"] svg{animation:none!important}
.btn,.hbk,.btn svg,.tb svg,a.card,a.dcard,.lc,.card img,.mi-img img,footer h3~a{transition:none!important}
.btn:hover,.hbk:hover,a.card:hover,a.dcard:hover,.btn:hover svg,a.tb:hover>svg:last-child{transform:none!important}
.btn-red::after,.hbk::after,#skm-prog{display:none}
}
`;

function motion() {
  var w = window, d = document;
  if (!d.body) return;
  var rm = !!(w.matchMedia && w.matchMedia('(prefers-reduced-motion: reduce)').matches);
  if (!rm && !d.getElementById('skm-prog')) {
    var bar = d.createElement('div'); bar.id = 'skm-prog'; bar.setAttribute('aria-hidden', 'true'); d.body.appendChild(bar);
    var tick = false;
    var upd = function () { tick = false; var h = d.documentElement.scrollHeight - w.innerHeight; bar.style.transform = 'scaleX(' + (h > 0 ? Math.min(1, Math.max(0, w.scrollY / h)) : 0) + ')'; };
    w.addEventListener('scroll', function () { if (!tick) { tick = true; w.requestAnimationFrame(upd); } }, { passive: true });
    upd();
  }
  var hd = d.querySelector('header');
  if (hd && !hd.__skh) {
    hd.__skh = true; var ly = w.scrollY, ht = false;
    var hup = function () {
      ht = false; var y = Math.max(0, w.scrollY), h = hd.offsetHeight || 80;
      var open = hd.querySelector('.mega, .mnav');
      if (open && open.offsetHeight > 0) { hd.setAttribute('data-hid', '0'); ly = y; return; }
      if (y > ly + 6 && y > h + 40) hd.setAttribute('data-hid', '1');
      else if (y < ly - 6 || y <= h) hd.setAttribute('data-hid', '0');
      hd.setAttribute('data-sc', y > 8 ? '1' : '0');
      if (Math.abs(y - ly) > 6) ly = y;
    };
    w.addEventListener('scroll', function () { if (!ht) { ht = true; w.requestAnimationFrame(hup); } }, { passive: true });
    hup();
  }
  if (rm || !w.IntersectionObserver || w.__skm) return;
  var vh = w.innerHeight || 800;
  var done = function (el, attr, ms) { setTimeout(function () { el.removeAttribute(attr); el.removeAttribute('data-md'); }, ms); };
  var io = new IntersectionObserver(function (es) {
    es.forEach(function (e) {
      if (!e.isIntersecting) return;
      var el = e.target; io.unobserve(el);
      if (el.hasAttribute('data-mz')) { el.setAttribute('data-mz', '1'); done(el, 'data-mz', 2000); return; }
      el.setAttribute('data-m', '1'); done(el, 'data-m', 1300 + (+(el.getAttribute('data-md') || 0)) * 80);
    });
  }, { rootMargin: '0px 0px -8% 0px', threshold: 0 });
  var fixedUp = function (el) { for (var n = el; n && n !== d.body; n = n.parentElement) { var ps = getComputedStyle(n).position; if (ps === 'fixed' || ps === 'sticky') return true; } return false; };
  var below = function (el) { var r = el.getBoundingClientRect(); return r.height > 0 && r.width > 0 && r.top > vh * 0.9; };
  var ok = function (el) {
    if (!el || el.nodeType !== 1 || el.hasAttribute('data-m')) return false;
    if (/^(STYLE|SCRIPT|BR)$/.test(el.tagName)) return false;
    var p = el.parentElement;
    if (p && p.closest('[data-m],.vbox,.rvg,header')) return false;
    if (el.querySelector('[data-m]')) return false;
    return below(el) && !fixedUp(el);
  };
  var arm = function (el, i) { if (!ok(el)) return; el.setAttribute('data-m', '0'); if (i) el.setAttribute('data-md', String(Math.min(i, 6))); io.observe(el); };
  var all = function (sel) { return Array.prototype.slice.call(d.querySelectorAll(sel)); };
  var scan = function () {
    vh = w.innerHeight || vh;
    // 1. Section headings: pill, heading, lead and button stagger in
    all('main h2').forEach(function (h) { var c = h.parentElement; if (!c || c.tagName === 'SECTION') { arm(h, 0); return; } Array.prototype.forEach.call(c.children, function (k, i) { arm(k, i); }); });
    // 2. Grids of items, innermost first, staggered by column
    all('main *, footer *').filter(function (g) { return g.children.length > 1 && getComputedStyle(g).display === 'grid'; }).reverse().forEach(function (g) {
      var host = g.closest('section,footer'); if (host && g.getBoundingClientRect().width < host.getBoundingClientRect().width * 0.6) return;
      var cols = (getComputedStyle(g).gridTemplateColumns || '').split(' ').filter(Boolean).length || 1;
      Array.prototype.forEach.call(g.children, function (k, i) { if (k.querySelector('h2')) return; arm(k, (i % Math.max(cols, 1)) + Math.floor(i / Math.max(cols, 1)) % 2); });
    });
    // 3. Remaining top-level blocks and the review slider as a whole
    all('main .rvg, main section .wrap>*, main section .wide>*').forEach(function (b) { arm(b, 0); });
    // 4. Large photos settle from a slight zoom
    all('main img').forEach(function (im) {
      if (im.hasAttribute('data-mz') || im.closest('.vbox,.hero-img')) return;
      var p = im.parentElement; if (!p || getComputedStyle(p).overflow !== 'hidden') return;
      if (im.getBoundingClientRect().width < 240 || !below(im)) return;
      im.setAttribute('data-mz', '0'); io.observe(im);
    });
  };
  // At the very bottom of the page, show whatever is on screen (the last row can never pass the reveal line)
  var endCheck = function () {
    if (w.scrollY + w.innerHeight < d.documentElement.scrollHeight - 4) return;
    all('[data-m="0"],[data-mz="0"]').forEach(function (el) { var r = el.getBoundingClientRect(); if (r.top < w.innerHeight && r.bottom > 0) { io.unobserve(el); if (el.hasAttribute('data-mz')) { el.setAttribute('data-mz', '1'); done(el, 'data-mz', 2000); } else { el.setAttribute('data-m', '1'); done(el, 'data-m', 1300 + (+(el.getAttribute('data-md') || 0)) * 80); } } });
  };
  w.addEventListener('scroll', endCheck, { passive: true });
  w.__skm = { scan: scan };
  scan();
  w.requestAnimationFrame(scan);
  setTimeout(scan, 400);
}

const pill = (eb, dark = false) => `<span class="pill${dark ? ' pill-dk' : ''}"><i></i>${eb}</span>`;

// Section header: small outlined pill, large medium-weight heading, optional red second line (DriveX), muted lead
const head = (eb, h, lead, center = false, dark = false, hb = '') => `<div style="display:flex;flex-direction:column;gap:16px;${center ? 'align-items:center;text-align:center;' : ''}max-width:760px${center ? ';margin:0 auto' : ''}">
${center ? pill(eb, dark).replace('class="pill', 'style="align-self:center" class="pill') : pill(eb, dark)}
<h2 style="font-size:clamp(32px,4vw,54px);line-height:1.04;color:${dark ? '#fff' : '#000'}">${h}${hb ? `<br><span style="color:#E31119">${hb}</span>` : ''}</h2>
${lead ? `<p style="margin:0;font-size:17px;line-height:1.6;color:${dark ? '#A3A3A3' : '#6B6B6B'};max-width:620px">${lead}</p>` : ''}
</div>`;

// Inner page hero (Gozy split): dark, text sits at the bottom left, tall photo right, buttons become full-width bars
const hero = (img, alt, eb, h1, lead, btns, chips = '') => `<section class="dk" style="background:#0E0E0E;color:#fff;padding:10px 0">
<div class="wide" style="display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,520px),1fr));gap:10px">
<div class="hero-l" style="display:flex;flex-direction:column;justify-content:flex-end;gap:22px;padding:clamp(28px,4vw,56px) clamp(16px,3vw,48px) clamp(20px,2vw,28px);min-height:min(620px,80vh);box-sizing:border-box">
${pill(eb, true)}
<h1 style="font-size:clamp(40px,5.2vw,76px);line-height:1.0;color:#fff;max-width:680px">${h1}</h1>
<p style="margin:0;font-size:clamp(17px,1.4vw,18px);line-height:1.6;color:#A3A3A3;max-width:540px">${lead}</p>
${chips}
<div class="bars">${btns}</div>
</div>
<div class="hero-img" style="position:relative;border-radius:6px;overflow:hidden;min-height:min(620px,80vh);background:#161616"><img src="${img}" alt="${alt}" style="position:absolute;inset:0;width:100%;height:100%;object-fit:cover;display:block"></div>
</div>
</section>`;

// Fact chips row
const facts = (list) => `<div class="st" style="display:grid;grid-template-columns:repeat(auto-fit,minmax(150px,1fr));gap:8px;max-width:600px">${list.map(([k, v]) => `<div style="border:1px solid #E6E6E6;border-radius:12px;padding:14px 16px;display:flex;flex-direction:column;gap:4px"><span style="font-size:14px;color:#6B6B6B">${k}</span><span style="font-family:Google Sans Flex,system-ui,sans-serif;font-weight:500;font-size:19px;color:#000">${v}</span></div>`).join('')}</div>`;

// FAQ (DriveX split): heading and ask button left, outlined cards with red plus right
const faqBlock = (eb, h) => `<section style="padding:clamp(56px,8vw,112px) 0;background:#fff">
<div class="wrap" style="display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,360px),1fr));gap:40px;align-items:start">
<div style="display:flex;flex-direction:column;gap:24px">${head(eb, h, '')}<a class="btn btn-red" href="Kontakt.dc.html" style="align-self:flex-start">{{t.askQ}}</a></div>
<div style="display:flex;flex-direction:column;gap:10px">
<sc-for list="{{faq}}" as="f" hint-placeholder-count="4">
<div class="dcard" style="overflow:hidden">
<button onClick="{{f.toggle}}" aria-expanded="{{f.open}}" style="width:100%;min-height:64px;display:flex;align-items:center;justify-content:space-between;gap:16px;padding:18px 22px;border:0;background:#fff;cursor:pointer;text-align:left;font:500 16px/1.4 Google Sans Flex,system-ui,sans-serif;color:#000"><span>{{f.q}}</span><span aria-hidden="true" style="flex-shrink:0;width:28px;height:28px;display:flex;align-items:center;justify-content:center;font-size:22px;font-weight:400;color:#E31119">{{f.sign}}</span></button>
<sc-if value="{{f.open}}" hint-placeholder-val="{{false}}"><p style="margin:0;padding:0 22px 22px;font-size:16px;line-height:1.65;color:#6B6B6B">{{f.a}}</p></sc-if>
</div>
</sc-for>
</div>
</div>
</section>`;
const FAQ_JS = `const faq=(t.faq||[]).map((f,i)=>{const o=(s.open===undefined?0:s.open)===i;return Object.assign({},f,{open:o,sign:o?'\\u2212':'+',toggle:()=>this.setState({open:o?-1:i})});});`;

// Closing CTA (Gozy image panel): full-bleed dark photo, centred pill, heading and small red button
const ctaBand = (img, alt, h, p, btns) => `<section class="dk" style="background:#0E0E0E;padding:10px 0">
<div class="wide"><div style="position:relative;border-radius:6px;overflow:hidden;background:#000;min-height:440px;display:flex;align-items:center;justify-content:center;text-align:center">
<img src="${img}" alt="${alt}" style="position:absolute;inset:0;width:100%;height:100%;object-fit:cover;opacity:0.5">
<div style="position:relative;padding:clamp(28px,5vw,64px) 20px;display:flex;flex-direction:column;align-items:center;gap:18px;max-width:640px;color:#fff">
<h2 style="font-size:clamp(32px,4.2vw,56px);line-height:1.04;color:#fff">${h}</h2>
<p style="margin:0;font-size:17px;line-height:1.6;color:#E6E6E6">${p}</p>
<div style="display:flex;flex-wrap:wrap;gap:10px;justify-content:center">${btns}</div>
</div></div></div>
</section>`;

function page({ title, active, body, no, en, ex = 'const ex={};', h, w = 1440, mount = '' }) {
  return `<!doctype html>
<html lang="nb">
<head>
<meta charset="utf-8">
<title>${title}</title>
<script src="./support.js"></script>
</head>
<body>
<x-dc>
<helmet>
${FONT}
<style>${CSS}${MOTION_CSS}</style>
</helmet>
<div style="font-family:Google Sans Flex,system-ui,sans-serif;color:#000;background:#fff;min-width:0;overflow-x:hidden;overflow-x:clip">
<dc-import name="Header" lang="{{lang}}" on-lang="{{setLang}}" active="${active}" hint-size="100%,80px"></dc-import>
<main>
${body}
</main>
<dc-import name="Footer" lang="{{lang}}" hint-size="100%,620px"></dc-import>
</div>
</x-dc>
<script type="text/x-dc" data-dc-script data-props='{"$preview":{"width":${w},"height":${h}}}'>
class Component extends DCLogic {
  componentDidMount() {
    try { const l = window.localStorage.getItem('skagen-lang'); if (l === 'en' || l === 'no') this.setState({ lang: l }); } catch (e) {}
    try { (${motion.toString()})(); } catch (e) {}
    ${mount}
  }
  dict() { return ${JSON.stringify({ no, en })}; }
  renderVals() {
    const s = this.state || {};
    const lang = s.lang || 'no';
    const t = Object.assign({ askQ: lang === 'en' ? 'Ask a question' : 'Still et spørsmål' }, this.dict()[lang]);
    const setLang = (l) => { try { window.localStorage.setItem('skagen-lang', l); } catch (e) {} this.setState({ lang: l }); };
    ${ex}
    return Object.assign({ t, lang, setLang }, ex);
  }
}
</script>
</body>
</html>
`;
}

module.exports = { B, I, gBadge, gBadgeSm, stars, FONT, CSS, pill, head, hero, facts, faqBlock, FAQ_JS, ctaBand, page };
