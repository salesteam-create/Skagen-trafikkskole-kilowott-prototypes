const { B, I, gBadge, gBadgeSm, stars, pill, head, faqBlock, FAQ_JS, page } = require('./lib');

const no = {
  eyebrow: 'Stavanger og Sandnes · siden 1998',
  h1a: 'Trafikkskole i Stavanger og Sandnes', h1b: 'siden 1998',
  lead: 'Vi hjelper deg trygt fram til førerkortet, fra første kjøretime til førerprøven. Manuell eller automat, på norsk eller engelsk.',
  cta1: 'Bestill første kjøretime', cta2: 'Se priser',
  rating: '4,2 av 5 på Google', ratingSub: '44 anmeldelser',
  altHero: 'Kort film fra luften: boligområde ved fjorden og en bro over vannet i skumringen',
  chip1: 'Manuell og automat', chip2: 'To avdelinger', chip3: 'Undervisning på engelsk',
  stats: [{ n: '1998', l: 'Har lært bort trafikk siden' }, { n: '10 000+', l: 'Elever har tatt klasse B hos oss' }, { n: '23', l: 'Erfarne trafikklærere' }, { n: '2', l: 'Avdelinger, Stavanger og Sandnes' }],
  licEb: 'Velg førerkort', licH: 'Hva vil du ta lappen på?', licLead: 'Velg det som passer deg. Du ser alder, hva du trenger og pris med en gang.',
  lic: [
    { name: 'Bil, klasse B', age: 'Øvelseskjøring fra 16 år', price: 'Fra 985 kr per time', desc: 'Manuell eller automat. Trafikklæreren tilpasser timene til deg.', href: 'Bil.dc.html', img: B('h_b'), alt: 'Hvit opplæringsbil fra Skagen Trafikkskole på landevei' },
    { name: 'Trafikalt grunnkurs', age: 'Fra 15 år, første steg', price: 'Fra 1 950 kr', desc: 'Teori, førstehjelp og trafikant i mørket. Første steg mot lappen.', href: 'Grunnkurs.dc.html', img: B('h_tg'), alt: 'Ung elev som studerer teori på laptop' },
    { name: 'Mopedbil, AM147', age: 'Fra 16 år', price: 'Pakke 14 200 kr', desc: 'Førerkort for mopedbil, en trygg start på egne hjul.', href: 'Mopedbil.dc.html', img: B('h_am'), alt: 'Liten elbil fra Skagen Trafikkskole i bygate' },
    { name: 'Motorsykkel', age: 'A1 fra 16 år, A2 fra 18 år', price: 'A2 fra 23 990 kr', desc: 'Opplæring i klasse A1, A2 og A med erfarne trafikklærere.', href: 'Motorsykkel.dc.html', img: B('h_mc'), alt: 'Opplæringsmotorsykkel parkert foran hvitt hus' },
    { name: 'Bil og henger', age: 'BE og B96, når du har B', price: 'Fra 6 500 kr', desc: 'For deg som skal trekke tilhenger eller campingvogn.', href: 'Henger.dc.html', img: B('h_be'), alt: 'Bil som trekker campingvogn på åpen vei' },
  ],
  whyEb: 'Hvorfor Skagen', whyH: 'Mer enn kjøretimer', whyLead: 'Dette får du hos oss, uten at du må spørre om det.',
  altWhy: 'Trafikklærerne i Skagen Trafikkskole samlet foran kontoret',
  why: [
    { h: 'Gratis teorifilm.no', p: '24 måneders tilgang for alle som starter på klasse B. Verdi 3 000 kr.' },
    { h: 'Ingen bom- eller SMS-gebyr', p: 'Prisen du ser er prisen du betaler for kjøretimen.' },
    { h: 'Bemannet kontor', p: 'Du snakker med folk, både i Stavanger og i Sandnes.' },
    { h: 'Bestill i TABS-appen', p: 'Se ledige timer, bestill og følg progresjonen din på mobilen.' },
    { h: 'Undervisning på engelsk', p: 'Alle teorikurs og kjøretimer kan tas på engelsk.' },
    { h: 'Bestått- og fornøydgaranti', p: 'På vårt nettbaserte teorikurs, live via Teams over fem kvelder.' },
  ],
  stepsEb: 'Slik fungerer det', stepsH: 'Fire trinn til lappen', stepsLead: 'Opplæringen i klasse B er delt i fire trinn. Vi tilpasser tempoet til deg.',
  steps: [
    { n: '01', h: 'Trafikalt grunnkurs', p: 'Teori, førstehjelp og trafikant i mørket. Kan tas fra du er 15 år.' },
    { n: '02', h: 'Grunnleggende kjøretrening', p: 'Du lærer å håndtere bilen trygt, med trafikklærer og øving privat.' },
    { n: '03', h: 'Trafikal del', p: 'Kjøring i trafikk og sikkerhetskurs på øvingsbane.' },
    { n: '04', h: 'Avsluttende opplæring', p: 'Sikkerhetskurs på veg, 13 timer obligatorisk. Så er du klar for førerprøven.' },
  ],
  stepsCta: 'Les hele veien til lappen',
  kursEb: 'Neste kurs', kursH: 'Kommende kurs og datoer', kursAll: 'Se alle datoer',
  kurs: [
    { d: '12', m: 'JAN', h: 'Trafikalt grunnkurs', o: 'Stavanger', p: '1 950 kr', img: B('k_tg'), alt: 'Elever som øver på hjerte-lunge-redning på kurs' },
    { d: '20', m: 'JAN', h: 'Trafikant i mørket', o: 'Sandnes', p: '2 200 kr', img: B('k_night'), alt: 'Utsikt gjennom frontruta på motorveien i mørket' },
    { d: '02', m: 'FEB', h: 'Nettbasert teorikurs, live på Teams', o: 'Nett, fem kvelder', p: '2 490 kr', img: B('k_online'), alt: 'Ung elev med hodetelefoner som følger et nettkurs på laptop' },
  ],
  kursNote: 'Meld deg på neste kurs. Nye datoer legges ut hver måned.', signup: 'Meld deg på',
  score: '4,2', revEb: 'Anmeldelser', revH: 'Hva elevene sier', revSum: 'av 5 på Google', revSub: '44 anmeldelser i Stavanger og 4,0 (7) i Sandnes', revAll: 'Les alle på Google',
  rev: [
    { q: 'Kjørelærer Bjørn Nordal var veldig dyktig og strukturert. Han skapte et trygt og behagelig miljø under kjøretimene og var alltid tålmodig og støttende.', n: 'Donya S.', o: 'Stavanger, klasse B' },
    { q: 'Tok førerkort klasse A her, da jeg hadde hørt at læreren på MC er dyktig. Det var helt riktig valg, lærte mye av Tom, og hadde lett valgt samme på nytt. Anbefales!', n: 'Karl André R.', o: 'Sandnes, motorsykkel klasse A' },
    { q: 'Fantastisk kjøreskole! Alle jeg hadde kontakt med var profesjonelle, støttende og genuint engasjerte i å hjelpe meg med å lykkes. Anbefales på det sterkeste!', n: 'Haram T.', o: 'Stavanger, klasse B' },
  ],
  parEb: 'For foreldre', parH: 'Skal du være ledsager?', parLead: 'Øvelseskjøring hjemme er det som gjør mest for ungdommen. Vi hjelper deg med å gjøre det trygt og riktig.',
  par: ['Gratis ledsagerkveld, ca. to timer', 'Du får L-skilt og ekstra speil', 'Tips til god øvelseskjøring og kostnader'],
  parCta: 'Les mer for foreldre', altPar: 'Ledsager som ler sammen med sjåføren i forsetet',
  locEb: 'Avdelinger', locH: 'Velkommen innom', locLead: 'Samme opplæring og nesten like priser på begge kontorene.',
  stvAlt: 'Skagen Trafikkskole sitt kontor i Kannikgata i Stavanger', snsAlt: 'Skagen Trafikkskole sitt kontor på Jærveien i Sandnes',
  mapOpen: 'Åpne i Google Maps', mapLabel: 'Kart over Stavanger og Sandnes. Velg en avdeling.', mapInset: 'Stavanger og Sandnes', mapAttr: 'Kart: Kartverket (CC BY 4.0)', offer: '15 % rabatt for nye elever i klasse B', offerSub: 'Gjelder oppstart før 31.12.2026', see: 'Se avdeling', call: 'Ring',
  ctaH: 'Klar for første kjøretime?', ctaP: 'Velg førerkort og avdeling, så finner vi en tid som passer deg.', ctaB1: 'Bestill time', ctaB2: 'Kontakt oss',
  altCta: 'Ung elev med hendene på rattet i sin første kjøretime',
};
const en = {
  eyebrow: 'Stavanger and Sandnes · since 1998',
  h1a: 'Driving school in Stavanger and Sandnes', h1b: 'since 1998',
  lead: 'We help you get your licence safely, from your first lesson to the driving test. Manual or automatic, in Norwegian or English.',
  cta1: 'Book your first lesson', cta2: 'See prices',
  rating: '4.2 out of 5 on Google', ratingSub: '44 reviews',
  altHero: 'Short aerial film: a neighbourhood by the fjord and a bridge over the water at dusk',
  chip1: 'Manual and automatic', chip2: 'Two offices', chip3: 'Lessons in English',
  stats: [{ n: '1998', l: 'Teaching traffic since' }, { n: '10,000+', l: 'Class B students trained' }, { n: '23', l: 'Experienced instructors' }, { n: '2', l: 'Offices, Stavanger and Sandnes' }],
  licEb: 'Choose your licence', licH: 'What do you want to drive?', licLead: 'Pick what suits you. You see the age, what you need and the price straight away.',
  lic: [
    { name: 'Car, class B', age: 'Practice driving from 16', price: 'From 985 kr per lesson', desc: 'Manual or automatic. Your instructor adapts the lessons to you.', href: 'Bil.dc.html', img: B('h_b'), alt: 'White Skagen Trafikkskole training car on a country road' },
    { name: 'Basic traffic course', age: 'From 15, the first step', price: 'From 1,950 kr', desc: 'Theory, first aid and night-time traffic. The first step to your licence.', href: 'Grunnkurs.dc.html', img: B('h_tg'), alt: 'Young student studying theory on a laptop' },
    { name: 'Moped car, AM147', age: 'From 16', price: 'Package 14,200 kr', desc: 'A moped car licence, a safe start on your own wheels.', href: 'Mopedbil.dc.html', img: B('h_am'), alt: 'Small Skagen Trafikkskole electric car in a city street' },
    { name: 'Motorcycle', age: 'A1 from 16, A2 from 18', price: 'A2 from 23,990 kr', desc: 'Training for class A1, A2 and A with experienced instructors.', href: 'Motorsykkel.dc.html', img: B('h_mc'), alt: 'Training motorcycle parked in front of a white house' },
    { name: 'Car and trailer', age: 'BE and B96, once you have B', price: 'From 6,500 kr', desc: 'For anyone who needs to tow a trailer or caravan.', href: 'Henger.dc.html', img: B('h_be'), alt: 'Car towing a caravan on an open road' },
  ],
  whyEb: 'Why Skagen', whyH: 'More than driving lessons', whyLead: 'This is included with us, without you having to ask.',
  altWhy: 'The Skagen Trafikkskole instructors gathered outside the office',
  why: [
    { h: 'Free teorifilm.no', p: '24 months of access for everyone starting class B. Worth 3,000 kr.' },
    { h: 'No toll or SMS fees', p: 'The price you see is the price you pay for the lesson.' },
    { h: 'Staffed office', p: 'You talk to real people, both in Stavanger and in Sandnes.' },
    { h: 'Book in the TABS app', p: 'See free slots, book and follow your progress on your phone.' },
    { h: 'Teaching in English', p: 'All theory courses and driving lessons are available in English.' },
    { h: 'Pass and satisfaction guarantee', p: 'On our online theory course, live on Teams over five evenings.' },
  ],
  stepsEb: 'How it works', stepsH: 'Four stages to your licence', stepsLead: 'Class B training is split into four stages. We adapt the pace to you.',
  steps: [
    { n: '01', h: 'Basic traffic course', p: 'Theory, first aid and night-time traffic. You can take it from age 15.' },
    { n: '02', h: 'Basic vehicle control', p: 'You learn to handle the car safely, with an instructor and private practice.' },
    { n: '03', h: 'Driving in traffic', p: 'Driving in real traffic and a safety course on a training track.' },
    { n: '04', h: 'Final training', p: 'Road safety course, 13 mandatory hours. Then you are ready for the test.' },
  ],
  stepsCta: 'Read the full road to your licence',
  kursEb: 'Next courses', kursH: 'Upcoming courses and dates', kursAll: 'See all dates',
  kurs: [
    { d: '12', m: 'JAN', h: 'Basic traffic course', o: 'Stavanger', p: '1,950 kr', img: B('k_tg'), alt: 'Students practising CPR on a course' },
    { d: '20', m: 'JAN', h: 'Night-time traffic course', o: 'Sandnes', p: '2,200 kr', img: B('k_night'), alt: 'View through the windscreen on a motorway after dark' },
    { d: '02', m: 'FEB', h: 'Online theory course, live on Teams', o: 'Online, five evenings', p: '2,490 kr', img: B('k_online'), alt: 'Young student with headphones following an online course on a laptop' },
  ],
  kursNote: 'Book a place on the next course. New dates are added every month.', signup: 'Sign up',
  score: '4.2', revEb: 'Reviews', revH: 'What students say', revSum: 'out of 5 on Google', revSub: '44 reviews in Stavanger and 4.0 (7) in Sandnes', revAll: 'Read all on Google',
  rev: [
    { q: 'Driving instructor Bjørn Nordal was very skilled and well organised. He created a safe and comfortable atmosphere during the lessons and was always patient and supportive.', n: 'Donya S.', o: 'Stavanger, class B' },
    { q: 'I took my class A licence here because I had heard the motorcycle instructor was good. It was absolutely the right choice. I learned a lot from Tom and would easily choose the same again. Recommended!', n: 'Karl André R.', o: 'Sandnes, motorcycle class A' },
    { q: 'Fantastic driving school! Everyone I interacted with was professional, supportive, and genuinely invested in helping me succeed. Highly recommended!', n: 'Haram T.', o: 'Stavanger, class B' },
  ],
  parEb: 'For parents', parH: 'Will you be the supervisor?', parLead: 'Practice driving at home does the most for young drivers. We help you do it safely and correctly.',
  par: ['Free supervisor evening, about two hours', 'You get an L sign and an extra mirror', 'Tips for good practice driving and costs'],
  parCta: 'Read more for parents', altPar: 'Supervisor laughing with the driver in the front seat',
  locEb: 'Offices', locH: 'Come and see us', locLead: 'The same training and almost the same prices at both offices.',
  stvAlt: 'Skagen Trafikkskole office in Kannikgata, Stavanger', snsAlt: 'Skagen Trafikkskole office on Jærveien, Sandnes',
  mapOpen: 'Open in Google Maps', mapLabel: 'Map of Stavanger and Sandnes. Choose an office.', mapInset: 'Stavanger and Sandnes', mapAttr: 'Map: Kartverket (CC BY 4.0)', offer: '15% off for new class B students', offerSub: 'For students starting before 31.12.2026', see: 'See office', call: 'Call',
  ctaH: 'Ready for your first lesson?', ctaP: 'Choose your licence and office, and we will find a time that suits you.', ctaB1: 'Book a lesson', ctaB2: 'Contact us',
  altCta: 'Young learner with hands on the wheel in a first driving lesson',
};


Object.assign(no, {
  h1a: 'Ta lappen trygt i', h1b: 'Stavanger og Sandnes',
  tileA: 'Se alle priser', tileB: 'Møt trafikklærerne',
  stmtEb: 'Hvem vi er',
  stmt: 'Skagen Trafikkskole har lært bort trafikk i Stavanger og Sandnes siden 1998. Erfarne trafikklærere, manuell og automat, og undervisning på norsk eller engelsk.',
  stmtB1: 'Om oss', stmtB2: 'Veien til lappen',
  licH: 'Hva vil du', licH2: 'ta lappen på?', licAll: 'Se alle priser', pick: 'Velg', more: 'Les mer',
  whyH: 'Mer enn', whyH2: 'kjøretimer',
  stepsH: 'Fire trinn', stepsH2: 'til lappen',
  kursH: 'Kommende', kursH2: 'kurs og datoer',
  revH: 'Hva elevene', revH2: 'sier om oss', verified: 'Google-anmeldelse',
  locH: 'Velkommen', locH2: 'innom',
  ctaEb: 'Kom i gang', parEb2: 'For foreldre', parP2: 'Gratis ledsagerkveld på ca. to timer. Du får L-skilt, ekstra speil og tips til god øvelseskjøring.',
});
Object.assign(en, {
  h1a: 'Learn to drive safely in', h1b: 'Stavanger and Sandnes',
  tileA: 'See all prices', tileB: 'Meet the instructors',
  stmtEb: 'Who we are',
  stmt: 'Skagen Trafikkskole has taught traffic in Stavanger and Sandnes since 1998. Experienced instructors, manual and automatic, and lessons in Norwegian or English.',
  stmtB1: 'About us', stmtB2: 'Road to your licence',
  licH: 'What do you', licH2: 'want to drive?', licAll: 'See all prices', pick: 'Choose', more: 'Read more',
  whyH: 'More than', whyH2: 'driving lessons',
  stepsH: 'Four stages', stepsH2: 'to your licence',
  kursH: 'Upcoming', kursH2: 'courses and dates',
  revH: 'What students', revH2: 'say about us', verified: 'Google review',
  locH: 'Come and', locH2: 'see us',
  ctaEb: 'Get started', parEb2: 'For parents', parP2: 'A free supervisor evening of about two hours. You get an L sign, an extra mirror and tips for good practice driving.',
});

