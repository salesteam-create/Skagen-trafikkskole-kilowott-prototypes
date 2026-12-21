const { B, I, head, hero, page } = require('./lib');
const sec = 'padding:clamp(56px,8vw,104px) 0';
const seg = (list) => `<div role="group" style="display:inline-flex;flex-wrap:wrap;gap:6px;padding:5px;border-radius:999px;background:#F6F6F6"><sc-for list="${list}" as="o" hint-placeholder-count="2"><button class="tb" onClick="{{o.pick}}" aria-pressed="{{o.on}}" style="min-height:44px;padding:0 20px;border:0;border-radius:999px;background:{{o.bg}};color:{{o.fg}};font:600 16px Google Sans Flex,system-ui,sans-serif;cursor:pointer">{{o.label}}</button></sc-for></div>`;
const chips = (list) => `<div role="group" style="display:flex;flex-wrap:wrap;gap:8px"><sc-for list="${list}" as="o" hint-placeholder-count="4"><button class="tb" onClick="{{o.pick}}" aria-pressed="{{o.on}}" style="min-height:44px;padding:0 18px;border-radius:999px;border:0;background:{{o.bg}};color:{{o.fg}};font:600 16px Google Sans Flex,system-ui,sans-serif;cursor:pointer">{{o.label}}</button></sc-for></div>`;
const OPT = `const opt=(arr,cur,key,dark)=>arr.map(([v,l])=>({label:l,on:cur===v,bg:cur===v?(dark?'#E31119':'#000'):(dark?'rgba(255,255,255,0.12)':'#F2F2F2'),fg:cur===v?'#fff':(dark?'#fff':'#000'),bd:cur===v?(dark?'#E31119':'#000'):(dark?'#444':'#D9D9D9'),pick:()=>this.setState({[key]:v})}));`;

