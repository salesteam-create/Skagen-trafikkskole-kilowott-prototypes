const { B, I, head, hero, faqBlock, FAQ_JS, page } = require('./lib');
const sec = 'padding:clamp(56px,8vw,104px) 0';
const checkList = (list, dark = false) => `<div style="display:flex;flex-direction:column;gap:12px"><sc-for list="${list}" as="x" hint-placeholder-count="4"><div style="display:flex;align-items:flex-start;gap:12px;font-size:17px;line-height:1.5;font-weight:500;color:${dark ? '#fff' : '#000'}"><span style="flex-shrink:0;width:30px;height:30px;border-radius:50%;background:#E31119;color:#fff;display:flex;align-items:center;justify-content:center">${I.check}</span>{{x}}</div></sc-for></div>`;
const split = (img, alt, inner, flip = false, bg = '') => `<section style="${sec};${bg}">
<div class="wrap" style="display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,420px),1fr));gap:clamp(32px,5vw,64px);align-items:center">
${flip ? '' : `<div style="border-radius:16px;overflow:hidden;aspect-ratio:4 / 3;background:#F6F6F6"><img src="${img}" alt="${alt}" style="width:100%;height:100%;object-fit:cover;display:block"></div>`}
<div style="display:flex;flex-direction:column;gap:26px">${inner}</div>
${flip ? `<div style="border-radius:16px;overflow:hidden;aspect-ratio:4 / 3;background:#F6F6F6"><img src="${img}" alt="${alt}" style="width:100%;height:100%;object-fit:cover;display:block"></div>` : ''}
</div></section>`;
const grid4 = (list, dark = false) => `<div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,240px),1fr));gap:16px"><sc-for list="${list}" as="x" hint-placeholder-count="4"><div class="pad-sm" style="border-radius:16px;padding:26px;display:flex;flex-direction:column;gap:10px;${dark ? 'background:#161616;border:1px solid #262626' : 'background:#fff;border:1px solid #EDEDED;box-shadow:0 10px 30px rgba(0,0,0,0.04)'}"><span style="font-family:Google Sans Flex,system-ui,sans-serif;font-weight:500;font-size:22px;color:${dark ? '#fff' : '#000'}">{{x.h}}</span><span style="font-size:16px;line-height:1.6;color:${dark ? '#D0D0D0' : '#616161'}">{{x.p}}</span></div></sc-for></div>`;

