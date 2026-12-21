const { I, FONT } = require('./lib');

const C = 'max-width:1240px;margin:0 auto;padding:0 clamp(16px,4vw,40px);box-sizing:border-box';
const logo = (size, pad) => `<a href="Main.dc.html" aria-label="Skagen Trafikkskole" style="display:inline-flex;align-items:center;text-decoration:none;background:#E31119;color:#fff;border-radius:10px;padding:${pad};font-family:'Inter Tight',Inter,sans-serif;font-size:${size}px;letter-spacing:0.01em;flex-shrink:0;min-height:44px;box-sizing:border-box"><span style="font-weight:500">SKAGEN</span><span style="font-weight:800">TRAFIKKSKOLE</span></a>`;
const langToggle = `<div role="group" aria-label="{{langLabel}}" style="display:inline-flex;padding:3px;border-radius:999px;background:#1A1A1A;flex-shrink:0">
<button onClick="{{setNo}}" aria-pressed="{{isNo}}" lang="nb" style="min-width:44px;min-height:44px;padding:0 10px;border:0;border-radius:999px;background:{{noBg}};color:{{noFg}};font:700 13px Inter,sans-serif;cursor:pointer">NO</button>
<button onClick="{{setEn}}" aria-pressed="{{isEn}}" lang="en" style="min-width:44px;min-height:44px;padding:0 10px;border:0;border-radius:999px;background:{{enBg}};color:{{enFg}};font:700 13px Inter,sans-serif;cursor:pointer">EN</button>
</div>`;