// ================= PRISER
const PR = {
  b: [['Kjøretime, manuell', 'Driving lesson, manual', 1015, 1015], ['Kjøretime, automat', 'Driving lesson, automatic', 985, 985], ['Trinnvurdering trinn 2', 'Stage assessment 2', 1015, 1015], ['Trinnvurdering trinn 3', 'Stage assessment 3', 1355, 1355], ['Forbikjøring, inkl. teori', 'Overtaking, incl. theory', 2100, 2100], ['Sikkerhetskurs på øvingsbane, inkl. baneleie', 'Safety course on a training track, incl. track hire', 7100, 7100], ['4.1.1 Bilkjøringens risiko', '4.1.1 The risks of driving', 1100, 1100], ['4.1.2 Kjøring i landeveismiljø', '4.1.2 Driving on country roads', 5200, 5200], ['4.1.3 Planlegging og kjøring i variert miljø', '4.1.3 Planning and driving in varied settings', 4150, 4150], ['4.1.4 Refleksjon og oppsummering', '4.1.4 Reflection and summary', 1100, 1100], ['Kjøretentamen', 'Mock driving test', 2030, 2030], ['Førerprøve med bil, manuell', 'Driving test with car, manual', 3050, 3050], ['Førerprøve med bil, automat', 'Driving test with car, automatic', 2950, 2950], ['TABSgo undervisningsmateriell og filmer', 'TABSgo learning material and videos', 250, 250]],
  kurs: [['Trafikalt grunnkurs', 'Basic traffic course', 1950, 1950], ['Førstehjelp', 'First aid', 900, 900], ['Trafikant i mørket', 'Night-time traffic course', 2200, 2200], ['Nettbasert teorikurs', 'Online theory course', 2490, 2490], ['Nettbasert teorikurs på engelsk', 'Online theory course in English', 2900, 2900], ['Grunnkurs på engelsk', 'Basic course in English', 2300, 2300], ['Ledsagerkveld', 'Supervisor evening', 0, 0]],
  mc: [['Klasse A, pakke', 'Class A, package', 27500, 27500], ['Klasse A2, pakke', 'Class A2, package', 23990, 23990], ['Fra A1 til A2', 'From A1 to A2', 15135, 15185], ['MC-teoribok', 'Motorcycle theory book', 398, 349], ['Grunnkurs MC', 'Motorcycle basic course', 1200, 1200], ['Kjøretime MC', 'Motorcycle riding lesson', 1150, 1150], ['Kjøretentamen A1', 'Mock test A1', 2300, 2300], ['Utvidelse fra A2 til A', 'Upgrade from A2 to A', 6250, 6250], ['Intercom Tour audiokit', 'Intercom Tour audio kit', 499, 499]],
  henger: [['Klasse BE, pakke', 'Class BE, package', 9500, 9500], ['Klasse B96, pakke', 'Class B96, package', 6500, 6500], ['Lastsikringskurs', 'Load securing course', 990, 1050], ['Kjøretime med henger', 'Driving lesson with trailer', 1050, 1050], ['Sikkerhetskurs på veg', 'Safety course on the road', 3130, 3130], ['Førerprøve BE', 'Driving test BE', 3130, 3130]],
  moped: [['Mopedbil AM147, pakke', 'Moped car AM147, package', 14200, 14200], ['Kjøretime mopedbil', 'Moped car driving lesson', 1015, 1015]],
};
const prNo = {
  eb: 'Priser 2026', h1: 'Hva koster lappen?', lead: 'Alle priser samlet på ett sted. Velg avdeling og førerkort, eller regn ut et anslag for klasse B.', alt: 'Ratt og instrumentpanel i en BMW fra Skagen Trafikkskole',
  calcBtn: 'Regn ut klasse B', book: 'Bestill time',
  officeH: 'Velg avdeling', offer: 'Sandnes: 15 % rabatt for nye elever i klasse B', offerSub: 'Gjelder elever som starter før 31.12.2026. Rabatten gjelder til 30.06.2027.',
  listEb: 'Prisliste', listH: 'Priser per førerkort', diff: 'Ulik pris i Stavanger og Sandnes', free: 'Gratis', tbd: '[Legg inn pris]',
  tabs: [['b', 'Klasse B'], ['kurs', 'Teori og kurs'], ['mc', 'Motorsykkel'], ['henger', 'Henger'], ['moped', 'Mopedbil']],
  calcEb: 'Priskalkulator', calcH: 'Regn ut et anslag for klasse B', calcLead: 'Antall kjøretimer varierer fra elev til elev. Flytt glidebryteren for å se hva det betyr for prisen.',
  gearL: 'Girkasse', gears: [['manual', 'Manuell'], ['auto', 'Automat']], lessonsL: 'Antall kjøretimer', lessonsU: 'timer',
  lines: ['Kjøretimer', 'Trafikalt grunnkurs', 'Førstehjelp', 'Trafikant i mørket', 'Trinnvurdering trinn 2 og 3', 'Sikkerhetskurs på øvingsbane', 'Sikkerhetskurs på veg (4.1.1 til 4.1.4)', 'Førerprøve med bil'],
  total: 'Anslått totalpris', calcNote: 'Gebyrer til Statens vegvesen for teoriprøve, førerprøve og førerkort kommer i tillegg. Prisene er hentet fra prislisten vår.',
  sum: 'Ditt anslag', sumBtn: 'Bestill første kjøretime', officeNames: { stv: 'Stavanger', sns: 'Sandnes' },
};
const prEn = {
  eb: 'Prices 2026', h1: 'What does a licence cost?', lead: 'All prices in one place. Choose an office and licence, or work out an estimate for class B.', alt: 'Steering wheel and dashboard in a Skagen Trafikkskole BMW',
  calcBtn: 'Estimate class B', book: 'Book a lesson',
  officeH: 'Choose office', offer: 'Sandnes: 15% off for new class B students', offerSub: 'For students who start before 31.12.2026. The discount is valid until 30.06.2027.',
  listEb: 'Price list', listH: 'Prices by licence', diff: 'Price differs between Stavanger and Sandnes', free: 'Free', tbd: '[Add price]',
  tabs: [['b', 'Class B'], ['kurs', 'Theory and courses'], ['mc', 'Motorcycle'], ['henger', 'Trailer'], ['moped', 'Moped car']],
  calcEb: 'Price calculator', calcH: 'Estimate your class B cost', calcLead: 'The number of lessons varies from student to student. Move the slider to see what it means for the price.',
  gearL: 'Gearbox', gears: [['manual', 'Manual'], ['auto', 'Automatic']], lessonsL: 'Number of driving lessons', lessonsU: 'lessons',
  lines: ['Driving lessons', 'Basic traffic course', 'First aid', 'Night-time traffic course', 'Stage assessments 2 and 3', 'Safety course on a training track', 'Safety course on the road (4.1.1 to 4.1.4)', 'Driving test with car'],
  total: 'Estimated total', calcNote: 'Fees to the Norwegian Public Roads Administration for the theory test, driving test and licence come on top. Prices are from our price list.',
  sum: 'Your estimate', sumBtn: 'Book your first lesson', officeNames: { stv: 'Stavanger', sns: 'Sandnes' },
};
const priserBody = `${hero(B('p_hero'), '{{t.alt}}', '{{t.eb}}', '{{t.h1}}', '{{t.lead}}', `<a class="btn btn-red" href="#kalkulator">{{t.calcBtn}}${I.arrow}</a><a class="btn btn-line" href="Bestill.dc.html">{{t.book}}</a>`)}
<section style="padding:clamp(40px,5vw,64px) 0 clamp(56px,8vw,104px)">
<div class="wrap" style="display:flex;flex-direction:column;gap:28px">
<div style="display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:16px;padding:20px;border-radius:16px;background:#0E0E0E;color:#fff">
<span style="font-family:Google Sans Flex,system-ui,sans-serif;font-weight:500;font-size:20px;color:#fff">{{t.officeH}}</span>
<div role="group" style="display:inline-flex;gap:6px;padding:5px;border-radius:999px;background:#1C1C1C"><sc-for list="{{offices}}" as="o" hint-placeholder-count="2"><button class="tb" onClick="{{o.pick}}" aria-pressed="{{o.on}}" style="min-height:44px;padding:0 22px;border:0;border-radius:999px;background:{{o.bg}};color:#fff;font:600 16px Google Sans Flex,system-ui,sans-serif;cursor:pointer">{{o.label}}</button></sc-for></div>
</div>
<sc-if value="{{isSns}}" hint-placeholder-val="{{false}}"><div style="display:flex;flex-wrap:wrap;gap:8px 16px;align-items:center;padding:18px 22px;border-radius:20px;border:1.5px solid #E31119;background:#fff"><span style="padding:6px 12px;border-radius:999px;background:#E31119;color:#fff;font-weight:700;font-size:14px">-15 %</span><span style="font-weight:700;font-size:17px">{{t.offer}}</span><span style="font-size:16px;color:#6B6B6B">{{t.offerSub}}</span></div></sc-if>
${head('{{t.listEb}}', '{{t.listH}}', '')}
${chips('{{tabs}}')}
<div style="border:1px solid #E6E6E6;border-radius:16px;overflow:hidden">
<sc-for list="{{rows}}" as="r" hint-placeholder-count="5"><div style="display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:8px 16px;padding:18px 24px;border-bottom:1px solid #EEEEEE;background:#fff"><span style="display:flex;flex-direction:column;gap:2px"><span style="font-weight:600;font-size:17px">{{r.name}}</span><sc-if value="{{r.diff}}" hint-placeholder-val="{{false}}"><span style="font-size:14px;color:#E31119;font-weight:600">{{t.diff}}</span></sc-if></span><span style="font-family:Google Sans Flex,system-ui,sans-serif;font-weight:500;font-size:20px;color:{{r.color}}">{{r.price}}</span></div></sc-for>
</div>
</div>
</section>
<section id="kalkulator" style="${sec};background:#0E0E0E;color:#fff">
<div class="wrap" style="display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,420px),1fr));gap:clamp(32px,5vw,64px);align-items:start">
<div style="display:flex;flex-direction:column;gap:28px">
${head('{{t.calcEb}}', '{{t.calcH}}', '{{t.calcLead}}', false, true)}
<div style="display:flex;flex-direction:column;gap:10px"><span style="font-weight:600;color:#fff">{{t.gearL}}</span>${chips('{{gears}}')}</div>
<div style="display:flex;flex-direction:column;gap:12px"><label for="lessons" style="display:flex;justify-content:space-between;align-items:baseline;font-weight:600;color:#fff"><span>{{t.lessonsL}}</span><span style="font-family:Google Sans Flex,system-ui,sans-serif;font-weight:500;font-size:28px;color:#fff">{{lessons}} <span style="font-size:16px;font-weight:600;color:#A3A3A3">{{t.lessonsU}}</span></span></label>
<input id="lessons" type="range" min="5" max="45" step="1" value="{{lessons}}" onChange="{{setLessons}}" style="width:100%;height:44px;accent-color:#E31119;cursor:pointer"></div>
<p style="margin:0;font-size:14px;line-height:1.6;color:#A3A3A3">{{t.calcNote}}</p>
</div>
<div class="pad-sm" style="background:#fff;color:#000;border-radius:16px;padding:32px;display:flex;flex-direction:column;gap:6px">
<span style="font-size:14px;font-weight:700;color:#E31119;text-transform:uppercase;letter-spacing:0.08em">{{t.sum}} · {{officeName}}</span>
<sc-for list="{{lines}}" as="l" hint-placeholder-count="6"><div style="display:flex;justify-content:space-between;gap:16px;padding:12px 0;border-bottom:1px solid #EEEEEE;font-size:16px"><span style="color:#6B6B6B">{{l.k}}</span><span style="font-weight:700;white-space:nowrap">{{l.v}}</span></div></sc-for>
<div style="display:flex;justify-content:space-between;align-items:baseline;gap:16px;padding-top:16px"><span style="font-weight:700;font-size:17px">{{t.total}}</span><span style="font-family:Google Sans Flex,system-ui,sans-serif;font-weight:500;font-size:clamp(32px,3.6vw,44px);letter-spacing:-0.03em;color:#E31119;white-space:nowrap">{{total}}</span></div>
<a class="btn btn-red" href="Bestill.dc.html" style="margin-top:16px">{{t.sumBtn}}${I.arrow}</a>
</div>
</div>
</section>`;
const priserEx = `${OPT}
const PR=${JSON.stringify(PR)};
const office=s.office||'stv', tab=s.tab||'b', gear=s.gear||'manual', lessons=s.lessons||20;
const en=lang==='en'; const fmt=(n)=>(en?n.toLocaleString('en-US'):n.toLocaleString('nb-NO').replace(/[\\u00a0\\u202f]/g,' '))+' kr';
const rows=PR[tab].map(r=>{const v=office==='sns'?r[3]:r[2];return {name:en?r[1]:r[0],price:v===null?t.tbd:(v===0?t.free:fmt(v)),color:v===null?'#616161':'#000',diff:r[2]!==r[3]};});
const lp=gear==='auto'?985:1015, tp=gear==='auto'?2950:3050;
const vals=[lessons*lp,1950,900,2200,lp+(gear==='auto'?1315:1355),7100,11550,tp];
const lines=t.lines.map((k,i)=>({k:i===0?(k+' ('+lessons+' × '+fmt(lp)+')'):k,v:fmt(vals[i])}));
const ex={rows,lines,lessons,total:fmt(vals.reduce((a,b)=>a+b,0)),isSns:office==='sns',officeName:t.officeNames[office],
 offices:[['stv','Stavanger'],['sns','Sandnes']].map(([v,l])=>({label:l,on:office===v,bg:office===v?'#E31119':'transparent',pick:()=>this.setState({office:v})})),
 tabs:opt(t.tabs,tab,'tab',false), gears:opt(t.gears,gear,'gear',true),
 setLessons:(e)=>this.setState({lessons:+e.target.value})};`;