// ================= FORELDRE
const fNo = {
  eb: 'For foreldre og ledsagere', h1: 'Slik hjelper du ungdommen til lappen', lead: 'Øvelseskjøring hjemme gjør stor forskjell, både for sikkerheten og for prisen. Her er det du trenger å vite som forelder.', alt: 'Mor og datter sitter sammen i en bil',
  b1: 'Meld deg på ledsagerkveld', b2: 'Se hva lappen koster',
  ledEb: 'Gratis for ledsagere', ledH: 'Ledsagerkveld hos Skagen', ledLead: 'En kveld på omtrent to timer der vi går gjennom hvordan du øvelseskjører trygt og effektivt sammen med ungdommen.',
  led: ['Gratis for foreldre og andre ledsagere', 'Omtrent to timer, i Stavanger og Sandnes', 'Du får L-skilt og ekstra speil', 'Hva trafikklæreren jobber med på hvert trinn'], ledBtn: 'Se datoer for ledsagerkveld',
  rEb: 'Krav til ledsager', rH: 'Kan du være ledsager?', rLead: 'Reglene for øvelseskjøring med klasse B, kort fortalt.',
  rules: [{ h: 'Fylt 25 år', p: 'Ledsageren må være minst 25 år gammel.' }, { h: 'Førerkort i 5 år', p: 'Du må ha hatt førerkort for bil sammenhengende i minst fem år.' }, { h: 'L-skilt på bilen', p: 'Bilen skal være merket med L-skilt bak når dere øver.' }, { h: 'Fullført grunnkurs', p: 'Ungdommen må ha fullført trafikalt grunnkurs før dere øver.' }],
  tEb: 'Tips til øvelseskjøring', tH: 'Få mest ut av hver tur', tAlt: 'Ung sjåfør med hendene på rattet under øvelseskjøring',
  tips: ['Øv på det samme som dere jobbet med i siste kjøretime', 'Start på rolige steder før dere tar trafikken', 'Korte turer ofte er bedre enn én lang tur', 'Bruk teorifilm.no sammen før dere kjører'],
  cEb: 'Kostnader', cH: 'Hva koster det?', cLead: 'Prisen avhenger mest av antall kjøretimer. Jo mer dere øver hjemme, jo færre timer trengs ofte.', cBtn: 'Åpne priskalkulatoren', pay: '[Bekreft betaling: faktura, Vipps eller delbetaling]',
  faqEb: 'Spørsmål fra foreldre', faqH: 'Det foreldre lurer på',
  faq: [
    { q: 'Når kan ungdommen begynne å øvelseskjøre?', a: 'Fra 16 år, når trafikalt grunnkurs er fullført.' },
    { q: 'Må vi ta ledsagerkveld?', a: 'Det er frivillig, men vi anbefaler det. Det er gratis, og dere får L-skilt og ekstra speil.' },
    { q: 'Hvor mye bør vi øve hjemme?', a: 'Så mye som mulig. Mengdetrening privat mellom timene er det som gjør mest for trygghet og pris.' },
    { q: 'Kan jeg følge med på progresjonen?', a: '[Bekreft om foreldre kan se progresjon i TABS-appen.] Spør gjerne trafikklæreren etter en time.' },
  ],
};
const fEn = {
  eb: 'For parents and supervisors', h1: 'How to help your teen get their licence', lead: 'Practice driving at home makes a big difference, both for safety and for the price. Here is what you need to know as a parent.', alt: 'Mother and daughter sitting together in a car',
  b1: 'Sign up for a supervisor evening', b2: 'See what a licence costs',
  ledEb: 'Free for supervisors', ledH: 'Supervisor evening at Skagen', ledLead: 'An evening of about two hours where we show how to practise driving safely and effectively with your teen.',
  led: ['Free for parents and other supervisors', 'About two hours, in Stavanger and Sandnes', 'You get an L sign and an extra mirror', 'What the instructor works on at each stage'], ledBtn: 'See dates for supervisor evenings',
  rEb: 'Supervisor requirements', rH: 'Can you be the supervisor?', rLead: 'The rules for class B practice driving, in short.',
  rules: [{ h: 'Aged 25 or over', p: 'The supervisor must be at least 25 years old.' }, { h: 'Licence for 5 years', p: 'You must have held a car licence continuously for at least five years.' }, { h: 'L sign on the car', p: 'The car must have an L sign at the back when you practise.' }, { h: 'Basic course done', p: 'Your teen must have finished the basic traffic course before you practise.' }],
  tEb: 'Practice driving tips', tH: 'Get the most from every drive', tAlt: 'Young driver with hands on the steering wheel during practice',
  tips: ['Practise what you worked on in the last lesson', 'Start in quiet places before you take on traffic', 'Short drives often are better than one long drive', 'Watch teorifilm.no together before you drive'],
  cEb: 'Costs', cH: 'What does it cost?', cLead: 'The price depends mostly on the number of lessons. The more you practise at home, the fewer lessons are often needed.', cBtn: 'Open the price calculator', pay: '[Confirm payment: invoice, Vipps or instalments]',
  faqEb: 'Questions from parents', faqH: 'What parents ask',
  faq: [
    { q: 'When can my teen start practice driving?', a: 'From 16, once the basic traffic course is done.' },
    { q: 'Do we have to attend the supervisor evening?', a: 'It is optional, but we recommend it. It is free, and you get an L sign and an extra mirror.' },
    { q: 'How much should we practise at home?', a: 'As much as possible. Private practice between lessons does the most for confidence and price.' },
    { q: 'Can I follow their progress?', a: '[Confirm whether parents can see progress in the TABS app.] Feel free to ask the instructor after a lesson.' },
  ],
};
const fBody = `${hero(B('f_hero'), '{{t.alt}}', '{{t.eb}}', '{{t.h1}}', '{{t.lead}}', `<a class="btn btn-red" href="Kurs.dc.html">{{t.b1}}${I.arrow}</a><a class="btn btn-line" href="Priser.dc.html">{{t.b2}}</a>`)}
<section style="${sec};background:#0E0E0E;color:#fff">
<div class="wrap" style="display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,400px),1fr));gap:clamp(32px,5vw,64px);align-items:center">
<div style="display:flex;flex-direction:column;gap:24px">${head('{{t.ledEb}}', '{{t.ledH}}', '{{t.ledLead}}', false, true)}<a class="btn btn-red" href="Kurs.dc.html" style="align-self:flex-start">{{t.ledBtn}}${I.arrow}</a></div>
<div class="pad-sm" style="border:1px solid #2E2E2E;border-radius:16px;padding:32px;background:#0D0D0D">${checkList('{{t.led}}', true)}</div>
</div></section>
<section style="${sec}"><div class="wrap" style="display:flex;flex-direction:column;gap:36px">${head('{{t.rEb}}', '{{t.rH}}', '{{t.rLead}}')}${grid4('{{t.rules}}')}</div></section>
${split(B('f_drive'), '{{t.tAlt}}', `${head('{{t.tEb}}', '{{t.tH}}', '')}${checkList('{{t.tips}}')}`, true, 'padding-top:0')}
<section style="padding:0 0 clamp(56px,8vw,104px)"><div class="wrap"><div class="pad-sm" style="border-radius:20px;background:#F6F6F6;padding:clamp(28px,5vw,56px);display:flex;flex-wrap:wrap;gap:24px;align-items:center;justify-content:space-between">
<div style="max-width:640px;display:flex;flex-direction:column;gap:12px">${head('{{t.cEb}}', '{{t.cH}}', '{{t.cLead}}')}<span style="font-size:14px;color:#6B6B6B">{{t.pay}}</span></div>
<a class="btn btn-red" href="Priser.dc.html">{{t.cBtn}}${I.arrow}</a></div></div></section>
${faqBlock('{{t.faqEb}}', '{{t.faqH}}')}`;

