const { B, I, head, hero, facts, faqBlock, FAQ_JS, page } = require('./lib');

const sec = 'padding:clamp(56px,8vw,104px) 0';
const btns = `<a class="btn btn-red" href="Bestill.dc.html">{{t.book}}${I.arrow}</a><a class="btn btn-line" href="Priser.dc.html">{{t.prices}}</a>`;
const factsHole = `<div class="st" style="display:grid;grid-template-columns:repeat(auto-fit,minmax(150px,1fr));gap:12px;max-width:600px"><sc-for list="{{t.facts}}" as="f" hint-placeholder-count="3"><div style="border:1px solid #E6E6E6;border-radius:12px;padding:14px 16px;display:flex;flex-direction:column;gap:4px"><span style="font-size:14px;color:#6B6B6B">{{f.k}}</span><span style="font-family:Google Sans Flex,system-ui,sans-serif;font-weight:500;font-size:18px;color:#000">{{f.v}}</span></div></sc-for></div>`;

// numbered cards on white
const cards = (eb, h, lead, list, dark = false) => `<section style="${sec};${dark ? 'background:#0E0E0E;color:#fff' : ''}">
<div class="wrap" style="display:flex;flex-direction:column;gap:40px">
${head(eb, h, lead, false, dark)}
<div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,240px),1fr));${dark ? 'gap:1px;background:#262626;border:1px solid #262626' : 'gap:14px'}">
<sc-for list="${list}" as="x" hint-placeholder-count="4"><div class="pad-sm" style="padding:32px 28px;display:flex;flex-direction:column;gap:12px;${dark ? 'background:#0E0E0E' : 'background:#fff;border:1px solid #EDEDED;border-radius:16px;box-shadow:0 10px 30px rgba(0,0,0,0.04)'}"><span style="font-family:Google Sans Flex,system-ui,sans-serif;font-weight:400;font-size:40px;color:#E31119;letter-spacing:-0.03em">{{x.n}}</span><span style="font-family:Google Sans Flex,system-ui,sans-serif;font-weight:500;font-size:21px;color:${dark ? '#fff' : '#000'}">{{x.h}}</span><span style="font-size:16px;line-height:1.6;color:${dark ? '#D0D0D0' : '#616161'}">{{x.p}}</span></div></sc-for>
</div>
</div>
</section>`;

// pricing cards (Drivex style)
const pricing = (eb, h, lead, bg = '#F6F6F6') => `<section style="${sec};background:${bg}">
<div class="wrap" style="display:flex;flex-direction:column;gap:40px">
${head(eb, h, lead)}
<div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,260px),1fr));gap:16px;align-items:stretch">
<sc-for list="{{t.cards}}" as="p" hint-placeholder-count="3"><div class="pad-sm" style="border-radius:16px;padding:28px;display:flex;flex-direction:column;gap:16px;background:{{p.bg}};color:{{p.fg}};border:1px solid {{p.bd}}">
<div style="display:flex;justify-content:space-between;align-items:center;gap:12px;flex-wrap:wrap"><span style="font-family:Google Sans Flex,system-ui,sans-serif;font-weight:500;font-size:20px">{{p.name}}</span><sc-if value="{{p.badge}}" hint-placeholder-val="{{false}}"><span style="padding:6px 12px;border-radius:999px;background:#E31119;color:#fff;font-size:14px;font-weight:700">{{p.badge}}</span></sc-if></div>
<span style="font-family:Google Sans Flex,system-ui,sans-serif;font-weight:500;font-size:clamp(34px,3.4vw,44px);letter-spacing:-0.03em">{{p.price}}</span>
<span style="font-size:16px;line-height:1.55;color:{{p.sub}}">{{p.note}}</span>
<div style="display:flex;flex-direction:column;gap:10px;border-top:1px solid {{p.bd}};padding-top:16px;flex:1"><sc-for list="{{p.items}}" as="it" hint-placeholder-count="3"><span style="display:flex;gap:10px;align-items:flex-start;font-size:16px;line-height:1.5"><span style="color:#E31119;flex-shrink:0;margin-top:2px">${I.check}</span>{{it}}</span></sc-for></div>
<a class="tb" href="Bestill.dc.html" style="display:flex;align-items:center;justify-content:center;gap:8px;height:44px;min-height:44px;border-radius:999px;text-decoration:none;font-weight:700;font-size:16px;background:{{p.btnBg}};color:{{p.btnFg}}">{{t.book}}</a>
</div></sc-for>
</div>
<sc-if value="{{t.priceNote}}" hint-placeholder-val="{{true}}"><p style="margin:0;font-size:14px;color:#6B6B6B;line-height:1.6">{{t.priceNote}}</p></sc-if>
</div>
</section>`;

