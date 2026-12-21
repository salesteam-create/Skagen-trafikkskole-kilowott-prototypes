const { B, I, FONT } = require('./lib');

const C = 'max-width:1240px;margin:0 auto;padding:0 clamp(16px,4vw,40px);box-sizing:border-box';
const logo = (size, pad) => `<a href="Main.dc.html" aria-label="Skagen Trafikkskole" class="hlogo" style="display:inline-flex;align-items:center;text-decoration:none;background:#E31119;color:#fff;border-radius:10px;padding:${pad};font-family:Google Sans Flex,system-ui,sans-serif;font-size:${size}px;letter-spacing:0.01em;flex-shrink:0;min-height:44px;box-sizing:border-box"><span style="font-weight:500">SKAGEN</span><span style="font-weight:800">TRAFIKKSKOLE</span></a>`;
const langToggle = `<div role="group" aria-label="{{langLabel}}" class="lsw" style="display:inline-flex;align-items:center;gap:2px;flex-shrink:0;height:44px;padding:4px;border-radius:999px;background:#F2F2F2;box-sizing:border-box;font:600 14px Google Sans Flex,system-ui,sans-serif">
<button class="tb" onClick="{{setNo}}" aria-pressed="{{isNo}}" lang="nb" class="lgb" style="min-width:44px;height:36px;padding:0 12px;border:0;border-radius:999px;background:{{noBg}};color:{{noFg}};font:inherit;letter-spacing:0.02em;cursor:pointer;transition:background .2s,color .2s">NO</button>
<button class="tb" onClick="{{setEn}}" aria-pressed="{{isEn}}" lang="en" class="lgb" style="min-width:44px;height:36px;padding:0 12px;border:0;border-radius:999px;background:{{enBg}};color:{{enFg}};font:inherit;letter-spacing:0.02em;cursor:pointer;transition:background .2s,color .2s">EN</button>
</div>`;

const LIC = {
  no: [
    { name: 'Bil, klasse B', meta: 'Øvelseskjøring fra 16 år', price: 'Fra 985 kr per time', desc: 'Manuell eller automat, i ditt tempo.', href: 'Bil.dc.html', img: B('h_b'), alt: 'Hvit opplæringsbil fra Skagen Trafikkskole' },
    { name: 'Trafikalt grunnkurs', meta: 'Fra 15 år', price: 'Fra 1 950 kr', desc: 'Første steg: teori og førstehjelp.', href: 'Grunnkurs.dc.html', img: B('h_tg'), alt: 'Elev som studerer teori på laptop' },
    { name: 'Mopedbil, AM147', meta: 'Fra 16 år', price: 'Pakke 14 200 kr', desc: 'En trygg start på egne hjul.', href: 'Mopedbil.dc.html', img: B('h_am'), alt: 'Mopedbil fra Skagen Trafikkskole' },
    { name: 'Motorsykkel', meta: 'A1 fra 16, A2 fra 18 år', price: 'A2 fra 23 990 kr', desc: 'Klasse A1, A2 og A.', href: 'Motorsykkel.dc.html', img: B('h_mc'), alt: 'Opplæringsmotorsykkel' },
    { name: 'Bil og henger', meta: 'BE og B96', price: 'Fra 6 500 kr', desc: 'Tilhenger eller campingvogn.', href: 'Henger.dc.html', img: B('h_be'), alt: 'Bil som trekker campingvogn' },
  ],
  en: [
    { name: 'Car, class B', meta: 'Practice driving from 16', price: 'From 985 kr per lesson', desc: 'Manual or automatic, at your pace.', href: 'Bil.dc.html', img: B('h_b'), alt: 'White Skagen Trafikkskole training car' },
    { name: 'Basic traffic course', meta: 'From 15', price: 'From 1,950 kr', desc: 'The first step: theory and first aid.', href: 'Grunnkurs.dc.html', img: B('h_tg'), alt: 'Student studying theory on a laptop' },
    { name: 'Moped car, AM147', meta: 'From 16', price: 'Package 14,200 kr', desc: 'A safe start on your own wheels.', href: 'Mopedbil.dc.html', img: B('h_am'), alt: 'Skagen Trafikkskole moped car' },
    { name: 'Motorcycle', meta: 'A1 from 16, A2 from 18', price: 'A2 from 23,990 kr', desc: 'Class A1, A2 and A.', href: 'Motorsykkel.dc.html', img: B('h_mc'), alt: 'Training motorcycle' },
    { name: 'Car and trailer', meta: 'BE and B96', price: 'From 6,500 kr', desc: 'Towing a trailer or caravan.', href: 'Henger.dc.html', img: B('h_be'), alt: 'Car towing a caravan' },
  ],
};
const NAV = {
  no: [['priser', 'Priser', 'Priser.dc.html'], ['kurs', 'Kurs og datoer', 'Kurs.dc.html'], ['foreldre', 'For foreldre', 'Foreldre.dc.html'], ['om', 'Om oss', 'Om.dc.html'], ['kontakt', 'Kontakt', 'Kontakt.dc.html']],
  en: [['priser', 'Prices', 'Priser.dc.html'], ['kurs', 'Courses', 'Kurs.dc.html'], ['foreldre', 'For parents', 'Foreldre.dc.html'], ['om', 'About us', 'Om.dc.html'], ['kontakt', 'Contact', 'Kontakt.dc.html']],
};
const HT = {
  no: { lic: 'Førerkort', book: 'Bestill time', student: 'Elevside (TABS)', gift: 'Gavekort', road: 'Veien til lappen', langLabel: 'Velg språk', menuOpen: 'Åpne meny', menuClose: 'Lukk meny', allSub: 'Sammenlign pakker og timer', licHead: 'Velg førerkort', all: 'Se alle priser', helpH: 'Usikker på hva du trenger?', helpP: 'Ring oss, så hjelper vi deg å velge.', quick: 'Snarveier', more: 'Les mer' },
  en: { lic: 'Licences', book: 'Book a lesson', student: 'Student login (TABS)', gift: 'Gift card', road: 'Road to your licence', langLabel: 'Choose language', menuOpen: 'Open menu', menuClose: 'Close menu', allSub: 'Compare packages and lessons', licHead: 'Choose your licence', all: 'See all prices', helpH: 'Not sure what you need?', helpP: 'Call us and we will help you choose.', quick: 'Shortcuts', more: 'Read more' },
};
const chev = '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" style="transform:{{chevRot}};transition:transform .2s"><path d="m6 9 6 6 6-6"></path></svg>';
const phoneRow = (city, num, tel) => `<a class="tb" href="tel:${tel}" style="display:flex;align-items:center;justify-content:space-between;gap:10px;height:44px;min-height:44px;padding:0 14px;border-radius:10px;background:#1A1A1A;color:#fff;text-decoration:none;font-size:16px"><span style="color:#A3A3A3">${city}</span><span style="display:inline-flex;align-items:center;gap:8px;font-weight:600">${I.phone}${num}</span></a>`;