Object.assign(no, {
  progEb: 'Opplæringen', progH: 'Hva lærer du', progH2: 'hos oss?', progLead: 'Opplæringen kombinerer teori og praksis, så du blir en trygg og ansvarlig sjåfør.', progBtn: 'Bestill første kjøretime',
  thH: 'Teori', thAlt: 'Blått vegskilt med pil mot en lys himmel', th: ['Trafikalt grunnkurs med førstehjelp', 'Trafikant i mørket', 'Gratis teorifilm.no i 24 måneder (klasse B)', 'Nettbasert teorikurs, live på Teams'],
  thLead: 'Teorien gir deg grunnlaget: trafikkregler, risikoforståelse og førstehjelp, på kurs og i ditt eget tempo.', thBtn: 'Se kurs og datoer', pcLead: 'Med en trafikklærer ved siden av bygger du trygghet bak rattet, fra første kjøretime til førerprøven.', pcBtn: 'Bestill kjøretime',
  pcH: 'Praksis', pcAlt: 'Smilende ung kvinne bak rattet i en bil', pc: ['Kjøretimer med trafikklærer, manuell eller automat', 'Sikkerhetskurs på øvingsbane', 'Sikkerhetskurs på veg', 'Trinnvurderinger og førerprøve'],
  prEb: 'Priser', prH: 'Populære', prH2: 'kurs og priser', prLead: 'Faste priser uten bom- eller SMS-gebyr. Se alle priser og regn ut et anslag på prissiden.', book: 'Bestill time', allPrices: 'Se alle priser',
  pr: [
    { name: 'Trafikalt grunnkurs', price: '1 950 kr', unit: '', badge: '', hot: false, items: ['Første steg mot lappen', 'Teori og førstehjelp', 'Kan tas fra 15 år'] },
    { name: 'Nettbasert teorikurs', price: '2 490 kr', unit: '', badge: 'Bestått-garanti', hot: true, items: ['Live via Teams', 'Fem kvelder', 'Bestått- og fornøydgaranti'] },
    { name: 'Kjøretime, klasse B', price: 'Fra 985 kr', unit: 'per time', badge: '', hot: false, items: ['Manuell eller automat', 'Ingen bom- eller SMS-gebyr', 'Bestill i TABS-appen'] },
  ],
  inEb: 'Trafikklærerne', inH: 'Møt', inH2: 'trafikklærerne', inLead: 'Erfarne og tålmodige trafikklærere i Stavanger og Sandnes.',
  inRole: '[Rolle og avdeling]', bookWith: 'Bestill time med', inNote: '[Kort tekst om trafikklæreren: rolle, avdeling og erfaring.]', inAltK: 'Portrett av Kristine Thunestveit', inAltA: 'Portrett av Annette Skagen',
  inTeamN: '23', inTeam: 'trafikklærere i alt', inTeamP: 'Hele teamet, både i Stavanger og Sandnes.', inTeamB: 'Møt hele teamet',
  flEb: 'Kjøretøy', flH: 'Moderne', flH2: 'opplæringskjøretøy', flLead: 'Biler og motorsykler som er trygge og behagelige å lære på.',
  fl: [
    { name: 'Polestar 2', p: 'Elbil med automatgir.', img: B('fl_polestar'), alt: 'Hvit Polestar 2 elbil parkert i byen' },
    { name: 'Volkswagen Golf', p: 'Bil med manuelt gir.', img: B('fl_golf'), alt: 'Hvit Volkswagen Golf i en sving' },
    { name: 'Yamaha MT-07', p: 'Opplæring i klasse A1, A2 og A.', img: B('fl_mt07'), alt: 'Blå Yamaha MT-07 motorsykkel' },
  ],
  arEb: 'Tips og råd', arH: 'Nyttig', arH2: 'før du starter', arAll: 'Veien til lappen', readMore: 'Les mer',
  ar: [
    { h: 'Manuell eller automat: hva passer deg?', p: 'Forskjellen er hva førerkortet lar deg kjøre etterpå. Slik velger du riktig.', href: 'Bil.dc.html', img: B('bl_gear'), alt: 'Baklykt og modellmerke på en hvit BMW' },
    { h: 'Slik takler du nervene før førerprøven', p: 'Enkle råd til dagen du skal opp, fra trafikklærerne våre.', href: 'Lappen.dc.html', img: B('bl_nerv'), alt: 'Ung sjåfør bak rattet i kveldslys' },
  ],
  faqEb: 'Spørsmål og svar', faqH: 'Ofte stilte spørsmål',
  faq: [
    { q: 'Når kan jeg begynne?', a: 'Trafikalt grunnkurs kan tas fra 15 år. Øvelseskjøring med bil kan starte fra 16 år, og førerprøven tas fra 18 år.' },
    { q: 'Kan jeg ta opplæringen på engelsk?', a: 'Ja. Alle teorikurs og kjøretimer kan tas på engelsk.' },
    { q: 'Manuell eller automat?', a: 'Vi tilbyr begge. Tar du førerprøven på automat, kan du bare kjøre bil med automatgir.' },
    { q: 'Hvor mange kjøretimer trenger jeg?', a: 'Det varierer fra elev til elev. Mye øvelseskjøring privat gir ofte færre timer. Priskalkulatoren gir deg et anslag.' },
    { q: 'Hvordan bestiller jeg time?', a: 'Velg førerkort og avdeling under Bestill time, så sender vi deg til riktig kalender i TABS.' },
  ],
});
Object.assign(en, {
  progEb: 'The training', progH: 'What you learn', progH2: 'with us', progLead: 'Our training combines theory and practice, so you become a safe and responsible driver.', progBtn: 'Book your first lesson',
  thH: 'Theory', thAlt: 'Blue road sign with an arrow against a bright sky', th: ['Basic traffic course with first aid', 'Night-time traffic course', 'Free teorifilm.no for 24 months (class B)', 'Online theory course, live on Teams'],
  thLead: 'Theory gives you the foundation: traffic rules, risk awareness and first aid, in class and at your own pace.', thBtn: 'See courses and dates', pcLead: 'With an instructor beside you, you build confidence behind the wheel, from the first lesson to the driving test.', pcBtn: 'Book a driving lesson',
  pcH: 'Practice', pcAlt: 'Smiling young woman behind the wheel of a car', pc: ['Driving lessons with an instructor, manual or automatic', 'Safety course on a training track', 'Road safety course', 'Stage assessments and the driving test'],
  prEb: 'Prices', prH: 'Popular', prH2: 'courses and prices', prLead: 'Fixed prices with no toll or SMS fees. See all prices and work out an estimate on the prices page.', book: 'Book a lesson', allPrices: 'See all prices',
  pr: [
    { name: 'Basic traffic course', price: '1,950 kr', unit: '', badge: '', hot: false, items: ['The first step to your licence', 'Theory and first aid', 'From age 15'] },
    { name: 'Online theory course', price: '2,490 kr', unit: '', badge: 'Pass guarantee', hot: true, items: ['Live on Teams', 'Five evenings', 'Pass and satisfaction guarantee'] },
    { name: 'Driving lesson, class B', price: 'From 985 kr', unit: 'per lesson', badge: '', hot: false, items: ['Manual or automatic', 'No toll or SMS fees', 'Book in the TABS app'] },
  ],
  inEb: 'Instructors', inH: 'Meet', inH2: 'the instructors', inLead: 'Experienced and patient instructors in Stavanger and Sandnes.',
  inRole: '[Role and office]', bookWith: 'Book a lesson with', inNote: '[A short text about the instructor: role, office and experience.]', inAltK: 'Portrait of Kristine Thunestveit', inAltA: 'Portrait of Annette Skagen',
  inTeamN: '23', inTeam: 'instructors in total', inTeamP: 'The whole team, in both Stavanger and Sandnes.', inTeamB: 'Meet the whole team',
  flEb: 'Vehicles', flH: 'Modern', flH2: 'training vehicles', flLead: 'Cars and motorcycles that are safe and comfortable to learn in.',
  fl: [
    { name: 'Polestar 2', p: 'Electric car with automatic gears.', img: B('fl_polestar'), alt: 'White Polestar 2 electric car parked in the city' },
    { name: 'Volkswagen Golf', p: 'Car with manual gears.', img: B('fl_golf'), alt: 'White Volkswagen Golf on a bend' },
    { name: 'Yamaha MT-07', p: 'Training for class A1, A2 and A.', img: B('fl_mt07'), alt: 'Blue Yamaha MT-07 motorcycle' },
  ],
  arEb: 'Tips and advice', arH: 'Good to know', arH2: 'before you start', arAll: 'Road to your licence', readMore: 'Read more',
  ar: [
    { h: 'Manual or automatic: which suits you?', p: 'The difference is what your licence lets you drive afterwards. How to choose.', href: 'Bil.dc.html', img: B('bl_gear'), alt: 'Rear light and model badge on a white BMW' },
    { h: 'How to handle nerves before the driving test', p: 'Simple advice for test day, from our instructors.', href: 'Lappen.dc.html', img: B('bl_nerv'), alt: 'Young driver behind the wheel in evening light' },
  ],
  faqEb: 'Questions and answers', faqH: 'Frequently asked questions',
  faq: [
    { q: 'When can I start?', a: 'You can take the basic traffic course from age 15. Practice driving can start from 16, and the driving test is from 18.' },
    { q: 'Can I take the training in English?', a: 'Yes. All theory courses and driving lessons are available in English.' },
    { q: 'Manual or automatic?', a: 'We offer both. If you take the test in an automatic, you can only drive cars with automatic gears.' },
    { q: 'How many lessons do I need?', a: 'It varies from student to student. Lots of private practice often means fewer lessons. The price calculator gives you an estimate.' },
    { q: 'How do I book a lesson?', a: 'Choose your licence and office under Book a lesson, and we send you to the right calendar in TABS.' },
  ],
});
const WHY_IC = ['play', 'tag', 'user', 'mobile', 'globe', 'shield'];
const WHY_IMG = ['w_film', 'w_toll', 'w_office', 'w_app', 'w_eng', 'w_pass'];
const WHY_ALT = {
  no: ['Elev med hodetelefoner som ser teorifilm på laptop', 'Biler på motorvei langs en innsjø i Norge', 'Ansatt hjelper en elev ved skranken', 'Hånd som holder en mobil med kalender', 'Trafikklærer og elev smiler i bilen', 'Trafikklærer går gjennom førerprøven med en elev'],
  en: ['Student with headphones watching a theory film on a laptop', 'Cars on a highway beside a lake in Norway', 'Staff member helping a student at the front desk', 'Hand holding a phone with a calendar', 'Instructor and student smiling in the car', 'Instructor going through the driving test with a student'],
};
for (const [k, d] of [['no', no], ['en', en]]) { d.why = d.why.map((w, i) => Object.assign({}, w, { ic: WHY_IC[i], img: B(WHY_IMG[i]), alt: WHY_ALT[k][i] })); }
const ST_IC = ['award', 'users', 'car', 'build'];

const sec = 'padding:clamp(64px,9vw,120px) 0';
const icon = (k) => I[k];
const tile = (img, alt, label, href) => `<a class="card" href="${href}" style="position:relative;flex:1;min-height:260px;border-radius:6px;overflow:hidden;background:#161616;color:#fff"><img src="${img}" alt="${alt}" style="position:absolute;inset:0;width:100%;height:100%;object-fit:cover"><span style="position:absolute;left:0;right:0;bottom:0;height:60%;background:linear-gradient(transparent,rgba(0,0,0,0.75))"></span><span style="position:absolute;left:20px;right:20px;bottom:18px;display:flex;align-items:center;justify-content:space-between;gap:12px;font-size:16px;font-weight:500;color:#fff;min-height:44px">${label}${I.arrow}</span></a>`;