const LIC = {
  no: [
    { name: 'Bil, klasse B', meta: 'Fra 16 år · manuell og automat', href: 'Bil.dc.html' },
    { name: 'Trafikalt grunnkurs', meta: 'Fra 15 år · første steg', href: 'Grunnkurs.dc.html' },
    { name: 'Mopedbil, AM147', meta: 'Fra 16 år', href: 'Mopedbil.dc.html' },
    { name: 'Motorsykkel, A1 / A2 / A', meta: 'Fra 16 år', href: 'Motorsykkel.dc.html' },
    { name: 'Bil og henger, BE / B96', meta: 'Når du har klasse B', href: 'Henger.dc.html' },
  ],
  en: [
    { name: 'Car, class B', meta: 'From age 16 · manual and automatic', href: 'Bil.dc.html' },
    { name: 'Basic traffic course (TG)', meta: 'From age 15 · the first step', href: 'Grunnkurs.dc.html' },
    { name: 'Moped car, AM147', meta: 'From age 16', href: 'Mopedbil.dc.html' },
    { name: 'Motorcycle, A1 / A2 / A', meta: 'From age 16', href: 'Motorsykkel.dc.html' },
    { name: 'Car and trailer, BE / B96', meta: 'Once you have class B', href: 'Henger.dc.html' },
  ],
};
const NAV = {
  no: [['priser', 'Priser', 'Priser.dc.html'], ['kurs', 'Kurs og datoer', 'Kurs.dc.html'], ['foreldre', 'For foreldre', 'Foreldre.dc.html'], ['lappen', 'Veien til lappen', 'Lappen.dc.html'], ['om', 'Om oss', 'Om.dc.html'], ['kontakt', 'Kontakt', 'Kontakt.dc.html']],
  en: [['priser', 'Prices', 'Priser.dc.html'], ['kurs', 'Courses and dates', 'Kurs.dc.html'], ['foreldre', 'For parents', 'Foreldre.dc.html'], ['lappen', 'Road to your licence', 'Lappen.dc.html'], ['om', 'About us', 'Om.dc.html'], ['kontakt', 'Contact', 'Kontakt.dc.html']],
};
const HT = {
  no: { lic: 'Førerkort', book: 'Bestill time', student: 'Elevside (TABS)', gift: 'Gavekort', langLabel: 'Velg språk', callLabel: 'Ring Stavanger', menuOpen: 'Åpne meny', menuClose: 'Lukk meny', licHead: 'Velg førerkort', all: 'Se alle priser' },
  en: { lic: 'Licences', book: 'Book a lesson', student: 'Student login (TABS)', gift: 'Gift card', langLabel: 'Choose language', callLabel: 'Call Stavanger', menuOpen: 'Open menu', menuClose: 'Close menu', licHead: 'Choose your licence', all: 'See all prices' },
};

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
<style>body{margin:0}</style>
</helmet>
<header style="font-family:Inter,sans-serif;background:#0E0E0E;position:relative;z-index:30;border-bottom:1px solid #1F1F1F;color:#fff">
<div style="background:#0E0E0E;color:#A3A3A3;border-bottom:1px solid #1F1F1F">
<div style="${C};min-height:40px;display:flex;align-items:center;justify-content:space-between;gap:16px;font-size:13px;font-weight:500">
<div style="display:flex;gap:18px;flex-wrap:wrap">
<a href="tel:+4751567310" style="color:#D6D6D6;text-decoration:none;display:inline-flex;align-items:center;gap:6px;min-height:40px">${I.phone}Stavanger 51 56 73 10</a>
<a href="tel:+4751662184" style="color:#D6D6D6;text-decoration:none;display:inline-flex;align-items:center;gap:6px;min-height:40px">Sandnes 51 66 21 84</a>
</div>
<sc-if value="{{wide}}" hint-placeholder-val="{{true}}">
<div style="display:flex;gap:20px">
<a href="Om.dc.html" style="color:#fff;text-decoration:none;display:inline-flex;align-items:center;min-height:40px">{{gift}}</a>
<a href="https://tabselev.no/login" style="color:#fff;text-decoration:none;display:inline-flex;align-items:center;gap:6px;min-height:40px">{{student}}${I.ext}</a>
</div>
</sc-if>
</div>
</div>
<div style="${C};height:76px;display:flex;align-items:center;gap:16px">
<sc-if value="{{wide}}" hint-placeholder-val="{{true}}">
${logo(17, '10px 14px')}
<nav aria-label="Hovedmeny" style="display:flex;align-items:center;gap:0;margin-left:12px;margin-right:auto">
<button onClick="{{toggleLic}}" aria-expanded="{{lic}}" style="display:inline-flex;align-items:center;gap:6px;min-height:44px;padding:0 10px;border:0;border-radius:999px;white-space:nowrap;background:{{licBg}};color:{{licFg}};font:500 14px Inter,sans-serif;cursor:pointer">{{licLabel}}<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m6 9 6 6 6-6"></path></svg></button>
<sc-for list="{{links}}" as="l" hint-placeholder-count="6"><a href="{{l.href}}" style="display:inline-flex;align-items:center;min-height:44px;padding:0 10px;border-radius:999px;text-decoration:none;font-weight:500;font-size:14px;white-space:nowrap;color:{{l.color}}">{{l.label}}</a></sc-for>
</nav>
${langToggle}
<a href="tel:+4751567310" aria-label="{{callLabel}}" style="width:44px;height:44px;border-radius:8px;background:#1A1A1A;color:#fff;display:flex;align-items:center;justify-content:center;flex-shrink:0">${I.phone}</a>
<a href="Bestill.dc.html" style="display:inline-flex;align-items:center;gap:8px;min-height:46px;padding:0 20px;border-radius:999px;background:#E31119;color:#fff;text-decoration:none;font-weight:500;font-size:15px;flex-shrink:0;box-shadow:0 6px 16px rgba(227,17,25,0.3)">{{book}}${I.arrow}</a>
</sc-if>
<sc-if value="{{narrow}}" hint-placeholder-val="{{false}}">
${logo(14, '8px 11px')}
<div style="margin-left:auto;display:flex;align-items:center;gap:8px">
${langToggle}
<button onClick="{{toggleMenu}}" aria-expanded="{{menu}}" aria-label="{{menuLabel}}" style="width:48px;height:48px;border-radius:8px;border:0;background:#1A1A1A;color:#fff;display:flex;align-items:center;justify-content:center;cursor:pointer"><sc-if value="{{menu}}" hint-placeholder-val="{{false}}"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="M18 6 6 18M6 6l12 12"></path></svg></sc-if><sc-if value="{{menuClosed}}" hint-placeholder-val="{{true}}"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="M4 7h16M4 12h16M4 17h16"></path></svg></sc-if></button>
</div>
</sc-if>
</div>
<sc-if value="{{lic}}" hint-placeholder-val="{{false}}">
<div style="position:absolute;left:0;right:0;top:116px;background:#0E0E0E;border-bottom:1px solid #1F1F1F;box-shadow:0 24px 48px rgba(0,0,0,0.3)">
<div style="${C};padding-top:28px;padding-bottom:28px;display:grid;grid-template-columns:repeat(auto-fit,minmax(210px,1fr));gap:1px;background:#262626;border:1px solid #262626;padding:0">
<sc-for list="{{lics}}" as="x" hint-placeholder-count="5"><a href="{{x.href}}" style="display:flex;flex-direction:column;gap:6px;padding:22px;background:#0E0E0E;text-decoration:none;color:#fff;min-height:44px"><span style="font-family:'Inter Tight',Inter,sans-serif;font-weight:500;font-size:18px;letter-spacing:-0.02em">{{x.name}}</span><span style="font-size:14px;color:#9A9A9A">{{x.meta}}</span></a></sc-for>
</div>
</div>
</sc-if>
<sc-if value="{{menu}}" hint-placeholder-val="{{false}}">
<nav aria-label="Mobilmeny" style="position:absolute;left:0;right:0;top:116px;background:#0E0E0E;border-bottom:1px solid #1F1F1F;box-shadow:0 24px 48px rgba(0,0,0,0.3);padding:8px 16px 20px;display:flex;flex-direction:column">
<span style="font-size:13px;font-weight:700;color:#E31119;text-transform:uppercase;letter-spacing:0.08em;padding:14px 4px 6px">{{licHead}}</span>
<sc-for list="{{lics}}" as="x" hint-placeholder-count="5"><a href="{{x.href}}" style="display:flex;align-items:center;justify-content:space-between;min-height:52px;padding:0 4px;border-bottom:1px solid #1F1F1F;text-decoration:none;color:#fff;font-weight:500;font-size:17px">{{x.name}}<span style="color:#E31119">${I.arrow}</span></a></sc-for>
<span style="height:12px"></span>
<sc-for list="{{links}}" as="l" hint-placeholder-count="6"><a href="{{l.href}}" style="display:flex;align-items:center;min-height:52px;padding:0 4px;border-bottom:1px solid #1F1F1F;text-decoration:none;font-weight:500;font-size:17px;color:{{l.color}}">{{l.label}}</a></sc-for>
<a href="https://tabselev.no/login" style="display:flex;align-items:center;gap:8px;min-height:52px;padding:0 4px;text-decoration:none;color:#fff;font-weight:500;font-size:17px">{{student}}${I.ext}</a>
<a href="Bestill.dc.html" style="margin-top:12px;display:flex;align-items:center;justify-content:center;min-height:58px;border-radius:6px;background:#E31119;color:#fff;text-decoration:none;font-weight:500;font-size:17px">{{book}}</a>
</nav>
</sc-if>
</header>
</x-dc>
<script type="text/x-dc" data-dc-script data-props='{"lang":{"editor":"enum","options":["no","en"],"default":"no"},"active":{"editor":"text","default":"home"},"onLang":{"editor":null},"$preview":{"width":1440,"height":116}}'>
class Component extends DCLogic {
  componentDidMount() {
    this._r = () => { const n = window.innerWidth < 1300; if (n !== !!(this.state || {}).narrow) this.setState({ narrow: n }); };
    this._r();
    window.addEventListener('resize', this._r);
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
      noBg: no ? '#fff' : 'transparent', noFg: no ? '#000' : '#BDBDBD',
      enBg: no ? 'transparent' : '#fff', enFg: no ? '#BDBDBD' : '#000',
      licBg: s.lic ? '#1A1A1A' : 'transparent', licFg: licOn ? '#fff' : '#D6D6D6',
      setNo: () => on('no'), setEn: () => on('en'),
      toggleMenu: () => this.setState({ menu: !s.menu }),
      toggleLic: () => this.setState({ lic: !s.lic }),
      links: NAV.map((n) => ({ key: n[0], label: n[1], href: n[2], color: n[0] === active ? '#fff' : '#BDBDBD' })),
      lics: LIC,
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
    info: [['Priser', 'Priser.dc.html'], ['Kurs og datoer', 'Kurs.dc.html'], ['Bestill time', 'Bestill.dc.html'], ['For foreldre', 'Foreldre.dc.html'], ['Veien til lappen', 'Lappen.dc.html'], ['Om oss, jobb og gavekort', 'Om.dc.html'], ['Kontakt', 'Kontakt.dc.html']],
    lic: [['Bil, klasse B', 'Bil.dc.html'], ['Trafikalt grunnkurs', 'Grunnkurs.dc.html'], ['Mopedbil, AM147', 'Mopedbil.dc.html'], ['Motorsykkel', 'Motorsykkel.dc.html'], ['Bil og henger', 'Henger.dc.html']],
    copy: '© 2026 Skagen Trafikkskole', call: 'Ring oss', book: 'Bestill time', office: 'Se avdeling',
  },
  en: {
    ctaTitle: 'Questions? Call us, we are happy to help.', callStv: 'Call Stavanger 51 56 73 10', callSns: 'Call Sandnes 51 66 21 84',
    about: 'Driving school in Stavanger and Sandnes since 1998. Lessons in Norwegian and English.', student: 'Student login (TABS)',
    licH: 'Licences', infoH: 'Information', offH: 'Offices',
    info: [['Prices', 'Priser.dc.html'], ['Courses and dates', 'Kurs.dc.html'], ['Book a lesson', 'Bestill.dc.html'], ['For parents', 'Foreldre.dc.html'], ['Road to your licence', 'Lappen.dc.html'], ['About us, jobs and gift cards', 'Om.dc.html'], ['Contact', 'Kontakt.dc.html']],
    lic: [['Car, class B', 'Bil.dc.html'], ['Basic traffic course', 'Grunnkurs.dc.html'], ['Moped car, AM147', 'Mopedbil.dc.html'], ['Motorcycle', 'Motorsykkel.dc.html'], ['Car and trailer', 'Henger.dc.html']],
    copy: '© 2026 Skagen Trafikkskole', call: 'Call us', book: 'Book a lesson', office: 'See office',
  },
};
const fl = 'display:flex;align-items:center;min-height:40px;color:#E0E0E0;text-decoration:none;font-size:15px';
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
<footer style="font-family:Inter,sans-serif;color:#fff;background:#0E0E0E;border-top:1px solid #1F1F1F">
<div style="${C};padding-top:64px;padding-bottom:40px;display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,210px),1fr));gap:40px">
<div style="display:flex;flex-direction:column;gap:16px;align-items:flex-start">
${logo(15, '9px 12px')}
<p style="margin:0;font-size:14px;line-height:1.6;color:#A3A3A3;max-width:280px">{{about}}</p>
<a href="https://tabselev.no/login" style="display:inline-flex;align-items:center;gap:8px;min-height:44px;padding:0 16px;border-radius:999px;border:1px solid #2E2E2E;color:#fff;text-decoration:none;font-weight:500;font-size:14px;box-sizing:border-box">{{student}}${I.ext}</a>
</div>
<div style="display:flex;flex-direction:column"><h3 style="margin:0 0 8px;font-family:'Inter Tight',Inter,sans-serif;font-size:15px;font-weight:500;color:#fff">{{licH}}</h3><sc-for list="{{lic}}" as="x" hint-placeholder-count="5"><a href="{{x.href}}" style="display:flex;align-items:center;min-height:38px;color:#A3A3A3;text-decoration:none;font-size:14px">{{x.label}}</a></sc-for></div>
<div style="display:flex;flex-direction:column"><h3 style="margin:0 0 8px;font-family:'Inter Tight',Inter,sans-serif;font-size:15px;font-weight:500;color:#fff">{{infoH}}</h3><sc-for list="{{info}}" as="x" hint-placeholder-count="7"><a href="{{x.href}}" style="display:flex;align-items:center;min-height:38px;color:#A3A3A3;text-decoration:none;font-size:14px">{{x.label}}</a></sc-for></div>
<div style="display:flex;flex-direction:column;gap:16px"><h3 style="margin:0 0 8px;font-family:'Inter Tight',Inter,sans-serif;font-size:15px;font-weight:500;color:#fff">{{offH}}</h3>
<div style="display:flex;flex-direction:column;gap:2px;font-size:14px;color:#A3A3A3;line-height:1.5"><a href="Stavanger.dc.html" style="color:#fff;text-decoration:none;min-height:32px;display:flex;align-items:center;gap:8px">${I.pin}Stavanger</a><span>Kannikgata 22, 4008 Stavanger</span><a href="mailto:kontor@skagentrafikkskole.no" style="color:#A3A3A3;text-decoration:none;min-height:32px;display:flex;align-items:center">kontor@skagentrafikkskole.no</a></div>
<div style="display:flex;flex-direction:column;gap:2px;font-size:14px;color:#A3A3A3;line-height:1.5"><a href="Sandnes.dc.html" style="color:#fff;text-decoration:none;min-height:32px;display:flex;align-items:center;gap:8px">${I.pin}Sandnes</a><span>Jærveien 15, 4319 Sandnes</span><a href="mailto:sandnes@skagentrafikkskole.no" style="color:#A3A3A3;text-decoration:none;min-height:32px;display:flex;align-items:center">sandnes@skagentrafikkskole.no</a></div>
</div>
</div>
<div style="${C};padding-bottom:20px;display:flex;flex-wrap:wrap;justify-content:space-between;gap:12px;font-size:13px;color:#8A8A8A"><span>{{copy}}</span><span>{{ctaTitle}}</span></div>
<div style="max-width:1440px;margin:0 auto;padding:0 clamp(8px,1vw,12px) 10px;box-sizing:border-box;display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,300px),1fr));gap:10px">
<a href="tel:+4751567310" style="display:flex;align-items:center;justify-content:space-between;gap:12px;min-height:64px;padding:0 22px;border-radius:6px;color:#fff;text-decoration:none;font-weight:500;font-size:17px;background:#E31119">{{callStv}}${I.phone}</a>
<a href="tel:+4751662184" style="display:flex;align-items:center;justify-content:space-between;gap:12px;min-height:64px;padding:0 22px;border-radius:6px;color:#fff;text-decoration:none;font-weight:500;font-size:17px;background:#1A1A1A">{{callSns}}${I.phone}</a>
</div>
<sc-if value="{{narrow}}" hint-placeholder-val="{{false}}"><div style="height:76px"></div></sc-if>
<sc-if value="{{narrow}}" hint-placeholder-val="{{false}}">
<div style="position:fixed;left:0;right:0;bottom:0;z-index:40;background:#0E0E0E;border-top:1px solid #1F1F1F;padding:8px;display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:8px">
<a href="tel:+4751567310" style="display:flex;align-items:center;justify-content:center;gap:8px;min-height:54px;border-radius:6px;background:#1A1A1A;color:#fff;text-decoration:none;font-weight:500;font-size:16px">${I.phone}{{call}}</a>
<a href="Bestill.dc.html" style="display:flex;align-items:center;justify-content:center;gap:8px;min-height:54px;border-radius:6px;background:#E31119;color:#fff;text-decoration:none;font-weight:500;font-size:16px">{{book}}${I.arrow}</a>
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