const darkCta = `<section style="padding:0 0 clamp(56px,8vw,104px)"><div class="wrap"><div class="pad-sm" style="background:#0E0E0E;color:#fff;border-radius:20px;padding:clamp(28px,5vw,56px);display:flex;flex-wrap:wrap;gap:24px;align-items:center;justify-content:space-between">
<div style="display:flex;flex-direction:column;gap:10px;max-width:640px"><h2 style="font-size:clamp(28px,3.4vw,44px);line-height:1.08;font-weight:500;color:#fff">{{t.ctaH}}</h2><p style="margin:0;font-size:17px;line-height:1.6;color:#D6D6D6">{{t.ctaP}}</p></div>
<div style="display:flex;gap:12px;flex-wrap:wrap"><a class="btn btn-red" href="Bestill.dc.html">{{t.book}}${I.arrow}</a><a class="btn btn-ghost" href="Kontakt.dc.html">{{t.ask}}</a></div>
</div></div></section>`;

const W = { bg: '#fff', fg: '#000', bd: '#E6E6E6', sub: '#616161', btnBg: '#000', btnFg: '#fff' };
const K = { bg: '#000', fg: '#fff', bd: '#2E2E2E', sub: '#D0D0D0', btnBg: '#E31119', btnFg: '#fff' };
const card = (o, base = W) => Object.assign({ badge: '' }, base, o);
const common = {
  no: { book: 'Bestill time', prices: 'Se alle priser', ask: 'Spør oss', ctaH: 'Usikker på hva du trenger?', ctaP: 'Ring eller send oss en melding, så hjelper vi deg å legge en plan.' },
  en: { book: 'Book a lesson', prices: 'See all prices', ask: 'Ask us', ctaH: 'Not sure what you need?', ctaP: 'Call or send us a message and we will help you make a plan.' },
};
const mk = (no, en) => ({ no: Object.assign({}, common.no, no), en: Object.assign({}, common.en, en) });