// ================= VEIEN TIL LAPPEN
const lNo = {
  eb: 'Veien til lappen', h1: 'Fra 15 år til førerkort, steg for steg', lead: 'En enkel oversikt over hele løpet for klasse B. Lagre siden, så vet du alltid hva som kommer neste.', alt: 'Hvitt L-skilt med rød L på asfalt',
  b1: 'Bestill første kjøretime', b2: 'Se priser',
  tlEb: 'Tidslinje', tlH: 'Sju steg til lappen',
  tl: [
    { n: '1', age: '15 år', h: 'Trafikalt grunnkurs', p: 'Teori, førstehjelp og trafikant i mørket. Må være fullført før øvelseskjøring.' },
    { n: '2', age: '16 år', h: 'Start øvelseskjøring', p: 'Med ledsager og L-skilt. Ta gjerne de første kjøretimene hos oss samtidig.' },
    { n: '3', age: 'Trinn 2', h: 'Grunnleggende kjøretrening', p: 'Kjøretimer og øving privat. Avsluttes med trinnvurdering.' },
    { n: '4', age: 'Trinn 3', h: 'Trafikal del', p: 'Variert trafikk og sikkerhetskurs på øvingsbane. Ny trinnvurdering.' },
    { n: '5', age: 'Teori', h: 'Teoriprøven', p: 'Tas hos Statens vegvesen. Bruk teorifilm.no og vårt nettbaserte teorikurs.' },
    { n: '6', age: 'Trinn 4', h: 'Sikkerhetskurs på veg', p: '13 timer obligatorisk opplæring, inkludert lang kjøring.' },
    { n: '7', age: '18 år', h: 'Førerprøven', p: 'Praktisk prøve hos Statens vegvesen, i vår bil.' },
  ],
  ckEb: 'Sjekkliste', ckH: 'Dette må være på plass', ck: ['Søknad om førerkort sendt til Statens vegvesen', 'Gyldig legitimasjon', 'All obligatorisk opplæring fullført', 'Bestått teoriprøve før praktisk prøve'],
  dEb: 'Prøvedagen', dH: 'Klar for førerprøven', dAlt: 'Sensor med skjema går gjennom prøven med en elev ved bilen',
  d: ['Du kjører i bilen du har øvd i', 'Førerprøve med bil: 3 050 kr manuell, 2 950 kr automat', 'Vi tar en oppvarmingstime før prøven [bekreft]'],
  faqEb: 'Spørsmål og svar', faqH: 'Vanlige spørsmål',
  faq: [
    { q: 'Hvor lang tid tar det å ta lappen?', a: 'Det varierer. Mange starter med grunnkurs som 15-åring og øver i to år. Andre gjør det raskere. Vi legger en plan sammen med deg.' },
    { q: 'Må jeg ta teoriprøven før jeg kjører?', a: 'Nei. Du kan øvelseskjøre fra 16 år etter grunnkurset. Teoriprøven må være bestått før førerprøven.' },
    { q: 'Hva skjer hvis jeg stryker?', a: 'Du kan ta prøven på nytt. Vi hjelper deg med det du trenger å øve mer på.' },
    { q: 'Kan jeg ta hele opplæringen på engelsk?', a: 'Ja. Alle teorikurs og kjøretimer kan tas på engelsk.' },
  ],
};
const lEn = {
  eb: 'Road to your licence', h1: 'From 15 to licence, step by step', lead: 'A simple overview of the whole journey for class B. Save this page and you always know what comes next.', alt: 'White learner L sign with a red L on asphalt',
  b1: 'Book your first lesson', b2: 'See prices',
  tlEb: 'Timeline', tlH: 'Seven steps to your licence',
  tl: [
    { n: '1', age: 'Age 15', h: 'Basic traffic course', p: 'Theory, first aid and night-time traffic. Must be done before practice driving.' },
    { n: '2', age: 'Age 16', h: 'Start practice driving', p: 'With a supervisor and L sign. Take your first lessons with us at the same time.' },
    { n: '3', age: 'Stage 2', h: 'Basic vehicle control', p: 'Lessons and private practice. Ends with a stage assessment.' },
    { n: '4', age: 'Stage 3', h: 'Driving in traffic', p: 'Varied traffic and a safety course on a training track. New stage assessment.' },
    { n: '5', age: 'Theory', h: 'The theory test', p: 'Taken at the Norwegian Public Roads Administration. Use teorifilm.no and our online course.' },
    { n: '6', age: 'Stage 4', h: 'Road safety course', p: '13 hours of mandatory training, including a long drive.' },
    { n: '7', age: 'Age 18', h: 'The driving test', p: 'Practical test with the Norwegian Public Roads Administration, in our car.' },
  ],
  ckEb: 'Checklist', ckH: 'Have this in place', ck: ['Licence application sent to the Norwegian Public Roads Administration', 'Valid ID', 'All mandatory training completed', 'Theory test passed before the practical test'],
  dEb: 'Test day', dH: 'Ready for the driving test', dAlt: 'Examiner with a form going through the test with a student by the car',
  d: ['You drive the car you have practised in', 'Driving test with car: 3,050 kr manual, 2,950 kr automatic', 'We do a warm-up lesson before the test [confirm]'],
  faqEb: 'Questions and answers', faqH: 'Common questions',
  faq: [
    { q: 'How long does it take to get a licence?', a: 'It varies. Many start the basic course at 15 and practise for two years. Others are quicker. We make a plan with you.' },
    { q: 'Do I need the theory test before driving?', a: 'No. You can practise driving from 16 after the basic course. The theory test must be passed before the driving test.' },
    { q: 'What happens if I fail?', a: 'You can take the test again. We help you with what you need to practise more.' },
    { q: 'Can I do all the training in English?', a: 'Yes. All theory courses and driving lessons are available in English.' },
  ],
};
const lBody = `${hero(B('l_hero'), '{{t.alt}}', '{{t.eb}}', '{{t.h1}}', '{{t.lead}}', `<a class="btn btn-red" href="Bestill.dc.html">{{t.b1}}${I.arrow}</a><a class="btn btn-line" href="Priser.dc.html">{{t.b2}}</a>`)}
<section style="${sec};background:#0E0E0E;color:#fff"><div class="wrap" style="display:flex;flex-direction:column;gap:40px">${head('{{t.tlEb}}', '{{t.tlH}}', '', false, true)}
<ol style="list-style:none;margin:0;padding:0;display:flex;flex-direction:column;gap:12px"><sc-for list="{{t.tl}}" as="x" hint-placeholder-count="7"><li style="display:flex;gap:18px;align-items:flex-start;padding:22px;border-radius:16px;border:1px solid #2E2E2E;background:#0D0D0D"><span style="flex-shrink:0;width:48px;height:48px;border-radius:50%;background:#E31119;color:#fff;display:flex;align-items:center;justify-content:center;font-family:Google Sans Flex,system-ui,sans-serif;font-weight:500;font-size:20px">{{x.n}}</span><div style="display:flex;flex-direction:column;gap:6px;flex:1;min-width:0"><span style="font-size:14px;font-weight:700;color:#fff;text-transform:uppercase;letter-spacing:0.08em">{{x.age}}</span><span style="font-family:Google Sans Flex,system-ui,sans-serif;font-weight:500;font-size:21px;color:#fff">{{x.h}}</span><span style="font-size:16px;line-height:1.6;color:#A3A3A3">{{x.p}}</span></div></li></sc-for></ol>
</div></section>
<section style="${sec}"><div class="wrap" style="display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,400px),1fr));gap:clamp(32px,5vw,64px);align-items:start">${head('{{t.ckEb}}', '{{t.ckH}}', '')}<div class="pad-sm" style="border-radius:16px;background:#F6F6F6;padding:32px">${checkList('{{t.ck}}')}</div></div></section>
${split(B('l_test'), '{{t.dAlt}}', `${head('{{t.dEb}}', '{{t.dH}}', '')}${checkList('{{t.d}}')}<a class="btn btn-red" href="Bestill.dc.html" style="align-self:flex-start">{{t.b1}}${I.arrow}</a>`, false, 'padding-top:0')}
${faqBlock('{{t.faqEb}}', '{{t.faqH}}')}`;