// ================= KURS
const KR = [
  ['tg', 'stv'], ['tg', 'sns'], ['night', 'stv'], ['night', 'sns'], ['online', 'net'], ['bane', 'stv'], ['led', 'stv'], ['led', 'sns'],
];
const kursNo = {
  eb: 'Kurs og datoer', h1: 'Finn neste kurs', lead: 'Se kommende kurs i Stavanger og Sandnes, og meld deg på direkte. Datoene oppdateres fra TABS.', alt: 'To opplæringsbiler fra Skagen Trafikkskole på landevei',
  officeL: 'Avdeling', typeL: 'Kurs',
  offices: [['all', 'Alle'], ['stv', 'Stavanger'], ['sns', 'Sandnes']],
  types: [['all', 'Alle kurs'], ['tg', 'Trafikalt grunnkurs'], ['night', 'Trafikant i mørket'], ['online', 'Teorikurs på nett'], ['bane', 'Sikkerhetskurs bane'], ['led', 'Ledsagerkveld']],
  names: { tg: 'Trafikalt grunnkurs', night: 'Trafikant i mørket', online: 'Nettbasert teorikurs, live på Teams', bane: 'Sikkerhetskurs på øvingsbane', led: 'Ledsagerkveld for foreldre' },
  price: { tg: '1 950 kr', night: '2 200 kr', online: '2 490 kr', bane: '7 100 kr', led: 'Gratis' },
  place: { stv: 'Stavanger', sns: 'Sandnes', net: 'Nett, fem kvelder' },
  date: '[Dato]', time: '[Klokkeslett]', seats: '[Ledige plasser]', signup: 'Meld deg på', none: 'Ingen kurs med dette filteret akkurat nå. Ring oss, så finner vi en løsning.',
  listH: 'Kommende datoer', feEb: 'Populære kurs', feH: 'Kurs du må gjennom',
  feA: { h: 'Trafikant i mørket', p: 'Obligatorisk del av grunnkurset. Holdes når det er mørkt, så datoene følger årstiden.', price: '2 200 kr' },
    feB: { h: 'Sikkerhetskurs på øvingsbane', p: 'Glatt føre og nødbrems på lukket bane, i trinn 3 for klasse B.', price: '7 100 kr' },
  onH: 'Nettbasert teorikurs', onP: 'Live på Teams over fem ettermiddager. Med bestått- og fornøydgaranti.', onPrice: '2 490 kr', onEn: 'På engelsk: 2 900 kr',
  altNight: 'Bil med lykter på mørk vei om kvelden', altBane: 'Bil på våt vei mellom snødekte fjell',
};
const kursEn = {
  eb: 'Courses and dates', h1: 'Find your next course', lead: 'See upcoming courses in Stavanger and Sandnes, and sign up directly. Dates are updated from TABS.', alt: 'Two Skagen Trafikkskole training cars on a country road',
  officeL: 'Office', typeL: 'Course',
  offices: [['all', 'All'], ['stv', 'Stavanger'], ['sns', 'Sandnes']],
  types: [['all', 'All courses'], ['tg', 'Basic traffic course'], ['night', 'Night-time traffic'], ['online', 'Online theory'], ['bane', 'Track safety course'], ['led', 'Supervisor evening']],
  names: { tg: 'Basic traffic course', night: 'Night-time traffic course', online: 'Online theory course, live on Teams', bane: 'Safety course on a training track', led: 'Supervisor evening for parents' },
  price: { tg: '1,950 kr', night: '2,200 kr', online: '2,490 kr', bane: '7,100 kr', led: 'Free' },
  place: { stv: 'Stavanger', sns: 'Sandnes', net: 'Online, five evenings' },
  date: '[Date]', time: '[Time]', seats: '[Places left]', signup: 'Sign up', none: 'No courses match this filter right now. Call us and we will find a solution.',
  listH: 'Upcoming dates', feEb: 'Popular courses', feH: 'Courses you need to take',
  feA: { h: 'Night-time traffic course', p: 'Mandatory part of the basic course. Held when it is dark, so dates follow the season.', price: '2,200 kr' },
    feB: { h: 'Safety course on a training track', p: 'Slippery roads and emergency braking on a closed track, in stage 3 of class B.', price: '7,100 kr' },
  onH: 'Online theory course', onP: 'Live on Teams over five afternoons. With a pass and satisfaction guarantee.', onPrice: '2,490 kr', onEn: 'In English: 2,900 kr',
  altNight: 'Car with headlights on a dark road at night', altBane: 'Car on a wet road between snowy mountains',
};
const kursBody = `${hero(B('kurs_hero'), '{{t.alt}}', '{{t.eb}}', '{{t.h1}}', '{{t.lead}}', `<a class="btn btn-red" href="#datoer">{{t.listH}}${I.arrow}</a>`)}
<section style="padding:clamp(40px,5vw,64px) 0 clamp(56px,8vw,104px)">
<div class="wrap" style="display:flex;flex-direction:column;gap:32px">
${head('{{t.feEb}}', '{{t.feH}}', '')}
<div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,300px),1fr));gap:16px">
<div style="border:1px solid #E6E6E6;border-radius:16px;padding:0 0 24px;overflow:hidden;display:flex;flex-direction:column;gap:18px"><div style="overflow:hidden;aspect-ratio:16 / 10;background:#000"><img src="${B('k_night')}" alt="{{t.altNight}}" style="width:100%;height:100%;object-fit:cover;display:block"></div><div style="padding:0 24px;display:flex;flex-direction:column;gap:8px"><span style="font-family:Google Sans Flex,system-ui,sans-serif;font-weight:500;font-size:22px">{{t.feA.h}}</span><span style="font-size:16px;line-height:1.55;color:#6B6B6B">{{t.feA.p}}</span><span style="font-weight:500;font-size:18px;color:#E31119">{{t.feA.price}}</span></div></div>
<div style="border:1px solid #E6E6E6;border-radius:16px;padding:0 0 24px;overflow:hidden;display:flex;flex-direction:column;gap:18px"><div style="overflow:hidden;aspect-ratio:16 / 10;background:#F6F6F6"><img src="${B('k_bane')}" alt="{{t.altBane}}" style="width:100%;height:100%;object-fit:cover;display:block"></div><div style="padding:0 24px;display:flex;flex-direction:column;gap:8px"><span style="font-family:Google Sans Flex,system-ui,sans-serif;font-weight:500;font-size:22px">{{t.feB.h}}</span><span style="font-size:16px;line-height:1.55;color:#6B6B6B">{{t.feB.p}}</span><span style="font-weight:500;font-size:18px;color:#E31119">{{t.feB.price}}</span></div></div>
<div style="background:#0E0E0E;color:#fff;border-radius:16px;padding:32px;display:flex;flex-direction:column;gap:14px;justify-content:space-between"><span style="width:56px;height:56px;border-radius:12px;background:#E31119;display:flex;align-items:center;justify-content:center"><svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="2" y="4" width="20" height="13" rx="2"></rect><path d="M8 21h8M12 17v4"></path></svg></span><span style="font-family:Google Sans Flex,system-ui,sans-serif;font-weight:500;font-size:28px;color:#fff">{{t.onH}}</span><span style="font-size:16px;line-height:1.6;color:#D6D6D6">{{t.onP}}</span><span style="font-family:Google Sans Flex,system-ui,sans-serif;font-weight:500;font-size:40px;color:#fff">{{t.onPrice}}</span><span style="font-size:16px;color:#D6D6D6">{{t.onEn}}</span></div>
</div>
</div>
</section>
<section id="datoer" style="${sec};background:#F6F6F6">
<div class="wrap" style="display:flex;flex-direction:column;gap:24px">
<h2 style="font-size:clamp(30px,4vw,52px);line-height:1.06;font-weight:500">{{t.listH}}</h2>
<div style="display:flex;flex-direction:column;gap:10px"><span style="font-size:14px;font-weight:700;text-transform:uppercase;letter-spacing:0.08em;color:#6B6B6B">{{t.officeL}}</span>${chips('{{offices}}')}</div>
<div style="display:flex;flex-direction:column;gap:10px"><span style="font-size:14px;font-weight:700;text-transform:uppercase;letter-spacing:0.08em;color:#6B6B6B">{{t.typeL}}</span>${chips('{{types}}')}</div>
<div style="display:flex;flex-direction:column;gap:12px;margin-top:8px">
<sc-for list="{{rows}}" as="x" hint-placeholder-count="5"><div style="display:flex;flex-wrap:wrap;align-items:center;gap:16px 20px;padding:16px;border-radius:16px;background:#fff"><div style="width:76px;height:76px;border-radius:12px;background:#F6F6F6;display:flex;flex-direction:column;align-items:center;justify-content:center;flex-shrink:0;text-align:center"><span style="font-family:Google Sans Flex,system-ui,sans-serif;font-weight:500;font-size:16px">{{t.date}}</span></div><div style="flex:1 1 240px;display:flex;flex-direction:column;gap:6px"><span style="font-family:Google Sans Flex,system-ui,sans-serif;font-weight:500;font-size:20px">{{x.name}}</span><span style="display:flex;flex-wrap:wrap;gap:6px 16px;font-size:16px;color:#6B6B6B"><span style="display:inline-flex;align-items:center;gap:6px">${I.pin}{{x.place}}</span><span style="display:inline-flex;align-items:center;gap:6px">${I.clock}{{t.time}}</span><span>{{t.seats}}</span></span></div><span style="font-weight:500;font-size:18px">{{x.price}}</span><a class="btn btn-red" href="{{x.href}}" style="min-height:44px">{{t.signup}}${I.ext}</a></div></sc-for>
<sc-if value="{{empty}}" hint-placeholder-val="{{false}}"><p style="margin:0;padding:24px;border-radius:16px;background:#fff;font-size:16px;color:#6B6B6B">{{t.none}}</p></sc-if>
</div>
</div>
</section>`;
const kursEx = `${OPT}
const KR=${JSON.stringify(KR)};
const off=s.off||'all', ty=s.ty||'all';
const rows=KR.filter(([k,o])=>(ty==='all'||ty===k)&&(off==='all'||o===off||o==='net')).map(([k,o])=>({name:t.names[k],place:t.place[o],price:t.price[k],href:o==='sns'?'https://skagensandnes.tabs.no/kalender':'https://skagentrafikkskole.tabs.no/kalender'}));
const ex={rows,empty:rows.length===0,offices:opt(t.offices,off,'off',false),types:opt(t.types,ty,'ty',false)};`;