// ---------- Klasse B
const bil = mk({
  eb: 'Klasse B · personbil', h1: 'Ta lappen på bil', lead: 'Vi tilbyr opplæring på både manuell og automatgir. Trafikklæreren tilpasser timene til deg, enten du har øvd mye privat eller aldri har kjørt før.', alt: 'Hvit opplæringsbil fra Skagen Trafikkskole i solnedgang ved en steinkirke',
  facts: [{ k: 'Alder', v: 'Øve fra 16, lappen fra 18' }, { k: 'Kjøretime', v: 'Fra 985 kr' }, { k: 'Girkasse', v: 'Manuell og automat' }],
  stEb: 'Opplæringen', stH: 'Fire trinn, i ditt tempo', stLead: 'Etter trinn 3 skal du kjøre tilnærmet selvstendig. Mange øver mye privat mellom timene.',
  steps: [
    { n: '01', h: 'Trafikalt grunnkurs', p: 'Obligatorisk teori, førstehjelp og trafikant i mørket. Tas før du øvelseskjører.' },
    { n: '02', h: 'Grunnleggende kjøretrening', p: 'Bilen, kjøreteknikk og enkle trafikksituasjoner. Avsluttes med trinnvurdering.' },
    { n: '03', h: 'Trafikal del', p: 'Variert trafikk, sikkerhetskurs på øvingsbane og ny trinnvurdering.' },
    { n: '04', h: 'Avsluttende opplæring', p: 'Sikkerhetskurs på veg, totalt 13 timer obligatorisk. Så venter førerprøven.' },
  ],
  gEb: 'Manuell eller automat', gH: 'Velg girkassen som passer deg', gLead: 'Prisene er nesten like. Forskjellen er hva førerkortet gir deg lov til å kjøre etterpå.', gAlt: 'Førerplass i en opplæringsbil med ratt og girspak',
  gear: [
    { name: 'Manuell', a: 'Kjøretime 1 015 kr', b: 'Førerprøve med bil 3 050 kr', c: 'Du kan kjøre både manuell og automat' },
    { name: 'Automat', a: 'Kjøretime 985 kr', b: 'Førerprøve med bil 2 950 kr', c: 'Førerkortet gjelder bare automatgir' },
  ],
  cardsEb: 'Inkludert og tillegg', cardsH: 'Dette får du med klasse B', cardsLead: 'Vi gir deg verktøy som gjør hver kjøretime mer effektiv.',
  cards: [
    card({ name: 'Teorifilm.no', price: 'Gratis', note: '24 måneders tilgang for alle som starter klasse B hos oss. Verdi 3 000 kr.', items: ['Filmer fra læreplanen', 'Tekstet på 16 språk', 'Tematest etter hver film'] }),
    card({ name: 'Nettbasert teorikurs', price: '2 490 kr', badge: 'Bestått-garanti', note: 'Live på Teams over fem ettermiddager, med Learn Digital.', items: ['Still spørsmål muntlig eller i chat', 'Fornøydgaranti etter første kveld', 'Ta kurset på nytt hvis du stryker'] }, K),
    card({ name: 'På engelsk', price: '2 900 kr', note: 'Nettbasert teorikurs på engelsk. Alle kjøretimer kan også tas på engelsk.', items: ['Samme garanti som på norsk', 'Trafikklærere som snakker engelsk', 'Teorifilm.no med engelsk tekst'] }),
  ],
  priceNote: '',
  faqEb: 'Spørsmål og svar', faqH: 'Det elever lurer på',
  faq: [
    { q: 'Hvor mange kjøretimer trenger jeg?', a: 'Det varierer. Det avhenger av hvor mye du øver privat, hvilken erfaring du har og hvor raskt du vil bli ferdig. Vi lager en plan sammen med deg.' },
    { q: 'Når kan jeg begynne?', a: 'Du kan ta trafikalt grunnkurs fra du er 15 og øvelseskjøre fra 16 år. Det lønner seg å starte tidlig.' },
    { q: 'Kan jeg kjøre før eller etter skolen?', a: 'Ja. Vi kan ta timer tidlig om morgenen, i fritimer eller etter skolen. Du bestiller selv i TABS-appen.' },
    { q: 'Kan jeg ha timene på engelsk?', a: 'Ja, alle teorikurs og kjøretimer kan tas på engelsk.' },
    { q: 'Hvordan lærer jeg sikkerhetskontroll?', a: 'Som elev hos oss logger du inn på teorifilm.no og ser filmen om sikkerhetskontroll. Der finner du også filmer og teorioppgaver til alle øvelsene i læreplanen.' },
    { q: 'Hva koster lappen totalt?', a: 'Det avhenger av hvor mange timer du trenger. Bruk priskalkulatoren på prissiden for et anslag.' },
  ],
}, {
  eb: 'Class B · car', h1: 'Get your car licence', lead: 'We teach both manual and automatic. Your instructor adapts the lessons to you, whether you have practised a lot privately or never driven before.', alt: 'White Skagen Trafikkskole training car at sunset by a stone church',
  facts: [{ k: 'Age', v: 'Practise from 16, licence at 18' }, { k: 'Lesson', v: 'From 985 kr' }, { k: 'Gearbox', v: 'Manual and automatic' }],
  stEb: 'The training', stH: 'Four stages, at your pace', stLead: 'After stage 3 you should drive almost on your own. Many students practise a lot privately between lessons.',
  steps: [
    { n: '01', h: 'Basic traffic course', p: 'Mandatory theory, first aid and night-time traffic. Taken before you start practice driving.' },
    { n: '02', h: 'Basic vehicle control', p: 'The car, driving technique and simple traffic situations. Ends with a stage assessment.' },
    { n: '03', h: 'Driving in traffic', p: 'Varied traffic, a safety course on a training track and a new stage assessment.' },
    { n: '04', h: 'Final training', p: 'Road safety course, 13 mandatory hours in total. Then the driving test.' },
  ],
  gEb: 'Manual or automatic', gH: 'Choose the gearbox that suits you', gLead: 'The prices are almost the same. The difference is what your licence lets you drive afterwards.', gAlt: 'Driver seat in a training car with steering wheel and gear stick',
  gear: [
    { name: 'Manual', a: 'Lesson 1,015 kr', b: 'Driving test with car 3,050 kr', c: 'You can drive both manual and automatic' },
    { name: 'Automatic', a: 'Lesson 985 kr', b: 'Driving test with car 2,950 kr', c: 'Your licence covers automatic only' },
  ],
  cardsEb: 'Included and extras', cardsH: 'What you get with class B', cardsLead: 'We give you tools that make every lesson count.',
  cards: [
    card({ name: 'Teorifilm.no', price: 'Free', note: '24 months of access for everyone starting class B with us. Worth 3,000 kr.', items: ['Videos from the curriculum', 'Subtitled in 16 languages', 'Topic test after each video'] }),
    card({ name: 'Online theory course', price: '2,490 kr', badge: 'Pass guarantee', note: 'Live on Teams over five afternoons, with Learn Digital.', items: ['Ask out loud or in the chat', 'Satisfaction guarantee after night one', 'Retake the course if you fail'] }, K),
    card({ name: 'In English', price: '2,900 kr', note: 'Online theory course in English. All driving lessons can also be in English.', items: ['Same guarantee as in Norwegian', 'English-speaking instructors', 'Teorifilm.no with English subtitles'] }),
  ],
  priceNote: '',
  faqEb: 'Questions and answers', faqH: 'What students ask',
  faq: [
    { q: 'How many lessons do I need?', a: 'It varies. It depends on how much you practise privately, your experience and how fast you want to finish. We make a plan with you.' },
    { q: 'When can I start?', a: 'You can take the basic traffic course from 15 and practise driving from 16. It pays to start early.' },
    { q: 'Can I drive before or after school?', a: 'Yes. We can do lessons early in the morning, in free periods or after school. You book yourself in the TABS app.' },
    { q: 'Can I have lessons in English?', a: 'Yes, all theory courses and driving lessons are available in English.' },
    { q: 'How do I learn the safety check?', a: 'As our student you log in to teorifilm.no and watch the video about the safety check. There you also find videos and theory questions for every exercise in the curriculum.' },
    { q: 'What does the licence cost in total?', a: 'It depends on how many lessons you need. Use the price calculator on the prices page for an estimate.' },
  ],
});
const bilBody = `${hero(B('b_hero'), '{{t.alt}}', '{{t.eb}}', '{{t.h1}}', '{{t.lead}}', btns, factsHole)}
${cards('{{t.stEb}}', '{{t.stH}}', '{{t.stLead}}', '{{t.steps}}', true)}
<section style="${sec}">
<div class="wrap" style="display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,420px),1fr));gap:clamp(32px,5vw,64px);align-items:center">
<div style="border-radius:16px;overflow:hidden;aspect-ratio:4 / 3;background:#F6F6F6"><img src="${B('b_gear')}" alt="{{t.gAlt}}" style="width:100%;height:100%;object-fit:cover;display:block"></div>
<div style="display:flex;flex-direction:column;gap:28px">${head('{{t.gEb}}', '{{t.gH}}', '{{t.gLead}}')}
<div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,220px),1fr));gap:12px"><sc-for list="{{t.gear}}" as="g" hint-placeholder-count="2"><div style="border:1px solid #E6E6E6;border-radius:22px;padding:22px;display:flex;flex-direction:column;gap:10px"><span style="font-family:Google Sans Flex,system-ui,sans-serif;font-weight:500;font-size:24px">{{g.name}}</span><span style="font-weight:700;color:#E31119">{{g.a}}</span><span style="font-size:16px;color:#000">{{g.b}}</span><span style="font-size:16px;color:#6B6B6B;line-height:1.5">{{g.c}}</span></div></sc-for></div>
</div></div></section>
${pricing('{{t.cardsEb}}', '{{t.cardsH}}', '{{t.cardsLead}}')}
${faqBlock('{{t.faqEb}}', '{{t.faqH}}').replace('background:#F6F6F6', 'background:#fff')}
${darkCta}`;