// ================= OM OSS
const oNo = {
  eb: 'Om Skagen Trafikkskole', h1: 'Trafikklærere i Stavanger og Sandnes siden 1998', lead: 'Vi er 23 trafikklærere med lang erfaring. Målet vårt er at du alltid skal ha en hyggelig og lærerik time, og bli en trygg sjåfør for livet.', alt: 'Smilende trafikklærer i førersetet på en opplæringsbil',
  b1: 'Bestill time', b2: 'Kontakt oss',
  stats: [{ n: '1998', l: 'Startet' }, { n: '10 355', l: 'Elever i klasse B' }, { n: '23', l: 'Trafikklærere' }, { n: '2', l: 'Avdelinger' }],
  vEb: 'Slik jobber vi', vH: 'Undervisning tilpasset deg',
  v: [{ h: 'Vi tilpasser', p: 'Vi lærer alle forskjellig. Timene legges opp etter erfaringen og målene dine.' }, { h: 'Vi er fleksible', p: 'Timer før skolen, i fritimer eller etter jobb. Vi finner en løsning sammen.' }, { h: 'Vi snakker engelsk', p: 'Alle teorikurs og kjøretimer kan tas på engelsk.' }, { h: 'Vi er tilgjengelige', p: 'Bemannet kontor i Stavanger og Sandnes, og bestilling i TABS-appen.' }],
  fEb: 'Bilparken', fH: 'Moderne biler, manuell og automat', fLead: 'Du øver i godt utstyrte biler fra Skagen, med både manuell og automatgir, også elbil.', fAlt: 'Mørk opplæringsbil fra Skagen Trafikkskole på landevei i sol', fl: ['Manuell og automatgir', 'Elbil i bilparken', 'Dobbeltpedaler for trygg opplæring'],
  jobH: 'Jobb hos oss', jobP: 'Vi er i vekst og søker to trafikklærere i klasse B, én i Stavanger og én i Sandnes. Du har godkjent trafikklærerutdanning klasse B og gode norskkunnskaper. Klasse A er et pluss. Søknader behandles fortløpende.', jobBtn: 'Send søknad og CV', jobNote: 'Send en kort søknad og CV til kontor@skagentrafikkskole.no',
  giftEb: 'Julegavetips', giftH: 'Gi bort et gavekort', giftP: 'Gi bort opplæring hos oss. Du velger beløpet, og vi sender gavekortet digitalt. Du kan også hente det på kontoret.', giftBtn: 'Kjøp gavekort', giftAlt: 'Hvit gaveeske med rødt bånd',
};
const oEn = {
  eb: 'About Skagen Trafikkskole', h1: 'Driving instructors in Stavanger and Sandnes since 1998', lead: 'We are 23 instructors with long experience. Our goal is that every lesson is friendly and useful, and that you become a safe driver for life.', alt: 'Smiling driving instructor in the driver seat of a training car',
  b1: 'Book a lesson', b2: 'Contact us',
  stats: [{ n: '1998', l: 'Founded' }, { n: '10,355', l: 'Class B students' }, { n: '23', l: 'Instructors' }, { n: '2', l: 'Offices' }],
  vEb: 'How we work', vH: 'Teaching that fits you',
  v: [{ h: 'We adapt', p: 'Everyone learns differently. Lessons are planned around your experience and goals.' }, { h: 'We are flexible', p: 'Lessons before school, in free periods or after work. We find a solution together.' }, { h: 'We speak English', p: 'All theory courses and driving lessons are available in English.' }, { h: 'We are easy to reach', p: 'Staffed offices in Stavanger and Sandnes, and booking in the TABS app.' }],
  fEb: 'Our cars', fH: 'Modern cars, manual and automatic', fLead: 'You practise in well-equipped Skagen cars with manual and automatic gearboxes, including electric.', fAlt: 'Dark Skagen Trafikkskole training car on a sunny country road', fl: ['Manual and automatic', 'Electric cars in the fleet', 'Dual pedals for safe training'],
  jobH: 'Work with us', jobP: 'We are growing and looking for two class B driving instructors, one in Stavanger and one in Sandnes. You are a qualified class B instructor and speak good Norwegian. Class A is a plus. Applications are reviewed as they come in.', jobBtn: 'Send application and CV', jobNote: 'Send a short application and CV to kontor@skagentrafikkskole.no',
  giftEb: 'Christmas gift idea', giftH: 'Give a gift card', giftP: 'Give training with us. You choose the amount, and we send the gift card digitally. You can also pick it up at the office.', giftBtn: 'Buy a gift card', giftAlt: 'White gift box with a red ribbon',
};
const oBody = `${hero(B('om_hero'), '{{t.alt}}', '{{t.eb}}', '{{t.h1}}', '{{t.lead}}', `<a class="btn btn-red" href="Bestill.dc.html">{{t.b1}}${I.arrow}</a><a class="btn btn-line" href="Kontakt.dc.html">{{t.b2}}</a>`)}
<section style="padding:clamp(40px,5vw,64px) 0"><style>.ost{grid-template-columns:repeat(4,minmax(0,1fr))}@media (max-width:900px){.ost{grid-template-columns:repeat(2,minmax(0,1fr))}}</style><div class="wrap st ost" style="display:grid;gap:16px"><sc-for list="{{t.stats}}" as="x" hint-placeholder-count="4"><div style="padding:28px 24px;border-radius:16px;background:#F6F6F6;display:flex;flex-direction:column;gap:8px"><span style="width:28px;height:3px;border-radius:2px;background:#E31119;margin-bottom:10px"></span><span style="font-family:Google Sans Flex,system-ui,sans-serif;font-weight:500;font-size:clamp(34px,4vw,46px);letter-spacing:-0.03em;color:#000">{{x.n}}</span><span style="font-size:16px;color:#6B6B6B">{{x.l}}</span></div></sc-for></div></section>
<section id="gavekort" style="padding:0 0 clamp(40px,5vw,64px);scroll-margin-top:96px"><div class="wrap"><div style="border-radius:20px;overflow:hidden;background:#E31119;color:#fff;display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,380px),1fr))"><div style="position:relative;min-height:320px;background:#C70F16"><img src="${B('gift')}" alt="{{t.giftAlt}}" style="position:absolute;inset:0;width:100%;height:100%;object-fit:cover;object-position:center 78%;display:block"></div><div style="padding:clamp(28px,4vw,56px);display:flex;flex-direction:column;gap:16px;justify-content:center"><span style="align-self:flex-start;padding:6px 12px;border-radius:999px;background:rgba(255,255,255,0.16);font-size:14px;font-weight:600;color:#fff">{{t.giftEb}}</span><h2 style="font-size:clamp(30px,3.6vw,48px);font-weight:500;color:#fff">{{t.giftH}}</h2><p style="margin:0;font-size:17px;line-height:1.6;color:#FFE3E4;max-width:480px">{{t.giftP}}</p><a class="btn" href="Kontakt.dc.html" style="align-self:flex-start;background:#fff;color:#000">{{t.giftBtn}}${I.arrow}</a></div></div></div></section>
<section style="${sec};padding-top:clamp(24px,4vw,48px)"><div class="wrap" style="display:flex;flex-direction:column;gap:36px">${head('{{t.vEb}}', '{{t.vH}}', '')}${grid4('{{t.v}}')}</div></section>
${split(B('om_fleet'), '{{t.fAlt}}', `${head('{{t.fEb}}', '{{t.fH}}', '{{t.fLead}}')}${checkList('{{t.fl}}')}`, false, 'background:#F6F6F6')}
<section style="${sec}"><div class="wrap" style="display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,400px),1fr));gap:16px">
<div class="pad-sm" style="border-radius:16px;background:#0E0E0E;color:#fff;padding:clamp(28px,4vw,48px);display:flex;flex-direction:column;gap:16px;justify-content:center"><h2 style="font-size:clamp(28px,3.4vw,44px);font-weight:500;color:#fff">{{t.jobH}}</h2><p style="margin:0;font-size:17px;line-height:1.6;color:#D6D6D6">{{t.jobP}}</p><a class="btn btn-red" href="mailto:kontor@skagentrafikkskole.no?subject=S%C3%B8knad%20trafikkl%C3%A6rer" style="align-self:flex-start">${I.mail}{{t.jobBtn}}</a><span style="font-size:14px;color:#BDBDBD">{{t.jobNote}}</span></div>
</div></section>`;