const body = `
<section style="background:#fff;padding:clamp(48px,7vw,96px) 0 clamp(32px,4vw,56px)">
<div class="wrap" style="display:flex;flex-direction:column;align-items:center;text-align:center;gap:clamp(20px,2.4vw,28px)">
<h1 style="font-size:clamp(30px,7.6vw,78px);line-height:1.04;letter-spacing:-0.045em;color:#111;max-width:980px;text-wrap:balance">{{t.h1a}}<br><span style="color:#E31119">{{t.h1b}}</span></h1>
<p style="margin:0;font-size:clamp(17px,1.4vw,18px);line-height:1.75;color:#6B6B6B;max-width:560px">{{t.lead}}</p>
<div class="hcta" style="display:inline-grid;grid-template-columns:1fr 1fr;align-items:center;gap:20px;margin-top:4px"><div style="display:flex;justify-content:center;align-items:center;height:44px"><sc-if value="{{isNo}}" hint-placeholder-val="{{true}}">${gBadge('Google-vurdering', '4,2', 4, 20)}</sc-if><sc-if value="{{isEn}}" hint-placeholder-val="{{false}}">${gBadge('Google Rating', '4.2', 4, 20)}</sc-if></div>
<a class="btn btn-red" href="Bestill.dc.html" style="width:100%;padding:0 24px;font-size:16px">{{t.cta1}}${I.arrow}</a></div>
</div>
</section>

<section class="dk" style="background:#fff;padding:0 0 clamp(8px,1vw,12px)">
<div id="skVBox" class="vbox" onMouseMove="{{vidMove}}" onMouseLeave="{{vidLeave}}">
<video src="${B('h_vid')}" poster="${B('h_vposter')}" autoplay muted loop playsinline preload="auto" id="skagenHeroVid" aria-label="{{t.altHero}}" class="vv" style="position:absolute;left:0;top:-8%;width:100%;height:116%;object-fit:cover;background:#111"></video>
<div class="vsh" aria-hidden="true"></div>
<button onClick="{{vidToggle}}" aria-label="{{vidLabel}}" class="{{vidCls}} vc" style="position:absolute;left:50%;top:50%;transform:translate(-50%,-50%);width:clamp(56px,6vw,76px);height:clamp(56px,6vw,76px);border-radius:50%;border:1px solid rgba(255,255,255,0.28);background:rgba(255,255,255,0.14);-webkit-backdrop-filter:blur(8px);backdrop-filter:blur(8px);display:flex;align-items:center;justify-content:center;cursor:pointer;padding:0"><sc-if value="{{vidPaused}}" hint-placeholder-val="{{false}}"><svg width="26" height="26" viewBox="0 0 24 24" aria-hidden="true" style="margin-left:4px"><path d="M7 4.5v15a1 1 0 0 0 1.5.86l12.5-7.5a1 1 0 0 0 0-1.72L8.5 3.64A1 1 0 0 0 7 4.5z" fill="#fff"/></svg></sc-if><sc-if value="{{vidPlaying}}" hint-placeholder-val="{{true}}"><svg width="24" height="24" viewBox="0 0 24 24" aria-hidden="true"><rect x="6" y="4.5" width="4" height="15" rx="1.2" fill="#fff"/><rect x="14" y="4.5" width="4" height="15" rx="1.2" fill="#fff"/></svg></sc-if></button>
<div class="vtx wrap">
<div class="vtop">
<span class="pill pill-dk" style="background:rgba(0,0,0,0.35)"><i></i>{{t.stmtEb}}</span>
<p style="margin:0;font-family:Google Sans Flex,system-ui,sans-serif;font-weight:500;letter-spacing:-0.03em;font-size:clamp(24px,2.5vw,34px);line-height:1.2;color:#fff;max-width:600px;text-shadow:0 2px 20px rgba(0,0,0,0.35)">{{t.stmt}}</p>
<div style="display:flex;gap:10px;flex-wrap:wrap"><a class="btn btn-red" href="Om.dc.html">{{t.stmtB1}}</a><a class="btn btn-ghost" href="Lappen.dc.html">{{t.stmtB2}}</a></div>
</div>
<div class="st vst">
<sc-for list="{{stats}}" as="x" hint-placeholder-count="4"><div style="padding:0;display:flex;flex-direction:column;align-items:flex-start;gap:8px"><span class="vn" style="font-family:Google Sans Flex,system-ui,sans-serif;font-weight:400;font-size:clamp(40px,4.4vw,60px);letter-spacing:-0.04em;color:#fff;line-height:1;font-variant-numeric:tabular-nums">{{x.n}}</span><span style="font-size:14px;color:rgba(255,255,255,0.78);line-height:1.4">{{x.l}}</span></div></sc-for>
</div>
</div>

</div>
</section>

<section style="${sec}">
<div class="wrap" style="display:flex;flex-direction:column;gap:44px">
<div style="display:flex;flex-wrap:wrap;justify-content:space-between;align-items:flex-end;gap:20px 40px">${head('{{t.licEb}}', '{{t.licH}}', '{{t.licLead}}', false, false, '{{t.licH2}}')}<a class="btn btn-line" href="Priser.dc.html" style="flex:none">{{t.licAll}}${I.arrow}</a></div>
<div class="lcg" style="display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,460px),1fr));gap:16px">
<sc-for list="{{t.lic}}" as="x" hint-placeholder-count="5"><a class="card lc" href="{{x.href}}" style="background:#F1F1F1;border-radius:8px;padding:20px;display:flex;flex-direction:column;gap:22px;color:#111">
<span style="display:flex;justify-content:space-between;align-items:flex-start;gap:16px">
<span style="display:inline-flex;align-items:center;gap:10px;font-size:16px;font-weight:500;color:#111;padding-top:2px"><span aria-hidden="true" style="width:12px;height:12px;border-radius:3px;background:#E31119;flex-shrink:0"></span>{{x.age}}</span>
<span class="lc-img" style="width:min(250px,48%);flex-shrink:0;aspect-ratio:25 / 12;border-radius:6px;overflow:hidden;background:#E3E3E3"><img src="{{x.img}}" alt="{{x.alt}}" style="width:100%;height:100%;object-fit:cover;display:block"></span>
</span>
<span style="display:flex;justify-content:space-between;align-items:flex-end;gap:20px;margin-top:auto">
<span style="display:flex;flex-direction:column;gap:10px;min-width:0">
<span style="font-family:Google Sans Flex,system-ui,sans-serif;font-weight:500;letter-spacing:-0.035em;font-size:clamp(26px,2.4vw,32px);line-height:1.1">{{x.name}}</span>
<span style="font-size:16px;line-height:1.55;color:#3D3D3D;max-width:340px">{{x.desc}}</span>
<span style="font-size:16px;font-weight:600;color:#E31119">{{x.price}}</span>
</span>
<span aria-hidden="true" style="width:44px;height:44px;border-radius:50%;background:#111;color:#fff;display:flex;align-items:center;justify-content:center;flex-shrink:0">${I.arrow}</span>
</span>
</a></sc-for>
</div>
</div>
</section>

<section style="${sec};padding-bottom:0">
<div class="wrap" style="display:flex;flex-direction:column;gap:44px">
<div style="display:flex;flex-wrap:wrap;justify-content:space-between;align-items:flex-end;gap:20px 40px">${head('{{t.progEb}}', '{{t.progH}}', '{{t.progLead}}', false, false, '{{t.progH2}}')}<a class="btn btn-red" href="Bestill.dc.html" style="flex:none">{{t.progBtn}}${I.arrow}</a></div>
</div>
<style>
.tp-stack{margin-top:clamp(40px,5vw,64px)}
.tp-panel{position:sticky;top:0;height:min(100vh,760px);min-height:560px}
.tp-in{position:relative;height:100%;overflow:hidden;border-radius:28px 28px 0 0;transform-origin:50% 0;will-change:transform}
.tp-panel:first-child .tp-in{border-radius:0}
.tp-grid{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1fr);height:100%}
.tp-flip .tp-img{order:-1}
.tp-tx{display:flex;align-items:center;justify-content:center;padding:clamp(32px,5vw,72px) clamp(20px,5vw,72px);box-sizing:border-box}
.tp-txi{display:flex;flex-direction:column;gap:22px;max-width:520px;width:100%}
.tp-red .tp-tx{background:#E31119;color:#fff}.tp-dark .tp-tx{background:#0E0E0E;color:#fff}
.tp-num{align-self:flex-start;font:600 14px/1 Google Sans Flex,system-ui,sans-serif;letter-spacing:0.08em;padding:8px 12px;border-radius:999px;background:rgba(255,255,255,0.16)}
.tp-h{font-size:clamp(40px,4.6vw,68px);line-height:1;color:#fff}
.tp-lead{margin:0;font-size:17px;line-height:1.6;max-width:460px}
.tp-red .tp-lead{color:rgba(255,255,255,0.9)}.tp-dark .tp-lead{color:#A3A3A3}
.tp-list{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:14px 24px;margin:6px 0 8px}
.tp-li{display:flex;align-items:flex-start;gap:12px;font-size:16px;line-height:1.45}
.tp-ck{flex:none;width:26px;height:26px;border-radius:50%;display:flex;align-items:center;justify-content:center;margin-top:-2px}
.tp-ck svg{width:14px;height:14px;stroke-width:3}
.tp-red .tp-ck{background:#fff;color:#E31119}.tp-dark .tp-ck{background:#E31119;color:#fff}
.tp-red .btn{background:#0E0E0E;color:#fff;box-shadow:none}.tp-red .btn:hover{background:#000;color:#fff}
.tp-img{position:relative;overflow:hidden;background:#161616}
.tp-img img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;display:block}
.tp-dim{position:absolute;inset:0;background:#000;opacity:0;pointer-events:none}
@media (max-width:860px){
.tp-panel{height:auto;min-height:0}
.tp-grid{grid-template-columns:1fr;height:auto}
.tp-flip .tp-img{order:-1}
.tp-img{order:-1;aspect-ratio:16 / 10}
.tp-tx{padding:32px 20px 36px}
.tp-list{grid-template-columns:1fr;gap:12px}
.tp-in{border-radius:24px 24px 0 0}
}
@media (max-height:620px),(max-width:860px) and (max-height:760px){.tp-panel{position:relative}}
@media (prefers-reduced-motion:reduce){.tp-in{transform:none!important}.tp-dim{display:none}}
</style>
<div class="tp-stack">
<div class="tp-panel tp-red"><div class="tp-in"><div class="tp-grid">
<div class="tp-tx"><div class="tp-txi">
<span class="tp-num">01</span>
<h3 class="tp-h">{{t.thH}}</h3>
<p class="tp-lead">{{t.thLead}}</p>
<div class="tp-list"><sc-for list="{{t.th}}" as="x" hint-placeholder-count="4"><span class="tp-li"><span aria-hidden="true" class="tp-ck">${I.check}</span><span>{{x}}</span></span></sc-for></div>
<a class="btn btn-red" href="Kurs.dc.html" style="align-self:flex-start">{{t.thBtn}}${I.arrow}</a>
</div></div>
<div class="tp-img"><img src="${B('h_theory4')}" alt="{{t.thAlt}}"></div>
</div><span class="tp-dim" aria-hidden="true"></span></div></div>
<div class="tp-panel tp-dark tp-flip"><div class="tp-in"><div class="tp-grid">
<div class="tp-tx"><div class="tp-txi">
<span class="tp-num">02</span>
<h3 class="tp-h">{{t.pcH}}</h3>
<p class="tp-lead">{{t.pcLead}}</p>
<div class="tp-list"><sc-for list="{{t.pc}}" as="x" hint-placeholder-count="4"><span class="tp-li"><span aria-hidden="true" class="tp-ck">${I.check}</span><span>{{x}}</span></span></sc-for></div>
<a class="btn btn-red" href="Bestill.dc.html" style="align-self:flex-start">{{t.pcBtn}}${I.arrow}</a>
</div></div>
<div class="tp-img"><img src="${B('h_prac4')}" alt="{{t.pcAlt}}"></div>
</div><span class="tp-dim" aria-hidden="true"></span></div></div>
</div>
</section>

<section style="${sec}">
<div class="wrap" style="display:flex;flex-direction:column;gap:48px">
${head('{{t.whyEb}}', '{{t.whyH}}', '{{t.whyLead}}', false, false, '{{t.whyH2}}')}
<div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,300px),1fr));gap:14px">
<sc-for list="{{why}}" as="x" hint-placeholder-count="6"><div class="dcard" style="padding:0 0 22px;overflow:hidden;display:flex;flex-direction:column;gap:16px"><div style="overflow:hidden;aspect-ratio:16 / 10;background:#EDEDED"><img src="{{x.img}}" alt="{{x.alt}}" style="width:100%;height:100%;object-fit:cover;display:block"></div><div style="padding:0 20px;display:flex;flex-direction:column;gap:6px"><span style="font-weight:600;font-size:16px;color:#000">{{x.h}}</span><span style="font-size:14px;line-height:1.6;color:#6B6B6B">{{x.p}}</span></div></div></sc-for>
</div>
</div>
</section>

<section class="dk" style="${sec};background:#0E0E0E;color:#fff">
<div class="wrap" style="display:flex;flex-direction:column;gap:48px;align-items:center">
${head('{{t.stepsEb}}', '{{t.stepsH}}', '{{t.stepsLead}}', true, true, '{{t.stepsH2}}')}
<div style="width:100%;max-width:960px;display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,400px),1fr));gap:1px;background:#262626;border:1px solid #262626">
<sc-for list="{{t.steps}}" as="x" hint-placeholder-count="4"><div class="pad-sm" style="background:#0E0E0E;padding:40px 32px;display:flex;flex-direction:column;align-items:center;text-align:center;gap:12px"><span style="width:44px;height:44px;border-radius:10px;border:1px solid #2E2E2E;color:#E31119;display:flex;align-items:center;justify-content:center;font:500 16px Google Sans Flex,system-ui,sans-serif">{{x.n}}</span><span style="font-family:Google Sans Flex,system-ui,sans-serif;font-weight:500;letter-spacing:-0.02em;font-size:22px;color:#fff">{{x.h}}</span><span style="font-size:14px;line-height:1.6;color:#A3A3A3;max-width:340px">{{x.p}}</span></div></sc-for>
</div>
<a class="btn btn-red" href="Lappen.dc.html">{{t.stepsCta}}${I.arrow}</a>
</div>
</section>

<section style="${sec}">
<div class="wrap" style="display:flex;flex-direction:column;gap:44px">
<div style="display:flex;flex-wrap:wrap;justify-content:space-between;align-items:flex-end;gap:20px 40px">${head('{{t.prEb}}', '{{t.prH}}', '{{t.prLead}}', false, false, '{{t.prH2}}')}<a class="btn btn-line" href="Priser.dc.html" style="flex:none">{{t.allPrices}}${I.arrow}</a></div>
<div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,280px),1fr));gap:14px;align-items:stretch">
<sc-for list="{{pr}}" as="p" hint-placeholder-count="3"><div class="dcard pad-sm" style="position:relative;padding:26px;display:flex;flex-direction:column;gap:14px;border-color:{{p.bd}};border-width:{{p.bw}}">
<sc-if value="{{p.hot}}" hint-placeholder-val="{{false}}"><span style="position:absolute;top:-13px;left:50%;transform:translateX(-50%);padding:5px 12px;border-radius:999px;background:#E31119;color:#fff;font-size:14px;font-weight:600;white-space:nowrap">{{p.badge}}</span></sc-if>
<span style="font-weight:600;font-size:17px">{{p.name}}</span>
<div style="display:flex;flex-direction:column;gap:10px;flex:1"><sc-for list="{{p.items}}" as="it" hint-placeholder-count="3"><span style="display:flex;gap:10px;font-size:14px;line-height:1.5;color:#3D3D3D"><span style="color:#E31119;flex-shrink:0;margin-top:2px;display:flex">${I.check}</span>{{it}}</span></sc-for></div>
<span style="display:flex;align-items:baseline;gap:6px"><span style="font-family:Google Sans Flex,system-ui,sans-serif;font-weight:500;letter-spacing:-0.03em;font-size:34px">{{p.price}}</span><span style="font-size:14px;color:#6B6B6B">{{p.unit}}</span></span>
<a class="btn btn-red" href="Bestill.dc.html" style="width:100%">{{t.book}}</a>
</div></sc-for>
</div>
</div>
</section>

<section class="dk" style="${sec};background:#0E0E0E;color:#fff">
<div class="wrap" style="display:flex;flex-direction:column;gap:44px">
<div style="display:flex;flex-wrap:wrap;justify-content:space-between;align-items:flex-end;gap:20px 40px">${head('{{t.kursEb}}', '{{t.kursH}}', '{{t.kursNote}}', false, true, '{{t.kursH2}}')}<a class="btn btn-ghost" href="Kurs.dc.html" style="flex:none">{{t.kursAll}}${I.arrow}</a></div>
<div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,300px),1fr));gap:14px">
<sc-for list="{{t.kurs}}" as="x" hint-placeholder-count="3"><div style="background:#161616;border-radius:18px;overflow:hidden;display:flex;flex-direction:column"><div style="position:relative;aspect-ratio:16 / 10;overflow:hidden;background:#1F1F1F"><img src="{{x.img}}" alt="{{x.alt}}" style="width:100%;height:100%;object-fit:cover;display:block"><span style="position:absolute;top:14px;left:14px;width:64px;height:64px;border-radius:14px;background:#E31119;color:#fff;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:2px;box-shadow:0 6px 18px rgba(0,0,0,0.3)"><span style="font:600 24px/1 Google Sans Flex,system-ui,sans-serif">{{x.d}}</span><span style="font:600 12px/1 Google Sans Flex,system-ui,sans-serif;letter-spacing:0.08em">{{x.m}}</span></span></div><div style="padding:20px;display:flex;flex-direction:column;gap:6px;flex:1"><span style="font-weight:600;font-size:18px;line-height:1.3;color:#fff">{{x.h}}</span><span style="display:inline-flex;align-items:center;gap:6px;font-size:14px;color:#A3A3A3;flex:1">${I.pin}{{x.o}} · {{x.p}}</span><a class="btn btn-red" href="Kurs.dc.html" style="width:100%;margin-top:14px">{{t.signup}}</a></div></div></sc-for>
</div>
</div>
</section>

<section style="${sec}">
<div class="wrap" style="display:flex;flex-direction:column;gap:44px">
${head('{{t.inEb}}', '{{t.inH}}', '{{t.inLead}}', false, false, '{{t.inH2}}')}
<div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,300px),1fr));gap:16px">
<div style="display:flex"><div style="flex:1;border-radius:18px;background:#F8F8F8;display:flex;flex-direction:column;overflow:hidden"><div style="aspect-ratio:37 / 29;overflow:hidden;background:#EDEDED"><img src="${B('in_k')}" alt="{{t.inAltK}}" style="width:100%;height:100%;object-fit:cover;object-position:center 25%;display:block;filter:grayscale(1)"></div><div style="padding:22px 20px 20px;display:flex;flex-direction:column;gap:6px;flex:1"><span style="font-weight:600;font-size:18px;color:#111">Kristine Thunestveit</span><span style="font-size:16px;line-height:1.6;color:#6B6B6B;flex:1">{{t.inNote}}</span><a class="btn btn-red" href="Bestill.dc.html" style="width:100%;margin-top:16px">{{t.bookWith}} Kristine</a></div></div></div>
<div style="display:flex"><div style="flex:1;border-radius:18px;background:#F8F8F8;display:flex;flex-direction:column;overflow:hidden"><div style="aspect-ratio:37 / 29;overflow:hidden;background:#EDEDED"><img src="${B('in_a')}" alt="{{t.inAltA}}" style="width:100%;height:100%;object-fit:cover;object-position:center 25%;display:block;filter:grayscale(1)"></div><div style="padding:22px 20px 20px;display:flex;flex-direction:column;gap:6px;flex:1"><span style="font-weight:600;font-size:18px;color:#111">Annette Skagen</span><span style="font-size:16px;line-height:1.6;color:#6B6B6B;flex:1">{{t.inNote}}</span><a class="btn btn-red" href="Bestill.dc.html" style="width:100%;margin-top:16px">{{t.bookWith}} Annette</a></div></div></div>
<div style="display:flex"><div style="flex:1;border-radius:18px;background:#0E0E0E;color:#fff;display:flex;flex-direction:column;overflow:hidden"><div style="aspect-ratio:37 / 29;overflow:hidden;background:#161616"><img src="${B('h_why')}" alt="{{t.altWhy}}" style="width:100%;height:100%;object-fit:cover;display:block"></div><div style="padding:22px 20px 20px;display:flex;flex-direction:column;gap:6px;flex:1"><span style="font-weight:600;font-size:18px">{{t.inTeamN}} {{t.inTeam}}</span><span style="font-size:16px;line-height:1.6;color:#A3A3A3;flex:1">{{t.inTeamP}}</span><a class="btn btn-red" href="Om.dc.html" style="width:100%;margin-top:16px">{{t.inTeamB}}${I.arrow}</a></div></div></div>
</div>
</div>
</section>

<section class="dk" style="${sec};background:#0E0E0E;color:#fff" onMouseEnter="{{revHold}}" onMouseLeave="{{revGo}}" onFocusIn="{{revHold}}" onFocusOut="{{revGo}}">
<style>.rvg{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1fr);gap:clamp(40px,7vw,110px);align-items:center}
.rs{grid-area:1/1;opacity:0;visibility:hidden;transform:translateY(10px);transition:opacity .6s ease,transform .6s ease,visibility 0s linear .6s}
.rs.on{opacity:1;visibility:visible;transform:none;transition:opacity .6s ease,transform .6s ease,visibility 0s}
.ri{grid-area:1/1;opacity:0;transform:scale(1.04);transition:opacity .8s ease,transform 1.2s ease}
.ri.on{opacity:1;transform:none}
.rnav{width:44px;height:44px;border-radius:50%;border:0;background:#E31119;color:#fff;display:inline-flex;align-items:center;justify-content:center;cursor:pointer;padding:0;transition:background .2s}
.rnav:hover{background:#C50E15}.rnav:focus-visible,.rdot:focus-visible{outline:2px solid #fff;outline-offset:3px}
.rdot{width:44px;height:44px;border:0;background:none;padding:0;cursor:pointer;display:inline-flex;align-items:center;justify-content:center}
.rdot i{display:block;width:8px;height:8px;border-radius:999px;background:rgba(255,255,255,0.3);transition:width .3s,background .3s}
.rdot.on i{width:28px;background:#fff}
@media (max-width:860px){.rvg{grid-template-columns:1fr}.rvimg{order:-1;aspect-ratio:4 / 3!important}}
@media (prefers-reduced-motion:reduce){.rs,.rs.on,.ri,.ri.on{transition:none;transform:none}}</style>
<div class="wrap rvg">
<div style="display:flex;flex-direction:column;gap:36px;min-width:0">
<div style="display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:12px">${pill('{{t.revEb}}', true)}<sc-if value="{{isNo}}" hint-placeholder-val="{{true}}">${gBadgeSm('Google-vurdering', '4,2', 4, 20)}</sc-if><sc-if value="{{isEn}}" hint-placeholder-val="{{false}}">${gBadgeSm('Google Rating', '4.2', 4, 20)}</sc-if></div>
<div style="display:grid" aria-live="polite"><sc-for list="{{rev}}" as="x" hint-placeholder-count="3"><figure class="{{x.cls}}" aria-hidden="{{x.hid}}" style="margin:0;display:flex;flex-direction:column;gap:28px">${stars(5)}<blockquote style="margin:0;font-family:Google Sans Flex,system-ui,sans-serif;font-weight:500;font-size:clamp(20px,1.9vw,26px);line-height:1.4;letter-spacing:-0.005em;color:#fff">“{{x.q}}”</blockquote><figcaption style="display:flex;flex-direction:column;gap:6px"><span style="font-weight:600;font-size:16px">{{x.n}}</span><span style="display:inline-flex;align-items:center;gap:6px;font-size:14px;color:#A3A3A3"><span style="color:#E31119;display:flex">${I.checkC}</span>{{t.verified}} · {{x.o}}</span></figcaption></figure></sc-for></div>
<div style="display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:16px">
<div style="display:flex;align-items:center;gap:8px"><button class="rnav" type="button" aria-label="{{revPrevL}}" onClick="{{revPrev}}"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m15 18-6-6 6-6"></path></svg></button><button class="rnav" type="button" aria-label="{{revNextL}}" onClick="{{revNext}}"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m9 18 6-6-6-6"></path></svg></button><span style="display:flex;margin-left:6px"><sc-for list="{{rev}}" as="x" hint-placeholder-count="3"><button class="{{x.dot}}" type="button" aria-label="{{x.lbl}}" aria-current="{{x.cur}}" onClick="{{x.go}}"><i></i></button></sc-for></span></div>
<a class="btn btn-ghost" href="https://www.google.com/maps/search/Skagen+Trafikkskole" style="flex:none">{{t.revAll}}${I.ext}</a>
</div>
</div>
<div class="rvimg" style="display:grid;aspect-ratio:1 / 1;border-radius:18px;overflow:hidden;background:#161616"><sc-for list="{{rev}}" as="x" hint-placeholder-count="3"><img class="{{x.icls}}" src="{{x.img}}" alt="{{x.alt}}" style="width:100%;height:100%;object-fit:cover;display:block"></sc-for></div>
</div>
</section>

<section style="${sec}">
<div class="wrap" style="display:flex;flex-direction:column;gap:44px">
${head('{{t.flEb}}', '{{t.flH}}', '{{t.flLead}}', false, false, '{{t.flH2}}')}
<div class="hs" style="display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:14px">
<sc-for list="{{t.fl}}" as="x" hint-placeholder-count="3"><div class="dcard" style="padding:0 0 22px;overflow:hidden;display:flex;flex-direction:column;gap:16px"><div style="overflow:hidden;aspect-ratio:4 / 3;background:#EDEDED"><img src="{{x.img}}" alt="{{x.alt}}" style="width:100%;height:100%;object-fit:cover;display:block"></div><div style="padding:0 20px;display:flex;flex-direction:column;gap:4px"><span style="font-weight:600;font-size:16px">{{x.name}}</span><span style="font-size:14px;line-height:1.55;color:#6B6B6B">{{x.p}}</span></div></div></sc-for>
</div>
</div>
</section>

<section class="dk" style="${sec};background:#0E0E0E;color:#fff">
<div class="wrap" style="display:flex;flex-direction:column;gap:40px">
<div style="display:flex;flex-wrap:wrap;justify-content:space-between;align-items:flex-end;gap:20px 40px">${head('{{t.arEb}}', '{{t.arH}}', '', false, true, '{{t.arH2}}')}<a class="btn btn-ghost" href="Lappen.dc.html" style="flex:none">{{t.arAll}}${I.arrow}</a></div>
<div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,480px),1fr));gap:1px;background:#262626;border:1px solid #262626">
<sc-for list="{{t.ar}}" as="x" hint-placeholder-count="2"><a class="card" href="{{x.href}}" style="background:#0E0E0E;color:#fff;padding:14px;display:flex;flex-direction:row;flex-wrap:wrap;gap:20px;align-items:stretch"><span style="flex:0 0 200px;max-width:100%;border-radius:6px;overflow:hidden;aspect-ratio:4 / 3;background:#161616"><img src="{{x.img}}" alt="{{x.alt}}" style="width:100%;height:100%;object-fit:cover;display:block"></span><span style="flex:1 1 200px;display:flex;flex-direction:column;gap:10px;padding:6px 0"><span style="font-family:Google Sans Flex,system-ui,sans-serif;font-weight:500;letter-spacing:-0.02em;font-size:22px;line-height:1.2;color:#fff">{{x.h}}</span><span style="font-size:14px;line-height:1.6;color:#A3A3A3">{{x.p}}</span><span style="margin-top:auto;font-size:14px;color:#fff;text-decoration:underline;text-underline-offset:4px">{{t.readMore}}</span></span></a></sc-for>
</div>
</div>
</section>

<section style="${sec}">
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
<svg class="om-det" viewBox="0 0 800 613.1" preserveAspectRatio="xMidYMid slice" role="group" aria-label="{{t.mapLabel}}">
<path class="om-ctx" d="M229.4,643.1L558.2,643.1L467.0,643.1L467.5,637.0L457.7,626.5L452.8,625.9L420.0,628.3L434.6,609.1L437.7,608.2L447.9,609.1L448.3,606.9L443.1,598.7L446.5,594.2L442.1,592.8L437.2,582.5L434.3,583.4L432.7,577.7L435.8,574.5L425.9,567.7L413.1,554.6L404.0,556.8L402.1,554.4L399.3,556.1L384.0,559.7L385.2,537.5L377.6,536.0L374.2,533.8L370.1,527.9L354.7,534.3L356.5,552.8L340.2,563.4L334.4,564.7L329.2,568.4L324.7,574.3L314.6,576.7L307.8,580.4L304.1,587.8L302.4,597.0L297.0,615.3L292.5,624.5L290.7,633.7L285.4,642.9L229.4,643.1ZM781.4,-30.0L749.8,-30.0L763.6,-30.0L782.9,-1.7L793.9,-10.0L807.0,-15.4L814.6,-14.5L820.0,-12.3L822.1,-7.9L829.4,-1.6L830.0,47.6L830.0,-30.0L655.3,-30.0L781.4,-30.0ZM372.8,414.7L372.4,401.3L375.5,395.5L378.7,392.8L379.4,389.0L384.4,386.6L382.3,379.5L390.8,371.9L391.1,369.6L387.2,365.7L393.4,363.2L395.9,354.9L394.9,352.6L395.8,345.2L392.2,338.7L392.1,333.9L394.7,332.5L395.5,327.7L393.2,326.4L393.9,321.5L399.0,315.6L396.3,314.8L394.3,311.3L397.8,308.7L398.7,305.0L395.1,299.4L397.7,289.0L399.8,270.6L405.2,270.3L406.4,266.9L409.5,265.8L410.0,260.4L405.4,257.4L405.2,255.1L408.2,251.6L406.3,247.9L410.0,246.9L417.8,253.2L419.7,256.5L419.3,263.1L423.7,266.5L430.2,268.5L437.4,274.1L445.0,275.3L451.1,274.0L455.3,271.4L456.8,268.3L463.4,264.7L461.8,258.1L465.3,257.5L470.1,261.8L472.4,266.5L474.9,267.0L472.9,254.8L474.7,252.4L474.0,244.6L477.4,243.4L478.9,240.5L476.2,236.9L471.7,234.3L468.7,227.5L473.5,218.5L478.5,212.0L481.0,213.0L491.4,223.6L486.2,216.5L488.8,215.2L486.7,209.7L489.0,206.2L486.2,198.6L488.2,197.2L490.2,199.4L491.8,195.8L494.6,193.7L500.4,192.6L518.1,195.0L514.0,190.2L516.1,190.2L520.2,194.6L517.4,188.5L519.9,188.1L525.8,197.5L524.5,201.4L530.5,209.9L537.6,214.1L538.5,216.3L543.4,218.4L546.2,222.4L548.7,221.4L546.2,216.7L549.3,217.7L555.6,224.1L556.3,229.5L561.1,229.6L567.8,226.6L566.0,224.5L560.1,224.6L562.1,219.8L559.1,217.7L560.5,215.1L566.2,215.7L570.0,220.2L576.7,221.6L582.2,224.6L590.0,233.1L593.2,234.5L594.4,249.5L599.2,254.3L604.2,248.3L606.5,247.8L609.5,251.3L613.6,263.5L612.5,267.1L614.5,269.6L608.9,278.0L606.0,274.0L601.3,275.6L595.3,291.5L597.8,296.2L596.9,300.4L599.7,302.3L604.1,311.9L596.0,314.6L595.3,319.1L604.2,323.3L608.6,320.4L620.1,330.6L630.1,334.5L635.0,332.1L636.2,325.2L641.6,321.8L645.4,322.0L653.0,331.1L653.7,333.9L661.0,333.6L670.1,338.5L674.8,342.6L680.2,342.8L681.6,335.8L688.8,336.6L690.6,339.9L695.8,342.5L695.9,344.3L703.5,349.1L705.8,354.5L704.1,358.9L700.1,359.4L698.6,362.4L706.9,363.3L709.9,361.3L711.2,365.3L709.6,368.6L716.2,371.9L723.1,380.6L727.8,382.3L732.7,388.1L737.7,398.4L726.0,401.5L706.8,431.6L684.8,421.2L680.2,424.7L662.4,432.7L652.5,441.9L647.4,449.6L632.1,464.8L628.2,467.2L628.2,471.6L624.0,478.1L622.1,486.9L619.3,488.8L621.3,493.6L620.8,498.2L622.4,504.5L616.5,509.1L615.5,512.2L612.3,511.3L611.5,503.2L607.7,498.1L605.8,498.2L605.1,494.2L602.3,490.4L594.5,491.9L592.8,495.1L587.5,496.1L581.6,501.2L580.0,504.5L574.0,509.2L569.7,520.8L562.7,524.3L537.8,528.7L528.6,528.9L513.1,534.7L501.7,546.5L499.6,546.8L495.1,551.0L480.9,556.9L465.2,568.6L458.4,568.4L441.8,578.8L425.9,567.7L413.1,554.6L404.0,556.8L402.1,554.4L399.3,556.1L384.0,559.7L385.2,537.5L377.6,536.0L374.2,533.8L370.1,527.9L352.9,534.8L346.4,531.6L339.9,524.7L332.6,525.1L326.5,528.0L319.7,534.4L317.1,534.5L313.9,531.4L313.9,524.6L309.1,524.5L306.2,526.4L301.2,522.0L292.3,519.0L290.0,520.7L283.1,520.9L278.7,507.0L263.0,506.0L256.8,500.4L250.4,482.9L233.1,479.7L229.7,482.2L220.7,474.3L223.8,469.5L226.8,456.5L240.4,444.8L241.4,439.1L245.7,432.2L247.8,434.0L252.1,429.6L266.0,422.0L270.2,414.9L285.6,406.9L283.7,391.6L284.2,375.8L286.1,374.4L295.1,377.7L299.1,374.0L303.0,364.0L304.6,354.2L311.3,353.2L311.6,338.2L341.9,350.5L344.0,348.6L367.1,358.1L365.2,372.3L363.8,373.7L366.1,363.9L335.5,354.7L331.1,385.0L321.0,412.9L319.6,435.9L309.4,455.3L308.9,481.9L321.5,503.7L327.5,509.8L352.8,448.0L363.7,428.2L362.5,426.2L366.1,425.3L366.6,422.9L368.5,421.4L368.5,416.8L372.8,414.7ZM360.4,384.9L363.8,386.7L363.7,390.9L359.6,385.0L360.1,383.9L360.4,384.9ZM427.6,217.9L432.5,210.6L436.8,209.6L439.8,210.9L440.2,206.1L438.9,203.0L442.3,199.9L459.5,205.1L457.2,212.4L459.0,218.8L462.4,219.6L463.2,225.5L461.9,233.7L462.6,236.9L459.0,241.1L458.5,245.2L453.4,249.3L448.0,250.4L433.1,235.4L431.7,232.6L434.1,230.8L434.1,224.4L431.2,225.2L424.3,218.9L427.6,217.9ZM435.4,204.8L434.1,207.4L432.2,204.0L435.4,204.8ZM462.1,211.2L459.0,213.1L458.8,210.6L462.1,211.2ZM462.4,197.2L465.7,196.4L471.6,211.1L466.2,218.2L459.0,200.9L462.4,197.2ZM478.7,173.9L481.7,176.1L478.3,177.8L475.9,174.3L478.7,173.9ZM483.6,180.4L481.6,183.4L479.8,181.5L483.6,180.4ZM494.0,185.2L498.1,188.3L494.3,189.0L492.7,186.7L494.0,185.2ZM505.3,179.8L506.8,182.7L509.7,183.4L510.8,187.6L501.7,184.5L505.3,179.8ZM617.6,270.4L620.2,274.9L628.9,279.9L630.4,276.1L633.9,275.0L641.1,281.4L641.1,284.8L646.6,287.0L651.5,287.3L659.8,305.4L658.0,312.0L659.6,316.4L657.7,318.1L652.7,315.7L649.5,315.9L651.5,312.8L646.6,309.3L644.4,311.1L640.9,308.3L637.8,309.2L630.3,307.3L628.3,302.6L627.6,290.1L632.1,291.1L630.1,287.1L626.3,288.4L624.1,291.6L619.8,291.0L618.3,283.0L614.9,280.7L613.6,276.7L617.6,270.4ZM622.1,292.2L624.6,295.8L625.0,299.4L623.0,299.7L620.6,292.8L622.1,292.2ZM624.6,259.8L627.6,266.0L626.7,269.4L621.6,263.0L623.4,261.3L621.3,259.2L624.6,259.8ZM677.8,333.0L679.8,336.4L674.9,335.4L673.9,331.6L677.8,333.0ZM830.0,429.6L830.0,431.0L819.2,431.6L817.1,432.8L811.3,430.0L798.5,415.8L794.2,414.6L790.2,408.1L786.5,405.0L784.9,399.4L782.2,399.2L775.2,393.1L773.5,387.2L767.5,388.6L763.3,382.2L758.5,378.1L754.8,377.0L752.9,365.7L746.3,360.4L742.4,351.6L741.8,347.2L739.5,344.2L740.0,337.9L723.3,328.7L722.6,325.2L733.3,315.5L737.9,314.8L740.1,311.0L738.7,306.4L739.8,304.8L737.3,300.5L740.4,293.8L740.0,289.9L737.6,287.6L737.5,281.4L741.5,278.2L745.6,272.4L748.6,271.3L750.1,268.4L757.9,262.4L758.0,256.7L755.1,256.4L753.2,252.6L754.4,249.0L759.1,245.2L760.1,240.4L764.4,238.9L766.6,234.5L770.3,238.1L774.3,236.4L771.0,228.4L773.7,224.4L778.1,224.6L784.0,227.0L786.5,224.5L785.7,214.8L788.9,213.2L793.7,215.6L797.9,212.5L805.9,211.2L807.0,209.1L811.0,209.9L815.3,198.5L818.5,195.9L826.0,195.5L829.2,189.0L830.0,-30.0L830.0,429.6ZM746.7,254.4L751.1,255.1L750.5,262.6L748.2,265.0L743.9,262.8L743.1,260.4L746.7,254.4ZM31.6,229.7L34.3,231.5L37.2,228.9L40.4,228.9L44.7,223.2L47.3,225.1L47.8,222.4L44.0,220.8L36.1,224.4L31.6,229.7ZM31.8,250.6L35.8,256.1L33.9,250.5L31.8,250.6ZM31.9,370.7L36.1,372.5L38.9,366.9L35.0,367.7L31.9,370.7ZM32.8,364.7L33.7,367.4L40.0,364.5L45.1,352.8L38.6,349.3L40.3,351.5L37.9,356.4L36.8,355.3L32.8,364.7ZM44.7,349.1L47.6,347.1L46.1,344.7L44.7,349.1ZM46.8,238.5L47.1,240.4L52.2,240.2L46.8,238.5ZM47.2,343.1L49.3,347.2L54.0,345.0L51.7,341.4L47.2,343.1ZM48.0,228.7L51.7,226.7L51.4,223.8L48.0,228.7ZM51.5,228.8L53.3,229.1L55.8,224.4L55.9,219.9L51.5,228.8ZM57.4,233.8L59.3,235.1L63.4,232.2L63.1,230.2L66.4,222.7L61.7,221.2L59.2,226.1L60.2,229.0L57.4,233.8ZM67.3,212.9L70.7,212.9L68.5,209.6L67.3,212.9ZM73.4,216.8L75.6,219.0L76.6,215.0L75.3,213.4L73.4,216.8ZM79.4,204.4L80.9,206.1L83.0,201.4L79.4,204.4ZM81.8,237.9L87.4,240.7L86.8,234.9L81.8,237.9ZM87.0,244.6L87.9,247.5L89.6,244.1L87.0,244.6ZM88.0,249.5L88.8,251.9L90.7,244.8L88.0,249.5ZM98.0,288.2L98.5,291.2L102.5,295.0L106.3,302.3L106.3,304.9L113.9,307.7L116.2,305.6L118.4,307.6L128.3,299.1L127.4,296.3L130.3,295.0L129.2,292.2L130.3,288.6L129.0,279.8L125.2,282.6L121.0,281.1L120.1,277.1L111.7,276.2L112.3,285.8L113.9,284.7L113.9,292.7L117.0,291.4L122.3,294.1L114.8,294.7L108.0,292.4L101.3,292.3L98.0,288.2ZM106.6,211.1L106.9,214.3L110.9,212.0L112.1,207.4L106.6,211.1ZM158.4,466.5L181.6,480.1L185.7,488.6L197.4,502.3L197.9,499.6L207.1,505.1L207.8,497.0L215.2,480.8L223.8,469.5L226.8,456.5L240.4,444.8L241.4,439.1L245.7,432.2L247.8,434.0L252.1,429.6L266.0,422.0L270.2,414.9L285.6,406.9L283.7,391.6L284.2,375.8L286.1,374.4L295.1,377.7L299.1,374.0L303.0,364.0L304.6,354.2L311.3,353.2L312.1,316.2L296.9,297.4L318.9,258.2L310.0,258.7L304.2,250.1L296.8,259.3L301.1,264.3L299.4,267.3L301.2,269.6L289.0,275.0L290.7,278.7L287.1,282.8L281.7,286.5L278.3,287.3L276.4,290.7L279.9,294.5L285.5,296.6L286.3,299.8L279.2,300.3L272.0,297.4L271.6,299.2L275.7,302.3L276.0,306.9L271.8,304.0L267.9,304.0L263.3,312.1L259.6,310.9L254.5,315.4L257.6,332.5L253.5,333.2L249.0,331.6L248.6,335.9L246.2,336.6L244.6,324.6L236.6,318.7L238.0,315.0L234.6,314.3L231.2,317.4L226.5,315.6L227.4,311.1L232.8,305.8L236.5,297.3L237.9,274.0L236.7,269.6L237.1,262.0L232.6,263.8L228.2,257.9L228.7,252.7L235.0,255.8L235.8,258.4L239.8,255.5L238.5,251.7L239.9,248.4L232.6,242.9L227.9,241.4L220.3,233.9L219.8,230.9L216.3,228.4L220.4,218.6L219.5,210.6L214.4,209.5L207.7,205.2L204.2,205.3L197.7,201.1L192.9,200.0L190.1,201.5L189.3,207.1L185.8,206.3L182.7,215.7L183.8,218.8L180.5,219.2L178.9,223.6L179.6,228.9L177.0,232.5L177.1,238.1L172.4,240.5L173.8,248.1L175.2,248.2L178.7,254.1L180.7,260.5L187.1,263.7L186.9,265.6L193.0,270.2L192.7,266.5L182.7,259.4L187.5,256.9L190.9,256.9L189.2,261.6L197.5,269.3L204.5,269.1L208.0,267.2L209.0,262.9L213.4,264.1L217.7,271.8L215.6,272.7L216.1,276.5L210.0,277.8L209.2,280.3L205.3,277.4L207.5,281.5L200.0,284.8L193.6,283.9L185.4,279.0L181.5,274.7L182.3,278.3L185.1,279.9L185.9,284.3L188.0,286.0L186.9,291.4L191.3,290.7L199.1,302.6L197.7,304.7L194.4,304.3L193.8,301.8L187.7,302.8L189.1,305.8L183.7,310.2L185.6,314.7L187.8,315.6L187.1,319.2L188.5,326.1L187.4,328.3L189.6,331.4L192.8,331.0L197.5,335.2L194.8,338.2L200.7,340.8L201.6,343.0L204.7,341.1L209.2,344.4L213.1,358.9L212.1,368.8L208.4,374.3L206.4,373.2L201.6,375.4L196.2,373.9L190.2,377.8L182.6,376.9L179.0,380.8L179.9,386.4L175.3,389.6L171.0,387.5L172.4,391.5L170.0,393.2L163.7,392.6L161.4,394.9L162.2,398.3L166.8,398.3L165.9,403.3L168.7,404.7L163.6,408.0L158.5,406.3L154.1,415.2L153.8,418.4L156.1,419.1L154.5,421.7L154.6,426.4L158.5,427.7L158.5,429.8L162.7,430.3L163.7,433.5L169.8,435.5L170.4,441.1L166.1,458.6L158.4,466.5ZM154.4,340.5L156.5,343.9L159.7,340.9L154.4,340.5ZM162.2,279.9L163.1,284.4L166.4,288.1L168.3,285.5L165.2,278.8L162.2,279.9ZM173.7,276.5L175.2,279.4L178.5,279.1L179.0,276.3L173.7,276.5ZM180.2,286.9L180.5,289.3L184.7,291.6L184.4,286.6L180.2,286.9ZM238.7,264.8L244.1,273.0L245.7,279.4L248.2,273.8L245.4,272.4L247.6,270.5L248.5,265.3L244.6,265.0L244.1,262.0L240.1,261.9L238.7,264.8ZM253.0,287.8L254.3,290.6L259.5,293.7L261.2,289.1L258.8,284.3L253.0,287.8ZM261.0,293.9L262.8,296.8L265.4,292.6L262.4,291.8L261.0,293.9ZM558.2,643.1L772.6,643.1L788.0,623.5L796.8,602.5L799.7,589.7L804.3,583.7L803.2,577.2L803.9,572.4L811.0,541.9L819.4,549.6L821.2,555.4L829.6,555.5L830.0,546.6L830.0,643.1L830.0,143.1L830.0,451.0L830.0,441.4L830.0,444.3L830.0,442.5L826.4,446.2L827.1,450.8L829.0,454.0L825.2,451.7L823.9,454.8L816.1,459.5L809.4,453.0L804.3,451.8L795.0,446.8L788.4,440.5L784.6,432.9L776.4,421.2L772.2,421.3L767.7,418.8L760.6,425.0L756.6,416.1L747.2,410.5L742.6,406.2L737.7,398.4L726.0,401.5L706.8,431.6L684.8,421.2L680.2,424.7L662.4,432.7L652.5,441.9L647.4,449.6L632.1,464.8L628.2,467.2L628.2,471.6L624.0,478.1L622.1,486.9L619.3,488.8L621.3,493.6L620.8,498.2L622.4,504.5L616.5,509.1L615.5,512.2L612.3,511.3L611.5,503.2L607.7,498.1L605.8,498.2L605.1,494.2L602.3,490.4L594.5,491.9L592.8,495.1L587.5,496.1L581.6,501.2L580.0,504.5L574.0,509.2L569.7,520.8L562.7,524.3L537.8,528.7L528.6,528.9L513.1,534.7L501.7,546.5L499.6,546.8L495.1,551.0L480.9,556.9L465.2,568.6L458.4,568.4L441.8,578.8L435.8,574.5L432.7,577.7L434.3,583.4L437.2,582.5L442.1,592.8L446.5,594.2L443.1,598.7L448.3,606.9L447.9,609.1L437.7,608.2L434.6,609.1L420.0,628.3L452.8,625.9L457.7,626.5L467.5,637.0L467.0,643.1L558.2,643.1ZM154.9,643.1L285.4,642.9L290.7,633.7L292.5,624.5L297.0,615.3L304.1,587.8L307.8,580.4L314.6,576.7L324.7,574.3L329.2,568.4L334.4,564.7L340.2,563.4L356.5,552.8L354.7,534.3L352.9,534.8L346.4,531.6L339.9,524.7L332.6,525.1L326.5,528.0L319.7,534.4L317.1,534.5L313.9,531.4L313.9,524.6L309.1,524.5L306.2,526.4L301.2,522.0L292.3,519.0L290.0,520.7L283.1,520.9L278.7,507.0L263.0,506.0L256.8,500.4L250.4,482.9L233.1,479.7L229.7,482.2L220.7,474.3L215.2,480.8L207.8,497.0L207.1,505.1L197.9,499.6L197.4,502.3L185.7,488.6L181.6,480.1L158.4,466.5L157.2,472.2L148.6,485.2L146.4,486.5L147.0,494.6L150.7,502.2L152.7,503.3L154.9,510.0L155.8,527.0L153.4,540.9L147.2,560.4L140.9,569.7L139.3,575.9L135.1,576.9L124.4,586.9L119.1,589.7L107.5,601.0L106.1,605.8L100.0,613.7L96.8,623.6L93.8,626.0L94.0,628.4L99.0,630.9L105.4,638.9L109.4,639.3L117.6,643.1L154.9,643.1ZM108.3,479.0L110.3,481.3L111.9,478.1L110.7,475.4L108.3,479.0ZM174.4,-30.0L346.1,-30.0L355.2,-26.4L357.3,-21.4L369.3,-19.8L375.7,-16.5L382.4,-20.8L388.2,-22.3L393.6,-29.2L404.5,-30.0L174.4,-30.0ZM217.4,-30.0L232.1,-30.0L233.0,-28.0L240.3,-30.0L242.7,-27.6L246.3,-30.0L252.9,-30.0L254.2,-26.6L257.4,-25.1L254.1,-21.4L256.6,-17.5L276.9,-21.6L278.9,-30.0L297.2,-30.0L292.8,-30.0L289.0,-27.8L290.5,-25.3L287.2,-17.6L279.6,-16.5L278.5,-14.3L279.7,-9.1L285.1,-6.7L285.6,-4.1L288.3,-5.3L302.2,-2.0L303.2,1.0L310.5,4.2L316.1,-0.8L315.0,-5.8L317.0,-7.1L317.9,-3.5L322.6,-10.9L322.6,-16.0L318.3,-18.9L318.9,-23.0L314.2,-28.8L307.5,-30.0L217.4,-30.0ZM237.2,27.2L244.1,37.3L241.1,40.1L250.6,51.7L253.6,58.1L259.5,52.8L267.4,52.6L269.4,53.7L275.4,46.9L278.9,45.0L281.4,40.5L282.5,31.9L276.8,33.0L275.4,30.5L265.2,28.7L262.3,31.0L258.3,27.9L259.0,23.5L249.7,20.6L246.1,20.8L242.3,17.2L241.3,21.4L238.3,22.4L242.1,25.2L237.2,27.2ZM251.6,10.9L252.3,15.3L257.0,16.0L271.3,22.6L282.5,22.0L280.8,25.8L283.7,29.0L286.1,26.9L284.6,22.6L292.5,16.3L293.5,13.6L290.0,6.3L273.0,7.3L260.8,9.7L252.4,8.8L251.6,10.9ZM282.6,68.1L283.7,71.9L288.3,69.1L287.8,67.2L282.6,68.1ZM284.1,48.5L293.2,57.9L293.9,54.2L296.0,55.0L298.8,51.9L294.3,44.3L290.9,48.2L284.1,48.5ZM285.9,36.9L289.1,40.2L289.0,35.8L285.9,36.9ZM287.6,25.9L290.4,28.0L290.3,24.5L287.6,25.9ZM297.1,31.6L299.2,35.2L298.6,37.4L309.4,52.1L321.2,58.1L325.8,56.6L327.2,53.5L330.8,51.1L343.7,47.6L358.9,45.4L365.0,48.3L370.5,47.9L375.1,44.8L378.2,44.8L388.4,40.7L395.6,35.8L396.3,23.6L387.8,22.0L381.6,23.2L378.2,21.9L367.7,23.1L364.3,22.2L356.2,24.6L354.8,22.4L348.3,20.3L346.1,22.2L345.2,30.2L337.9,40.9L331.4,45.1L323.9,41.7L321.6,43.1L316.2,42.0L312.5,43.0L312.2,39.2L316.8,38.2L316.1,29.9L308.7,25.7L303.1,24.5L301.9,28.4L297.1,31.6ZM326.3,3.5L329.3,6.3L328.5,8.9L334.3,6.5L335.9,1.8L334.5,-0.6L326.3,3.5ZM358.5,17.9L366.2,19.0L365.1,15.8L362.0,14.4L358.5,17.9ZM367.0,62.6L371.9,61.0L368.2,59.8L367.0,62.6ZM398.0,78.9L406.1,78.4L404.1,76.1L400.2,75.9L398.0,78.9ZM423.7,144.4L427.5,145.1L430.3,149.7L433.6,142.9L437.4,143.0L429.8,135.5L427.2,137.4L423.7,144.4ZM433.2,160.0L435.5,160.9L438.6,159.0L439.8,155.9L438.1,153.4L433.6,154.9L433.2,160.0ZM438.5,171.4L441.5,176.3L442.3,171.8L438.5,171.4ZM442.5,151.3L445.1,152.7L443.2,155.1L449.3,160.9L456.9,156.3L455.0,151.1L447.9,146.0L445.4,145.4L442.5,151.3ZM444.2,172.4L445.2,176.7L448.2,176.4L445.5,171.9L444.2,172.4ZM447.2,142.9L451.0,147.6L454.7,147.5L449.6,143.1L447.2,142.9ZM449.2,168.7L450.1,170.1L456.9,171.5L455.5,173.6L452.0,172.4L449.4,176.3L453.4,178.9L457.8,179.7L461.0,177.9L460.5,174.7L463.0,173.4L463.8,165.9L467.1,161.9L461.0,156.7L455.4,162.1L454.2,167.2L449.2,168.7ZM413.2,41.4L418.1,41.9L421.4,37.1L419.5,36.5L413.2,41.4ZM435.8,15.6L437.4,21.6L436.8,26.6L441.0,32.3L438.9,41.1L453.6,49.2L457.3,39.6L456.7,28.9L453.3,25.0L449.1,27.3L448.7,22.2L446.1,19.8L445.7,12.3L438.9,17.8L435.8,15.6ZM453.0,91.6L458.1,95.5L459.0,90.6L456.9,87.7L453.0,91.6ZM510.2,131.8L510.8,134.4L514.7,136.6L515.6,135.1L510.2,131.8ZM511.4,73.4L517.0,81.6L526.8,87.7L529.3,86.2L528.0,77.3L524.8,69.1L521.5,68.7L522.7,71.9L520.7,72.9L512.4,69.7L511.4,73.4ZM511.7,127.2L514.9,132.3L514.6,128.9L511.7,127.2ZM830.0,117.4L829.4,-1.6L822.1,-7.9L820.0,-12.3L814.6,-14.5L807.0,-15.4L793.9,-10.0L782.9,-1.7L763.6,-30.0L749.8,-30.0L797.2,-30.0L515.2,-30.0L519.7,-30.0L515.5,-28.0L518.6,-15.5L523.6,-9.3L528.5,-9.6L532.4,-5.8L535.4,-11.7L539.8,-7.2L542.4,8.6L541.1,15.0L544.0,21.2L547.3,25.1L551.6,27.3L551.7,34.2L560.6,42.4L569.7,55.0L569.6,58.5L573.3,60.8L573.2,64.0L581.0,71.4L578.0,74.7L586.0,80.7L594.2,82.0L595.8,78.0L598.7,74.8L606.7,73.4L615.2,79.3L621.1,79.0L626.6,86.2L626.5,83.0L629.2,78.7L634.4,79.0L639.7,75.9L648.2,73.8L660.7,76.2L671.2,90.9L673.4,89.0L672.9,86.3L676.2,85.3L678.8,96.5L683.7,104.7L690.3,106.0L691.4,108.3L702.0,112.9L705.4,118.4L709.5,120.3L716.0,134.4L717.7,135.2L727.2,151.7L724.2,153.8L719.5,151.4L716.6,145.2L708.4,138.2L701.7,136.0L700.5,131.7L691.4,123.6L687.0,123.1L683.1,126.3L683.5,133.4L680.6,134.4L675.9,133.7L675.0,130.4L669.7,128.2L668.0,129.9L667.2,137.2L669.5,141.6L662.4,143.4L653.7,140.3L650.6,141.1L651.9,146.2L650.8,150.6L646.8,154.3L647.5,157.7L642.5,165.2L646.5,166.9L641.5,168.6L645.0,170.6L646.9,173.9L654.8,176.3L651.1,176.3L647.8,179.5L640.3,170.5L635.6,171.0L634.9,174.6L629.5,175.3L626.4,181.6L626.2,186.4L628.2,191.7L636.6,197.1L637.0,203.7L630.4,204.0L636.9,205.4L636.2,214.6L642.0,216.5L641.7,221.1L644.4,226.0L641.8,227.7L647.9,229.4L650.3,232.1L651.5,240.7L653.2,244.7L655.2,245.6L657.4,251.1L660.9,252.7L664.1,251.9L665.9,249.1L670.7,251.1L669.9,254.1L665.5,253.1L661.3,254.9L659.9,259.2L660.8,263.2L663.4,264.4L670.6,260.8L672.6,257.1L683.7,266.3L680.4,266.7L677.8,272.3L681.2,278.2L690.2,282.3L689.9,289.8L697.0,298.8L697.5,306.1L701.1,312.1L708.1,319.8L710.1,319.1L711.1,310.9L714.2,301.7L713.4,295.1L719.7,282.0L732.3,275.5L735.6,258.3L735.6,251.6L734.0,249.1L736.5,239.1L739.7,237.1L741.0,238.9L745.2,233.9L747.2,234.4L750.5,230.7L752.5,230.6L756.6,225.1L761.0,222.9L764.3,218.9L769.2,216.9L775.2,210.1L778.2,208.7L782.2,201.3L788.7,197.8L787.1,194.6L794.0,193.0L795.1,187.6L796.9,185.3L800.7,184.9L809.1,180.0L829.0,160.8L830.0,154.1L830.0,117.4ZM527.1,145.4L532.9,146.1L538.9,151.9L542.3,153.5L542.5,157.3L545.7,161.4L547.4,158.8L550.7,161.3L556.1,162.6L561.0,166.9L564.9,167.6L568.7,170.9L578.6,174.6L586.7,172.5L593.5,172.7L596.3,170.6L596.3,167.0L598.4,166.9L597.8,163.5L590.3,153.7L582.8,147.0L577.7,144.1L576.9,146.3L574.3,144.6L576.3,142.9L572.6,139.6L560.6,135.3L561.9,141.0L557.4,138.9L554.6,132.6L551.3,128.8L549.1,130.1L545.8,127.9L540.7,129.1L541.3,133.4L545.8,135.8L541.5,135.3L528.5,138.4L530.0,143.0L527.1,145.4ZM594.8,177.0L596.4,180.4L600.8,181.1L594.8,177.0ZM599.8,167.1L603.9,175.0L607.4,176.8L611.5,176.3L611.9,179.9L616.8,180.6L612.7,182.6L613.2,185.4L616.4,188.0L618.9,186.0L618.8,181.7L624.1,179.7L632.6,165.0L635.0,158.5L633.1,154.9L630.4,154.4L627.8,151.2L628.3,148.6L624.4,149.6L622.0,147.9L622.8,144.9L625.9,143.2L618.4,136.8L615.0,139.7L610.2,137.8L610.0,140.1L605.5,143.4L603.5,147.9L604.9,151.5L603.3,152.9L602.0,162.0L603.8,164.8L599.8,167.1ZM632.8,138.4L633.4,141.7L637.3,145.4L638.9,144.9L639.0,140.6L634.9,137.9L632.8,138.4ZM641.4,131.7L646.3,130.5L646.5,127.8L641.6,130.0L641.4,131.7ZM654.5,101.4L655.6,104.3L658.2,94.4L655.8,94.7L654.5,101.4ZM662.3,102.1L667.7,102.2L669.7,97.7L666.3,93.3L666.5,90.8L662.9,89.4L663.5,96.9L662.3,102.1ZM-30.0,103.0L-25.6,97.6L-26.8,95.1L-30.0,103.0ZM-17.6,5.9L-13.3,0.0L-15.2,-1.8L-17.6,5.9ZM-17.2,112.8L-14.5,113.5L-12.0,106.8L-11.0,100.0L-12.7,98.3L-15.6,102.0L-14.6,106.6L-17.2,112.8ZM-13.8,4.6L-13.4,8.4L-10.4,2.2L-11.9,1.0L-13.8,4.6ZM-12.0,12.0L-8.8,14.2L-6.5,9.9L-6.5,15.7L-4.1,14.2L-3.1,9.8L-8.1,5.2L-12.0,12.0ZM-11.4,-0.8L-5.7,0.4L-4.0,3.9L2.6,-3.2L5.4,-0.4L6.9,-3.3L9.7,3.4L15.0,-5.0L12.1,2.4L14.9,4.1L16.3,2.4L17.4,6.2L23.5,-13.0L21.1,-17.4L25.0,-20.2L25.2,-25.3L22.0,-29.1L19.3,-27.7L18.7,-16.0L17.3,-15.6L18.1,-25.6L14.2,-30.0L11.1,-26.7L9.9,-18.8L7.9,-16.5L7.8,-24.6L5.6,-21.6L5.1,-14.1L0.4,-16.6L0.2,-21.8L-3.2,-24.1L-6.2,-21.8L-8.0,-17.3L-11.4,-0.8ZM-10.8,92.8L-9.8,97.6L-7.7,92.8L-10.8,92.8ZM-6.7,54.2L-5.7,56.2L1.7,55.9L-1.8,51.3L-6.7,54.2ZM-6.3,63.5L-3.7,62.0L-3.6,56.4L-6.3,63.5ZM-6.2,51.5L-1.6,50.1L-1.0,47.6L-6.2,51.5ZM-4.6,32.5L-2.3,37.1L1.4,36.0L4.6,40.7L4.9,32.3L1.0,30.6L-4.6,32.5ZM-4.1,6.3L-1.3,7.6L-0.3,2.2L-4.1,6.3ZM-1.3,12.7L1.1,17.0L1.8,14.8L-1.3,12.7ZM-0.6,19.8L1.6,22.6L5.0,19.5L2.2,18.0L-0.6,19.8ZM0.0,9.4L4.9,6.5L4.3,-0.5L0.7,1.9L0.0,9.4ZM0.4,50.0L1.4,52.9L2.7,47.4L0.4,50.0ZM5.5,13.8L7.4,15.8L11.4,7.7L9.9,6.6L5.5,13.8ZM10.6,20.9L11.3,24.7L13.9,24.4L12.9,19.9L10.6,20.9ZM11.8,16.7L13.1,19.4L15.6,13.2L11.8,16.7ZM17.6,11.6L20.3,12.3L20.1,8.4L17.6,11.6ZM21.0,94.8L21.9,97.6L24.2,94.1L21.0,94.8ZM23.6,7.3L26.6,4.9L26.6,9.6L31.9,0.2L26.0,-23.8L23.8,-13.5L25.3,-3.5L26.6,-3.9L28.1,1.2L26.3,1.4L23.6,7.3ZM25.9,-26.5L29.6,-17.2L31.6,-23.6L32.7,-21.1L31.1,-16.1L32.1,-8.4L35.2,-5.9L37.9,-17.3L36.3,-24.0L34.1,-26.6L32.0,-24.4L28.7,-30.0L25.9,-26.5ZM36.7,4.2L37.2,9.7L40.4,5.4L39.3,0.9L36.7,4.2ZM39.0,-12.2L40.0,-10.2L39.3,-3.6L42.7,-3.2L44.7,-13.4L41.9,-20.4L39.0,-15.5L39.0,-12.2ZM48.5,43.5L53.7,37.8L56.0,29.5L48.5,43.5ZM56.0,23.6L58.5,23.7L65.0,14.4L61.5,13.9L56.0,23.6ZM66.3,11.7L69.5,9.4L68.0,7.8L66.3,11.7ZM69.4,-6.7L70.6,-5.6L72.3,-13.1L70.0,-10.5L69.4,-6.7ZM72.0,-17.4L75.9,-17.4L81.2,-21.5L78.9,-23.2L80.7,-30.0L75.8,-24.8L74.4,-26.7L72.0,-17.4ZM73.0,1.2L76.0,2.5L76.6,-0.3L73.6,-1.1L73.0,1.2ZM88.5,-30.0L91.6,-28.5L95.9,-30.0L88.5,-30.0ZM100.2,162.7L103.9,159.3L104.0,154.2L101.1,157.7L100.2,162.7ZM126.2,49.1L129.7,51.9L135.3,52.5L134.2,48.8L130.7,47.3L126.2,49.1ZM222.9,171.0L225.9,167.9L232.5,165.4L234.8,170.6L255.2,180.3L262.8,176.2L277.2,176.4L275.9,168.5L276.9,167.7L272.5,156.5L262.6,146.9L260.5,142.5L265.8,131.6L277.6,123.7L276.8,119.1L273.5,121.1L272.4,119.3L276.2,117.8L276.8,114.7L271.1,101.4L262.6,96.2L260.6,98.0L257.3,96.2L254.2,97.2L251.3,93.5L248.3,92.4L245.5,87.4L227.7,73.1L222.3,75.7L218.2,72.8L215.3,74.5L212.2,67.4L213.9,61.3L208.3,58.9L200.4,52.3L197.4,53.2L197.5,50.5L193.5,47.8L190.9,48.2L184.8,55.5L183.2,61.3L187.4,60.4L188.4,57.8L191.9,60.6L189.1,64.2L190.0,66.9L188.6,72.5L192.3,73.8L195.4,73.0L201.7,78.7L201.5,83.4L196.2,89.5L189.0,91.5L183.7,87.9L183.6,83.6L179.4,90.4L174.3,88.3L171.9,93.0L175.2,94.2L177.1,90.7L180.0,91.4L175.3,100.5L178.8,104.1L180.1,110.6L174.2,115.4L173.5,118.8L175.8,121.9L175.2,124.7L179.9,130.1L176.0,131.2L177.3,139.6L172.5,141.7L168.3,149.0L172.8,154.0L171.7,157.8L173.8,162.3L175.6,161.3L177.0,155.9L179.4,155.9L180.2,159.4L183.3,161.2L187.2,157.7L203.7,152.7L210.7,151.6L212.2,153.1L217.1,151.7L219.3,154.2L220.0,158.9L217.8,163.6L220.4,164.0L220.1,168.7L222.9,171.0ZM521.2,643.1L830.0,643.1L830.0,546.6L829.6,555.5L821.2,555.4L819.4,549.6L811.0,541.9L803.9,572.4L803.2,577.2L804.3,583.7L799.7,589.7L796.8,602.5L788.0,623.5L772.6,643.1L521.2,643.1Z"></path>
<path class="{{offStvCls}}" d="M296.8,259.3L304.2,250.1L310.0,258.7L318.9,258.2L296.9,297.4L297.2,298.7L308.8,311.2L312.1,316.2L311.6,338.2L341.9,350.5L344.0,348.6L367.1,358.1L368.0,352.7L367.0,347.7L370.3,339.6L369.1,335.5L370.0,331.6L363.6,325.5L362.4,322.9L364.1,320.0L361.1,320.6L358.7,314.7L352.6,308.6L352.9,304.8L356.9,298.3L359.0,301.4L363.5,302.1L361.3,299.3L360.1,292.6L357.3,291.4L354.8,293.9L352.4,292.6L351.2,288.9L355.8,288.1L353.6,285.5L355.3,281.0L358.9,275.5L363.1,277.0L362.2,279.0L366.7,280.8L368.5,278.9L368.0,272.1L369.8,273.7L372.0,268.4L373.5,261.0L372.4,256.5L375.6,247.1L374.4,242.2L372.2,239.2L373.1,233.2L367.6,227.1L365.0,226.1L362.3,220.8L364.1,219.5L364.5,215.2L361.3,210.1L360.2,203.4L361.8,201.2L364.9,205.3L363.8,208.6L366.3,218.4L370.7,221.0L372.9,217.9L378.0,215.0L379.8,211.8L378.4,208.0L381.4,210.8L386.4,204.8L387.8,199.0L385.0,194.6L389.3,194.3L382.4,189.9L379.0,189.5L382.0,184.8L378.3,184.7L375.8,181.2L373.1,182.2L373.0,178.0L369.4,180.3L368.5,176.2L363.6,178.9L360.7,177.7L360.4,180.7L355.5,179.7L355.5,177.9L350.4,174.1L346.9,174.0L346.0,176.2L348.1,182.6L345.4,181.2L342.8,175.0L337.8,167.9L337.4,164.9L331.1,156.9L328.7,158.5L321.0,149.7L314.5,140.6L311.2,139.6L304.8,131.0L294.2,122.6L291.9,123.3L290.4,129.6L287.2,129.3L281.5,124.1L277.6,123.7L265.8,131.6L260.5,142.5L262.6,146.9L272.5,156.5L276.9,167.7L275.9,168.5L277.2,176.4L262.8,176.2L255.2,180.3L239.5,172.2L234.8,170.6L232.5,165.4L225.9,167.9L222.9,171.0L213.7,177.9L211.1,176.7L207.4,180.5L202.8,182.4L200.0,186.8L206.7,191.3L205.7,193.5L208.5,195.5L207.8,200.0L213.1,200.3L217.4,202.2L219.7,201.5L221.3,204.3L226.0,207.3L235.1,211.6L241.2,218.6L243.7,229.1L233.6,228.5L237.4,231.6L239.7,230.3L241.0,233.6L247.9,237.8L250.0,242.6L249.1,251.4L247.5,256.7L249.9,256.4L253.3,261.9L258.2,262.7L266.8,256.3L278.1,245.5L281.4,244.9L284.9,240.9L287.7,243.1L292.1,251.9L296.4,254.9L296.8,259.3ZM324.5,124.0L325.8,128.1L325.6,135.1L327.5,141.0L329.8,141.1L333.6,138.2L336.5,139.1L340.7,136.1L344.5,137.3L343.6,140.7L346.1,143.6L343.0,145.2L341.8,142.8L338.5,142.0L339.4,150.5L336.9,153.1L340.4,154.9L342.1,152.3L342.9,155.4L348.6,159.1L356.2,156.4L360.3,150.2L356.5,148.5L356.6,145.4L353.7,144.4L348.5,139.9L349.6,137.3L355.6,143.4L358.5,143.1L361.5,148.9L363.8,149.4L365.6,143.8L369.9,143.0L373.2,139.3L368.6,127.3L365.1,125.2L366.2,122.3L362.5,114.8L368.2,112.9L373.7,113.8L371.0,111.1L370.2,106.8L371.6,99.0L361.2,98.9L355.4,102.9L351.9,103.9L352.0,110.5L338.1,105.0L335.6,106.5L335.8,110.2L331.3,109.1L331.8,115.3L327.5,118.7L324.5,124.0ZM352.0,162.4L353.0,163.6L359.1,161.2L360.1,159.4L363.6,161.6L364.4,158.7L367.4,158.1L364.2,155.0L361.4,154.9L352.0,162.4ZM355.2,170.7L356.8,172.4L364.1,168.9L365.7,165.2L361.5,163.8L357.8,166.2L355.2,170.7ZM361.7,173.0L365.5,174.3L367.7,171.5L364.9,169.7L361.7,173.0ZM364.5,316.9L366.6,318.9L368.3,315.3L364.5,316.9ZM368.7,150.1L373.7,154.3L376.6,152.9L373.6,149.8L368.7,150.1ZM372.5,126.7L374.4,131.9L378.2,131.4L379.0,125.9L376.2,121.3L372.5,126.7ZM376.6,147.9L381.4,151.2L385.8,143.3L378.7,143.5L376.6,147.9ZM377.8,133.5L379.7,140.6L388.1,141.5L384.9,137.3L387.8,129.4L384.1,129.4L377.8,133.5ZM379.7,90.4L383.8,87.5L385.1,90.8L383.5,92.4L388.6,93.1L392.4,85.2L396.9,83.6L396.1,79.2L390.4,84.7L386.1,81.7L379.7,90.4ZM382.0,102.1L386.2,110.5L385.1,113.9L387.2,115.3L386.3,119.2L390.1,121.7L393.0,114.4L387.6,106.0L392.5,102.2L391.6,98.2L388.6,100.4L382.0,102.1ZM395.4,89.5L398.5,91.0L407.4,86.6L403.6,86.4L404.0,83.2L398.4,85.0L395.4,89.5ZM395.9,98.8L399.1,99.6L400.0,97.0L397.0,95.1L395.9,98.8ZM400.2,200.8L400.9,204.0L403.9,208.1L406.8,206.0L405.2,199.8L400.5,199.3L400.2,200.8ZM400.4,102.6L401.2,105.1L407.2,104.5L405.1,102.1L400.4,102.6ZM400.8,113.0L403.4,112.1L403.4,109.2L400.8,113.0ZM401.3,132.3L404.4,131.0L404.7,140.1L406.1,143.8L411.5,142.7L412.0,137.1L411.1,132.8L414.1,130.0L413.9,126.4L409.6,115.3L409.5,111.5L401.6,118.9L401.3,132.3ZM404.5,188.6L406.3,194.9L408.3,194.4L404.5,188.6ZM412.3,139.9L413.5,145.6L415.7,143.4L412.3,139.9Z" onClick="{{selStv}}" onKeyDown="{{keyStv}}" tabindex="0" role="button" aria-pressed="{{offPS}}" aria-label="Stavanger"></path>
<path class="{{offSnsCls}}" d="M363.7,393.3L365.5,402.3L367.4,404.6L362.5,415.4L361.7,422.7L359.4,425.4L363.6,425.3L362.5,426.2L363.7,428.2L352.8,448.0L343.2,469.8L327.5,509.8L321.5,503.7L308.9,481.9L309.4,455.3L319.6,435.9L321.0,423.8L321.0,412.9L331.1,385.0L335.5,354.7L366.1,363.9L363.8,373.7L360.9,376.5L359.1,381.0L360.1,383.9L359.6,385.0L363.7,390.9L363.7,393.3Z" onClick="{{selSns}}" onKeyDown="{{keySns}}" tabindex="0" role="button" aria-pressed="{{offPN}}" aria-label="Sandnes"></path>
<g class="{{pinStvCls}}" onClick="{{selStv}}"><circle class="om-ring" cx="356.7" cy="180.5" r="7"></circle><circle class="om-dot" cx="356.7" cy="180.5" r="7"></circle><text class="om-lab" x="342.7" y="185.5">Stavanger</text></g>
<g class="{{pinSnsCls}}" onClick="{{selSns}}"><circle class="om-ring" cx="352.4" cy="425.3" r="7"></circle><circle class="om-dot" cx="352.4" cy="425.3" r="7"></circle><text class="om-lab" x="338.4" y="430.3">Sandnes</text></g>
</svg>
<div class="om-ov" aria-hidden="true"><svg viewBox="0 0 300 368.5"><path d="M7.3,279.7L7.0,282.4L8.5,281.2L8.6,282.5L10.1,278.5L9.1,280.5L8.6,278.1L8.5,280.8L8.1,279.1L7.3,279.7ZM10.5,260.2L12.8,260.7L11.5,261.2L12.0,262.4L16.3,260.0L12.5,258.7L10.5,260.2ZM6.4,291.3L10.4,296.2L9.1,292.7L6.4,291.3ZM7.7,289.4L10.1,291.4L11.3,294.7L9.3,293.6L11.4,296.8L15.6,294.0L15.5,292.4L18.8,289.5L17.2,292.4L19.0,291.5L17.9,293.4L20.5,294.2L17.8,293.6L17.0,299.2L13.2,300.0L11.3,297.3L10.9,301.2L8.9,301.5L9.2,302.8L11.0,302.3L9.0,303.9L9.3,305.1L10.7,304.4L9.3,306.1L11.0,305.5L11.7,308.3L17.1,300.8L14.3,304.7L15.4,304.0L14.6,305.3L16.1,305.5L13.7,307.7L16.4,306.8L15.6,309.1L17.0,309.4L16.2,310.6L15.3,309.9L15.6,312.6L18.0,310.7L18.2,307.5L20.2,304.4L22.0,305.2L22.7,304.2L22.6,301.8L24.2,301.3L23.7,298.9L24.3,301.0L30.7,297.4L29.4,298.9L30.2,299.9L35.2,295.6L33.4,298.2L36.5,298.2L32.3,298.7L29.9,301.2L26.9,309.9L29.7,300.6L28.3,299.8L25.3,301.6L20.8,306.6L21.2,309.0L23.4,307.4L23.8,308.4L19.8,310.0L18.6,313.3L13.8,316.2L16.4,318.4L18.3,315.9L18.3,318.9L23.4,316.0L19.2,319.4L15.9,319.6L14.7,321.8L16.8,321.1L14.5,323.1L12.2,320.7L9.3,326.4L11.3,319.4L9.4,321.4L10.0,322.7L8.8,321.8L6.5,324.6L7.2,326.0L6.0,325.9L6.8,330.4L7.9,328.3L7.9,331.7L9.0,329.1L8.9,332.3L10.9,330.7L11.4,328.1L11.2,326.6L9.9,327.9L9.3,327.1L11.7,325.9L11.1,332.6L14.9,330.1L14.6,327.7L11.9,329.0L13.2,326.6L13.6,327.7L14.8,326.9L15.0,324.9L15.7,326.7L19.8,326.4L15.6,327.4L15.9,330.1L20.0,326.7L21.9,322.1L20.9,325.4L25.3,324.4L20.9,325.8L16.7,330.3L19.1,331.0L19.8,329.0L20.2,331.6L18.2,331.3L18.3,332.6L24.0,331.1L19.4,332.4L16.0,335.9L18.0,336.1L13.9,338.0L16.2,339.9L15.0,340.6L15.8,342.6L19.0,339.5L24.6,338.5L17.1,341.2L16.4,343.4L18.6,344.4L17.1,344.5L13.5,340.9L11.0,343.7L11.7,340.9L9.3,338.9L8.8,340.4L10.4,341.9L9.3,342.5L8.9,341.0L6.8,346.8L8.6,352.4L11.3,354.8L13.2,354.5L13.5,357.3L19.4,360.6L21.8,361.3L22.0,359.6L22.7,361.6L24.8,360.6L21.3,362.8L20.0,364.5L20.9,365.9L23.8,366.0L22.7,364.9L23.0,362.9L22.9,364.7L24.5,364.5L24.2,362.6L25.6,364.2L27.1,363.8L23.8,365.1L25.7,365.0L25.5,366.4L27.3,364.4L26.1,367.0L29.3,364.6L27.0,368.4L29.0,366.3L36.2,367.4L36.5,365.0L37.0,366.4L40.9,365.4L42.2,361.2L42.3,364.3L43.5,364.9L44.3,363.6L44.3,364.6L44.6,362.6L45.4,363.3L48.4,359.5L49.6,360.3L56.7,352.4L56.4,350.5L57.1,351.5L60.4,349.2L58.6,348.7L61.1,347.8L58.6,347.5L59.3,346.8L61.8,347.1L64.1,345.4L64.2,344.1L62.0,344.4L62.4,343.2L63.9,343.7L64.8,341.7L69.1,340.2L66.1,336.4L67.6,336.1L68.0,338.4L68.7,336.9L69.9,338.0L70.1,340.7L73.2,340.5L73.0,338.6L73.8,339.5L75.1,338.4L75.0,339.7L76.1,336.4L77.2,338.3L78.7,332.1L79.9,333.0L80.9,331.1L80.6,327.8L79.0,327.7L77.2,324.1L79.2,325.1L79.4,321.0L77.2,319.2L80.2,320.8L79.9,325.3L81.7,324.8L82.5,321.2L81.1,316.7L83.6,314.4L85.4,316.2L84.4,319.8L83.8,315.6L82.4,319.2L82.8,330.5L84.6,331.1L83.6,333.5L84.8,335.6L86.2,333.7L87.8,336.3L88.8,336.2L88.3,333.9L89.0,335.9L90.1,334.9L90.1,337.3L92.8,336.6L93.5,343.0L96.3,342.5L99.3,333.1L97.9,322.9L101.5,320.5L100.3,316.4L102.4,314.7L105.0,315.0L109.0,310.9L110.5,306.6L110.0,302.9L111.6,300.6L107.0,283.7L113.3,282.3L116.1,274.1L112.3,268.2L110.3,268.3L106.7,263.8L109.5,248.7L106.8,239.0L108.0,235.2L107.4,230.9L109.3,228.2L106.6,220.7L109.8,214.8L109.2,211.6L116.2,201.0L122.8,197.6L132.0,200.1L134.3,194.8L133.9,187.4L128.5,184.1L138.8,163.7L140.3,149.7L139.1,140.7L145.0,140.2L150.0,136.6L148.8,130.9L156.0,119.0L159.7,115.2L159.8,110.8L156.3,104.4L156.9,102.0L159.6,101.6L160.5,99.9L162.8,91.0L168.3,85.3L175.0,89.5L177.3,83.0L176.5,73.6L179.3,72.3L181.6,74.4L185.3,74.2L195.3,78.7L198.1,74.9L195.0,73.0L198.5,66.2L197.9,62.7L195.1,59.4L200.0,59.0L201.5,57.3L205.1,59.7L204.0,54.5L206.5,52.0L210.1,53.0L216.5,61.9L219.3,68.6L220.9,67.8L226.2,69.3L227.7,71.0L232.5,68.9L234.0,65.2L244.1,70.8L245.7,73.1L245.6,71.7L247.5,70.6L247.1,66.3L249.9,63.3L251.5,63.7L252.3,60.2L250.6,55.0L250.3,45.3L251.4,43.6L250.3,42.1L254.4,34.4L260.6,35.0L264.6,30.7L267.8,30.2L273.7,37.8L281.5,41.3L284.9,47.3L281.6,54.4L282.0,57.6L285.0,60.4L286.4,57.5L285.7,52.3L288.3,51.8L292.6,47.6L291.0,42.3L296.0,45.6L299.0,45.9L300.0,45.0L299.2,41.8L296.9,38.6L296.1,39.3L296.3,38.4L293.9,37.7L294.4,41.8L293.1,41.9L293.5,39.8L291.2,36.1L290.1,36.9L291.0,41.5L290.5,40.3L289.1,41.3L290.2,44.2L288.9,41.0L289.8,38.9L288.5,40.3L286.6,40.0L285.4,42.5L284.5,41.2L285.7,41.1L286.4,36.1L283.8,35.1L282.5,36.3L284.8,33.7L274.4,30.1L273.5,29.3L275.0,28.3L273.1,27.9L289.0,30.8L288.1,30.4L290.3,28.9L291.0,26.1L295.9,24.7L293.8,20.5L291.7,20.8L289.8,17.4L284.6,18.1L286.7,15.7L283.7,13.0L280.9,15.3L281.3,13.4L280.1,12.2L276.6,14.6L276.7,10.8L272.3,8.0L270.5,8.9L269.1,12.4L270.4,13.7L269.3,13.6L269.2,17.6L270.9,20.2L269.0,18.3L266.6,21.0L267.1,18.5L265.2,19.9L265.3,18.8L264.9,20.8L264.1,19.2L267.1,16.1L267.5,13.6L266.7,12.7L262.1,15.6L265.7,12.2L262.0,11.9L261.5,10.4L266.2,10.7L265.7,9.2L267.0,9.7L268.0,5.8L265.5,4.7L264.6,6.0L264.5,2.5L261.0,4.0L258.8,1.1L257.7,3.1L258.9,6.1L256.0,3.6L257.0,6.2L255.1,5.4L255.0,6.7L257.8,7.1L259.0,9.6L261.2,10.4L257.3,9.5L258.2,12.1L256.0,11.6L257.4,14.1L256.4,13.5L256.4,14.8L258.3,16.3L256.2,15.4L255.6,16.3L257.5,19.6L254.1,19.1L254.4,20.9L253.3,20.7L252.3,22.8L252.0,13.6L249.2,14.6L252.1,11.9L251.4,6.4L250.0,6.1L242.5,22.5L243.6,24.1L241.8,30.3L240.6,30.6L239.6,28.4L239.7,31.2L238.4,26.3L240.2,24.7L238.9,22.8L240.5,21.3L240.0,19.3L238.4,19.1L239.9,18.2L238.3,18.7L244.4,8.3L241.5,7.4L240.2,9.1L240.9,7.2L238.5,5.4L239.6,8.0L238.8,10.2L236.8,6.8L236.4,8.4L235.0,8.2L235.7,5.6L234.1,7.2L233.5,5.1L232.1,5.0L233.0,10.6L230.1,8.3L229.6,11.0L232.4,11.9L234.3,15.3L230.3,13.8L229.1,17.6L231.7,20.2L228.9,18.5L227.1,18.9L224.0,23.5L225.6,24.5L222.1,26.5L224.2,29.4L221.9,30.4L225.6,32.0L225.6,33.3L223.5,33.1L221.3,35.0L222.3,33.3L220.4,31.5L220.2,28.8L214.2,32.2L215.4,30.5L219.0,29.6L219.9,27.3L214.0,25.5L213.7,28.2L216.1,29.4L213.2,29.2L213.4,25.0L211.9,24.7L211.4,26.3L211.3,24.3L210.1,25.0L209.9,23.6L208.6,25.3L209.5,28.8L206.3,23.7L206.1,27.3L205.1,25.1L203.1,27.1L205.8,27.9L205.9,30.0L208.7,31.3L211.7,29.3L209.2,31.8L212.1,31.9L212.0,34.6L211.1,32.9L210.3,34.6L213.5,40.1L211.9,40.1L212.8,39.8L210.8,37.1L206.0,32.4L204.2,32.5L203.9,34.6L205.2,35.6L204.0,35.6L203.7,38.3L204.1,36.2L202.5,36.7L202.6,39.0L200.8,36.8L202.3,33.9L200.0,36.0L199.5,38.6L197.3,39.4L197.9,43.5L201.5,46.8L197.4,44.2L196.3,50.2L193.2,53.2L196.6,43.5L195.5,41.6L196.4,35.8L194.9,33.4L194.5,36.8L193.7,34.6L190.8,41.7L191.9,43.5L194.7,44.3L190.6,43.7L190.3,48.9L188.7,49.6L190.3,47.2L190.2,38.2L185.2,39.3L182.9,43.2L183.3,45.6L185.2,44.7L186.1,46.1L184.4,45.4L183.5,47.8L185.1,50.2L187.6,50.2L189.7,54.7L186.5,54.1L187.2,51.3L183.8,49.8L181.9,45.0L178.3,46.4L178.4,48.4L184.1,52.6L180.8,51.7L181.3,53.6L179.7,50.7L179.1,54.8L179.0,50.4L177.4,50.3L177.3,47.6L175.5,47.6L174.0,54.1L176.0,56.5L170.9,57.6L169.4,60.9L169.3,63.6L171.7,62.5L173.3,64.4L171.7,63.4L169.5,65.4L172.9,67.7L169.5,65.7L167.4,67.3L171.9,69.8L167.5,68.1L166.1,68.6L166.3,70.6L164.7,68.6L161.0,70.6L161.2,73.6L160.2,72.9L159.5,74.5L160.5,76.1L165.0,73.9L165.6,76.0L170.6,73.2L169.9,75.6L174.3,76.9L169.2,76.1L171.0,78.1L168.2,76.9L168.8,83.2L167.1,77.7L163.8,79.1L162.4,76.8L157.7,78.2L163.4,84.4L159.6,80.3L156.5,80.0L158.7,81.7L157.0,82.7L159.9,81.8L161.3,83.5L159.1,82.8L159.3,84.7L157.5,84.8L158.5,86.0L160.1,84.9L162.5,86.1L159.7,85.2L158.7,86.9L160.4,88.0L160.6,89.6L158.4,87.8L159.9,91.0L157.0,88.0L157.8,91.3L160.3,93.8L157.1,91.2L155.5,81.5L154.3,81.4L154.6,82.8L153.4,83.0L154.4,84.4L151.3,87.0L151.6,83.5L150.2,85.5L148.8,84.6L147.6,87.9L149.0,88.6L150.0,85.8L150.7,87.3L153.4,87.2L154.8,88.3L153.9,91.0L152.4,89.4L146.4,92.8L147.0,91.3L143.7,91.6L143.0,92.6L145.7,92.7L142.7,92.9L142.0,94.2L146.0,95.3L142.4,95.9L143.5,96.5L141.8,97.7L143.7,98.1L146.2,96.5L149.1,92.1L149.2,93.9L153.5,97.4L150.2,95.0L148.9,95.6L151.5,97.2L147.9,95.9L146.3,98.9L149.3,99.5L147.1,99.3L146.9,100.9L150.2,102.3L154.0,100.4L150.2,103.1L151.4,106.2L148.9,102.6L147.6,102.3L146.2,104.4L146.6,101.7L143.8,102.8L145.4,101.7L144.7,100.4L146.2,101.2L145.2,99.9L140.9,103.3L145.1,103.9L143.2,105.7L142.5,104.0L140.7,104.3L137.1,109.1L141.7,107.9L141.7,109.7L146.4,107.3L145.1,109.0L148.2,109.1L147.8,110.1L149.2,109.2L148.4,110.3L149.8,111.4L149.7,113.8L148.7,111.2L145.6,109.9L144.0,111.1L144.2,113.2L143.4,111.7L144.4,109.6L139.3,110.7L141.1,111.5L137.4,111.7L136.3,113.9L140.1,114.5L140.3,115.7L138.0,114.0L136.3,114.3L135.3,117.3L134.2,114.3L133.0,117.9L133.2,116.2L130.8,118.0L128.1,117.9L130.7,120.4L130.0,121.2L133.6,122.2L128.1,122.0L130.9,123.3L128.6,123.4L128.8,124.6L132.3,124.2L124.8,124.4L128.7,126.4L124.9,125.6L124.9,126.7L126.8,126.7L125.3,127.0L124.6,128.9L130.2,127.3L127.6,128.6L129.8,130.1L126.3,129.3L125.5,131.5L126.9,131.2L125.1,132.0L123.8,129.1L122.1,129.8L124.1,131.5L122.4,135.3L127.0,134.7L128.5,135.8L124.1,136.8L122.3,139.5L128.5,136.4L129.0,137.7L135.0,135.3L131.0,139.1L130.8,137.6L128.8,138.2L131.2,140.6L129.3,139.9L128.1,141.4L128.9,138.8L127.7,139.1L128.0,137.7L118.3,142.5L120.1,142.5L118.0,143.6L122.5,142.3L120.7,145.2L123.3,146.0L123.9,149.2L120.4,145.2L118.0,146.7L117.1,149.3L118.2,149.1L118.3,150.7L117.7,149.6L116.4,151.4L119.1,154.7L117.1,154.2L116.1,151.7L114.0,154.9L114.5,157.3L116.2,156.1L115.9,158.0L116.5,156.0L116.8,159.4L118.9,159.4L116.8,160.2L117.9,162.2L116.1,159.8L115.1,159.7L115.7,161.2L114.9,160.6L113.3,155.9L111.9,159.9L113.1,158.5L112.5,159.3L113.8,159.5L109.9,166.3L115.1,162.0L112.4,165.7L114.7,165.0L113.4,166.0L115.4,166.9L113.5,168.0L115.2,168.6L120.8,163.6L117.1,168.1L114.0,169.6L114.9,170.0L111.3,171.0L111.7,172.5L108.9,170.5L113.0,169.9L112.2,166.4L110.8,167.2L110.1,170.2L104.6,172.5L106.7,172.8L105.9,173.7L102.9,174.1L103.6,175.1L104.5,174.3L104.2,175.5L105.8,174.9L100.5,176.6L100.0,177.7L102.3,177.6L99.5,179.9L109.8,173.1L114.3,175.4L111.0,173.4L105.4,175.9L104.8,177.0L106.8,176.3L104.6,177.4L107.2,178.1L103.8,178.8L104.4,179.8L103.5,179.2L101.3,181.6L102.8,184.5L103.9,183.0L103.9,184.1L106.2,183.8L102.4,185.1L101.7,187.6L103.9,186.9L101.3,187.8L101.2,190.0L100.3,189.3L99.0,191.5L100.5,188.0L98.4,187.9L96.5,183.4L95.5,184.2L96.2,186.4L95.1,187.3L94.0,186.0L94.7,187.6L94.0,186.3L92.3,187.8L94.0,188.1L94.4,189.9L91.8,187.5L92.0,189.3L90.7,188.0L89.8,188.8L92.4,190.3L89.5,190.4L90.0,192.2L87.2,193.8L88.2,195.4L86.4,194.5L85.1,196.8L86.7,197.5L83.9,197.5L84.0,200.7L82.7,201.7L85.9,200.4L82.5,202.9L85.7,201.4L85.8,202.4L81.6,203.4L80.1,205.2L79.1,205.3L80.1,204.0L77.5,206.8L80.4,206.7L77.2,208.1L77.3,210.0L83.9,206.5L80.2,210.7L81.7,214.4L83.6,214.4L94.6,207.4L96.2,204.7L95.0,202.9L90.2,205.9L98.2,200.1L99.5,197.2L100.5,197.3L98.6,199.5L101.7,200.2L99.1,201.0L96.4,204.6L99.1,204.0L100.2,201.8L99.1,204.6L101.2,206.4L94.5,208.6L90.7,212.6L89.9,212.1L90.5,213.2L94.1,211.1L91.7,214.0L93.5,215.2L92.2,216.5L84.6,215.6L82.8,217.5L84.9,218.6L84.0,219.5L82.6,218.5L79.6,219.3L81.9,215.8L79.9,213.8L79.5,210.2L76.7,211.4L75.0,214.3L74.5,212.7L71.6,214.6L72.6,215.7L73.8,215.5L73.3,214.4L74.0,215.5L76.2,214.7L72.0,216.2L72.6,217.9L75.8,217.1L70.5,220.2L71.8,217.8L70.0,215.2L68.4,217.4L67.9,216.2L65.5,216.7L65.8,218.4L67.5,218.5L63.0,220.1L64.0,222.8L68.8,222.6L63.6,223.5L63.9,225.6L59.4,224.1L59.7,226.2L59.2,224.4L58.2,224.7L59.2,227.7L62.2,227.7L60.3,228.0L60.4,229.0L63.3,227.6L61.6,229.0L64.0,228.5L61.1,229.9L64.2,233.3L60.9,231.0L61.9,232.8L59.3,232.0L60.0,229.2L57.6,227.3L57.6,225.2L55.7,226.1L58.1,230.6L57.8,233.0L62.0,235.7L61.6,237.4L57.1,233.2L56.2,229.2L51.4,231.1L52.8,229.1L48.8,231.0L47.1,228.0L43.5,229.1L41.6,230.7L42.5,232.8L44.9,232.4L45.2,233.5L42.7,233.3L42.0,235.9L51.7,234.0L46.9,235.5L46.6,236.8L56.1,234.4L56.8,236.9L54.6,235.3L48.4,237.7L48.7,239.9L47.0,238.5L47.8,240.3L51.8,240.2L48.5,242.2L46.4,239.2L44.0,238.5L43.3,241.5L43.1,238.7L42.2,239.0L43.1,238.0L40.8,238.1L40.7,239.7L39.4,237.9L37.1,238.6L36.5,240.4L36.3,238.7L34.7,240.4L34.7,239.0L32.2,239.9L32.0,241.3L36.1,241.0L34.6,241.8L37.6,242.2L31.6,243.4L33.3,244.4L38.9,242.6L40.9,247.5L46.2,249.1L41.1,248.5L39.6,252.9L42.6,253.4L38.4,253.9L40.6,251.1L40.8,248.1L40.0,244.6L37.7,243.5L35.3,244.7L35.3,246.0L33.4,245.4L34.3,250.4L35.8,250.8L34.6,250.7L34.1,253.2L32.5,245.7L27.4,248.6L28.9,250.9L26.6,250.0L30.9,254.5L27.2,254.9L28.1,253.6L26.6,252.4L24.7,256.0L26.0,250.6L23.0,251.3L23.5,253.7L20.7,250.5L19.4,252.6L21.9,254.1L19.8,255.7L18.5,251.5L15.6,250.7L15.5,253.3L19.2,255.6L18.1,255.2L17.1,257.5L16.1,256.7L16.2,258.0L15.7,256.5L15.4,259.0L19.1,257.8L25.1,258.4L22.7,259.1L23.5,260.1L31.8,260.9L35.4,258.9L37.1,259.6L36.6,260.7L33.9,259.8L32.1,261.6L27.1,260.4L28.1,262.7L26.1,260.5L24.4,263.3L25.7,260.3L21.1,261.2L23.1,260.3L18.8,258.4L13.8,262.4L16.1,262.3L14.4,263.0L15.3,263.8L12.3,263.4L11.8,266.5L17.5,266.1L11.8,267.9L17.9,267.7L14.1,267.5L16.3,268.4L13.7,269.6L17.6,271.4L20.9,269.9L22.4,271.1L14.5,270.6L10.7,272.3L13.2,272.1L11.2,273.4L12.3,273.8L11.6,275.1L19.7,273.6L10.2,276.1L10.3,277.9L14.2,278.9L11.4,278.4L11.0,279.3L13.7,280.2L12.5,279.9L12.7,281.1L14.4,280.3L15.1,282.1L20.7,279.6L21.1,278.2L21.0,279.6L22.4,279.6L24.4,278.0L24.0,280.0L26.5,278.9L27.0,280.4L29.6,280.8L31.2,278.1L30.5,276.4L32.6,276.1L34.4,272.4L31.6,278.3L36.8,279.7L39.5,276.8L39.2,278.5L35.9,280.9L40.1,278.9L41.2,279.7L42.2,279.0L40.7,275.8L42.1,274.4L41.4,273.0L42.4,273.5L45.8,270.2L41.5,275.7L42.8,278.5L46.6,277.5L41.8,279.9L42.4,281.2L40.0,280.0L37.2,281.2L38.7,286.2L37.8,287.8L38.2,285.8L36.9,284.4L33.7,287.4L36.8,284.1L36.6,282.2L31.9,279.2L28.4,283.8L28.5,282.1L26.9,283.0L27.0,281.3L22.9,280.4L20.4,282.1L20.5,280.5L18.2,281.3L18.4,282.4L16.5,282.2L15.6,284.3L13.3,282.2L10.1,282.4L9.7,284.6L13.4,284.4L10.9,285.1L10.3,287.5L10.7,285.3L9.1,285.3L9.9,288.8L12.5,289.4L15.9,286.5L15.6,287.7L16.7,287.7L13.6,287.9L11.9,290.4L13.8,294.2L12.4,291.6L7.7,289.4ZM5.4,304.1L5.9,306.1L6.6,305.3L7.1,307.1L8.0,306.6L6.6,299.3L7.0,304.2L5.4,304.1ZM5.5,318.4L8.7,319.6L6.6,315.4L7.1,317.1L5.5,318.4ZM4.0,334.2L4.2,335.8L5.6,336.0L6.4,333.7L5.9,328.4L4.0,334.2ZM8.3,315.1L8.9,318.1L10.4,319.0L11.7,317.9L11.7,314.6L9.4,312.6L8.3,315.1ZM11.9,296.9L14.1,300.0L16.7,298.8L17.9,292.9L16.2,292.7L13.4,296.1L13.9,297.3L11.9,296.9ZM10.2,312.3L11.4,313.6L11.8,312.6L12.0,314.9L13.9,314.7L15.0,309.9L10.2,312.3ZM21.4,249.7L22.2,250.9L24.3,250.4L25.5,248.1L22.2,247.9L21.5,249.2L22.9,250.1L21.4,249.7ZM25.1,249.1L29.4,246.3L28.3,244.3L26.2,244.8L25.1,249.1ZM47.6,228.7L49.2,230.0L51.9,228.6L52.0,225.1L50.4,227.9L49.7,226.5L47.6,228.7ZM54.4,216.8L56.8,219.2L59.6,217.8L58.6,215.1L54.4,216.8ZM59.7,220.8L60.7,223.6L63.7,223.1L62.3,220.3L61.4,222.4L61.3,220.7L59.7,220.8ZM61.4,209.2L67.8,208.9L68.4,205.9L65.1,208.5L61.4,209.2ZM61.0,214.8L62.0,216.3L63.9,216.2L72.5,212.6L70.1,212.0L69.6,209.9L65.0,211.2L66.4,212.6L63.0,212.8L61.0,214.8ZM95.1,176.7L97.8,175.1L98.9,177.1L100.8,175.1L98.8,173.4L95.1,176.7ZM97.1,183.0L99.3,183.9L98.2,184.5L98.9,186.2L101.5,187.0L102.0,185.7L99.8,185.1L99.5,183.2L98.0,182.1L97.1,183.0ZM107.1,155.2L108.9,155.9L110.2,152.6L108.4,152.7L107.1,155.2ZM113.9,143.9L118.2,141.6L117.0,140.8L117.4,138.1L113.9,143.9ZM114.7,147.4L116.5,147.3L115.9,148.3L121.0,143.3L117.0,144.2L114.7,147.4ZM121.4,93.1L123.9,91.9L123.9,88.9L124.4,90.0L125.6,89.3L125.4,87.3L124.2,87.7L125.3,85.5L121.4,93.1ZM125.4,87.3L125.9,88.5L126.2,86.9L126.4,88.6L127.8,87.7L128.5,84.5L127.2,83.9L127.3,86.5L126.2,85.8L125.4,87.3ZM128.5,86.2L130.5,84.9L131.0,86.4L132.7,83.3L135.4,82.7L135.6,80.8L133.2,80.4L134.5,80.7L134.1,78.9L131.6,80.5L132.7,81.8L131.0,79.9L129.7,80.7L129.2,81.7L130.6,82.1L128.8,82.9L128.9,84.5L129.8,84.1L128.5,86.2ZM133.8,113.9L135.7,116.4L136.7,111.0L133.8,113.9ZM136.3,83.7L141.1,82.0L141.5,78.6L142.5,80.8L146.3,75.3L143.4,75.8L143.5,77.6L142.2,78.4L142.9,76.5L138.6,77.6L139.3,79.7L137.7,79.1L136.3,83.7ZM138.2,69.5L139.8,71.8L141.4,69.2L142.4,70.1L142.7,68.6L142.7,70.1L145.8,67.4L144.9,69.8L142.4,70.7L144.9,72.5L148.8,69.4L147.2,67.5L148.5,64.7L147.1,65.6L147.9,63.1L146.4,62.7L147.6,61.8L145.8,61.9L146.4,60.3L144.7,60.7L146.1,65.9L145.0,64.7L145.0,66.4L143.6,64.8L144.4,66.8L143.4,67.9L143.2,66.5L141.6,67.7L140.9,65.4L141.0,67.9L140.0,66.0L138.2,69.5ZM140.6,73.0L142.3,74.7L144.6,73.3L141.5,72.2L140.6,73.0ZM144.4,79.9L146.5,79.8L150.4,74.4L148.0,78.8L151.5,79.8L153.6,74.5L153.5,77.9L154.9,77.1L155.7,73.0L160.0,72.8L160.7,65.2L159.6,65.7L157.2,62.9L158.2,65.3L156.5,64.5L155.5,65.7L157.7,68.7L155.5,67.7L155.7,70.6L154.7,69.8L152.8,71.4L152.2,73.7L154.8,66.8L152.4,68.0L154.2,63.5L153.6,61.6L150.8,62.0L150.2,64.7L151.2,65.9L149.3,65.7L149.3,67.5L151.8,69.3L149.2,68.2L150.6,71.3L146.7,72.6L146.4,73.7L148.3,74.6L146.8,74.6L148.7,75.5L146.9,75.5L144.4,79.9ZM151.4,61.2L155.2,56.7L155.7,52.0L150.2,57.9L148.8,63.6L149.5,64.3L150.3,62.8L149.9,60.6L151.4,61.2ZM155.6,77.0L159.6,76.2L158.7,73.1L157.2,73.4L156.1,76.0L157.4,76.1L155.6,77.0ZM157.1,61.9L159.4,64.0L161.1,63.6L160.5,61.5L157.6,60.9L157.1,61.9ZM162.4,59.1L166.2,58.3L164.9,59.5L166.1,60.3L169.0,55.1L170.6,56.6L174.4,55.3L172.9,54.2L173.9,53.5L172.9,51.8L175.0,50.6L174.7,48.5L173.5,48.9L174.6,47.0L173.5,46.1L172.2,47.9L172.6,44.5L171.8,45.8L170.2,44.0L170.8,47.2L168.8,43.9L170.4,47.7L167.9,45.7L167.5,48.0L166.1,46.7L169.0,48.6L167.1,48.9L168.2,50.6L166.3,49.0L163.0,50.1L166.1,50.8L163.4,51.8L164.9,53.4L166.0,52.6L165.7,54.3L163.5,54.1L163.4,55.2L166.4,55.1L162.6,57.3L162.4,59.1ZM163.1,68.3L166.5,67.3L165.1,64.4L163.1,68.3ZM165.7,63.2L167.0,66.4L169.6,64.2L168.3,62.8L166.6,63.1L167.8,64.6L165.7,63.2ZM173.9,44.8L176.0,46.2L181.3,44.9L180.8,42.8L183.5,39.8L183.1,37.8L180.2,36.1L180.8,41.4L179.7,38.2L178.4,40.0L176.8,38.7L176.8,40.7L179.6,41.4L175.4,40.9L176.3,43.2L177.6,43.1L176.5,44.4L174.3,43.3L173.9,44.8ZM180.1,34.6L184.1,38.7L186.5,37.6L189.2,32.8L188.4,32.1L187.9,33.2L187.0,31.3L186.1,32.9L184.4,30.2L182.9,30.9L183.4,32.6L181.2,32.1L181.4,34.5L180.1,34.6ZM187.0,37.2L190.0,36.8L190.8,32.8L187.0,37.2ZM187.0,26.0L189.6,31.0L193.3,30.0L190.3,26.9L189.7,28.3L188.2,24.8L187.0,26.0ZM195.6,30.4L197.0,31.4L197.2,30.0L197.6,31.9L199.8,31.3L199.4,26.7L196.9,26.5L195.6,30.4ZM208.7,14.8L209.9,16.5L212.3,15.8L211.4,19.6L212.5,17.7L213.0,19.2L214.1,17.9L215.1,19.0L215.7,17.2L217.2,18.4L218.4,18.0L217.8,16.7L219.4,16.9L219.9,13.2L221.0,13.7L222.6,10.5L220.6,8.5L220.9,11.3L218.6,9.9L219.5,11.8L218.1,14.2L217.8,12.4L215.4,11.8L217.0,14.4L216.0,15.7L214.1,12.6L214.0,13.8L212.4,13.2L213.0,15.3L211.0,13.9L211.5,15.0L208.7,14.8ZM213.6,23.3L216.0,25.4L220.2,25.8L217.5,21.8L217.1,23.4L216.3,21.8L216.5,22.9L215.3,22.1L214.8,23.7L213.6,23.3ZM217.7,21.3L219.9,23.4L220.6,21.4L220.9,24.9L223.0,24.3L222.5,23.2L225.3,20.5L223.8,15.5L222.0,15.5L223.9,17.7L221.2,17.4L221.3,19.8L220.3,17.4L220.7,19.2L219.2,18.8L218.1,20.2L219.1,21.5L217.7,21.3ZM224.3,15.9L227.4,18.6L229.2,15.9L227.5,13.1L225.6,13.3L225.6,11.9L224.4,11.9L224.3,15.9ZM237.5,3.4L240.2,3.9L239.1,5.0L240.9,6.7L246.4,3.9L243.6,4.6L242.8,2.8L244.4,1.7L241.8,1.6L241.8,0.0L239.6,0.5L241.7,2.9L239.0,1.6L237.5,3.4ZM286.6,39.5L290.0,37.8L288.3,38.0L288.7,36.3L286.9,35.2L286.6,39.5Z" fill="#D5DBE1"></path><circle cx="11.0" cy="342.4" r="15" fill="none" stroke="#E31119" stroke-width="3"></circle><circle class="om-ovr" cx="11.0" cy="342.4" r="7" fill="#E31119"></circle><circle cx="11.0" cy="342.4" r="7" fill="#E31119"></circle></svg><span>{{t.mapInset}}</span></div>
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
</section>

<section class="dk" style="background:#0E0E0E;padding:10px 0">
<div class="wide" style="display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,460px),1fr));gap:10px">
<div style="position:relative;border-radius:6px;overflow:hidden;min-height:520px;display:flex;align-items:flex-end;justify-content:flex-start;text-align:left;background:#000"><img src="${B('h_cta2')}" alt="{{t.altCta}}" style="position:absolute;inset:0;width:100%;height:100%;object-fit:cover;object-position:center 35%"><span aria-hidden="true" style="position:absolute;inset:0;background:linear-gradient(to top,rgba(0,0,0,0.88) 0%,rgba(0,0,0,0.55) 38%,rgba(0,0,0,0) 72%)"></span><div style="position:relative;display:flex;flex-direction:column;align-items:flex-start;gap:14px;padding:clamp(24px,3vw,40px);max-width:480px"><span class="pill pill-dk" style="align-self:flex-start"><i></i>{{t.ctaEb}}</span><h2 style="font-size:clamp(30px,3.2vw,44px);line-height:1.05;color:#fff">{{t.ctaH}}</h2><p style="margin:0;font-size:16px;line-height:1.6;color:#E6E6E6">{{t.ctaP}}</p><a class="btn btn-red" href="Bestill.dc.html">{{t.ctaB1}}${I.arrow}</a></div></div>
<div style="position:relative;border-radius:6px;overflow:hidden;min-height:520px;display:flex;align-items:flex-end;justify-content:flex-start;text-align:left;background:#000"><img src="${B('h_par2')}" alt="{{t.altPar}}" style="position:absolute;inset:0;width:100%;height:100%;object-fit:cover;object-position:85% 35%"><span aria-hidden="true" style="position:absolute;inset:0;background:linear-gradient(to top,rgba(0,0,0,0.88) 0%,rgba(0,0,0,0.55) 38%,rgba(0,0,0,0) 72%)"></span><div style="position:relative;display:flex;flex-direction:column;align-items:flex-start;gap:14px;padding:clamp(24px,3vw,40px);max-width:480px"><span class="pill pill-dk" style="align-self:flex-start"><i></i>{{t.parEb2}}</span><h2 style="font-size:clamp(30px,3.2vw,44px);line-height:1.05;color:#fff">{{t.parH}}</h2><p style="margin:0;font-size:16px;line-height:1.6;color:#E6E6E6">{{t.parP2}}</p><a class="btn btn-red" href="Foreldre.dc.html">{{t.parCta}}${I.arrow}</a></div></div>
</div>
</section>


${faqBlock('{{t.faqEb}}', '{{t.faqH}}').replace('background:#fff', 'background:#F6F6F6')}
`;