// ---------- Trafikalt grunnkurs
const tg = mk({
  eb: 'Trafikalt grunnkurs', h1: 'Første steg mot lappen', lead: 'Trafikalt grunnkurs er obligatorisk for alle som skal ta førerkort, og må være fullført før du kan øvelseskjøre. Du kan ta kurset fra du er 15 år.', alt: 'Kursdeltakere øver på hjerte-lunge-redning utendørs',
  facts: [{ k: 'Alder', v: 'Fra 15 år' }, { k: 'Pris', v: 'Fra 1 950 kr' }, { k: 'Språk', v: 'Norsk og engelsk' }],
  cardsEb: 'Kursets deler', cardsH: 'Dette består kurset av', cardsLead: 'Du kan ta delene samlet eller hver for seg. Datoer finner du under kurs og datoer.',
  cards: [
    card({ name: 'Trafikalt grunnkurs', price: '1 950 kr', note: 'Grunnleggende teori om trafikk, ansvar og holdninger.', items: ['Obligatorisk for alle klasser', 'Undervisning i klasserom', 'Kan tas fra 15 år'] }),
    card({ name: 'Førstehjelp', price: '900 kr', note: 'Hva du gjør hvis du kommer først til en ulykke.', items: ['Praktiske øvelser', 'Del av grunnkurset', 'Gjelder alle førerkortklasser'] }),
    card({ name: 'Trafikant i mørket', price: '2 200 kr', badge: 'Obligatorisk', note: 'Demonstrasjon av hvor lite du ser i mørket, og hvordan du blir sett.', items: ['Gjennomføres når det er mørkt', 'Teori og praksis', 'Del av grunnkurset'] }, K),
    card({ name: 'Grunnkurs på engelsk', price: '2 300 kr', note: 'Trafikalt grunnkurs undervist på engelsk.', items: ['Samme innhold som på norsk', 'For deg som foretrekker engelsk', 'Spør om neste dato'] }),
  ],
  priceNote: 'Prisene gjelder både Stavanger og Sandnes.',
  stEb: 'Påmelding', stH: 'Slik melder du deg på', stLead: '',
  steps: [{ n: '01', h: 'Finn en dato', p: 'Se kommende kurs i Stavanger og Sandnes under kurs og datoer.' }, { n: '02', h: 'Meld deg på i TABS', p: 'Opprett bruker og velg kurset. Du får bekreftelse på e-post.' }, { n: '03', h: 'Møt opp', p: 'Ta med legitimasjon. Etter fullført kurs kan du begynne å øvelseskjøre.' }],
  datesBtn: 'Se kurs og datoer',
}, {
  eb: 'Basic traffic course', h1: 'The first step to your licence', lead: 'The basic traffic course is mandatory for everyone getting a licence and must be finished before you can practise driving. You can take it from age 15.', alt: 'Course participants practising CPR outdoors',
  facts: [{ k: 'Age', v: 'From 15' }, { k: 'Price', v: 'From 1,950 kr' }, { k: 'Language', v: 'Norwegian and English' }],
  cardsEb: 'Course parts', cardsH: 'What the course includes', cardsLead: 'You can take the parts together or one by one. Find dates under courses and dates.',
  cards: [
    card({ name: 'Basic traffic course', price: '1,950 kr', note: 'Basic theory about traffic, responsibility and attitudes.', items: ['Mandatory for all classes', 'Classroom teaching', 'From age 15'] }),
    card({ name: 'First aid', price: '900 kr', note: 'What to do if you are first at the scene of an accident.', items: ['Hands-on practice', 'Part of the basic course', 'Valid for all licence classes'] }),
    card({ name: 'Night-time traffic', price: '2,200 kr', badge: 'Mandatory', note: 'Shows how little you see in the dark, and how to be seen.', items: ['Held when it is dark', 'Theory and practice', 'Part of the basic course'] }, K),
    card({ name: 'Basic course in English', price: '2,300 kr', note: 'The basic traffic course taught in English.', items: ['Same content as in Norwegian', 'For those who prefer English', 'Ask for the next date'] }),
  ],
  priceNote: 'Prices are the same in Stavanger and Sandnes.',
  stEb: 'Sign up', stH: 'How to sign up', stLead: '',
  steps: [{ n: '01', h: 'Find a date', p: 'See upcoming courses in Stavanger and Sandnes under courses and dates.' }, { n: '02', h: 'Sign up in TABS', p: 'Create a user and choose the course. You get a confirmation by email.' }, { n: '03', h: 'Show up', p: 'Bring ID. Once the course is done you can start practice driving.' }],
  datesBtn: 'See courses and dates',
});
const tgBody = `${hero(B('tg_hero'), '{{t.alt}}', '{{t.eb}}', '{{t.h1}}', '{{t.lead}}', `<a class="btn btn-red" href="Kurs.dc.html">{{t.datesBtn}}${I.arrow}</a><a class="btn btn-line" href="Priser.dc.html">{{t.prices}}</a>`, factsHole)}
${pricing('{{t.cardsEb}}', '{{t.cardsH}}', '{{t.cardsLead}}')}
${cards('{{t.stEb}}', '{{t.stH}}', '', '{{t.steps}}')}
${darkCta}`;