// ================= KONTAKT
const kNo = {
  eb: 'Kontakt', h1: 'Vi svarer gjerne', lead: 'Ring, send e-post eller bruk skjemaet. Er du allerede elev, finner du timene dine på elevsiden i TABS.', alt: 'Havnen i Stavanger med båter og trehus',
  b1: 'Ring Stavanger', b2: 'Ring Sandnes',
  fH: 'Send oss en melding', name: 'Navn', phone: 'Telefon', email: 'E-post', office: 'Avdeling', topic: 'Hva gjelder det?', msg: 'Melding', consent: 'Jeg godtar at Skagen Trafikkskole lagrer opplysningene for å svare meg.', send: 'Send melding', req: 'Påkrevd',
  tp1: 'Bil, klasse B', tp2: 'Trafikalt grunnkurs', tp3: 'Mopedbil', tp4: 'Motorsykkel', tp5: 'Bil og henger', tp6: 'Gavekort', tp7: 'Annet',
  fEb: 'Skriv til oss', fLead: 'Fyll ut skjemaet, så tar vi kontakt så snart vi kan. Haster det, er det raskest å ringe.', see: 'Se', dir: 'Veibeskrivelse', login: 'Logg inn', hours: 'Åpningstider', hStv: [{ d: 'Mandag til fredag', v: '08.00 til 15.30' }], hSns: [{ d: 'Mandag', v: '08.30 til 14.30' }, { d: 'Tirsdag og torsdag', v: '08.30 til 15.30' }, { d: 'Onsdag og fredag', v: '08.30 til 13.30' }], student: 'Elevside i TABS', studentP: 'Se og endre timer, betal og følg progresjonen.',
};
const kEn = {
  eb: 'Contact', h1: 'Happy to help', lead: 'Call, email or use the form. If you are already a student, you find your lessons on the student page in TABS.', alt: 'Stavanger harbour with boats and wooden houses',
  b1: 'Call Stavanger', b2: 'Call Sandnes',
  fH: 'Send us a message', name: 'Name', phone: 'Phone', email: 'Email', office: 'Office', topic: 'What is it about?', msg: 'Message', consent: 'I agree that Skagen Trafikkskole stores these details to reply to me.', send: 'Send message', req: 'Required',
  tp1: 'Car, class B', tp2: 'Basic traffic course', tp3: 'Moped car', tp4: 'Motorcycle', tp5: 'Car and trailer', tp6: 'Gift card', tp7: 'Other',
  fEb: 'Write to us', fLead: 'Fill in the form and we will get back to you as soon as we can. If it is urgent, calling is fastest.', see: 'See', dir: 'Directions', login: 'Log in', hours: 'Opening hours', hStv: [{ d: 'Monday to Friday', v: '08:00 to 15:30' }], hSns: [{ d: 'Monday', v: '08:30 to 14:30' }, { d: 'Tuesday and Thursday', v: '08:30 to 15:30' }, { d: 'Wednesday and Friday', v: '08:30 to 13:30' }], student: 'Student page in TABS', studentP: 'See and change lessons, pay and follow your progress.',
};
const fld = 'width:100%;min-height:52px;padding:12px 16px;border-radius:14px;border:1.5px solid #D9D9D9;background:#fff;font:500 16px Google Sans Flex,system-ui,sans-serif;color:#000;box-sizing:border-box';
const sel = fld + ";appearance:none;-webkit-appearance:none;padding-right:52px;cursor:pointer;background-image:url(data:image/svg+xml,%3Csvg%20xmlns=%27http://www.w3.org/2000/svg%27%20width=%2720%27%20height=%2720%27%20viewBox=%270%200%2024%2024%27%20fill=%27none%27%20stroke=%27%23E31119%27%20stroke-width=%272.2%27%20stroke-linecap=%27round%27%20stroke-linejoin=%27round%27%3E%3Cpath%20d=%27m6%209%206%206%206-6%27/%3E%3C/svg%3E);background-repeat:no-repeat;background-position:right 18px center;background-size:20px 20px";
const lab = 'display:flex;flex-direction:column;gap:8px;font-weight:600;font-size:16px';
const office = (name, addr, tel, telH, mail, href, hk, maps) => `<div class="kc-card"><div style="display:flex;align-items:center;justify-content:space-between;gap:12px"><h2 style="font-size:clamp(28px,3vw,36px);font-weight:500;margin:0">${name}</h2><span style="width:44px;height:44px;border-radius:12px;background:#E31119;color:#fff;display:flex;align-items:center;justify-content:center;flex-shrink:0">${I.pin}</span></div>
<div class="kc-rows"><span class="kc-r">${I.pin}<span style="color:#3D3D3D">${addr}</span></span><a class="kc-r" href="tel:${telH}" style="font-weight:700;font-size:18px">${I.phone}${tel}</a><a class="kc-r" href="mailto:${mail}" style="word-break:break-all">${I.mail}${mail}</a></div>
<div style="padding-top:16px;border-top:1px solid #E3E3E3"><span style="display:block;font-size:13px;font-weight:700;letter-spacing:0.08em;text-transform:uppercase;color:#6B6B6B;margin-bottom:6px">{{t.hours}}</span><sc-for list="{{t.${hk}}}" as="x" hint-placeholder-count="3"><div style="display:flex;justify-content:space-between;gap:16px;padding:6px 0;font-size:16px"><span style="color:#3D3D3D">{{x.d}}</span><span style="font-weight:600;color:#000;white-space:nowrap">{{x.v}}</span></div></sc-for></div>
<div style="display:flex;flex-wrap:wrap;gap:8px;margin-top:auto;padding-top:8px"><a class="btn btn-red" href="${href}">{{t.see}} ${name}${I.arrow}</a><a class="btn btn-line" href="${maps}" target="_blank" rel="noopener">${I.pin}{{t.dir}}</a></div></div>`;
const kBody = `${hero(B('kontakt'), '{{t.alt}}', '{{t.eb}}', '{{t.h1}}', '{{t.lead}}', `<a class="btn btn-red" href="tel:+4751567310">${I.phone}{{t.b1}}</a><a class="btn btn-line" href="tel:+4751662184">${I.phone}{{t.b2}}</a>`)}
<style>.kc-offs{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,420px),1fr));gap:16px}.kc-card{border-radius:20px;background:#F6F6F6;padding:clamp(24px,3vw,36px);display:flex;flex-direction:column;gap:20px}.kc-rows{display:flex;flex-direction:column;gap:4px}.kc-r{display:flex;align-items:center;gap:10px;min-height:40px;color:#000;text-decoration:none;font-size:16px}.kc-form{display:grid;grid-template-columns:minmax(0,0.8fr) minmax(0,1.2fr);gap:clamp(28px,5vw,72px);align-items:start}@media (max-width:900px){.kc-form{grid-template-columns:1fr}}</style>
<section style="padding:clamp(40px,5vw,64px) 0 0"><div class="wrap" style="display:flex;flex-direction:column;gap:16px">
<div class="kc-offs">
${office('Stavanger', 'Kannikgata 22, 4008 Stavanger', '51 56 73 10', '+4751567310', 'kontor@skagentrafikkskole.no', 'Stavanger.dc.html', 'hStv', 'https://www.google.com/maps/search/?api=1&amp;query=Kannikgata+22+4008+Stavanger')}
${office('Sandnes', 'Jærveien 15, 4319 Sandnes', '51 66 21 84', '+4751662184', 'sandnes@skagentrafikkskole.no', 'Sandnes.dc.html', 'hSns', 'https://www.google.com/maps/search/?api=1&amp;query=J%C3%A6rveien+15+4319+Sandnes')}
</div>
<a href="https://tabselev.no/login" style="border-radius:20px;background:#0E0E0E;color:#fff;padding:20px clamp(24px,3vw,36px);display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:12px 24px;text-decoration:none"><span style="display:flex;flex-direction:column;gap:4px"><span style="font-family:Google Sans Flex,system-ui,sans-serif;font-weight:500;font-size:22px;color:#fff">{{t.student}}</span><span style="font-size:16px;color:#A3A3A3">{{t.studentP}}</span></span><span class="btn" style="background:#fff;color:#000">{{t.login}}${I.ext}</span></a>
</div></section>
<section style="padding:clamp(56px,8vw,104px) 0"><div class="wrap kc-form">
<div style="display:flex;flex-direction:column;gap:18px">
${head('{{t.fEb}}', '{{t.fH}}', '{{t.fLead}}')}
<div style="display:flex;flex-direction:column;gap:4px;padding-top:8px">
<a class="kc-r" href="tel:+4751567310">${I.phone}<span><span style="color:#6B6B6B">Stavanger</span> <b>51 56 73 10</b></span></a>
<a class="kc-r" href="tel:+4751662184">${I.phone}<span><span style="color:#6B6B6B">Sandnes</span> <b>51 66 21 84</b></span></a>
</div>
</div>
<form onSubmit="{{noop}}" class="pad-sm" style="min-width:0;border:1px solid #E6E6E6;border-radius:20px;padding:clamp(24px,4vw,40px);display:flex;flex-direction:column;gap:18px;background:#fff;box-shadow:0 20px 50px rgba(0,0,0,0.05)">
<div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,220px),1fr));gap:16px">
<label style="${lab}">{{t.name}}<input type="text" name="name" autocomplete="name" required="required" style="${fld}"></label>
<label style="${lab}">{{t.phone}}<input type="tel" name="phone" autocomplete="tel" required="required" style="${fld}"></label>
</div>
<label style="${lab}">{{t.email}}<input type="email" name="email" autocomplete="email" style="${fld}"></label>
<div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,260px),1fr));gap:16px">
<label style="${lab}">{{t.office}}<select name="office" style="${sel}"><option>Stavanger</option><option>Sandnes</option></select></label>
<label style="${lab}">{{t.topic}}<select name="topic" style="${sel}"><option>{{t.tp1}}</option><option>{{t.tp2}}</option><option>{{t.tp3}}</option><option>{{t.tp4}}</option><option>{{t.tp5}}</option><option>{{t.tp6}}</option><option>{{t.tp7}}</option></select></label>
</div>
<label style="${lab}">{{t.msg}}<textarea name="message" rows="5" style="${fld};resize:vertical"></textarea></label>
<label style="display:flex;gap:12px;align-items:flex-start;font-size:16px;line-height:1.5;color:#6B6B6B;cursor:pointer"><input type="checkbox" name="consent" required="required" style="width:22px;height:22px;margin:0;accent-color:#E31119;flex-shrink:0">{{t.consent}}</label>
<button type="submit" class="btn btn-red" style="align-self:flex-start">{{t.send}}${I.arrow}</button>
</form>
</div></section>`;
// ================= AVDELINGER
const offNo = (city) => ({
  eb: 'Avdeling ' + city, h1: 'Skagen Trafikkskole ' + city, b1: 'Bestill time her', b2: 'Veibeskrivelse',
  infoH: 'Praktisk informasjon', addrL: 'Adresse', telL: 'Telefon', mailL: 'E-post', hoursL: 'Åpningstider', parkL: 'Vi møter deg', busL: 'Beliggenhet',
  licH: 'Dette kan du ta hos oss i ' + city, lics: [['Bil, klasse B', 'Bil.dc.html'], ['Trafikalt grunnkurs', 'Grunnkurs.dc.html'], ['Mopedbil, AM147', 'Mopedbil.dc.html'], ['Motorsykkel', 'Motorsykkel.dc.html'], ['Bil og henger', 'Henger.dc.html']].map(([n, h]) => ({ n, h })),
  mapH: 'Finn fram', mapP: 'Åpne adressen i kartappen på mobilen.', mapBtn: 'Åpne i Google Maps',
  other: city === 'Stavanger' ? 'Se også avdeling Sandnes' : 'Se også avdeling Stavanger',
});
const offEn = (city) => ({
  eb: city + ' office', h1: 'Skagen Trafikkskole ' + city, b1: 'Book here', b2: 'Directions',
  infoH: 'Practical information', addrL: 'Address', telL: 'Phone', mailL: 'Email', hoursL: 'Opening hours', parkL: 'Where we meet you', busL: 'Location',
  licH: 'What you can take with us in ' + city, lics: [['Car, class B', 'Bil.dc.html'], ['Basic traffic course', 'Grunnkurs.dc.html'], ['Moped car, AM147', 'Mopedbil.dc.html'], ['Motorcycle', 'Motorsykkel.dc.html'], ['Car and trailer', 'Henger.dc.html']].map(([n, h]) => ({ n, h })),
  mapH: 'Find us', mapP: 'Open the address in the map app on your phone.', mapBtn: 'Open in Google Maps',
  other: city === 'Stavanger' ? 'See also the Sandnes office' : 'See also the Stavanger office',
});
function officePage(city, img, addr, tel, telH, mail, maps, otherHref, offer) {
  const X = city === 'Stavanger'
    ? { no: { hoursV: 'Mandag til fredag 08.00 til 15.30', locV: 'Nær buss, tog, park og skole. Du ser oss når du kjører langs Madlaveien.', meetV: 'Tar du hurtigbåt, stopper vi gjerne kjøretimen på terminalen.' }, en: { hoursV: 'Monday to Friday 08:00 to 15:30', locV: 'Close to bus, train, a park and schools. You can see us when you drive along Madlaveien.', meetV: 'If you take the express boat, we are happy to end the lesson at the terminal.' } }
    : { no: { hoursV: 'Man 08.30 til 14.30, tir og tor 08.30 til 15.30, ons og fre 08.30 til 13.30', locV: 'Sentralt, som nærmeste nabo til Akademiet vgs.', meetV: 'Går du på Sandnes vgs, Vågen vgs eller Gand vgs, starter vi gjerne timen der.' }, en: { hoursV: 'Mon 08:30 to 14:30, Tue and Thu 08:30 to 15:30, Wed and Fri 08:30 to 13:30', locV: 'Central, right next to Akademiet upper secondary school.', meetV: 'If you go to Sandnes, Vågen or Gand upper secondary school, we are happy to start the lesson there.' } };
  const no = Object.assign(offNo(city), X.no, city === 'Stavanger' ? { lead: 'Kontoret vårt i Kannikgata, midt i Stavanger. Kom innom, ring eller bestill time direkte.', alt: 'Skagen Trafikkskole sitt hvite kontorbygg i Stavanger' } : { lead: 'Kontoret vårt på Jærveien i Sandnes. Nye elever i klasse B får 15 % rabatt ved oppstart før 31.12.2026.', alt: 'Hvit opplæringsbil fra Skagen Trafikkskole på en bakketopp ved kysten', offer: '15 % rabatt for nye elever i klasse B', offerSub: 'Start før 31.12.2026. Rabatten gjelder til 30.06.2027.', diff: 'Små prisforskjeller fra Stavanger: lastsikringskurs 1 050 kr, A1 til A2 15 185 kr, MC-teoribok 349 kr.' });
  const en = Object.assign(offEn(city), X.en, city === 'Stavanger' ? { lead: 'Our office in Kannikgata, in central Stavanger. Drop by, call or book a lesson directly.', alt: 'Skagen Trafikkskole white office building in Stavanger' } : { lead: 'Our office on Jærveien in Sandnes. New class B students get 15% off when they start before 31.12.2026.', alt: 'White Skagen Trafikkskole training car on a hilltop by the coast', offer: '15% off for new class B students', offerSub: 'Start before 31.12.2026. The discount is valid until 30.06.2027.', diff: 'Small price differences from Stavanger: load securing course 1,050 kr, A1 to A2 15,185 kr, motorcycle theory book 349 kr.' });
  const tabs = city === 'Stavanger' ? 'https://skagentrafikkskole.tabs.no/kalender' : 'https://skagensandnes.tabs.no/kalender';
  const row = (k, v) => `<div style="display:flex;flex-direction:column;gap:4px;padding:18px 0;border-bottom:1px solid #E6E6E6"><span style="font-size:14px;font-weight:700;text-transform:uppercase;letter-spacing:0.08em;color:#6B6B6B">${k}</span><span style="font-size:17px;font-weight:600;color:#000">${v}</span></div>`;
  const body = `${hero(img, '{{t.alt}}', '{{t.eb}}', '{{t.h1}}', '{{t.lead}}', `<a class="btn btn-red" href="${tabs}">{{t.b1}}${I.ext}</a><a class="btn btn-line" href="${maps}">${I.pin}{{t.b2}}</a>`)}
${offer ? `<section style="padding:0 0 32px"><div class="wrap"><div style="display:flex;flex-wrap:wrap;gap:10px 18px;align-items:center;padding:22px 26px;border-radius:16px;background:#E31119;color:#fff"><span style="font-family:Google Sans Flex,system-ui,sans-serif;font-weight:500;font-size:26px;color:#fff">-15 %</span><span style="font-weight:700;font-size:18px;color:#fff">{{t.offer}}</span><span style="font-size:16px;color:#fff">{{t.offerSub}}</span></div></div></section>` : ''}
<section style="padding:0 0 clamp(56px,8vw,104px)"><div class="wrap" style="display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,400px),1fr));gap:clamp(24px,4vw,48px);align-items:start">
<div style="display:flex;flex-direction:column"><h2 style="font-size:clamp(28px,3.4vw,40px);font-weight:500;margin-bottom:8px">{{t.infoH}}</h2>
${row('{{t.addrL}}', addr)}${row('{{t.telL}}', `<a href="tel:${telH}" style="color:#000;text-decoration:none">${tel}</a>`)}${row('{{t.mailL}}', `<a href="mailto:${mail}" style="color:#000;text-decoration:none;word-break:break-all">${mail}</a>`)}${row('{{t.hoursL}}', '{{t.hoursV}}')}${row('{{t.busL}}', '{{t.locV}}')}${row('{{t.parkL}}', '{{t.meetV}}')}
${offer ? `<p style="margin:18px 0 0;font-size:16px;line-height:1.6;color:#6B6B6B">{{t.diff}}</p>` : ''}
</div>
<div style="display:flex;flex-direction:column;gap:16px">
<div class="pad-sm" style="border-radius:16px;background:#0E0E0E;color:#fff;padding:32px;display:flex;flex-direction:column;gap:14px"><span style="width:56px;height:56px;border-radius:12px;background:#E31119;color:#fff;display:flex;align-items:center;justify-content:center">${I.pin}</span><h3 style="font-size:26px;font-weight:500;color:#fff">{{t.mapH}}</h3><p style="margin:0;font-size:16px;color:#D6D6D6">${addr}. {{t.mapP}}</p><a class="btn btn-white" href="${maps}" style="align-self:flex-start">{{t.mapBtn}}${I.ext}</a></div>
<div class="pad-sm" style="border-radius:16px;background:#F6F6F6;padding:28px;display:flex;flex-direction:column;gap:6px"><h3 style="font-size:22px;font-weight:500;margin-bottom:8px">{{t.licH}}</h3><sc-for list="{{t.lics}}" as="x" hint-placeholder-count="5"><a href="{{x.h}}" style="display:flex;align-items:center;justify-content:space-between;min-height:50px;border-bottom:1px solid #E0E0E0;color:#000;text-decoration:none;font-weight:600;font-size:17px">{{x.n}}<span style="color:#E31119">${I.arrow}</span></a></sc-for></div>
<a class="btn btn-line" href="${otherHref}" style="align-self:flex-start">{{t.other}}${I.arrow}</a>
</div>
</div></section>`;
  return page({ title: 'Avdeling ' + city, active: 'office', body, no, en, h: offer ? 2700 : 2500 });
}