const header = `<!doctype html>
<html lang="nb">
<head>
<meta charset="utf-8">
<title>Header</title>
<script src="./support.js"></script>
</head>
<body>
<x-dc>
<helmet>
${FONT}
<style>body{margin:0}.lsw button[aria-pressed="false"]:hover{color:#111!important;background:#E6E6E6!important}.lsw button:focus-visible{outline:2px solid #E31119;outline-offset:2px}.nl:hover{color:#E31119!important}.mi:hover .mi-img img{transform:scale(1.04)}.mi-img img{transition:transform .35s ease}.mi-ar{transition:background .2s ease,color .2s ease}.mi:hover .mi-ar{background:#E31119;color:#fff!important}.mi:focus-visible{outline:3px solid #E31119;outline-offset:3px}@media (prefers-reduced-motion: reduce){.mi-img img{transition:none}}</style>
</helmet>
<header onMouseLeave="{{licLeave}}" style="font-family:Google Sans Flex,system-ui,sans-serif;background:#fff;position:sticky;top:0;z-index:30;border-bottom:1px solid #EDEDED;color:#111">
<div class="hin" style="${C};height:80px;display:flex;align-items:center;gap:12px">
${logo(15, '9px 12px')}
<sc-if value="{{wide}}" hint-placeholder-val="{{true}}">
<nav aria-label="Hovedmeny" style="display:flex;align-items:center;gap:4px;margin:0 auto">
<button class="tb" onClick="{{toggleLic}}" onMouseEnter="{{licEnter}}" aria-expanded="{{lic}}" aria-haspopup="true" style="display:inline-flex;align-items:center;gap:6px;min-height:44px;padding:0 14px;border:0;border-radius:999px;white-space:nowrap;background:{{licBg}};color:{{licFg}};font:500 15px Google Sans Flex,system-ui,sans-serif;cursor:pointer">{{licLabel}}${chev}</button>
<sc-for list="{{links}}" as="l" hint-placeholder-count="5"><a class="tb nl" onMouseEnter="{{licLeave}}" href="{{l.href}}" style="display:inline-flex;align-items:center;min-height:44px;padding:0 14px;text-decoration:none;font-weight:500;font-size:15px;white-space:nowrap;color:{{l.color}}">{{l.label}}</a></sc-for>
</nav>
${langToggle}
<a class="tb hbk" href="Bestill.dc.html" style="display:inline-flex;align-items:center;gap:8px;height:44px;min-height:44px;padding:0 20px;border-radius:999px;background:#E31119;color:#fff;text-decoration:none;font-weight:500;font-size:16px;flex-shrink:0;box-shadow:0 6px 16px rgba(227,17,25,0.25)">{{book}}${I.arrow}</a>
</sc-if>
<sc-if value="{{narrow}}" hint-placeholder-val="{{false}}">
<div style="margin-left:auto;display:flex;align-items:center;gap:4px">
${langToggle.replace(/min-width:44px;height:36px;padding:0 12px/g, 'min-width:38px;height:36px;padding:0 8px')}
<button onClick="{{toggleMenu}}" aria-expanded="{{menu}}" aria-label="{{menuLabel}}" style="width:44px;height:44px;flex-shrink:0;border-radius:12px;border:0;background:#F2F2F2;color:#111;display:flex;align-items:center;justify-content:center;cursor:pointer"><sc-if value="{{menu}}" hint-placeholder-val="{{false}}"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="M18 6 6 18M6 6l12 12"></path></svg></sc-if><sc-if value="{{menuClosed}}" hint-placeholder-val="{{true}}"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="M4 7h16M4 12h16M4 17h16"></path></svg></sc-if></button>
</div>
</sc-if>
</div>

<sc-if value="{{lic}}" hint-placeholder-val="{{false}}">
<div class="mega" style="position:absolute;left:0;right:0;top:80px;background:#fff;border-top:1px solid #EDEDED;border-bottom:1px solid #EDEDED;box-shadow:0 30px 60px rgba(0,0,0,0.10)">
<div style="${C};padding-top:28px;padding-bottom:28px;display:grid;grid-template-columns:minmax(0,1fr) 300px;gap:24px;align-items:stretch">
<div style="display:flex;flex-direction:column;gap:14px">
<div style="display:flex;justify-content:space-between;align-items:center;gap:12px"><span style="font-size:14px;font-weight:600;color:#6B6B6B">{{licHead}}</span><a class="tb nl" href="Priser.dc.html" style="display:inline-flex;align-items:center;gap:6px;min-height:44px;color:#111;text-decoration:none;font-size:14px;font-weight:500">{{all}}${I.arrow}</a></div>
<div class="mgrid" style="display:grid;grid-template-columns:1.35fr 1fr 1fr;grid-template-rows:repeat(2,minmax(170px,1fr));gap:12px;flex:1">
<sc-for list="{{licFeat}}" as="x" hint-placeholder-count="1"><a class="mi" href="{{x.href}}" style="position:relative;grid-row:1 / span 2;display:block;border-radius:18px;overflow:hidden;text-decoration:none;color:#fff;background:#1A1A1A">
<span class="mi-img" style="position:absolute;inset:0;display:block"><img src="{{x.img}}" alt="{{x.alt}}" style="width:100%;height:100%;object-fit:cover;display:block"></span>
<span aria-hidden="true" style="position:absolute;inset:0;background:linear-gradient(180deg,rgba(0,0,0,0) 30%,rgba(0,0,0,0.86) 100%)"></span><span style="position:absolute;left:12px;top:12px;display:inline-flex;align-items:center;gap:6px;height:28px;padding:0 10px;border-radius:999px;background:rgba(255,255,255,0.92);color:#111;font-size:14px;font-weight:500"><span aria-hidden="true" style="width:7px;height:7px;border-radius:2px;background:#E31119"></span>{{x.meta}}</span>
<span style="position:absolute;left:20px;right:20px;bottom:20px;display:flex;align-items:flex-end;justify-content:space-between;gap:16px"><span style="display:flex;flex-direction:column;gap:6px;min-width:0"><span style="font-weight:600;font-size:24px;line-height:1.15;letter-spacing:-0.02em">{{x.name}}</span><span style="font-size:16px;line-height:1.45;color:rgba(255,255,255,0.88)">{{x.desc}}</span><span style="font-size:16px;font-weight:600;color:#fff">{{x.price}}</span></span><span class="mi-ar" aria-hidden="true" style="width:36px;height:36px;border-radius:50%;background:#fff;color:#E31119;display:flex;align-items:center;justify-content:center;flex-shrink:0">${I.arrow}</span></span>
</a></sc-for>
<sc-for list="{{licRest}}" as="x" hint-placeholder-count="4"><a class="mi" href="{{x.href}}" style="position:relative;display:block;border-radius:18px;overflow:hidden;text-decoration:none;color:#fff;background:#1A1A1A">
<span class="mi-img" style="position:absolute;inset:0;display:block"><img src="{{x.img}}" alt="{{x.alt}}" style="width:100%;height:100%;object-fit:cover;display:block"></span>
<span aria-hidden="true" style="position:absolute;inset:0;background:linear-gradient(180deg,rgba(0,0,0,0) 40%,rgba(0,0,0,0.75) 100%)"></span><span style="position:absolute;left:12px;top:12px;display:inline-flex;align-items:center;gap:6px;height:28px;padding:0 10px;border-radius:999px;background:rgba(255,255,255,0.92);color:#111;font-size:14px;font-weight:500"><span aria-hidden="true" style="width:7px;height:7px;border-radius:2px;background:#E31119"></span>{{x.meta}}</span>
<span style="position:absolute;left:16px;right:16px;bottom:16px;display:flex;align-items:flex-end;justify-content:space-between;gap:10px"><span style="display:flex;flex-direction:column;gap:2px;min-width:0"><span style="font-weight:600;font-size:17px;line-height:1.25">{{x.name}}</span><span style="font-size:14px;color:rgba(255,255,255,0.85)">{{x.price}}</span></span><span class="mi-ar" aria-hidden="true" style="width:32px;height:32px;border-radius:50%;background:#fff;color:#E31119;display:flex;align-items:center;justify-content:center;flex-shrink:0">${I.arrow}</span></span>
</a></sc-for>
</div>
</div>
<div style="border-radius:16px;background:#0E0E0E;color:#fff;padding:22px;display:flex;flex-direction:column;gap:12px">
<span style="font-family:Google Sans Flex,system-ui,sans-serif;font-weight:500;letter-spacing:-0.02em;font-size:20px;line-height:1.2">{{helpH}}</span>
<span style="font-size:14px;line-height:1.5;color:#A3A3A3">{{helpP}}</span>
${phoneRow('Stavanger', '51 56 73 10', '+4751567310')}
${phoneRow('Sandnes', '51 66 21 84', '+4751662184')}
<span style="height:1px;background:#262626;margin:4px 0"></span>
<span style="font-size:14px;font-weight:600;color:#8A8A8A;text-transform:uppercase;letter-spacing:0.08em">{{quick}}</span>
<a class="tb" href="Lappen.dc.html" style="display:flex;align-items:center;justify-content:space-between;min-height:36px;color:#fff;text-decoration:none;font-size:14px">{{road}}${I.arrow}</a>
<a class="tb" href="https://tabselev.no/login" style="display:flex;align-items:center;justify-content:space-between;min-height:36px;color:#fff;text-decoration:none;font-size:14px">{{student}}${I.ext}</a>
<a class="tb" href="Om.dc.html" style="display:flex;align-items:center;justify-content:space-between;min-height:36px;color:#fff;text-decoration:none;font-size:14px">{{gift}}${I.arrow}</a>
</div>
</div>
</div>
</sc-if>

<sc-if value="{{menu}}" hint-placeholder-val="{{false}}">
<nav class="mnav" aria-label="Mobilmeny" style="position:absolute;left:0;right:0;top:80px;background:#fff;border-top:1px solid #EDEDED;box-shadow:0 30px 60px rgba(0,0,0,0.12);padding:12px 16px 20px;display:flex;flex-direction:column;gap:4px">
<span style="font-size:14px;font-weight:600;color:#6B6B6B;text-transform:uppercase;letter-spacing:0.08em;padding:8px 4px">{{licHead}}</span>
<sc-for list="{{lics}}" as="x" hint-placeholder-count="5"><a href="{{x.href}}" style="display:flex;align-items:center;gap:12px;min-height:64px;padding:6px 4px;border-bottom:1px solid #F0F0F0;text-decoration:none;color:#111"><span style="width:64px;height:48px;border-radius:8px;overflow:hidden;flex-shrink:0;background:#F1F1F1"><img src="{{x.img}}" alt="" style="width:100%;height:100%;object-fit:cover;display:block"></span><span style="flex:1;display:flex;flex-direction:column;gap:2px;min-width:0"><span style="font-weight:600;font-size:16px">{{x.name}}</span><span style="font-size:14px;color:#6B6B6B">{{x.meta}} · <span style="color:#E31119;font-weight:600">{{x.price}}</span></span></span><span style="color:#E31119;display:flex">${I.arrow}</span></a></sc-for>
<span style="height:8px"></span>
<sc-for list="{{links}}" as="l" hint-placeholder-count="5"><a href="{{l.href}}" style="display:flex;align-items:center;min-height:50px;padding:0 4px;border-bottom:1px solid #F0F0F0;text-decoration:none;font-weight:500;font-size:17px;color:{{l.color}}">{{l.label}}</a></sc-for>
<a href="Lappen.dc.html" style="display:flex;align-items:center;min-height:50px;padding:0 4px;border-bottom:1px solid #F0F0F0;text-decoration:none;font-weight:500;font-size:17px;color:#111">{{road}}</a>
<a href="https://tabselev.no/login" style="display:flex;align-items:center;gap:8px;min-height:50px;padding:0 4px;text-decoration:none;color:#111;font-weight:500;font-size:17px">{{student}}${I.ext}</a>
<div style="display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:8px;margin-top:10px">
<a href="tel:+4751567310" style="display:flex;flex-direction:column;justify-content:center;min-height:56px;padding:0 14px;border-radius:10px;background:#F6F6F6;color:#111;text-decoration:none"><span style="font-size:14px;color:#6B6B6B">Stavanger</span><span style="font-weight:600;font-size:16px">51 56 73 10</span></a>
<a href="tel:+4751662184" style="display:flex;flex-direction:column;justify-content:center;min-height:56px;padding:0 14px;border-radius:10px;background:#F6F6F6;color:#111;text-decoration:none"><span style="font-size:14px;color:#6B6B6B">Sandnes</span><span style="font-weight:600;font-size:16px">51 66 21 84</span></a>
</div>
<a class="tb" href="Bestill.dc.html" style="margin-top:8px;display:flex;align-items:center;justify-content:center;gap:8px;height:44px;min-height:44px;border-radius:999px;background:#E31119;color:#fff;text-decoration:none;font-weight:500;font-size:16px">{{book}}${I.arrow}</a>
</nav>
</sc-if>
</header>
</x-dc>
<script type="text/x-dc" data-dc-script data-props='{"lang":{"editor":"enum","options":["no","en"],"default":"no"},"active":{"editor":"text","default":"home"},"onLang":{"editor":null},"$preview":{"width":1440,"height":80}}'>
class Component extends DCLogic {
  componentDidMount() {
    this._r = () => { const n = window.innerWidth < 1200; if (n !== !!(this.state || {}).narrow) this.setState({ narrow: n }); };
    this._r();
    window.addEventListener('resize', this._r);
    this._k = (e) => { if (e.key === 'Escape' && (this.state || {}).lic) { clearTimeout(this._lt); this.setState({ lic: false }); } };
    document.addEventListener('keydown', this._k);
  }
  componentWillUnmount() { if (this._r) window.removeEventListener('resize', this._r); }
  renderVals() {
    const s = this.state || {};
    const lang = this.props.lang === 'en' ? 'en' : 'no';
    const no = lang === 'no';
    const active = this.props.active || 'home';
    const on = this.props.onLang || (() => {});
    const T = ${JSON.stringify(HT)}[lang];
    const NAV = ${JSON.stringify(NAV)}[lang];
    const LIC = ${JSON.stringify(LIC)}[lang];
    const licOn = !!s.lic || active === 'lic';
    return Object.assign({}, T, {
      licLabel: T.lic,
      wide: !s.narrow, narrow: !!s.narrow, menu: !!s.menu, menuClosed: !s.menu, lic: !!s.lic && !s.narrow,
      menuLabel: s.menu ? T.menuClose : T.menuOpen,
      isNo: no, isEn: !no,
      noFg: no ? '#fff' : '#555', enFg: no ? '#555' : '#fff', noBg: no ? '#111' : 'transparent', enBg: no ? 'transparent' : '#111',
      noUl: no ? 'underline #E31119' : 'none', enUl: no ? 'none' : 'underline #E31119',
      licBg: s.lic ? '#F3F3F3' : 'transparent', licFg: licOn ? '#E31119' : '#111',
      chevRot: s.lic ? 'rotate(180deg)' : 'none',
      setNo: () => on('no'), setEn: () => on('en'),
      toggleMenu: () => this.setState({ menu: !s.menu }),
      toggleLic: () => { if (this._hov && Date.now() - this._hov < 600) return; clearTimeout(this._lt); this.setState({ lic: !(this.state || {}).lic }); },
      licEnter: () => { if (!(window.matchMedia && window.matchMedia('(hover: hover)').matches)) return; clearTimeout(this._lt); this._lt = setTimeout(() => { if (!(this.state || {}).lic) { this._hov = Date.now(); this.setState({ lic: true }); } }, 80); },
      licLeave: () => { clearTimeout(this._lt); this._lt = setTimeout(() => { if ((this.state || {}).lic) this.setState({ lic: false }); }, 200); },
      links: NAV.map((n) => ({ key: n[0], label: n[1], href: n[2], color: n[0] === active ? '#E31119' : '#111' })),
      lics: LIC, licFeat: LIC.slice(0, 1), licRest: LIC.slice(1),
    });
  }
}
</script>
</body>
</html>
`;