const ex = `const why=(t.why||[]).map(w=>Object.assign({},w,{is_play:w.ic==='play',is_tag:w.ic==='tag',is_user:w.ic==='user',is_mobile:w.ic==='mobile',is_globe:w.ic==='globe',is_shield:w.ic==='shield'}));
const stats=(t.stats||[]).map((x,i)=>Object.assign({},x,{a:i===0,b:i===1,c:i===2,d:i===3}));
const pr=(t.pr||[]).map(p=>Object.assign({},p,{bd:p.hot?'#E31119':'#EDEDED',bw:p.hot?'1.5px':'1px'}));
${FAQ_JS}
const vidPaused=!!s.vp;
const vidToggle=()=>{const v=document.getElementById('skagenHeroVid');if(!v)return;if(v.paused){const p=v.play();if(p&&p.catch)p.catch(()=>{});this.setState({vp:false});}else{v.pause();this.setState({vp:true});}};
const vidCls='vbtn'+((vidPaused||s.vh)?' on':'');
const vidMove=()=>{if(!s.vh)this.setState({vh:true});clearTimeout(this._vt);this._vt=setTimeout(()=>this.setState({vh:false}),2000);};
const vidLeave=()=>{clearTimeout(this._vt);if(s.vh)this.setState({vh:false});};
const vidLabel=vidPaused?(lang==='en'?'Play video':'Spill av video'):(lang==='en'?'Pause video':'Pause video');
const RIMG=['${B('r_teen1')}','${B('r_mc')}','${B('r_teen2')}'];
const RALT=lang==='en'?['Smiling teenage girl in the passenger seat of a car','Smiling motorcyclist wearing a helmet','Smiling teenage boy driving a car']:['Smilende tenåringsjente i passasjersetet i en bil','Smilende motorsyklist med hjelm','Smilende tenåringsgutt som kjører bil'];
const rN=(t.rev||[]).length||1;const ri=(((s.ri||0)%rN)+rN)%rN;
const rev=(t.rev||[]).map((r,i)=>Object.assign({},r,{img:RIMG[i%RIMG.length],alt:RALT[i%RALT.length],cls:i===ri?'rs on':'rs',icls:i===ri?'ri on':'ri',hid:i===ri?false:'true',dot:i===ri?'rdot on':'rdot',cur:i===ri?'true':false,lbl:(lang==='en'?'Show review ':'Vis anmeldelse ')+(i+1),go:()=>{this._rl=Date.now();this.setState({ri:i});}}));
const revPrev=()=>{this._rl=Date.now();this.setState({ri:ri-1+rN});};
const revNext=()=>{this._rl=Date.now();this.setState({ri:ri+1});};
const revHold=()=>{this._rp=true;};const revGo=()=>{this._rp=false;};
const revPrevL=lang==='en'?'Previous review':'Forrige anmeldelse';const revNextL=lang==='en'?'Next review':'Neste anmeldelse';
const off=s.off||'stv';const selStv=()=>this.setState({off:'stv'});const selSns=()=>this.setState({off:'sns'});const kk=(f)=>(e)=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();f();}};const offIsStv=off==='stv',offIsSns=off==='sns';const offStvCls='om-reg'+(offIsStv?' on':''),offSnsCls='om-reg'+(offIsSns?' on':''),pinStvCls='om-pin'+(offIsStv?' on':''),pinSnsCls='om-pin'+(offIsSns?' on':''),cardStvCls='om-card'+(offIsStv?' on':''),cardSnsCls='om-card'+(offIsSns?' on':''),keyStv=kk(selStv),keySns=kk(selSns),offPS=offIsStv?'true':'false',offPN=offIsSns?'true':'false';const gmHref='https://www.google.com/maps/search/?api=1&query='+(offIsStv?'Skagen+Trafikkskole+Kannikgata+22+4008+Stavanger':'Skagen+Trafikkskole+J%C3%A6rveien+15+4319+Sandnes');const gmAria=t.mapOpen+': '+(offIsStv?'Stavanger':'Sandnes');const ex={gmHref,gmAria,offPS,offPN,selStv,selSns,keyStv,keySns,offIsStv,offIsSns,offStvCls,offSnsCls,pinStvCls,pinSnsCls,cardStvCls,cardSnsCls,rev,revPrev,revNext,revHold,revGo,revPrevL,revNextL,why,stats,pr,faq,isNo:lang==='no',isEn:lang==='en',vidPaused,vidPlaying:!vidPaused,vidToggle,vidLabel,vidCls,vidMove,vidLeave};`;
const mount = String.raw`if(!window.__tp){window.__tp=1;const rmT=!!(window.matchMedia&&window.matchMedia('(prefers-reduced-motion: reduce)').matches);if(!rmT){let tk=false;const tp=()=>{tk=false;const ps=[...document.querySelectorAll('.tp-panel')];const vh=window.innerHeight;ps.forEach((p,i)=>{const n=ps[i+1];const inr=p.querySelector('.tp-in'),dm=p.querySelector('.tp-dim');if(!inr)return;let k=0;if(n&&getComputedStyle(p).position==='sticky'){const r=n.getBoundingClientRect();k=Math.min(1,Math.max(0,1-r.top/vh));}inr.style.transform=k?'scale('+(1-0.06*k).toFixed(4)+')':'';inr.style.borderRadius=k?(28*Math.min(1,k*3)).toFixed(1)+'px':'';if(dm)dm.style.opacity=(0.55*k).toFixed(3);});};window.addEventListener('scroll',()=>{if(!tk){tk=true;requestAnimationFrame(tp);}},{passive:true});window.addEventListener('resize',tp);tp();}}if(!this._rt){this._rt=setInterval(()=>{if(this._rp||document.hidden)return;if(this._rl&&Date.now()-this._rl<6500)return;this.setState({ri:((this.state&&this.state.ri)||0)+1});},6000);}
const boot=()=>{const box=document.getElementById('skVBox');if(!box){this._vn=(this._vn||0)+1;if(this._vn<50)setTimeout(boot,100);return;}
if(this._vbox===box)return;this._vbox=box;
const rm=!!(window.matchMedia&&window.matchMedia('(prefers-reduced-motion: reduce)').matches);
const set=(p)=>{box.setAttribute('data-j','');p=rm?1:Math.max(0,Math.min(1,p));box.style.setProperty('--p',p.toFixed(3));if(p>0.62){box.setAttribute('data-x','');}else box.removeAttribute('data-x');};
const count=()=>{const els=[].slice.call(box.querySelectorAll('.vn'));els.forEach((el)=>{const txt=el.getAttribute('data-n')||el.textContent.trim();el.setAttribute('data-n',txt);if(rm){el.textContent=txt;return;}const m=txt.match(/^([\d\s.,\u00a0]+)(.*)$/);if(!m)return;const sep=(m[1].match(/[\s.,\u00a0]/)||[''])[0];const to=parseInt(m[1].replace(/\D/g,''),10);if(!(to>0))return;const from=(to>1900&&to<2100)?to-40:0;const fmt=(v)=>String(v).replace(/\B(?=(\d{3})+(?!\d))/g,sep)+m[2];const t0=performance.now(),d=1800;const step=(now)=>{const k=Math.min(1,(now-t0)/d),e=1-Math.pow(1-k,3);el.textContent=fmt(Math.round(from+(to-from)*e));if(k<1)requestAnimationFrame(step);else el.textContent=txt;};el.textContent=fmt(from);requestAnimationFrame(step);});};
const row=box.querySelector('.vst');let shown=false;
if(row&&window.IntersectionObserver){const cio=new IntersectionObserver((es)=>{const e=es[es.length-1];if(e.intersectionRatio>=0.6&&!shown){shown=true;setTimeout(count,250);}else if(e.intersectionRatio===0){shown=false;}},{threshold:[0,0.6,1]});cio.observe(row);this._cio=cio;}
const fromVis=(vb,H)=>set((vb-H*0.25)/(H*0.6));
const th=[];for(let i=0;i<=100;i++)th.push(i/100);
if(window.IntersectionObserver){const vio=new IntersectionObserver((es)=>{const e=es[es.length-1];const b=e.boundingClientRect,r=e.intersectionRect;if(!e.isIntersecting){set(b.top>0?0:1);return;}fromVis(r.bottom-b.top,b.height);},{threshold:th});vio.observe(box);this._vio=vio;}
const sc=document.scrollingElement||document.documentElement;
if(sc.scrollHeight>window.innerHeight+80){const onS=()=>{const b=box.getBoundingClientRect();fromVis(Math.min(window.innerHeight,b.bottom)-b.top,b.height);};window.addEventListener('scroll',onS,{passive:true});onS();}};
setTimeout(boot,0);`;
module.exports = page({ title: 'Skagen Trafikkskole: forside', active: 'home', body, no, en, ex, mount, h: 6900 });