// ---------- Mopedbil
const am = mk({
  eb: 'Klasse AM147 · mopedbil', h1: 'Mopedbil fra 16 år', lead: 'Med førerkort klasse AM147 kan du kjøre mopedbil fra du fyller 16. Vi har en samlet pakke for opplæringen.', alt: 'Hvit opplæringsbil fra Skagen Trafikkskole parkert ved et hus',
  facts: [{ k: 'Alder', v: 'Fra 16 år' }, { k: 'Pakke', v: '14 200 kr' }, { k: 'Krav', v: 'Trafikalt grunnkurs' }],
  cardsEb: 'Pris', cardsH: 'AM147-pakken', cardsLead: 'Én pris for opplæringen, så du vet hva det koster før du starter.',
  cards: [
    card({ name: 'AM147-pakke', price: '14 200 kr', badge: 'Fast pris', note: 'Samlet pakke for førerkort på mopedbil.', items: ['Grunnleggende kjøretøybehandling', 'Sikkerhetskurs i trafikk, del 1 og 2', 'Sikkerhetskurs på veg', 'Kjøretimer ved behov kommer i tillegg'] }, K),
    card({ name: 'Trafikalt grunnkurs', price: '1 950 kr', note: 'Må være fullført før opplæringen. Kan tas fra 15 år.', items: ['Inkludert førstehjelp og mørkekjøring som egne deler', 'Se datoer under kurs'] }),
  ],
  priceNote: 'Samme pris i Stavanger og Sandnes.',
  stEb: 'Veien til AM147', stH: 'Tre steg', stLead: '',
  steps: [{ n: '01', h: 'Trafikalt grunnkurs', p: 'Fra du er 15. Må være fullført før du starter opplæringen.' }, { n: '02', h: 'Opplæring', p: 'Praktisk kjøring med trafikklærer, samlet i AM147-pakken.' }, { n: '03', h: 'Førerprøve', p: 'Teoriprøve og praktisk prøve hos Statens vegvesen når du er 16.' }],
}, {
  eb: 'Class AM147 · moped car', h1: 'Moped car from age 16', lead: 'With a class AM147 licence you can drive a moped car from the day you turn 16. We offer one package for the training.', alt: 'White Skagen Trafikkskole training car parked by a house',
  facts: [{ k: 'Age', v: 'From 16' }, { k: 'Package', v: '14,200 kr' }, { k: 'Requires', v: 'Basic traffic course' }],
  cardsEb: 'Price', cardsH: 'The AM147 package', cardsLead: 'One price for the training, so you know the cost before you start.',
  cards: [
    card({ name: 'AM147 package', price: '14,200 kr', badge: 'Fixed price', note: 'One package for a moped car licence.', items: ['Basic vehicle handling', 'Safety course in traffic, parts 1 and 2', 'Safety course on the road', 'Extra lessons if needed cost extra'] }, K),
    card({ name: 'Basic traffic course', price: '1,950 kr', note: 'Must be finished before training. Can be taken from 15.', items: ['First aid and night-time traffic as separate parts', 'See dates under courses'] }),
  ],
  priceNote: 'Same price in Stavanger and Sandnes.',
  stEb: 'The road to AM147', stH: 'Three steps', stLead: '',
  steps: [{ n: '01', h: 'Basic traffic course', p: 'From age 15. Must be done before you start training.' }, { n: '02', h: 'Training', p: 'Practical driving with an instructor, all in the AM147 package.' }, { n: '03', h: 'Driving test', p: 'Theory test and practical test with the Norwegian Public Roads Administration at 16.' }],
});
const amBody = `${hero(B('am_hero'), '{{t.alt}}', '{{t.eb}}', '{{t.h1}}', '{{t.lead}}', btns, factsHole)}
${pricing('{{t.cardsEb}}', '{{t.cardsH}}', '{{t.cardsLead}}')}
${cards('{{t.stEb}}', '{{t.stH}}', '', '{{t.steps}}')}
${darkCta}`;