module.exports = {
  'Foreldre.dc.html': page({ title: 'For foreldre', active: 'foreldre', body: fBody, no: fNo, en: fEn, ex: FAQ_JS + 'const ex={faq};', h: 4300 }),
  'Lappen.dc.html': page({ title: 'Veien til lappen', active: 'lappen', body: lBody, no: lNo, en: lEn, ex: FAQ_JS + 'const ex={faq};', h: 4600 }),
  'Om.dc.html': page({ title: 'Om oss', active: 'om', body: oBody, no: oNo, en: oEn, h: 3700 }),
  'Kontakt.dc.html': page({ title: 'Kontakt', active: 'kontakt', body: kBody, no: kNo, en: kEn, ex: 'const ex={noop:(e)=>{if(e&&e.preventDefault)e.preventDefault();}};', h: 2600 }),
  'Stavanger.dc.html': officePage('Stavanger', B('stv_hero'), 'Kannikgata 22, 4008 Stavanger', '51 56 73 10', '+4751567310', 'kontor@skagentrafikkskole.no', 'https://www.google.com/maps/search/?api=1&amp;query=Kannikgata+22+4008+Stavanger', 'Sandnes.dc.html', false),
  'Sandnes.dc.html': officePage('Sandnes', B('sns_hero'), 'Jærveien 15, 4319 Sandnes', '51 66 21 84', '+4751662184', 'sandnes@skagentrafikkskole.no', 'https://www.google.com/maps/search/?api=1&amp;query=J%C3%A6rveien+15+4319+Sandnes', 'Stavanger.dc.html', true),
};