const FT = {
  no: {
    ctaTitle: 'Spørsmål? Ring oss, vi hjelper deg gjerne.', callStv: 'Ring Stavanger 51 56 73 10', callSns: 'Ring Sandnes 51 66 21 84',
    about: 'Trafikkskole i Stavanger og Sandnes siden 1998. Opplæring på norsk og engelsk.', student: 'Elevside (TABS)',
    licH: 'Førerkort', infoH: 'Informasjon', offH: 'Avdelinger',
    info: [['Priser', 'Priser.dc.html'], ['Kurs og datoer', 'Kurs.dc.html'], ['Bestill time', 'Bestill.dc.html'], ['For foreldre', 'Foreldre.dc.html'], ['Veien til lappen', 'Lappen.dc.html'], ['Gavekort', 'Om.dc.html#gavekort'], ['Om oss og jobb', 'Om.dc.html'], ['Kontakt', 'Kontakt.dc.html']],
    lic: [['Bil, klasse B', 'Bil.dc.html'], ['Trafikalt grunnkurs', 'Grunnkurs.dc.html'], ['Mopedbil, AM147', 'Mopedbil.dc.html'], ['Motorsykkel', 'Motorsykkel.dc.html'], ['Bil og henger', 'Henger.dc.html']],
    copy: '© 2026 Skagen Trafikkskole', cookies: 'Informasjonskapsler', call: 'Ring oss', book: 'Bestill time', office: 'Se avdeling',
  },
  en: {
    ctaTitle: 'Questions? Call us, we are happy to help.', callStv: 'Call Stavanger 51 56 73 10', callSns: 'Call Sandnes 51 66 21 84',
    about: 'Driving school in Stavanger and Sandnes since 1998. Lessons in Norwegian and English.', student: 'Student login (TABS)',
    licH: 'Licences', infoH: 'Information', offH: 'Offices',
    info: [['Prices', 'Priser.dc.html'], ['Courses and dates', 'Kurs.dc.html'], ['Book a lesson', 'Bestill.dc.html'], ['For parents', 'Foreldre.dc.html'], ['Road to your licence', 'Lappen.dc.html'], ['Gift cards', 'Om.dc.html#gavekort'], ['About us and jobs', 'Om.dc.html'], ['Contact', 'Kontakt.dc.html']],
    lic: [['Car, class B', 'Bil.dc.html'], ['Basic traffic course', 'Grunnkurs.dc.html'], ['Moped car, AM147', 'Mopedbil.dc.html'], ['Motorcycle', 'Motorsykkel.dc.html'], ['Car and trailer', 'Henger.dc.html']],
    copy: '© 2026 Skagen Trafikkskole', cookies: 'Cookies', call: 'Call us', book: 'Book a lesson', office: 'See office',
  },
};
const fl = 'display:flex;align-items:center;min-height:40px;color:#E0E0E0;text-decoration:none;font-size:16px';
const footer = `<!doctype html>
<html lang="nb">
<head>
<meta charset="utf-8">
<title>Footer</title>
<script src="./support.js"></script>
</head>
<body>
<x-dc>
<helmet>
${FONT}
<style>body{margin:0}</style>
</helmet>
<footer style="font-family:Google Sans Flex,system-ui,sans-serif;color:#fff;background:#0E0E0E;border-top:1px solid #1F1F1F">
<div style="${C};padding-top:64px;padding-bottom:40px;display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,210px),1fr));gap:40px">
<div style="display:flex;flex-direction:column;gap:16px;align-items:flex-start">
${logo(15, '9px 12px')}
<p style="margin:0;font-size:14px;line-height:1.6;color:#A3A3A3;max-width:280px">{{about}}</p>
<a class="tb" href="https://tabselev.no/login" style="display:inline-flex;align-items:center;gap:8px;min-height:44px;padding:0 16px;border-radius:999px;border:0;background:#1F1F1F;color:#fff;text-decoration:none;font-weight:500;font-size:16px;box-sizing:border-box">{{student}}${I.ext}</a>
<div style="display:flex;gap:8px;margin-top:4px"><a class="tb" href="https://www.facebook.com/Skagen-Trafikkskole-115639798467085" target="_blank" rel="noopener" aria-label="Facebook" style="display:inline-flex;align-items:center;justify-content:center;width:44px;height:44px;border-radius:50%;background:#1F1F1F;color:#fff;text-decoration:none"><svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M14 8V6.5c0-.8.2-1.3 1.4-1.3H17V2.2C16.7 2.1 15.7 2 14.6 2 12.2 2 10.6 3.4 10.6 6.1V8H8v3.2h2.6V22H14V11.2h2.6L17 8h-3z"/></svg></a><a class="tb" href="https://www.instagram.com/skagentrafikkskole/" target="_blank" rel="noopener" aria-label="Instagram" style="display:inline-flex;align-items:center;justify-content:center;width:44px;height:44px;border-radius:50%;background:#1F1F1F;color:#fff;text-decoration:none"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none"/></svg></a><a class="tb" href="https://vimeo.com/user48955324" target="_blank" rel="noopener" aria-label="Vimeo" style="display:inline-flex;align-items:center;justify-content:center;width:44px;height:44px;border-radius:50%;background:#1F1F1F;color:#fff;text-decoration:none"><svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M22 7.4c-.1 2-1.5 4.7-4.2 8.1C15 19.2 12.7 21 10.8 21c-1.2 0-2.2-1.1-3-3.3L6.2 12C5.6 9.8 5 8.7 4.3 8.7c-.1 0-.6.3-1.4.9L2 8.4l2.6-2.3C5.8 5.1 6.7 4.5 7.3 4.5c1.4-.1 2.3.9 2.6 3 .4 2.2.6 3.6.7 4.1.4 1.8.9 2.7 1.4 2.7.4 0 1-.6 1.8-1.9.8-1.2 1.2-2.2 1.3-2.8.1-1.1-.3-1.6-1.3-1.6-.5 0-.9.1-1.4.3.9-3 2.7-4.4 5.3-4.3 1.9.1 2.8 1.3 2.7 3.6z"/></svg></a></div>
</div>
<div style="display:flex;flex-direction:column"><h3 style="margin:0 0 8px;font-family:Google Sans Flex,system-ui,sans-serif;font-size:16px;font-weight:500;color:#fff">{{licH}}</h3><sc-for list="{{lic}}" as="x" hint-placeholder-count="5"><a href="{{x.href}}" style="display:flex;align-items:center;min-height:38px;color:#A3A3A3;text-decoration:none;font-size:14px">{{x.label}}</a></sc-for></div>
<div style="display:flex;flex-direction:column"><h3 style="margin:0 0 8px;font-family:Google Sans Flex,system-ui,sans-serif;font-size:16px;font-weight:500;color:#fff">{{infoH}}</h3><sc-for list="{{info}}" as="x" hint-placeholder-count="7"><a href="{{x.href}}" style="display:flex;align-items:center;min-height:38px;color:#A3A3A3;text-decoration:none;font-size:14px">{{x.label}}</a></sc-for></div>
<div style="display:flex;flex-direction:column;gap:16px"><h3 style="margin:0 0 8px;font-family:Google Sans Flex,system-ui,sans-serif;font-size:16px;font-weight:500;color:#fff">{{offH}}</h3>
<div style="display:flex;flex-direction:column;gap:2px;font-size:14px;color:#A3A3A3;line-height:1.5"><a href="Stavanger.dc.html" style="color:#fff;text-decoration:none;min-height:32px;display:flex;align-items:center;gap:8px">${I.pin}Stavanger</a><span>Kannikgata 22, 4008 Stavanger</span><a href="mailto:kontor@skagentrafikkskole.no" style="color:#A3A3A3;text-decoration:none;min-height:32px;display:flex;align-items:center">kontor@skagentrafikkskole.no</a></div>
<div style="display:flex;flex-direction:column;gap:2px;font-size:14px;color:#A3A3A3;line-height:1.5"><a href="Sandnes.dc.html" style="color:#fff;text-decoration:none;min-height:32px;display:flex;align-items:center;gap:8px">${I.pin}Sandnes</a><span>Jærveien 15, 4319 Sandnes</span><a href="mailto:sandnes@skagentrafikkskole.no" style="color:#A3A3A3;text-decoration:none;min-height:32px;display:flex;align-items:center">sandnes@skagentrafikkskole.no</a></div>
</div>
</div>
<div style="${C}"><div style="padding:16px 0 32px;display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,300px),1fr));gap:16px">
<a class="tb" href="tel:+4751567310" style="display:flex;align-items:center;justify-content:space-between;gap:12px;height:44px;min-height:44px;padding:0 22px;border-radius:999px;color:#fff;text-decoration:none;font-weight:500;font-size:16px;background:#E31119">{{callStv}}${I.phone}</a>
<a class="tb" href="tel:+4751662184" style="display:flex;align-items:center;justify-content:space-between;gap:12px;height:44px;min-height:44px;padding:0 22px;border-radius:999px;color:#fff;text-decoration:none;font-weight:500;font-size:16px;background:#1F1F1F">{{callSns}}${I.phone}</a>
</div></div>
<style>.fbar{display:grid;grid-template-columns:1fr auto 1fr;align-items:center;gap:12px 24px}.fbar>:last-child{justify-self:end;text-align:right}.fbar a:hover{color:#fff}@media (max-width:760px){.fbar{grid-template-columns:1fr;justify-items:center;text-align:center}.fbar>:last-child{justify-self:center;text-align:center}.fbar>:nth-child(2){order:3}}</style><div style="${C}"><div class="fbar" style="padding:0 0 28px;font-size:14px;color:#8A8A8A"><span>{{copy}} · <a href="https://www.skagentrafikkskole.no/cookies/" style="color:#8A8A8A;text-decoration:underline;text-underline-offset:3px">{{cookies}}</a></span><span>Powered by <a href="https://kilowott.com" target="_blank" rel="noopener" style="color:#D4D4D4;font-weight:600;letter-spacing:0.08em;text-decoration:none">KILOWOTT</a></span><span>{{ctaTitle}}</span></div></div>
<sc-if value="{{narrow}}" hint-placeholder-val="{{false}}"><div style="height:76px"></div></sc-if>
<sc-if value="{{narrow}}" hint-placeholder-val="{{false}}">
<div style="position:fixed;left:0;right:0;bottom:0;z-index:40;background:#0E0E0E;border-top:1px solid #1F1F1F;padding:8px;display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:8px">
<a class="tb" href="tel:+4751567310" style="display:flex;align-items:center;justify-content:center;gap:8px;height:44px;min-height:44px;border-radius:6px;background:#1A1A1A;color:#fff;text-decoration:none;font-weight:500;font-size:16px">${I.phone}{{call}}</a>
<a class="tb" href="Bestill.dc.html" style="display:flex;align-items:center;justify-content:center;gap:8px;height:44px;min-height:44px;border-radius:6px;background:#E31119;color:#fff;text-decoration:none;font-weight:500;font-size:16px">{{book}}${I.arrow}</a>
</div>
</sc-if>
</footer>
</x-dc>
<script type="text/x-dc" data-dc-script data-props='{"lang":{"editor":"enum","options":["no","en"],"default":"no"},"$preview":{"width":1440,"height":520}}'>
class Component extends DCLogic {
  componentDidMount() {
    this._r = () => { const n = window.innerWidth < 760; if (n !== !!(this.state || {}).narrow) this.setState({ narrow: n }); };
    this._r();
    window.addEventListener('resize', this._r);
  }
  componentWillUnmount() { if (this._r) window.removeEventListener('resize', this._r); }
  renderVals() {
    const s = this.state || {};
    const T = ${JSON.stringify(FT)}[this.props.lang === 'en' ? 'en' : 'no'];
    return Object.assign({}, T, {
      narrow: !!s.narrow,
      info: T.info.map((x) => ({ label: x[0], href: x[1] })),
      lic: T.lic.map((x) => ({ label: x[0], href: x[1] })),
    });
  }
}
</script>
</body>
</html>
`;

module.exports = { header, footer };