// ================= BESTILL
const bkNo = {
  eb: 'Bestill time', h1: 'Bestill på under ett minutt', lead: 'Svar på tre korte spørsmål. Så sender vi deg rett til riktig kalender i TABS, der du velger tid.',
  q1: 'Hva vil du ta?', q2: 'Hvilken avdeling passer best?', q3: 'Manuell eller automat?',
  lics: [['b', 'Bil, klasse B'], ['tg', 'Trafikalt grunnkurs'], ['am', 'Mopedbil, AM147'], ['mc', 'Motorsykkel'], ['be', 'Bil og henger']],
  offs: [['stv', 'Stavanger · Kannikgata 22'], ['sns', 'Sandnes · Jærveien 15']], gears: [['manual', 'Manuell'], ['auto', 'Automat']],
  sumH: 'Ditt valg', pick: 'Ikke valgt ennå', go: 'Fortsett til TABS', goLater: 'Svar på spørsmålene først', newU: 'Ny elev? Du lager bruker i TABS i neste steg. Det tar to minutter.',
  call: 'Vil du heller ringe?', alt: 'Opplæringsbilen BMW i4 fra Skagen Trafikkskole', labels: ['Førerkort', 'Avdeling', 'Girkasse'], tgNote: 'Trafikalt grunnkurs bestilles på en fast dato.', tgLink: 'Se kursdatoer',
  sns: 'Sandnes: 15 % rabatt for nye elever i klasse B som starter før 31.12.2026.',
};
const bkEn = {
  eb: 'Book a lesson', h1: 'Book in under a minute', lead: 'Answer three short questions. Then we send you straight to the right calendar in TABS, where you pick a time.',
  q1: 'What do you want to take?', q2: 'Which office suits you best?', q3: 'Manual or automatic?',
  lics: [['b', 'Car, class B'], ['tg', 'Basic traffic course'], ['am', 'Moped car, AM147'], ['mc', 'Motorcycle'], ['be', 'Car and trailer']],
  offs: [['stv', 'Stavanger · Kannikgata 22'], ['sns', 'Sandnes · Jærveien 15']], gears: [['manual', 'Manual'], ['auto', 'Automatic']],
  sumH: 'Your choice', pick: 'Not chosen yet', go: 'Continue to TABS', goLater: 'Answer the questions first', newU: 'New student? You create a user in TABS in the next step. It takes two minutes.',
  call: 'Rather call us?', alt: 'The Skagen Trafikkskole BMW i4 training car', labels: ['Licence', 'Office', 'Gearbox'], tgNote: 'The basic traffic course is booked on a set date.', tgLink: 'See course dates',
  sns: 'Sandnes: 15% off for new class B students who start before 31.12.2026.',
};
const qCard = (n, q, list, show = '') => `${show ? `<sc-if value="{{${show}}}" hint-placeholder-val="{{true}}">` : ''}<div class="pad-sm" style="border:1px solid #E6E6E6;border-radius:16px;padding:28px;display:flex;flex-direction:column;gap:18px;opacity:{{${list}Op}}">
<div style="display:flex;align-items:center;gap:14px"><span style="width:40px;height:40px;border-radius:50%;background:{{${list}Dot}};color:#fff;display:flex;align-items:center;justify-content:center;font-weight:500;flex-shrink:0">${n}</span><h2 style="font-size:clamp(22px,2.2vw,28px);font-weight:500">{{t.${q}}}</h2></div>
<div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,200px),1fr));gap:10px"><sc-for list="{{${list}}}" as="o" hint-placeholder-count="3"><button onClick="{{o.pick}}" aria-pressed="{{o.on}}" style="min-height:60px;padding:14px 18px;border-radius:12px;border:0;background:{{o.bg}};color:{{o.fg}};font:600 16px/1.3 Google Sans Flex,system-ui,sans-serif;text-align:left;cursor:pointer;display:flex;align-items:center;justify-content:space-between;gap:10px">{{o.label}}<span aria-hidden="true" style="width:22px;height:22px;border-radius:50%;border:2px solid {{o.ring}};background:{{o.dot}};flex-shrink:0"></span></button></sc-for></div>
</div>${show ? '</sc-if>' : ''}`;
const bestillBody = `<section style="padding:clamp(32px,5vw,64px) 0 clamp(56px,8vw,104px)">
<div class="wrap" style="display:flex;flex-direction:column;gap:clamp(28px,4vw,44px)">
<div style="display:flex;flex-direction:column;gap:18px;max-width:760px">
<span style="align-self:flex-start;display:inline-flex;align-items:center;gap:8px;padding:8px 16px;border-radius:999px;background:#F6F6F6;font-size:14px;font-weight:600"><span style="width:8px;height:8px;border-radius:50%;background:#E31119"></span>{{t.eb}}</span>
<h1 style="font-size:clamp(36px,5vw,64px);line-height:1.03;font-weight:500">{{t.h1}}</h1>
<p style="margin:0;font-size:18px;line-height:1.6;color:#6B6B6B">{{t.lead}}</p>
</div>
<div style="display:flex;flex-wrap:wrap;gap:24px;align-items:flex-start">
<div style="flex:999 1 560px;min-width:0;display:flex;flex-direction:column;gap:16px">
${qCard(1, 'q1', 'lics')}
${qCard(2, 'q2', 'offs')}
${qCard(3, 'q3', 'gears', 'showGear')}
</div>
<aside style="flex:1 1 340px;min-width:0;border-radius:16px;overflow:hidden;background:#0E0E0E;color:#fff">
<div style="aspect-ratio:16 / 10;background:#111"><img src="${B('book')}" alt="{{t.alt}}" style="width:100%;height:100%;object-fit:cover;display:block"></div>
<div style="padding:28px;display:flex;flex-direction:column;gap:14px">
<h2 style="font-size:26px;font-weight:500;color:#fff">{{t.sumH}}</h2>
<sc-for list="{{sum}}" as="r" hint-placeholder-count="3"><div style="display:flex;justify-content:space-between;gap:16px;padding:10px 0;border-bottom:1px solid #2B2B2B;font-size:16px"><span style="color:#BDBDBD">{{r.k}}</span><span style="font-weight:700;color:{{r.c}};text-align:right">{{r.v}}</span></div></sc-for>
<sc-if value="{{isTg}}" hint-placeholder-val="{{false}}"><p style="margin:0;font-size:16px;color:#E0E0E0">{{t.tgNote}} <a href="Kurs.dc.html" style="color:#fff;font-weight:700">{{t.tgLink}}</a></p></sc-if>
<sc-if value="{{isSnsB}}" hint-placeholder-val="{{false}}"><p style="margin:0;padding:12px 14px;border-radius:14px;background:#E31119;color:#fff;font-size:14px;font-weight:600;line-height:1.5">{{t.sns}}</p></sc-if>
<sc-if value="{{ready}}" hint-placeholder-val="{{false}}"><a class="tb" href="{{tabsUrl}}" style="display:flex;align-items:center;justify-content:center;gap:8px;height:44px;min-height:44px;border-radius:999px;background:#E31119;color:#fff;text-decoration:none;font-weight:700;font-size:16px">{{t.go}}${I.ext}</a></sc-if>
<sc-if value="{{notReady}}" hint-placeholder-val="{{true}}"><button class="tb" disabled="disabled" style="height:44px;min-height:44px;border-radius:999px;border:0;background:#2A2A2A;color:#BDBDBD;font:700 16px Google Sans Flex,system-ui,sans-serif">{{t.goLater}}</button></sc-if>
<p style="margin:0;font-size:14px;line-height:1.6;color:#A3A3A3">{{t.newU}}</p>
<div style="border-top:1px solid #2B2B2B;padding-top:14px;display:flex;flex-direction:column;gap:6px"><span style="font-weight:700">{{t.call}}</span><a href="tel:+4751567310" style="color:#fff;text-decoration:none;display:flex;align-items:center;gap:8px;min-height:40px">${I.phone}Stavanger 51 56 73 10</a><a href="tel:+4751662184" style="color:#fff;text-decoration:none;display:flex;align-items:center;gap:8px;min-height:40px">${I.phone}Sandnes 51 66 21 84</a></div>
</div>
</aside>
</div>
</div>
</section>`;
const bestillEx = `const lic=s.lic||'', off=s.off||'', gear=s.gear||'';
const pk=(arr,cur,key)=>arr.map(([v,l])=>({label:l,on:cur===v,bg:cur===v?'#000':'#F2F2F2',fg:cur===v?'#fff':'#000',bd:cur===v?'#000':'#F2F2F2',ring:cur===v?'#fff':'#BDBDBD',dot:cur===v?'#E31119':'transparent',pick:()=>this.setState({[key]:v})}));
const showGear=lic==='b';
const ready=!!lic&&!!off&&(!showGear||!!gear);
const nm=(arr,v)=>{const f=arr.find(a=>a[0]===v);return f?f[1]:t.pick;};
const sum=[{k:t.labels[0],v:nm(t.lics,lic),c:lic?'#fff':'#BDBDBD'},{k:t.labels[1],v:off?nm(t.offs,off).split(' · ')[0]:t.pick,c:off?'#fff':'#BDBDBD'}].concat(showGear?[{k:t.labels[2],v:nm(t.gears,gear),c:gear?'#fff':'#BDBDBD'}]:[]);
const ex={lics:pk(t.lics,lic,'lic'),offs:pk(t.offs,off,'off'),gears:pk(t.gears,gear,'gear'),licsOp:1,offsOp:lic?1:0.55,gearsOp:off?1:0.55,licsDot:lic?'#E31119':'#000',offsDot:off?'#E31119':'#000',gearsDot:gear?'#E31119':'#000',
 showGear,ready,notReady:!ready,sum,isTg:lic==='tg',isSnsB:off==='sns'&&lic==='b',tabsUrl:off==='sns'?'https://skagensandnes.tabs.no/kalender':'https://skagentrafikkskole.tabs.no/kalender'};`;

module.exports = {
  'Priser.dc.html': page({ title: 'Priser', active: 'priser', body: priserBody, no: prNo, en: prEn, ex: priserEx, h: 3600 }),
  'Kurs.dc.html': page({ title: 'Kurs og datoer', active: 'kurs', body: kursBody, no: kursNo, en: kursEn, ex: kursEx, h: 3600 }),
  'Bestill.dc.html': page({ title: 'Bestill time', active: 'bestill', body: bestillBody, no: bkNo, en: bkEn, ex: bestillEx, h: 2000 }),
};