// ---------- Motorsykkel
const mc = mk({
  eb: 'Klasse A1, A2 og A', h1: 'Ta lappen på motorsykkel', lead: 'Vi har opplæring i alle MC-klasser og hjelper deg å velge riktig klasse ut fra alder og erfaring.', alt: 'Motorsyklist i fart på landevei',
  facts: [{ k: 'A1 lett MC', v: 'Fra 16 år' }, { k: 'A2 mellomtung', v: 'Fra 18 år' }, { k: 'A tung MC', v: 'Fra 24 år' }],
  cardsEb: 'Pakker', cardsH: 'Velg MC-klasse', cardsLead: 'Klasse A kan tas fra 20 år hvis du har hatt A2 i minst to år.',
  cards: [
    card({ name: 'Klasse A2', price: '23 990 kr', note: 'Mellomtung motorsykkel. Fra 18 år.', items: ['Grunnkurs og 5 kjøretimer', 'Trinnvurdering trinn 2 og 3', 'Sikkerhetskurs i presis kjøreteknikk og på veg', 'Førerprøve'] }),
    card({ name: 'Klasse A', price: '27 500 kr', badge: 'Full frihet', note: 'Tung motorsykkel uten effektgrense.', items: ['Grunnkurs og 5 kjøretimer', 'Trinnvurdering trinn 2 og 3', 'Sikkerhetskurs i presis kjøreteknikk og på veg', 'Førerprøve'] }, K),
    card({ name: 'Fra A1 til A2', price: '15 135 kr', note: 'For deg som allerede har A1. I Sandnes 15 185 kr.', items: ['Utvidelseskurs uten ny førerprøve', 'Sikkerhetskurs i presis kjøreteknikk inkl. baneleie', 'Sikkerhetskurs på veg', 'Kan starte når du har hatt A1 i ett år'] }),
  ],
  priceNote: 'Pakkene forutsetter at hele beløpet betales ved oppstart. Ekstra kjøretimer, baneleie hos KNA Kartring og gebyr til trafikkstasjonen kommer i tillegg. A1 tas med enkelttimer og kurs, se prislisten. Tips: Se filmen «Full Kontroll» fra NMCU (Norsk Motorsykkel Union), gjerne sammen med ledsager.',
  stEb: 'Opplæringen', stH: 'Fra grunnkurs til førerprøve', stLead: '',
  steps: [{ n: '01', h: 'Trafikalt grunnkurs', p: 'Obligatorisk for alle som ikke har førerkort fra før.' }, { n: '02', h: 'Grunnleggende ferdigheter', p: 'Balanse, bremsing og styring på lukket område.' }, { n: '03', h: 'Trafikal del', p: 'Kjøring i trafikk og sikkerhetskurs på bane.' }, { n: '04', h: 'Sikkerhetskurs på veg', p: 'Avsluttende opplæring før praktisk førerprøve.' }],
}, {
  eb: 'Class A1, A2 and A', h1: 'Get your motorcycle licence', lead: 'We train all motorcycle classes and help you choose the right one based on your age and experience.', alt: 'Motorcyclist riding fast on a country road',
  facts: [{ k: 'A1 light', v: 'From 16' }, { k: 'A2 medium', v: 'From 18' }, { k: 'A heavy', v: 'From 24' }],
  cardsEb: 'Packages', cardsH: 'Choose your class', cardsLead: 'Class A can be taken from 20 if you have held A2 for at least two years.',
  cards: [
    card({ name: 'Class A2', price: '23,990 kr', note: 'Medium motorcycle. From 18.', items: ['Basic course and 5 riding lessons', 'Stage assessments 2 and 3', 'Safety courses in precise riding technique and on the road', 'Driving test'] }),
    card({ name: 'Class A', price: '27,500 kr', badge: 'Full freedom', note: 'Heavy motorcycle with no power limit.', items: ['Basic course and 5 riding lessons', 'Stage assessments 2 and 3', 'Safety courses in precise riding technique and on the road', 'Driving test'] }, K),
    card({ name: 'From A1 to A2', price: '15,135 kr', note: 'For riders who already hold A1. In Sandnes 15,185 kr.', items: ['Upgrade course with no new driving test', 'Precise riding technique course, track hire included', 'Safety course on the road', 'Start once you have held A1 for one year'] }),
  ],
  priceNote: 'Packages are paid in full when lessons start. Extra lessons, track hire at KNA Kartring and the traffic station fee come on top. A1 is taken with single lessons and courses, see the price list. Tip: watch the film «Full Kontroll» from NMCU (the Norwegian Motorcycle Union), ideally with your supervisor.',
  stEb: 'The training', stH: 'From basic course to test', stLead: '',
  steps: [{ n: '01', h: 'Basic traffic course', p: 'Mandatory for anyone without a licence already.' }, { n: '02', h: 'Basic skills', p: 'Balance, braking and steering in a closed area.' }, { n: '03', h: 'Driving in traffic', p: 'Riding in traffic and a safety course on a track.' }, { n: '04', h: 'Road safety course', p: 'Final training before the practical test.' }],
});
const mcBody = `${hero(B('mc_hero'), '{{t.alt}}', '{{t.eb}}', '{{t.h1}}', '{{t.lead}}', btns, factsHole)}
${pricing('{{t.cardsEb}}', '{{t.cardsH}}', '{{t.cardsLead}}')}
${cards('{{t.stEb}}', '{{t.stH}}', '', '{{t.steps}}', true)}
<div style="height:clamp(56px,8vw,104px)"></div>
${darkCta}`;

// ---------- Henger
const be = mk({
  eb: 'Klasse BE og B96', h1: 'Bil og henger', lead: 'Skal du trekke campingvogn, båthenger eller hestehenger? Med B96 eller BE kan du trekke tyngre enn med vanlig klasse B.', alt: 'Båt på tilhenger klar for tur',
  facts: [{ k: 'Krav', v: 'Førerkort klasse B' }, { k: 'B96', v: 'Fra 6 500 kr' }, { k: 'BE', v: 'Fra 9 500 kr' }],
  cardsEb: 'Velg klasse', cardsH: 'B96 eller BE?', cardsLead: 'Vi hjelper deg å finne ut hva du trenger ut fra bilen og hengeren du skal bruke.',
  cards: [
    card({ name: 'B96', price: '6 500 kr', note: 'Når bil og henger til sammen veier mellom 3 500 og 4 250 kg.', items: ['Trinnvurdering trinn 2 og 3', 'Sikkerhetskurs på veg', 'Lastsikringskurs', 'Ingen førerprøve'] }),
    card({ name: 'BE', price: '9 500 kr', badge: 'Mest fleksibel', note: 'Tyngre henger, opptil 3 500 kg tillatt totalvekt på hengeren.', items: ['Trinnvurdering trinn 2 og 3', 'Sikkerhetskurs på veg', 'Lastsikringskurs', 'Førerprøve'] }, K),
    card({ name: 'Lastsikringskurs', price: '990 kr', note: 'Lær å sikre last riktig. I Sandnes 1 050 kr.', items: ['Teori og praksis', 'Nyttig for alle som frakter last'] }),
  ],
  priceNote: 'Vektgrensene er forenklet. Sjekk vognkortet til bil og henger, eller spør oss.',
}, {
  eb: 'Class BE and B96', h1: 'Car and trailer', lead: 'Going to tow a caravan, boat trailer or horse trailer? With B96 or BE you can tow more than with a normal class B licence.', alt: 'Boat on a trailer ready for a trip',
  facts: [{ k: 'Requires', v: 'Class B licence' }, { k: 'B96', v: 'From 6,500 kr' }, { k: 'BE', v: 'From 9,500 kr' }],
  cardsEb: 'Choose your class', cardsH: 'B96 or BE?', cardsLead: 'We help you work out what you need based on the car and trailer you will use.',
  cards: [
    card({ name: 'B96', price: '6,500 kr', note: 'When car and trailer together weigh between 3,500 and 4,250 kg.', items: ['Stage assessments 2 and 3', 'Safety course on the road', 'Load securing course', 'No driving test'] }),
    card({ name: 'BE', price: '9,500 kr', badge: 'Most flexible', note: 'Heavier trailers, up to 3,500 kg permitted total weight on the trailer.', items: ['Stage assessments 2 and 3', 'Safety course on the road', 'Load securing course', 'Driving test'] }, K),
    card({ name: 'Load securing course', price: '990 kr', note: 'Learn to secure loads properly. In Sandnes 1,050 kr.', items: ['Theory and practice', 'Useful for anyone carrying loads'] }),
  ],
  priceNote: 'Weight limits are simplified. Check the registration documents for your car and trailer, or ask us.',
});
const beBody = `${hero(B('be_hero'), '{{t.alt}}', '{{t.eb}}', '{{t.h1}}', '{{t.lead}}', btns, factsHole)}
${pricing('{{t.cardsEb}}', '{{t.cardsH}}', '{{t.cardsLead}}')}
<div style="height:clamp(56px,8vw,104px)"></div>
${darkCta}`;

module.exports = {
  'Bil.dc.html': page({ title: 'Førerkort klasse B', active: 'lic', body: bilBody, no: bil.no, en: bil.en, ex: FAQ_JS + 'const ex={faq};', h: 5000 }),
  'Grunnkurs.dc.html': page({ title: 'Trafikalt grunnkurs', active: 'lic', body: tgBody, no: tg.no, en: tg.en, h: 3400 }),
  'Mopedbil.dc.html': page({ title: 'Mopedbil AM147', active: 'lic', body: amBody, no: am.no, en: am.en, h: 3200 }),
  'Motorsykkel.dc.html': page({ title: 'Motorsykkel', active: 'lic', body: mcBody, no: mc.no, en: mc.en, h: 3500 }),
  'Henger.dc.html': page({ title: 'Bil og henger', active: 'lic', body: beBody, no: be.no, en: be.en, h: 2700 }),
};
