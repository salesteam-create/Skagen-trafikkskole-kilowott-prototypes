const { B, I, gBadge, gBadgeSm, stars, pill, head, faqBlock, FAQ_JS, page } = require('./lib');

const no = {
  eyebrow: 'Stavanger og Sandnes · siden 1998',
  h1a: 'Trafikkskole i Stavanger og Sandnes', h1b: 'siden 1998',
  lead: 'Vi hjelper deg trygt fram til førerkortet, fra første kjøretime til førerprøven. Manuell eller automat, på norsk eller engelsk.',
  cta1: 'Bestill første kjøretime', cta2: 'Se priser', giftChip: 'Julegavetips: kjøp gavekort', gcEb: 'Julegavetips', gcH: 'Gi bort et gavekort', gcP: 'Gi bort kjøretimer, kurs eller et valgfritt beløp. Vi sender gavekortet digitalt, eller du kan hente det hos oss.', gcBtn: 'Bestill gavekort', gcMore: 'Les mer', gcCard: 'Gavekort', gcAmt: 'Du velger beløpet',
  rating: '4,2 av 5 på Google', ratingSub: '44 anmeldelser',
  altHero: 'Kort film fra luften: boligområde ved fjorden og en bro over vannet i skumringen',
  chip1: 'Manuell og automat', chip2: 'To avdelinger', chip3: 'Undervisning på engelsk',
  stats: [{ n: '10 355', l: 'Elever i klasse B siden 1998' }, { n: '5 967', l: 'Elever på trafikalt grunnkurs' }, { n: '977', l: 'Elever på BE og B96' }, { n: '110 %', l: 'Service, alltid' }],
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
  cta1: 'Book your first lesson', cta2: 'See prices', giftChip: 'Christmas gift idea: buy a gift card', gcEb: 'Christmas gift idea', gcH: 'Give a gift card', gcP: 'Give driving lessons, a course or any amount. We send the gift card digitally, or you can pick it up from us.', gcBtn: 'Order a gift card', gcMore: 'Read more', gcCard: 'Gift card', gcAmt: 'You choose the amount',
  rating: '4.2 out of 5 on Google', ratingSub: '44 reviews',
  altHero: 'Short aerial film: a neighbourhood by the fjord and a bridge over the water at dusk',
  chip1: 'Manual and automatic', chip2: 'Two offices', chip3: 'Lessons in English',
  stats: [{ n: '10,355', l: 'Class B students since 1998' }, { n: '5,967', l: 'Students on the basic traffic course' }, { n: '977', l: 'Students on BE and B96' }, { n: '110%', l: 'Service, always' }],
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
<section class="hh" style="position:relative;background:#fff;padding:clamp(48px,7vw,96px) 0 clamp(32px,4vw,56px)">
<style>.xm{position:absolute;left:0;right:0;top:0;bottom:0;pointer-events:none;z-index:0;overflow:hidden}.xm .xs{position:absolute;right:calc(50% + 330px);bottom:4px;height:clamp(140px,13vw,190px);width:auto;transform:scaleX(-1)}.xm .xw{position:absolute;left:0;right:0;bottom:0;height:0}.xm .xt{position:absolute;right:0;bottom:0;height:clamp(220px,20vw,300px);width:auto}@media (max-width:1023px){.hh{padding-bottom:calc(clamp(86px,15.3vw,145px) + 10px)!important}.xm .xt{height:clamp(86px,15.3vw,145px);right:4px}.xm .xs{height:clamp(66px,16vw,110px);right:calc(50% + 22px);bottom:2px}}</style><div class="xm" aria-hidden="true"><img class="xs" src="${B('sleigh')}" alt=""><div class="wrap xw"><img class="xt" src="${B('xmas')}" alt=""></div></div>
<div class="wrap" style="position:relative;z-index:1;display:flex;flex-direction:column;align-items:center;text-align:center;gap:clamp(20px,2.4vw,28px)">
<a href="#gavekort" style="display:inline-flex;align-items:center;gap:10px;min-height:40px;padding:0 8px 0 16px;border-radius:999px;background:#FFF1F1;color:#000;text-decoration:none;font-size:15px;font-weight:500"><span style="width:7px;height:7px;border-radius:50%;background:#E31119"></span>{{t.giftChip}}<span style="display:inline-flex;align-items:center;justify-content:center;width:30px;height:30px;border-radius:50%;background:#E31119;color:#fff"><svg class="gbx" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" style="overflow:visible"><rect x="4.5" y="11" width="15" height="10" rx="1.5"></rect><path d="M12 11v10"></path><g class="gbl"><rect x="3" y="7" width="18" height="4" rx="1"></rect><path d="M12 7v4"></path><path d="M12 7C10.5 3.5 6.5 4 8 6.3 8.8 7.3 12 7 12 7Z"></path><path d="M12 7C13.5 3.5 17.5 4 16 6.3 15.2 7.3 12 7 12 7Z"></path></g></svg></span><style>.gbx{transform-origin:50% 100%;animation:gbJ 2s cubic-bezier(.3,.7,.4,1) infinite}.gbl{transform-box:fill-box;transform-origin:0% 100%;animation:gbL 2s ease-in-out infinite}@keyframes gbJ{0%,100%{transform:none}8%{transform:rotate(-8deg)}16%{transform:rotate(8deg)}24%{transform:rotate(-6deg)}32%{transform:rotate(0)}44%{transform:scale(1.12,.86)}56%{transform:translateY(-3px) scale(.95,1.06)}68%{transform:translateY(0) scale(1.08,.92)}76%{transform:none}}@keyframes gbL{0%,40%,100%{transform:none}10%,22%{transform:translateY(-1.5px) rotate(-6deg)}16%,28%{transform:none}54%{transform:translateY(-2.5px) rotate(-14deg)}64%{transform:translateY(-1.5px) rotate(-8deg)}74%{transform:none}}@media (prefers-reduced-motion:reduce){.gbx,.gbl{animation:none}}</style></a>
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

<section id="gavekort" style="${sec};padding-top:0;scroll-margin-top:96px"><div class="wrap">
<style>.gc{display:grid;grid-template-columns:minmax(0,1.1fr) minmax(0,1fr);align-items:center;gap:clamp(24px,4vw,56px);border-radius:24px;background:#E31119;color:#fff;padding:clamp(28px,5vw,64px);overflow:hidden}.gc-art{position:relative;height:300px}@media (max-width:900px){.gc{grid-template-columns:1fr}.gc-art{height:230px}}</style>
<div class="gc">
<div style="display:flex;flex-direction:column;gap:16px;align-items:flex-start">
<span style="padding:6px 12px;border-radius:999px;background:rgba(255,255,255,0.16);font-size:14px;font-weight:600;color:#fff">{{t.gcEb}}</span>
<h2 style="font-size:clamp(32px,4.2vw,56px);line-height:1.04;letter-spacing:-0.03em;color:#fff;margin:0">{{t.gcH}}</h2>
<p style="margin:0;font-size:17px;line-height:1.6;color:#FFE3E4;max-width:460px">{{t.gcP}}</p>
<div class="bars" style="margin-top:6px"><a class="btn" href="Kontakt.dc.html" style="background:#fff;color:#000;flex:0 1 auto">{{t.gcBtn}}${I.arrow}</a><a class="btn" href="Om.dc.html#gavekort" style="background:rgba(0,0,0,0.18);color:#fff;flex:0 1 auto">{{t.gcMore}}</a></div>
</div>
<div class="gc-art" aria-hidden="true">
<div style="position:absolute;right:4%;top:6%;width:min(340px,78%);aspect-ratio:1.586;border-radius:18px;transform:rotate(8deg);background:#0E0E0E;box-shadow:0 24px 50px rgba(0,0,0,0.25)"></div>
<div style="position:absolute;left:6%;bottom:6%;width:min(340px,78%);aspect-ratio:1.586;border-radius:18px;transform:rotate(-6deg);background:#fff;color:#000;box-shadow:0 28px 60px rgba(0,0,0,0.3);padding:22px;box-sizing:border-box;display:flex;flex-direction:column;justify-content:space-between">
<div style="display:flex;justify-content:space-between;align-items:center"><span style="font-size:13px;font-weight:700;letter-spacing:0.02em"><span style="color:#E31119">SKAGEN</span>TRAFIKKSKOLE</span><span style="width:10px;height:10px;border-radius:50%;background:#E31119"></span></div>
<div><div style="font-family:Google Sans Flex,system-ui,sans-serif;font-size:clamp(24px,2.6vw,32px);font-weight:500;letter-spacing:-0.02em">{{t.gcCard}}</div><div style="font-size:13px;color:#6B6B6B;margin-top:4px">{{t.gcAmt}}</div></div>
</div>
</div>
</div>
</div></section>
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
<svg class="om-det" viewBox="0 0 800 750.8" role="group" aria-label="{{t.mapLabel}}">
<path class="om-ctx" d="M263.9,780.8L680.4,780.8L505.3,780.8L541.2,780.8L534.6,771.3L538.8,765.6L533.3,763.8L527.1,750.8L523.5,751.9L521.4,744.7L525.3,740.6L512.8,732.0L496.6,715.5L485.0,718.3L482.6,715.2L479.2,717.3L459.8,721.9L461.2,693.8L451.7,691.9L447.3,689.1L442.2,681.6L434.5,685.7L427.6,686.9L422.7,689.8L424.9,713.1L404.2,726.6L396.9,728.2L390.3,733.0L384.6,740.4L371.9,743.4L363.2,748.1L358.6,757.4L356.3,769.1L349.5,780.8L263.9,780.8ZM445.5,538.2L445.1,521.3L448.9,513.9L453.0,510.4L454.0,505.7L460.2,502.7L457.6,493.7L462.6,488.1L468.4,484.0L468.8,481.2L463.8,476.2L471.6,472.9L474.8,462.5L473.6,459.6L474.6,450.2L470.1,442.0L470.0,435.9L473.3,434.1L474.3,428.1L471.3,426.3L472.3,420.2L478.7,412.7L475.3,411.7L472.8,407.3L477.2,403.9L478.4,399.2L473.8,392.2L477.0,379.0L479.8,355.7L486.6,355.3L488.1,351.0L492.0,349.6L492.7,342.8L486.9,339.0L486.6,336.0L490.4,331.7L488.0,327.0L492.6,325.7L502.6,333.6L505.0,337.8L504.5,346.2L510.0,350.6L518.2,353.1L527.3,360.1L537.0,361.7L544.7,360.1L550.1,356.7L552.0,352.8L560.3,348.2L558.3,339.8L562.7,339.1L568.7,344.5L571.7,350.6L574.9,351.2L572.3,335.7L574.7,332.7L573.7,322.7L578.1,321.3L579.9,317.6L576.6,313.1L570.8,309.7L567.1,301.1L573.0,289.7L579.4,281.5L582.6,282.7L595.8,296.2L589.2,287.2L592.4,285.5L589.8,278.6L592.7,274.1L589.2,264.5L591.7,262.7L594.2,265.6L596.2,260.9L599.8,258.3L607.2,257.0L617.9,259.2L629.5,259.9L624.3,253.8L627.1,253.9L632.3,259.4L628.7,251.8L631.8,251.2L639.4,263.1L637.7,268.1L641.7,272.3L645.3,278.9L654.3,284.1L655.5,286.9L661.6,289.6L665.2,294.7L668.3,293.4L665.2,287.4L669.1,288.7L672.4,293.5L677.1,296.8L678.0,303.7L684.1,303.8L692.6,300.0L690.3,297.3L682.8,297.4L685.4,291.4L681.5,288.7L683.3,285.4L690.6,286.2L695.3,291.8L703.8,293.6L710.8,297.4L720.7,308.2L724.8,310.0L726.3,317.4L726.3,329.0L732.3,335.0L738.7,327.4L741.6,326.8L745.3,331.2L750.5,346.7L749.2,351.3L751.7,354.4L744.6,365.0L741.0,360.0L734.9,362.1L727.4,382.2L730.5,388.1L729.4,393.5L732.9,395.8L738.5,408.0L728.3,411.4L727.4,417.1L732.3,420.5L738.7,422.4L744.2,418.8L747.3,422.7L753.7,426.7L758.8,431.8L771.4,436.7L777.7,433.6L779.2,424.9L786.0,420.6L790.8,420.9L800.5,432.4L801.3,435.9L810.6,435.5L822.2,441.6L828.1,446.9L830.0,447.2L830.0,438.3L830.0,559.6L830.0,546.5L830.0,550.9L821.2,557.7L812.4,561.1L799.8,572.7L793.4,582.4L774.0,601.7L769.1,604.7L769.1,610.3L763.7,618.5L761.4,629.7L757.8,632.0L760.3,638.2L759.7,644.0L761.7,652.0L754.3,657.9L753.0,661.7L748.9,660.5L747.9,650.3L743.1,643.8L740.7,644.0L739.8,639.0L736.2,634.1L726.4,636.1L724.3,640.0L717.5,641.3L710.0,647.7L708.0,652.0L700.4,657.9L694.9,672.7L686.1,677.0L663.2,680.2L654.6,682.6L642.9,682.9L623.2,690.2L608.8,705.2L606.1,705.6L600.5,710.8L582.5,718.3L562.6,733.1L554.0,732.9L533.0,746.1L512.8,732.0L496.6,715.5L485.0,718.3L482.6,715.2L479.2,717.3L459.8,721.9L461.2,693.8L451.7,691.9L447.3,689.1L442.2,681.6L434.5,685.7L427.6,686.9L420.3,690.4L412.1,686.3L403.9,677.5L394.7,678.1L386.9,681.7L378.3,689.9L375.0,689.9L371.0,686.0L370.9,677.4L364.8,677.3L361.1,679.7L354.9,674.2L343.6,670.4L340.7,672.5L331.9,672.8L326.4,655.2L306.5,653.8L298.7,646.7L290.5,624.6L268.6,620.6L264.2,623.7L252.9,613.7L256.9,607.6L260.6,591.2L277.8,576.4L279.1,569.1L284.6,560.4L287.2,562.7L292.6,557.0L298.0,555.2L310.3,547.4L315.6,538.5L335.1,528.4L332.7,509.0L333.3,489.0L335.8,487.2L347.1,491.3L352.2,486.7L357.1,474.0L359.1,461.6L367.6,460.3L368.0,441.3L406.4,456.9L409.1,454.5L438.3,466.6L435.9,484.6L434.1,486.3L437.1,473.9L398.3,462.3L392.8,500.6L379.9,535.9L379.9,549.7L378.1,565.1L365.3,589.6L364.7,623.4L380.5,651.0L388.2,658.7L408.0,608.0L420.3,580.4L434.0,555.3L432.5,552.8L437.1,551.6L437.7,548.6L440.1,546.7L440.1,540.9L445.5,538.2ZM429.9,500.5L434.1,502.8L434.1,508.1L428.8,500.6L429.4,499.2L429.9,500.5ZM515.0,288.9L521.2,279.7L526.6,278.4L530.4,280.1L531.0,274.0L529.3,270.1L533.6,266.2L535.8,267.8L544.2,268.8L555.4,272.7L552.5,282.0L554.7,290.0L559.1,291.2L560.0,298.6L558.4,309.0L559.3,313.0L554.8,318.4L554.1,323.6L547.7,328.8L540.9,330.1L522.0,311.1L520.2,307.5L523.2,305.3L523.2,297.1L519.6,298.1L510.8,290.2L515.0,288.9ZM524.8,272.3L523.2,275.6L520.7,271.3L524.8,272.3ZM558.6,280.4L554.8,282.9L554.5,279.7L558.6,280.4ZM559.1,262.7L563.3,261.8L564.9,268.2L570.7,280.3L563.8,289.3L554.7,267.5L559.1,262.7ZM579.7,233.3L583.5,236.0L579.2,238.2L576.1,233.7L579.7,233.3ZM585.9,241.4L583.4,245.3L581.1,242.9L585.9,241.4ZM599.1,247.6L604.3,251.5L599.5,252.3L597.4,249.4L599.1,247.6ZM613.3,240.7L615.3,244.4L619.0,245.2L620.4,250.6L608.8,246.6L613.3,240.7ZM755.7,355.4L758.9,361.1L769.9,367.5L771.8,362.7L776.2,361.3L785.4,369.4L785.3,373.6L792.3,376.4L798.6,376.9L801.8,381.9L809.0,399.8L806.9,408.2L808.9,413.7L806.4,415.9L800.1,412.8L796.0,413.0L798.5,409.2L792.3,404.7L789.6,407.0L785.1,403.4L781.2,404.6L771.8,402.2L769.2,396.3L768.4,380.5L773.9,381.7L771.4,376.7L766.6,378.3L763.8,382.3L758.5,381.6L756.5,371.5L752.2,368.4L750.6,363.5L755.7,355.4ZM761.3,383.0L764.5,387.7L765.0,392.2L762.4,392.6L759.4,383.8L761.3,383.0ZM764.4,342.0L768.3,349.8L767.2,354.1L760.7,346.1L762.9,343.9L760.4,341.2L764.4,342.0ZM830.0,434.7L830.0,439.1L828.2,437.7L827.0,433.0L830.0,434.7ZM13.3,303.9L16.8,306.2L20.5,302.9L24.5,302.9L30.0,295.7L33.2,298.0L33.9,294.7L29.1,292.6L19.0,297.1L13.3,303.9ZM13.7,330.3L18.7,337.4L16.2,330.2L13.7,330.3ZM13.8,482.5L19.1,484.8L22.6,477.6L17.6,478.7L13.8,482.5ZM14.8,474.9L16.0,478.3L24.0,474.6L30.5,459.9L22.2,455.4L24.3,458.2L21.4,464.4L19.9,463.0L16.6,473.1L14.8,474.9ZM29.9,455.2L33.7,452.6L31.7,449.6L29.9,455.2ZM32.6,315.1L33.0,317.5L39.5,317.2L32.6,315.1ZM33.2,447.5L35.8,452.8L41.7,449.9L38.8,445.3L33.2,447.5ZM34.1,302.7L38.8,300.1L38.5,296.4L34.1,302.7ZM38.6,302.8L40.9,303.2L44.0,297.2L44.2,291.5L38.6,302.8ZM46.1,309.1L48.4,310.8L53.7,307.0L53.3,304.5L57.5,295.1L51.5,293.1L48.3,299.4L49.6,303.0L46.1,309.1ZM58.6,282.6L62.9,282.6L60.1,278.5L58.6,282.6ZM66.3,287.6L69.1,290.3L70.4,285.2L68.7,283.3L66.3,287.6ZM73.9,271.9L75.8,274.0L78.4,268.0L73.9,271.9ZM77.0,314.3L84.0,317.8L83.3,310.4L77.0,314.3ZM83.6,322.8L84.7,326.5L86.9,322.1L83.6,322.8ZM84.7,329.0L85.8,332.0L88.3,323.0L84.7,329.0ZM97.5,378.0L98.1,381.8L103.1,386.6L107.9,395.8L108.0,399.2L117.6,402.8L120.5,400.0L123.2,402.5L129.5,396.1L135.9,391.8L134.8,388.3L138.4,386.6L137.0,383.0L138.3,378.4L136.8,367.3L131.9,370.9L126.7,369.1L125.5,364.0L114.9,362.8L115.6,374.9L117.7,373.6L117.6,383.7L121.6,382.1L128.2,385.5L118.7,386.3L110.1,383.3L101.6,383.2L97.5,378.0ZM108.4,280.3L108.7,284.4L113.9,281.4L115.3,275.7L108.4,280.3ZM174.0,603.8L203.4,621.0L208.6,631.9L223.3,649.2L224.0,645.7L235.6,652.7L236.6,642.5L245.9,622.0L256.9,607.6L260.6,591.2L277.8,576.4L279.1,569.1L284.6,560.4L287.2,562.7L292.6,557.0L298.0,555.2L310.3,547.4L315.6,538.5L335.1,528.4L332.7,509.0L333.3,489.0L335.8,487.2L347.1,491.3L352.2,486.7L357.1,474.0L359.1,461.6L367.6,460.3L368.7,413.4L364.5,407.1L349.7,391.4L349.4,389.7L377.3,340.0L366.0,340.6L358.7,329.7L349.3,341.4L354.8,347.7L352.6,351.5L354.8,354.4L339.4,361.3L341.6,366.0L337.0,371.2L330.1,375.8L325.8,376.8L323.4,381.1L327.9,386.0L335.0,388.7L335.9,392.7L327.0,393.4L317.8,389.7L317.4,391.9L322.5,395.8L322.9,401.7L317.6,398.0L312.7,398.1L306.8,408.2L302.2,406.8L295.7,412.5L297.8,429.7L299.6,434.1L294.5,435.0L288.7,432.9L288.2,438.4L285.2,439.4L283.2,424.1L273.1,416.7L274.9,412.0L270.5,411.1L266.1,415.0L260.3,412.6L261.4,407.0L268.2,400.3L272.9,389.6L274.7,360.1L273.2,354.4L273.7,344.7L268.0,347.1L262.4,339.6L263.0,333.0L271.0,337.0L272.1,340.2L277.1,336.6L275.5,331.8L277.2,327.6L268.0,320.6L262.0,318.7L252.4,309.2L251.7,305.4L247.3,302.3L252.5,289.9L251.3,279.7L245.0,278.3L236.4,272.9L232.0,272.9L223.8,267.7L217.7,266.2L214.2,268.1L213.1,275.3L208.7,274.3L204.7,286.2L206.1,290.1L202.0,290.6L199.9,296.2L200.8,302.8L197.5,307.4L197.7,314.5L191.8,317.6L193.5,327.1L195.2,327.4L199.7,334.8L202.3,342.9L210.3,347.0L210.0,349.4L217.9,355.2L217.5,350.5L204.8,341.5L210.9,338.4L215.2,338.3L213.0,344.3L223.5,354.1L232.4,353.8L236.7,351.4L238.1,345.9L243.7,347.5L249.1,357.2L246.4,358.4L247.1,363.2L239.3,364.8L238.3,368.0L233.4,364.3L236.2,369.5L226.7,373.7L218.6,372.5L208.2,366.3L203.2,360.9L204.3,365.5L207.8,367.5L208.8,373.0L211.4,375.3L210.1,382.0L215.6,381.2L225.5,396.2L223.8,398.9L219.6,398.3L218.8,395.2L211.1,396.5L212.8,400.3L206.1,405.9L208.4,411.6L211.2,412.6L210.3,417.3L212.1,426.0L210.6,428.8L213.5,432.8L217.6,432.2L223.4,437.5L220.1,441.3L227.5,444.6L228.7,447.4L232.6,445.0L238.3,449.2L243.3,467.5L242.0,480.1L237.3,487.1L234.8,485.6L228.7,488.5L221.9,486.5L214.2,491.5L204.6,490.4L200.0,495.3L201.2,502.3L195.4,506.5L190.0,503.7L191.7,508.9L188.6,511.1L180.7,510.3L177.8,513.1L178.7,517.4L184.6,517.5L183.5,523.8L187.0,525.6L180.6,529.7L174.1,527.6L168.5,538.9L168.2,542.9L171.1,543.9L169.1,547.1L169.2,553.0L174.1,554.7L174.1,557.3L179.4,558.0L180.7,562.1L188.4,564.6L189.2,571.6L183.7,593.8L174.0,603.8ZM168.9,444.3L171.6,448.5L175.6,444.8L168.9,444.3ZM178.8,367.5L179.9,373.2L184.2,377.9L186.5,374.5L182.6,366.1L178.8,367.5ZM193.3,363.2L195.2,366.8L199.4,366.4L200.0,362.9L193.3,363.2ZM201.6,376.3L201.9,379.4L207.3,382.3L206.9,375.9L201.6,376.3ZM275.7,348.4L282.5,358.8L284.5,366.8L287.7,359.8L284.1,358.0L286.9,355.6L288.1,349.0L283.1,348.6L282.5,344.8L277.5,344.7L275.7,348.4ZM293.8,377.6L295.4,381.0L302.0,385.0L304.2,379.1L301.2,373.1L293.8,377.6ZM304.0,385.2L306.2,389.0L309.5,383.5L305.7,382.6L304.0,385.2ZM680.4,780.8L830.0,780.8L830.0,194.2L830.0,595.0L830.0,517.6L830.0,559.6L830.0,546.5L830.0,550.9L821.2,557.7L812.4,561.1L799.8,572.7L793.4,582.4L774.0,601.7L769.1,604.7L769.1,610.3L763.7,618.5L761.4,629.7L757.8,632.0L760.3,638.2L759.7,644.0L761.7,652.0L754.3,657.9L753.0,661.7L748.9,660.5L747.9,650.3L743.1,643.8L740.7,644.0L739.8,639.0L736.2,634.1L726.4,636.1L724.3,640.0L717.5,641.3L710.0,647.7L708.0,652.0L700.4,657.9L694.9,672.7L686.1,677.0L663.2,680.2L654.6,682.6L642.9,682.9L623.2,690.2L608.8,705.2L606.1,705.6L600.5,710.8L582.5,718.3L562.6,733.1L554.0,732.9L533.0,746.1L525.3,740.6L521.4,744.7L523.5,751.9L527.1,750.8L533.3,763.8L538.8,765.6L534.6,771.3L541.2,780.8L505.3,780.8L680.4,780.8ZM169.5,780.8L349.5,780.8L356.3,769.1L358.6,757.4L363.2,748.1L371.9,743.4L384.6,740.4L390.3,733.0L396.9,728.2L404.2,726.6L424.9,713.1L422.7,689.8L420.3,690.4L412.1,686.3L403.9,677.5L394.7,678.1L386.9,681.7L378.3,689.9L375.0,689.9L371.0,686.0L370.9,677.4L364.8,677.3L361.1,679.7L354.9,674.2L343.6,670.4L340.7,672.5L331.9,672.8L326.4,655.2L306.5,653.8L298.7,646.7L290.5,624.6L268.6,620.6L264.2,623.7L252.9,613.7L245.9,622.0L236.6,642.5L235.6,652.7L224.0,645.7L223.3,649.2L208.6,631.9L203.4,621.0L174.0,603.8L172.4,611.0L161.5,627.5L158.8,629.2L159.5,639.5L164.2,649.0L166.7,650.5L169.5,659.0L170.7,680.4L167.7,698.1L159.8,722.8L151.8,734.5L149.8,742.4L144.5,743.7L130.9,756.3L124.1,759.9L117.0,768.2L109.4,774.2L107.7,780.3L92.2,780.8L169.5,780.8ZM110.5,619.7L113.0,622.6L115.0,618.6L113.6,615.1L110.5,619.7ZM194.2,-30.0L407.6,-30.0L411.7,-29.5L412.9,-24.8L423.3,-20.6L425.9,-14.2L441.2,-12.2L449.2,-7.9L457.7,-13.4L465.1,-15.3L471.8,-24.0L485.5,-30.0L476.2,-30.0L485.7,-30.0L194.2,-30.0ZM248.7,-30.0L263.9,-30.0L261.6,-30.0L267.4,-27.3L268.5,-22.5L277.8,-27.8L280.8,-22.1L285.3,-25.9L293.6,-25.1L295.4,-20.8L299.4,-18.8L295.2,-14.2L298.4,-9.2L320.2,-14.5L324.0,-14.4L326.6,-27.8L328.2,-29.7L346.7,-29.3L349.7,-27.1L344.2,-27.0L339.4,-22.2L341.2,-19.1L337.1,-9.3L327.6,-8.0L326.1,-5.1L327.6,1.4L334.5,4.5L335.1,7.7L338.5,6.2L356.2,10.4L357.4,14.2L366.6,18.2L373.7,11.9L372.4,5.6L374.8,4.0L376.0,8.5L382.0,-0.8L382.0,-7.3L376.5,-10.9L377.3,-16.2L371.4,-23.6L364.5,-24.8L362.8,-27.0L354.6,-27.4L356.0,-30.0L248.7,-30.0ZM273.8,47.4L282.5,60.1L278.7,63.8L290.8,78.4L294.6,86.5L302.0,79.8L312.1,79.5L314.6,81.0L322.2,72.3L326.6,69.9L329.8,64.3L331.2,53.4L324.0,54.8L322.2,51.5L317.1,49.8L309.2,49.3L305.6,52.2L300.6,48.3L301.3,42.8L289.6,39.0L285.1,39.3L280.2,34.7L278.9,40.0L275.2,41.3L279.9,44.9L273.8,47.4ZM292.0,26.8L293.0,32.3L298.9,33.2L317.0,41.6L331.2,40.8L329.0,45.6L332.7,49.6L335.7,47.0L333.9,41.5L343.8,33.6L345.1,30.2L340.7,20.9L319.2,22.2L303.7,25.2L293.1,24.1L292.0,26.8ZM331.3,99.1L332.7,104.0L338.5,100.5L337.9,98.1L331.3,99.1ZM333.2,74.4L344.7,86.2L345.5,81.6L348.2,82.6L351.8,78.7L346.1,69.0L341.8,73.9L333.2,74.4ZM335.4,59.7L339.6,63.9L339.4,58.2L335.4,59.7ZM337.7,45.8L341.1,48.4L341.0,44.0L337.7,45.8ZM349.6,52.9L352.4,57.5L351.5,60.3L358.8,68.8L365.2,78.9L380.1,86.5L386.0,84.6L387.8,80.8L392.3,77.6L408.7,73.3L427.9,70.4L435.6,74.1L442.6,73.6L448.4,69.7L452.4,69.7L465.3,64.5L474.4,58.2L473.9,52.1L475.4,42.8L464.6,40.9L456.7,42.3L452.3,40.6L439.1,42.2L434.7,41.0L424.6,44.1L422.7,41.3L414.6,38.6L411.7,41.1L410.6,51.2L401.3,64.8L393.1,70.1L383.6,65.8L380.7,67.5L373.9,66.2L369.2,67.4L368.8,62.6L374.6,61.3L373.7,50.8L364.3,45.5L357.3,44.0L355.8,49.0L349.6,52.9ZM386.7,17.4L390.4,20.9L389.5,24.2L396.8,21.1L398.8,15.2L397.1,12.1L386.7,17.4ZM427.5,35.6L437.1,37.0L435.8,33.0L431.9,31.1L427.5,35.6ZM438.2,92.3L444.4,90.2L439.8,88.6L438.2,92.3ZM477.5,112.9L487.8,112.3L485.2,109.3L480.3,109.1L477.5,112.9ZM507.1,233.5L509.8,235.8L511.6,233.1L507.1,233.5ZM510.0,195.8L514.8,196.8L518.4,202.6L522.5,194.0L527.3,194.1L517.8,184.6L514.5,187.0L510.0,195.8ZM522.0,215.6L525.0,216.8L528.9,214.4L530.4,210.4L528.3,207.2L522.6,209.2L522.0,215.6ZM528.8,230.0L532.6,236.2L533.6,230.6L528.8,230.0ZM533.9,204.6L537.1,206.4L534.7,209.4L542.4,216.8L552.1,211.0L549.7,204.4L540.7,197.9L537.5,197.1L533.9,204.6ZM536.0,231.3L537.2,236.8L541.1,236.4L537.6,230.7L536.0,231.3ZM539.8,194.0L544.6,199.9L549.3,199.8L542.8,194.2L539.8,194.0ZM542.3,226.6L543.5,228.4L552.1,230.2L550.3,232.9L545.9,231.3L542.6,236.3L547.6,239.6L553.2,240.6L557.3,238.3L556.6,234.3L559.8,232.6L560.8,223.0L565.0,218.0L557.2,211.5L550.1,218.3L548.6,224.7L542.3,226.6ZM496.7,65.4L503.0,66.1L507.0,59.9L504.7,59.1L496.7,65.4ZM525.4,32.7L527.4,40.3L526.7,46.7L531.9,53.8L529.3,65.0L547.9,75.3L552.6,63.2L551.8,49.5L547.5,44.6L542.2,47.5L541.7,41.1L538.4,38.0L537.9,28.5L529.3,35.5L525.4,32.7ZM547.2,129.0L553.6,133.9L554.7,127.7L552.0,124.1L547.2,129.0ZM619.6,179.9L620.4,183.2L625.3,186.0L626.5,184.1L619.6,179.9ZM621.1,105.9L628.2,116.3L640.6,124.1L643.8,122.2L642.1,110.9L638.1,100.4L633.9,99.9L635.5,104.0L632.9,105.3L622.4,101.3L621.1,105.9ZM621.5,174.1L625.5,180.5L625.1,176.2L621.5,174.1ZM830.0,161.6L830.0,-30.0L625.9,-30.0L631.7,-30.0L626.3,-22.5L629.9,-11.8L630.3,-6.7L636.5,1.2L642.7,0.7L647.7,5.6L651.5,-1.9L657.1,3.8L658.9,19.5L660.4,23.8L658.7,31.9L662.4,39.8L666.6,44.7L672.0,47.6L672.2,56.3L683.4,66.6L688.9,75.9L695.0,82.6L694.8,87.1L699.6,90.0L699.4,94.0L709.3,103.3L705.5,107.6L715.6,115.1L726.0,116.8L728.0,111.7L731.7,107.6L741.8,106.0L752.6,113.4L760.0,113.0L767.0,122.1L766.9,118.1L770.3,112.6L776.9,113.0L783.6,109.1L794.3,106.4L810.3,109.5L815.1,114.6L814.4,116.8L823.5,128.0L826.3,125.6L825.6,122.3L829.9,121.0L830.0,207.8L830.0,168.8L830.0,183.2L828.3,178.2L821.6,175.3L819.4,177.5L818.5,186.8L821.4,192.3L812.4,194.5L801.3,190.7L797.5,191.6L799.0,198.1L797.7,203.7L792.6,208.3L793.5,212.7L787.2,222.1L792.3,224.4L785.9,226.5L790.4,229.1L792.7,233.3L802.8,236.2L798.0,236.3L793.9,240.3L784.4,228.9L778.4,229.6L777.5,234.2L770.7,235.0L766.7,243.0L766.5,249.0L769.0,255.8L779.7,262.6L780.2,270.9L771.8,271.3L780.1,273.1L779.1,284.8L786.6,287.1L786.1,293.0L789.6,299.2L786.2,301.4L794.0,303.5L797.0,306.9L798.5,317.8L800.7,322.9L803.3,324.0L806.1,331.0L810.4,333.0L814.5,332.0L816.8,328.5L822.9,331.0L821.9,334.8L816.3,333.5L811.0,335.8L809.2,341.3L810.3,346.4L813.6,347.8L822.7,343.3L825.3,338.6L830.0,350.3L830.0,418.0L830.0,161.6ZM641.0,197.1L648.3,198.1L655.9,205.4L660.2,207.4L660.5,212.2L664.5,217.4L666.8,214.1L670.9,217.2L677.8,218.9L683.9,224.4L688.9,225.3L693.7,229.5L706.3,234.1L716.5,231.4L725.1,231.8L728.7,229.0L728.7,224.5L731.3,224.3L730.5,220.0L726.3,216.2L721.0,207.7L711.6,199.2L705.1,195.5L704.1,198.2L700.8,196.1L703.4,193.9L698.7,189.7L683.4,184.3L685.1,191.6L679.3,188.9L675.8,180.9L671.6,176.2L668.9,177.7L664.6,175.0L658.2,176.4L658.9,182.0L664.7,185.0L659.2,184.3L647.7,186.2L642.8,188.3L644.7,194.0L641.0,197.1ZM726.8,237.1L728.8,241.4L734.3,242.4L726.8,237.1ZM733.1,224.6L738.3,234.6L742.7,236.9L747.8,236.3L748.4,240.9L754.6,241.8L749.4,244.3L750.0,247.7L754.2,251.1L757.2,248.6L757.2,243.2L763.9,240.6L774.6,221.9L777.7,213.7L775.2,209.2L771.8,208.5L768.5,204.5L769.2,201.2L764.2,202.4L761.2,200.2L762.2,196.5L766.1,194.4L756.6,186.3L752.3,189.8L746.2,187.5L746.0,190.5L740.3,194.5L737.8,200.2L739.5,204.9L737.5,206.6L735.9,218.1L738.2,221.7L733.1,224.6ZM766.5,275.0L769.3,278.7L768.2,273.3L766.5,275.0ZM774.8,188.2L775.7,192.4L780.6,197.2L782.6,196.5L782.8,191.0L777.6,187.6L774.8,188.2ZM785.8,179.7L792.0,178.2L792.2,174.9L786.0,177.7L785.8,179.7ZM802.3,141.3L803.8,145.1L807.0,132.5L804.0,132.8L802.3,141.3ZM812.2,142.2L819.1,142.4L821.7,136.7L817.4,131.1L817.5,128.0L813.0,126.1L813.8,135.7L812.2,142.2ZM-30.0,11.9L-30.0,17.9L-23.4,8.9L-19.8,12.5L-18.0,8.8L-14.4,17.3L-7.7,6.6L-11.4,16.0L-7.9,18.2L-6.0,16.0L-4.7,20.8L3.1,-3.5L0.0,-9.1L5.0,-12.7L5.3,-19.1L1.2,-23.9L-2.2,-22.2L-3.0,-7.4L-4.8,-6.9L-3.8,-19.5L-8.7,-25.5L-12.7,-20.9L-14.1,-10.9L-16.6,-7.9L-16.7,-18.3L-19.5,-14.4L-20.2,-5.0L-26.1,-8.1L-26.4,-14.7L-30.0,-17.6L-30.0,11.9ZM-30.0,81.6L-30.0,84.1L-24.6,83.8L-29.0,78.0L-30.0,81.6ZM-30.0,54.1L-29.6,59.9L-24.9,58.6L-20.8,64.5L-20.4,53.8L-25.4,51.7L-30.0,54.1ZM-30.0,21.0L-28.3,22.5L-27.1,15.7L-30.0,21.0ZM-28.3,29.0L-25.3,34.4L-24.4,31.7L-28.3,29.0ZM-27.4,38.0L-24.6,41.6L-20.3,37.7L-23.8,35.7L-27.4,38.0ZM-26.7,24.8L-20.5,21.2L-21.3,12.3L-25.8,15.4L-26.7,24.8ZM-26.2,76.3L-24.9,80.0L-23.2,73.0L-26.2,76.3ZM-19.7,30.4L-17.3,32.9L-12.3,22.7L-14.1,21.3L-19.7,30.4ZM-13.3,39.4L-12.3,44.2L-9.1,43.9L-10.3,38.2L-13.3,39.4ZM-11.7,34.1L-10.1,37.5L-6.9,29.7L-11.7,34.1ZM-8.7,38.5L-5.0,37.7L-4.3,34.3L-8.7,38.5ZM-4.4,27.6L-1.0,28.5L-1.2,23.6L-4.4,27.6ZM-2.6,-25.4L5.5,-24.0L5.2,-28.7L-2.6,-25.4ZM-0.0,133.0L1.0,136.6L4.0,132.2L-0.0,133.0ZM3.3,22.2L7.0,19.1L7.0,25.1L13.7,13.2L11.5,0.2L8.7,-6.3L6.3,-17.2L3.4,-4.2L5.4,8.5L7.1,8.0L8.9,14.5L6.6,14.7L3.3,22.2ZM6.1,-20.7L10.8,-8.9L13.3,-16.9L14.7,-13.7L12.7,-7.5L13.9,2.4L17.9,5.5L21.3,-9.0L19.3,-17.4L16.6,-20.7L13.8,-17.9L9.7,-28.6L6.1,-20.7ZM19.8,18.3L20.5,25.3L24.5,19.8L23.2,14.1L19.8,18.3ZM22.7,-2.5L24.0,0.0L23.1,8.4L27.5,8.9L29.9,-4.0L26.5,-12.9L22.7,-6.7L22.7,-2.5ZM34.8,68.0L41.3,60.8L44.3,50.3L34.8,68.0ZM44.3,42.9L47.4,42.9L52.1,37.8L55.7,31.2L51.2,30.6L44.3,42.9ZM57.3,27.8L61.4,24.8L59.5,22.8L57.3,27.8ZM61.3,4.4L62.8,5.9L64.9,-3.7L62.0,-0.4L61.3,4.4ZM64.5,-9.2L69.5,-9.1L76.2,-14.3L73.3,-16.4L75.5,-26.8L69.4,-18.5L67.5,-20.8L64.5,-9.2ZM65.9,14.4L69.6,16.1L70.4,12.6L66.5,11.6L65.9,14.4ZM85.5,-26.6L89.3,-23.2L94.6,-26.9L94.8,-30.0L86.3,-30.0L85.5,-26.6ZM94.4,214.0L99.0,211.0L97.6,209.5L94.4,214.0ZM100.3,219.1L104.9,214.7L105.0,208.2L101.4,212.7L100.3,219.1ZM133.1,75.2L137.6,78.6L144.7,79.4L143.4,74.8L138.9,72.8L133.1,75.2ZM255.7,229.6L259.5,225.6L267.9,222.5L270.8,229.1L296.5,241.4L306.2,236.1L324.4,236.4L322.8,226.4L324.1,225.4L318.5,211.1L305.9,199.1L303.2,193.4L310.1,179.6L325.0,169.7L323.9,163.8L319.8,166.4L318.4,164.0L323.1,162.1L324.0,158.2L316.7,141.3L305.9,134.8L303.4,137.1L299.2,134.8L295.3,136.1L291.7,131.3L287.8,129.9L284.3,123.7L261.8,105.5L254.9,108.8L249.8,105.1L246.0,107.4L242.2,98.3L244.2,90.6L237.2,87.5L227.2,79.2L223.4,80.4L223.5,77.0L218.4,73.5L215.1,73.9L207.4,83.3L205.4,90.6L210.8,89.4L211.9,86.2L216.4,89.7L212.9,94.3L214.0,97.6L212.2,104.8L217.0,106.4L220.9,105.4L228.8,112.6L228.6,118.6L221.8,126.3L212.8,128.8L206.0,124.2L205.8,118.8L200.6,127.4L194.1,124.8L191.0,130.7L195.3,132.3L197.7,127.9L201.3,128.8L195.4,140.2L199.8,144.9L201.4,153.0L194.0,159.1L193.1,163.5L196.1,167.3L195.2,170.9L201.2,177.7L196.3,179.1L197.9,189.8L191.9,192.5L186.5,201.7L192.2,208.0L190.8,212.8L193.5,218.5L195.8,217.2L197.5,210.4L200.6,210.4L201.5,214.9L205.5,217.1L210.4,212.7L231.4,206.3L240.2,205.0L242.1,206.9L248.3,205.1L251.1,208.3L252.0,214.2L249.2,220.2L252.5,220.6L252.2,226.7L255.7,229.6Z"></path>
<path class="{{offStvCls}}" d="M349.3,341.4L358.7,329.7L366.0,340.6L377.3,340.0L349.4,389.7L349.7,391.4L364.5,407.1L368.7,413.4L368.0,441.3L406.4,456.9L409.1,454.5L438.3,466.6L439.4,459.7L438.2,453.4L442.3,443.1L440.9,437.9L442.0,433.0L433.9,425.2L432.3,421.9L434.5,418.3L430.8,419.1L427.7,411.6L420.0,403.8L420.4,399.0L425.4,390.8L428.1,394.8L433.7,395.6L430.9,392.1L429.4,383.6L425.9,382.1L422.7,385.3L419.7,383.6L418.2,378.9L424.1,377.9L421.3,374.6L423.4,368.9L428.0,361.9L433.3,363.8L432.1,366.3L437.8,368.6L440.1,366.2L439.5,357.7L441.8,359.6L444.5,352.9L446.5,343.5L445.0,337.9L449.1,325.9L447.5,319.8L444.8,316.0L446.0,308.4L439.0,300.6L435.7,299.3L432.3,292.6L434.5,291.0L435.1,285.5L431.0,279.1L429.6,270.6L431.6,267.8L435.6,273.0L434.1,277.2L437.4,289.6L442.9,292.8L445.7,289.0L452.1,285.3L454.5,281.2L452.6,276.4L456.4,279.9L462.8,272.3L464.5,265.1L461.0,259.4L466.4,259.0L457.8,253.4L453.4,253.0L457.2,247.1L452.5,247.0L449.4,242.4L445.9,243.7L445.8,238.4L441.2,241.3L440.1,236.2L433.9,239.6L430.2,238.1L429.9,241.8L423.6,240.6L423.6,238.3L417.2,233.4L412.7,233.4L411.6,236.1L414.3,244.2L410.8,242.4L407.6,234.6L401.2,225.7L400.7,221.9L392.7,211.7L389.7,213.7L379.9,202.6L371.7,191.0L367.5,189.8L359.4,178.9L346.0,168.3L343.1,169.2L341.1,177.1L337.1,176.7L329.9,170.2L325.0,169.7L310.1,179.6L303.2,193.4L305.9,199.1L318.5,211.1L324.1,225.4L322.8,226.4L324.4,236.4L306.2,236.1L296.5,241.4L276.7,231.0L270.8,229.1L267.9,222.5L259.5,225.6L255.7,229.6L244.0,238.3L240.7,236.8L236.1,241.6L230.3,243.9L226.7,249.6L235.2,255.3L233.9,258.0L237.4,260.6L236.5,266.3L243.2,266.6L248.7,269.1L251.6,268.1L253.7,271.7L259.6,275.6L271.1,281.0L278.8,289.9L282.0,303.1L269.3,302.3L274.0,306.3L276.9,304.6L278.6,308.8L287.3,314.2L290.0,320.3L288.9,331.4L286.8,338.1L289.8,337.7L294.2,344.7L300.4,345.7L311.3,337.6L325.6,324.0L329.8,323.2L334.2,318.1L337.8,320.9L343.3,332.0L348.7,335.8L349.3,341.4ZM384.4,170.1L386.0,175.2L385.8,184.0L388.2,191.5L391.0,191.7L395.9,188.0L399.6,189.1L404.9,185.3L409.7,186.9L408.6,191.1L411.8,194.8L407.8,196.9L406.3,193.9L402.0,192.9L403.3,203.5L400.1,206.9L404.5,209.2L406.7,205.9L407.7,209.8L414.9,214.5L424.5,211.1L429.7,203.2L424.9,201.0L425.1,197.1L421.3,195.9L414.7,190.1L416.2,186.9L423.8,194.6L427.5,194.2L431.3,201.6L434.2,202.2L436.5,195.1L441.9,194.1L446.0,189.4L440.2,174.2L435.8,171.5L437.2,167.9L432.5,158.4L439.7,155.9L446.7,157.1L443.3,153.7L442.2,148.3L444.0,138.3L430.8,138.2L423.5,143.2L419.0,144.6L419.3,152.9L401.5,145.9L398.5,147.9L398.6,152.5L392.9,151.1L393.6,159.0L388.1,163.3L384.4,170.1ZM419.1,218.7L420.5,220.1L428.1,217.1L429.4,214.8L433.9,217.7L434.9,214.0L438.7,213.2L434.7,209.3L431.2,209.2L419.1,218.7ZM423.2,229.2L425.3,231.3L434.6,226.9L436.5,222.2L431.2,220.4L426.5,223.5L423.2,229.2ZM431.5,232.1L436.3,233.7L439.1,230.2L435.6,227.9L431.5,232.1ZM435.0,414.3L437.6,416.9L439.9,412.3L435.0,414.3ZM440.4,203.1L446.7,208.4L450.4,206.6L446.6,202.7L440.4,203.1ZM445.1,173.4L447.5,180.0L452.4,179.4L453.4,172.4L449.9,166.6L445.1,173.4ZM450.3,200.3L456.4,204.4L462.0,194.5L453.0,194.7L450.3,200.3ZM451.9,182.0L454.2,191.0L464.9,192.2L460.9,186.9L464.5,176.8L459.8,176.9L451.9,182.0ZM454.2,127.5L459.5,123.8L461.1,128.0L459.1,129.9L465.6,130.8L470.4,120.9L476.1,118.9L475.1,113.2L467.9,120.3L462.4,116.4L454.2,127.5ZM457.2,142.3L462.5,153.0L461.1,157.2L463.8,159.0L462.7,163.9L467.4,167.1L471.2,157.8L464.3,147.2L470.5,142.5L469.4,137.4L465.6,140.1L457.2,142.3ZM474.2,126.3L478.1,128.2L489.4,122.6L484.6,122.4L485.1,118.4L478.0,120.6L474.2,126.3ZM474.8,138.1L478.9,139.1L480.0,135.8L476.2,133.4L474.8,138.1ZM480.3,267.3L481.1,271.4L485.0,276.6L488.6,273.8L486.5,266.0L480.7,265.4L480.3,267.3ZM480.5,142.9L481.5,146.1L489.1,145.3L486.4,142.3L480.5,142.9ZM481.0,156.1L484.3,155.0L484.4,151.3L481.0,156.1ZM481.7,180.5L485.6,178.9L486.0,190.4L487.7,195.1L494.6,193.8L495.2,186.6L494.0,181.2L497.8,177.6L497.6,173.1L492.1,159.0L492.1,154.2L482.0,163.5L481.7,180.5ZM485.7,251.9L488.0,259.8L490.5,259.2L485.7,251.9ZM495.6,190.2L497.1,197.3L499.9,194.6L495.6,190.2Z" onClick="{{selStv}}" onKeyDown="{{keyStv}}" tabindex="0" role="button" aria-pressed="{{offPS}}" aria-label="Stavanger"></path>
<path class="{{offSnsCls}}" d="M434.0,511.1L436.3,522.6L438.7,525.4L432.6,539.2L431.5,548.4L428.6,551.8L433.9,551.7L432.5,552.8L434.0,555.3L420.3,580.4L408.0,608.0L388.2,658.7L380.5,651.0L364.7,623.4L365.3,589.6L378.1,565.1L379.9,549.7L379.9,535.9L386.7,516.0L392.8,500.6L398.3,462.3L437.1,473.9L434.1,486.3L430.5,489.9L428.1,495.6L429.4,499.2L428.8,500.6L434.1,508.1L434.0,511.1Z" onClick="{{selSns}}" onKeyDown="{{keySns}}" tabindex="0" role="button" aria-pressed="{{offPN}}" aria-label="Sandnes"></path>
<g class="{{pinStvCls}}" onClick="{{selStv}}"><circle class="om-ring" cx="425.2" cy="241.5" r="5"></circle><circle class="om-dot" cx="425.2" cy="241.5" r="5"></circle><text class="om-lab" x="413.2" y="246.5">Stavanger</text></g>
<g class="{{pinSnsCls}}" onClick="{{selSns}}"><circle class="om-ring" cx="419.7" cy="551.7" r="5"></circle><circle class="om-dot" cx="419.7" cy="551.7" r="5"></circle><text class="om-lab" x="407.7" y="556.7">Sandnes</text></g>
</svg>
<div class="om-ov" aria-hidden="true"><svg viewBox="0 0 300 368.5"><path d="M7.3,279.7L7.0,282.4L8.5,281.2L8.6,282.5L10.1,278.5L9.1,280.5L8.6,278.1L8.5,280.8L8.1,279.1L7.3,279.7ZM10.5,260.2L12.8,260.7L11.5,261.2L12.0,262.4L16.3,260.0L12.5,258.7L10.5,260.2ZM6.4,291.3L10.4,296.2L9.1,292.7L6.4,291.3ZM7.7,289.4L10.1,291.4L11.3,294.7L9.3,293.6L11.4,296.8L15.6,294.0L15.5,292.4L18.8,289.5L17.2,292.4L19.0,291.5L17.9,293.4L20.5,294.2L17.8,293.6L17.0,299.2L13.2,300.0L11.3,297.3L10.9,301.2L8.9,301.5L9.2,302.8L11.0,302.3L9.0,303.9L9.3,305.1L10.7,304.4L9.3,306.1L11.0,305.5L11.7,308.3L17.1,300.8L14.3,304.7L15.4,304.0L14.6,305.3L16.1,305.5L13.7,307.7L16.4,306.8L15.6,309.1L17.0,309.4L16.2,310.6L15.3,309.9L15.6,312.6L18.0,310.7L18.2,307.5L20.2,304.4L22.0,305.2L22.7,304.2L22.6,301.8L24.2,301.3L23.7,298.9L24.3,301.0L30.7,297.4L29.4,298.9L30.2,299.9L35.2,295.6L33.4,298.2L36.5,298.2L32.3,298.7L29.9,301.2L26.9,309.9L29.7,300.6L28.3,299.8L25.3,301.6L20.8,306.6L21.2,309.0L23.4,307.4L23.8,308.4L19.8,310.0L18.6,313.3L13.8,316.2L16.4,318.4L18.3,315.9L18.3,318.9L23.4,316.0L19.2,319.4L15.9,319.6L14.7,321.8L16.8,321.1L14.5,323.1L12.2,320.7L9.3,326.4L11.3,319.4L9.4,321.4L10.0,322.7L8.8,321.8L6.5,324.6L7.2,326.0L6.0,325.9L6.8,330.4L7.9,328.3L7.9,331.7L9.0,329.1L8.9,332.3L10.9,330.7L11.4,328.1L11.2,326.6L9.9,327.9L9.3,327.1L11.7,325.9L11.1,332.6L14.9,330.1L14.6,327.7L11.9,329.0L13.2,326.6L13.6,327.7L14.8,326.9L15.0,324.9L15.7,326.7L19.8,326.4L15.6,327.4L15.9,330.1L20.0,326.7L21.9,322.1L20.9,325.4L25.3,324.4L20.9,325.8L16.7,330.3L19.1,331.0L19.8,329.0L20.2,331.6L18.2,331.3L18.3,332.6L24.0,331.1L19.4,332.4L16.0,335.9L18.0,336.1L13.9,338.0L16.2,339.9L15.0,340.6L15.8,342.6L19.0,339.5L24.6,338.5L17.1,341.2L16.4,343.4L18.6,344.4L17.1,344.5L13.5,340.9L11.0,343.7L11.7,340.9L9.3,338.9L8.8,340.4L10.4,341.9L9.3,342.5L8.9,341.0L6.8,346.8L8.6,352.4L11.3,354.8L13.2,354.5L13.5,357.3L19.4,360.6L21.8,361.3L22.0,359.6L22.7,361.6L24.8,360.6L21.3,362.8L20.0,364.5L20.9,365.9L23.8,366.0L22.7,364.9L23.0,362.9L22.9,364.7L24.5,364.5L24.2,362.6L25.6,364.2L27.1,363.8L23.8,365.1L25.7,365.0L25.5,366.4L27.3,364.4L26.1,367.0L29.3,364.6L27.0,368.4L29.0,366.3L36.2,367.4L36.5,365.0L37.0,366.4L40.9,365.4L42.2,361.2L42.3,364.3L43.5,364.9L44.3,363.6L44.3,364.6L44.6,362.6L45.4,363.3L48.4,359.5L49.6,360.3L56.7,352.4L56.4,350.5L57.1,351.5L60.4,349.2L58.6,348.7L61.1,347.8L58.6,347.5L59.3,346.8L61.8,347.1L64.1,345.4L64.2,344.1L62.0,344.4L62.4,343.2L63.9,343.7L64.8,341.7L69.1,340.2L66.1,336.4L67.6,336.1L68.0,338.4L68.7,336.9L69.9,338.0L70.1,340.7L73.2,340.5L73.0,338.6L73.8,339.5L75.1,338.4L75.0,339.7L76.1,336.4L77.2,338.3L78.7,332.1L79.9,333.0L80.9,331.1L80.6,327.8L79.0,327.7L77.2,324.1L79.2,325.1L79.4,321.0L77.2,319.2L80.2,320.8L79.9,325.3L81.7,324.8L82.5,321.2L81.1,316.7L83.6,314.4L85.4,316.2L84.4,319.8L83.8,315.6L82.4,319.2L82.8,330.5L84.6,331.1L83.6,333.5L84.8,335.6L86.2,333.7L87.8,336.3L88.8,336.2L88.3,333.9L89.0,335.9L90.1,334.9L90.1,337.3L92.8,336.6L93.5,343.0L96.3,342.5L99.3,333.1L97.9,322.9L101.5,320.5L100.3,316.4L102.4,314.7L105.0,315.0L109.0,310.9L110.5,306.6L110.0,302.9L111.6,300.6L107.0,283.7L113.3,282.3L116.1,274.1L112.3,268.2L110.3,268.3L106.7,263.8L109.5,248.7L106.8,239.0L108.0,235.2L107.4,230.9L109.3,228.2L106.6,220.7L109.8,214.8L109.2,211.6L116.2,201.0L122.8,197.6L132.0,200.1L134.3,194.8L133.9,187.4L128.5,184.1L138.8,163.7L140.3,149.7L139.1,140.7L145.0,140.2L150.0,136.6L148.8,130.9L156.0,119.0L159.7,115.2L159.8,110.8L156.3,104.4L156.9,102.0L159.6,101.6L160.5,99.9L162.8,91.0L168.3,85.3L175.0,89.5L177.3,83.0L176.5,73.6L179.3,72.3L181.6,74.4L185.3,74.2L195.3,78.7L198.1,74.9L195.0,73.0L198.5,66.2L197.9,62.7L195.1,59.4L200.0,59.0L201.5,57.3L205.1,59.7L204.0,54.5L206.5,52.0L210.1,53.0L216.5,61.9L219.3,68.6L220.9,67.8L226.2,69.3L227.7,71.0L232.5,68.9L234.0,65.2L244.1,70.8L245.7,73.1L245.6,71.7L247.5,70.6L247.1,66.3L249.9,63.3L251.5,63.7L252.3,60.2L250.6,55.0L250.3,45.3L251.4,43.6L250.3,42.1L254.4,34.4L260.6,35.0L264.6,30.7L267.8,30.2L273.7,37.8L281.5,41.3L284.9,47.3L281.6,54.4L282.0,57.6L285.0,60.4L286.4,57.5L285.7,52.3L288.3,51.8L292.6,47.6L291.0,42.3L296.0,45.6L299.0,45.9L300.0,45.0L299.2,41.8L296.9,38.6L296.1,39.3L296.3,38.4L293.9,37.7L294.4,41.8L293.1,41.9L293.5,39.8L291.2,36.1L290.1,36.9L291.0,41.5L290.5,40.3L289.1,41.3L290.2,44.2L288.9,41.0L289.8,38.9L288.5,40.3L286.6,40.0L285.4,42.5L284.5,41.2L285.7,41.1L286.4,36.1L283.8,35.1L282.5,36.3L284.8,33.7L274.4,30.1L273.5,29.3L275.0,28.3L273.1,27.9L289.0,30.8L288.1,30.4L290.3,28.9L291.0,26.1L295.9,24.7L293.8,20.5L291.7,20.8L289.8,17.4L284.6,18.1L286.7,15.7L283.7,13.0L280.9,15.3L281.3,13.4L280.1,12.2L276.6,14.6L276.7,10.8L272.3,8.0L270.5,8.9L269.1,12.4L270.4,13.7L269.3,13.6L269.2,17.6L270.9,20.2L269.0,18.3L266.6,21.0L267.1,18.5L265.2,19.9L265.3,18.8L264.9,20.8L264.1,19.2L267.1,16.1L267.5,13.6L266.7,12.7L262.1,15.6L265.7,12.2L262.0,11.9L261.5,10.4L266.2,10.7L265.7,9.2L267.0,9.7L268.0,5.8L265.5,4.7L264.6,6.0L264.5,2.5L261.0,4.0L258.8,1.1L257.7,3.1L258.9,6.1L256.0,3.6L257.0,6.2L255.1,5.4L255.0,6.7L257.8,7.1L259.0,9.6L261.2,10.4L257.3,9.5L258.2,12.1L256.0,11.6L257.4,14.1L256.4,13.5L256.4,14.8L258.3,16.3L256.2,15.4L255.6,16.3L257.5,19.6L254.1,19.1L254.4,20.9L253.3,20.7L252.3,22.8L252.0,13.6L249.2,14.6L252.1,11.9L251.4,6.4L250.0,6.1L242.5,22.5L243.6,24.1L241.8,30.3L240.6,30.6L239.6,28.4L239.7,31.2L238.4,26.3L240.2,24.7L238.9,22.8L240.5,21.3L240.0,19.3L238.4,19.1L239.9,18.2L238.3,18.7L244.4,8.3L241.5,7.4L240.2,9.1L240.9,7.2L238.5,5.4L239.6,8.0L238.8,10.2L236.8,6.8L236.4,8.4L235.0,8.2L235.7,5.6L234.1,7.2L233.5,5.1L232.1,5.0L233.0,10.6L230.1,8.3L229.6,11.0L232.4,11.9L234.3,15.3L230.3,13.8L229.1,17.6L231.7,20.2L228.9,18.5L227.1,18.9L224.0,23.5L225.6,24.5L222.1,26.5L224.2,29.4L221.9,30.4L225.6,32.0L225.6,33.3L223.5,33.1L221.3,35.0L222.3,33.3L220.4,31.5L220.2,28.8L214.2,32.2L215.4,30.5L219.0,29.6L219.9,27.3L214.0,25.5L213.7,28.2L216.1,29.4L213.2,29.2L213.4,25.0L211.9,24.7L211.4,26.3L211.3,24.3L210.1,25.0L209.9,23.6L208.6,25.3L209.5,28.8L206.3,23.7L206.1,27.3L205.1,25.1L203.1,27.1L205.8,27.9L205.9,30.0L208.7,31.3L211.7,29.3L209.2,31.8L212.1,31.9L212.0,34.6L211.1,32.9L210.3,34.6L213.5,40.1L211.9,40.1L212.8,39.8L210.8,37.1L206.0,32.4L204.2,32.5L203.9,34.6L205.2,35.6L204.0,35.6L203.7,38.3L204.1,36.2L202.5,36.7L202.6,39.0L200.8,36.8L202.3,33.9L200.0,36.0L199.5,38.6L197.3,39.4L197.9,43.5L201.5,46.8L197.4,44.2L196.3,50.2L193.2,53.2L196.6,43.5L195.5,41.6L196.4,35.8L194.9,33.4L194.5,36.8L193.7,34.6L190.8,41.7L191.9,43.5L194.7,44.3L190.6,43.7L190.3,48.9L188.7,49.6L190.3,47.2L190.2,38.2L185.2,39.3L182.9,43.2L183.3,45.6L185.2,44.7L186.1,46.1L184.4,45.4L183.5,47.8L185.1,50.2L187.6,50.2L189.7,54.7L186.5,54.1L187.2,51.3L183.8,49.8L181.9,45.0L178.3,46.4L178.4,48.4L184.1,52.6L180.8,51.7L181.3,53.6L179.7,50.7L179.1,54.8L179.0,50.4L177.4,50.3L177.3,47.6L175.5,47.6L174.0,54.1L176.0,56.5L170.9,57.6L169.4,60.9L169.3,63.6L171.7,62.5L173.3,64.4L171.7,63.4L169.5,65.4L172.9,67.7L169.5,65.7L167.4,67.3L171.9,69.8L167.5,68.1L166.1,68.6L166.3,70.6L164.7,68.6L161.0,70.6L161.2,73.6L160.2,72.9L159.5,74.5L160.5,76.1L165.0,73.9L165.6,76.0L170.6,73.2L169.9,75.6L174.3,76.9L169.2,76.1L171.0,78.1L168.2,76.9L168.8,83.2L167.1,77.7L163.8,79.1L162.4,76.8L157.7,78.2L163.4,84.4L159.6,80.3L156.5,80.0L158.7,81.7L157.0,82.7L159.9,81.8L161.3,83.5L159.1,82.8L159.3,84.7L157.5,84.8L158.5,86.0L160.1,84.9L162.5,86.1L159.7,85.2L158.7,86.9L160.4,88.0L160.6,89.6L158.4,87.8L159.9,91.0L157.0,88.0L157.8,91.3L160.3,93.8L157.1,91.2L155.5,81.5L154.3,81.4L154.6,82.8L153.4,83.0L154.4,84.4L151.3,87.0L151.6,83.5L150.2,85.5L148.8,84.6L147.6,87.9L149.0,88.6L150.0,85.8L150.7,87.3L153.4,87.2L154.8,88.3L153.9,91.0L152.4,89.4L146.4,92.8L147.0,91.3L143.7,91.6L143.0,92.6L145.7,92.7L142.7,92.9L142.0,94.2L146.0,95.3L142.4,95.9L143.5,96.5L141.8,97.7L143.7,98.1L146.2,96.5L149.1,92.1L149.2,93.9L153.5,97.4L150.2,95.0L148.9,95.6L151.5,97.2L147.9,95.9L146.3,98.9L149.3,99.5L147.1,99.3L146.9,100.9L150.2,102.3L154.0,100.4L150.2,103.1L151.4,106.2L148.9,102.6L147.6,102.3L146.2,104.4L146.6,101.7L143.8,102.8L145.4,101.7L144.7,100.4L146.2,101.2L145.2,99.9L140.9,103.3L145.1,103.9L143.2,105.7L142.5,104.0L140.7,104.3L137.1,109.1L141.7,107.9L141.7,109.7L146.4,107.3L145.1,109.0L148.2,109.1L147.8,110.1L149.2,109.2L148.4,110.3L149.8,111.4L149.7,113.8L148.7,111.2L145.6,109.9L144.0,111.1L144.2,113.2L143.4,111.7L144.4,109.6L139.3,110.7L141.1,111.5L137.4,111.7L136.3,113.9L140.1,114.5L140.3,115.7L138.0,114.0L136.3,114.3L135.3,117.3L134.2,114.3L133.0,117.9L133.2,116.2L130.8,118.0L128.1,117.9L130.7,120.4L130.0,121.2L133.6,122.2L128.1,122.0L130.9,123.3L128.6,123.4L128.8,124.6L132.3,124.2L124.8,124.4L128.7,126.4L124.9,125.6L124.9,126.7L126.8,126.7L125.3,127.0L124.6,128.9L130.2,127.3L127.6,128.6L129.8,130.1L126.3,129.3L125.5,131.5L126.9,131.2L125.1,132.0L123.8,129.1L122.1,129.8L124.1,131.5L122.4,135.3L127.0,134.7L128.5,135.8L124.1,136.8L122.3,139.5L128.5,136.4L129.0,137.7L135.0,135.3L131.0,139.1L130.8,137.6L128.8,138.2L131.2,140.6L129.3,139.9L128.1,141.4L128.9,138.8L127.7,139.1L128.0,137.7L118.3,142.5L120.1,142.5L118.0,143.6L122.5,142.3L120.7,145.2L123.3,146.0L123.9,149.2L120.4,145.2L118.0,146.7L117.1,149.3L118.2,149.1L118.3,150.7L117.7,149.6L116.4,151.4L119.1,154.7L117.1,154.2L116.1,151.7L114.0,154.9L114.5,157.3L116.2,156.1L115.9,158.0L116.5,156.0L116.8,159.4L118.9,159.4L116.8,160.2L117.9,162.2L116.1,159.8L115.1,159.7L115.7,161.2L114.9,160.6L113.3,155.9L111.9,159.9L113.1,158.5L112.5,159.3L113.8,159.5L109.9,166.3L115.1,162.0L112.4,165.7L114.7,165.0L113.4,166.0L115.4,166.9L113.5,168.0L115.2,168.6L120.8,163.6L117.1,168.1L114.0,169.6L114.9,170.0L111.3,171.0L111.7,172.5L108.9,170.5L113.0,169.9L112.2,166.4L110.8,167.2L110.1,170.2L104.6,172.5L106.7,172.8L105.9,173.7L102.9,174.1L103.6,175.1L104.5,174.3L104.2,175.5L105.8,174.9L100.5,176.6L100.0,177.7L102.3,177.6L99.5,179.9L109.8,173.1L114.3,175.4L111.0,173.4L105.4,175.9L104.8,177.0L106.8,176.3L104.6,177.4L107.2,178.1L103.8,178.8L104.4,179.8L103.5,179.2L101.3,181.6L102.8,184.5L103.9,183.0L103.9,184.1L106.2,183.8L102.4,185.1L101.7,187.6L103.9,186.9L101.3,187.8L101.2,190.0L100.3,189.3L99.0,191.5L100.5,188.0L98.4,187.9L96.5,183.4L95.5,184.2L96.2,186.4L95.1,187.3L94.0,186.0L94.7,187.6L94.0,186.3L92.3,187.8L94.0,188.1L94.4,189.9L91.8,187.5L92.0,189.3L90.7,188.0L89.8,188.8L92.4,190.3L89.5,190.4L90.0,192.2L87.2,193.8L88.2,195.4L86.4,194.5L85.1,196.8L86.7,197.5L83.9,197.5L84.0,200.7L82.7,201.7L85.9,200.4L82.5,202.9L85.7,201.4L85.8,202.4L81.6,203.4L80.1,205.2L79.1,205.3L80.1,204.0L77.5,206.8L80.4,206.7L77.2,208.1L77.3,210.0L83.9,206.5L80.2,210.7L81.7,214.4L83.6,214.4L94.6,207.4L96.2,204.7L95.0,202.9L90.2,205.9L98.2,200.1L99.5,197.2L100.5,197.3L98.6,199.5L101.7,200.2L99.1,201.0L96.4,204.6L99.1,204.0L100.2,201.8L99.1,204.6L101.2,206.4L94.5,208.6L90.7,212.6L89.9,212.1L90.5,213.2L94.1,211.1L91.7,214.0L93.5,215.2L92.2,216.5L84.6,215.6L82.8,217.5L84.9,218.6L84.0,219.5L82.6,218.5L79.6,219.3L81.9,215.8L79.9,213.8L79.5,210.2L76.7,211.4L75.0,214.3L74.5,212.7L71.6,214.6L72.6,215.7L73.8,215.5L73.3,214.4L74.0,215.5L76.2,214.7L72.0,216.2L72.6,217.9L75.8,217.1L70.5,220.2L71.8,217.8L70.0,215.2L68.4,217.4L67.9,216.2L65.5,216.7L65.8,218.4L67.5,218.5L63.0,220.1L64.0,222.8L68.8,222.6L63.6,223.5L63.9,225.6L59.4,224.1L59.7,226.2L59.2,224.4L58.2,224.7L59.2,227.7L62.2,227.7L60.3,228.0L60.4,229.0L63.3,227.6L61.6,229.0L64.0,228.5L61.1,229.9L64.2,233.3L60.9,231.0L61.9,232.8L59.3,232.0L60.0,229.2L57.6,227.3L57.6,225.2L55.7,226.1L58.1,230.6L57.8,233.0L62.0,235.7L61.6,237.4L57.1,233.2L56.2,229.2L51.4,231.1L52.8,229.1L48.8,231.0L47.1,228.0L43.5,229.1L41.6,230.7L42.5,232.8L44.9,232.4L45.2,233.5L42.7,233.3L42.0,235.9L51.7,234.0L46.9,235.5L46.6,236.8L56.1,234.4L56.8,236.9L54.6,235.3L48.4,237.7L48.7,239.9L47.0,238.5L47.8,240.3L51.8,240.2L48.5,242.2L46.4,239.2L44.0,238.5L43.3,241.5L43.1,238.7L42.2,239.0L43.1,238.0L40.8,238.1L40.7,239.7L39.4,237.9L37.1,238.6L36.5,240.4L36.3,238.7L34.7,240.4L34.7,239.0L32.2,239.9L32.0,241.3L36.1,241.0L34.6,241.8L37.6,242.2L31.6,243.4L33.3,244.4L38.9,242.6L40.9,247.5L46.2,249.1L41.1,248.5L39.6,252.9L42.6,253.4L38.4,253.9L40.6,251.1L40.8,248.1L40.0,244.6L37.7,243.5L35.3,244.7L35.3,246.0L33.4,245.4L34.3,250.4L35.8,250.8L34.6,250.7L34.1,253.2L32.5,245.7L27.4,248.6L28.9,250.9L26.6,250.0L30.9,254.5L27.2,254.9L28.1,253.6L26.6,252.4L24.7,256.0L26.0,250.6L23.0,251.3L23.5,253.7L20.7,250.5L19.4,252.6L21.9,254.1L19.8,255.7L18.5,251.5L15.6,250.7L15.5,253.3L19.2,255.6L18.1,255.2L17.1,257.5L16.1,256.7L16.2,258.0L15.7,256.5L15.4,259.0L19.1,257.8L25.1,258.4L22.7,259.1L23.5,260.1L31.8,260.9L35.4,258.9L37.1,259.6L36.6,260.7L33.9,259.8L32.1,261.6L27.1,260.4L28.1,262.7L26.1,260.5L24.4,263.3L25.7,260.3L21.1,261.2L23.1,260.3L18.8,258.4L13.8,262.4L16.1,262.3L14.4,263.0L15.3,263.8L12.3,263.4L11.8,266.5L17.5,266.1L11.8,267.9L17.9,267.7L14.1,267.5L16.3,268.4L13.7,269.6L17.6,271.4L20.9,269.9L22.4,271.1L14.5,270.6L10.7,272.3L13.2,272.1L11.2,273.4L12.3,273.8L11.6,275.1L19.7,273.6L10.2,276.1L10.3,277.9L14.2,278.9L11.4,278.4L11.0,279.3L13.7,280.2L12.5,279.9L12.7,281.1L14.4,280.3L15.1,282.1L20.7,279.6L21.1,278.2L21.0,279.6L22.4,279.6L24.4,278.0L24.0,280.0L26.5,278.9L27.0,280.4L29.6,280.8L31.2,278.1L30.5,276.4L32.6,276.1L34.4,272.4L31.6,278.3L36.8,279.7L39.5,276.8L39.2,278.5L35.9,280.9L40.1,278.9L41.2,279.7L42.2,279.0L40.7,275.8L42.1,274.4L41.4,273.0L42.4,273.5L45.8,270.2L41.5,275.7L42.8,278.5L46.6,277.5L41.8,279.9L42.4,281.2L40.0,280.0L37.2,281.2L38.7,286.2L37.8,287.8L38.2,285.8L36.9,284.4L33.7,287.4L36.8,284.1L36.6,282.2L31.9,279.2L28.4,283.8L28.5,282.1L26.9,283.0L27.0,281.3L22.9,280.4L20.4,282.1L20.5,280.5L18.2,281.3L18.4,282.4L16.5,282.2L15.6,284.3L13.3,282.2L10.1,282.4L9.7,284.6L13.4,284.4L10.9,285.1L10.3,287.5L10.7,285.3L9.1,285.3L9.9,288.8L12.5,289.4L15.9,286.5L15.6,287.7L16.7,287.7L13.6,287.9L11.9,290.4L13.8,294.2L12.4,291.6L7.7,289.4ZM5.4,304.1L5.9,306.1L6.6,305.3L7.1,307.1L8.0,306.6L6.6,299.3L7.0,304.2L5.4,304.1ZM5.5,318.4L8.7,319.6L6.6,315.4L7.1,317.1L5.5,318.4ZM4.0,334.2L4.2,335.8L5.6,336.0L6.4,333.7L5.9,328.4L4.0,334.2ZM8.3,315.1L8.9,318.1L10.4,319.0L11.7,317.9L11.7,314.6L9.4,312.6L8.3,315.1ZM11.9,296.9L14.1,300.0L16.7,298.8L17.9,292.9L16.2,292.7L13.4,296.1L13.9,297.3L11.9,296.9ZM10.2,312.3L11.4,313.6L11.8,312.6L12.0,314.9L13.9,314.7L15.0,309.9L10.2,312.3ZM21.4,249.7L22.2,250.9L24.3,250.4L25.5,248.1L22.2,247.9L21.5,249.2L22.9,250.1L21.4,249.7ZM25.1,249.1L29.4,246.3L28.3,244.3L26.2,244.8L25.1,249.1ZM47.6,228.7L49.2,230.0L51.9,228.6L52.0,225.1L50.4,227.9L49.7,226.5L47.6,228.7ZM54.4,216.8L56.8,219.2L59.6,217.8L58.6,215.1L54.4,216.8ZM59.7,220.8L60.7,223.6L63.7,223.1L62.3,220.3L61.4,222.4L61.3,220.7L59.7,220.8ZM61.4,209.2L67.8,208.9L68.4,205.9L65.1,208.5L61.4,209.2ZM61.0,214.8L62.0,216.3L63.9,216.2L72.5,212.6L70.1,212.0L69.6,209.9L65.0,211.2L66.4,212.6L63.0,212.8L61.0,214.8ZM95.1,176.7L97.8,175.1L98.9,177.1L100.8,175.1L98.8,173.4L95.1,176.7ZM97.1,183.0L99.3,183.9L98.2,184.5L98.9,186.2L101.5,187.0L102.0,185.7L99.8,185.1L99.5,183.2L98.0,182.1L97.1,183.0ZM107.1,155.2L108.9,155.9L110.2,152.6L108.4,152.7L107.1,155.2ZM113.9,143.9L118.2,141.6L117.0,140.8L117.4,138.1L113.9,143.9ZM114.7,147.4L116.5,147.3L115.9,148.3L121.0,143.3L117.0,144.2L114.7,147.4ZM121.4,93.1L123.9,91.9L123.9,88.9L124.4,90.0L125.6,89.3L125.4,87.3L124.2,87.7L125.3,85.5L121.4,93.1ZM125.4,87.3L125.9,88.5L126.2,86.9L126.4,88.6L127.8,87.7L128.5,84.5L127.2,83.9L127.3,86.5L126.2,85.8L125.4,87.3ZM128.5,86.2L130.5,84.9L131.0,86.4L132.7,83.3L135.4,82.7L135.6,80.8L133.2,80.4L134.5,80.7L134.1,78.9L131.6,80.5L132.7,81.8L131.0,79.9L129.7,80.7L129.2,81.7L130.6,82.1L128.8,82.9L128.9,84.5L129.8,84.1L128.5,86.2ZM133.8,113.9L135.7,116.4L136.7,111.0L133.8,113.9ZM136.3,83.7L141.1,82.0L141.5,78.6L142.5,80.8L146.3,75.3L143.4,75.8L143.5,77.6L142.2,78.4L142.9,76.5L138.6,77.6L139.3,79.7L137.7,79.1L136.3,83.7ZM138.2,69.5L139.8,71.8L141.4,69.2L142.4,70.1L142.7,68.6L142.7,70.1L145.8,67.4L144.9,69.8L142.4,70.7L144.9,72.5L148.8,69.4L147.2,67.5L148.5,64.7L147.1,65.6L147.9,63.1L146.4,62.7L147.6,61.8L145.8,61.9L146.4,60.3L144.7,60.7L146.1,65.9L145.0,64.7L145.0,66.4L143.6,64.8L144.4,66.8L143.4,67.9L143.2,66.5L141.6,67.7L140.9,65.4L141.0,67.9L140.0,66.0L138.2,69.5ZM140.6,73.0L142.3,74.7L144.6,73.3L141.5,72.2L140.6,73.0ZM144.4,79.9L146.5,79.8L150.4,74.4L148.0,78.8L151.5,79.8L153.6,74.5L153.5,77.9L154.9,77.1L155.7,73.0L160.0,72.8L160.7,65.2L159.6,65.7L157.2,62.9L158.2,65.3L156.5,64.5L155.5,65.7L157.7,68.7L155.5,67.7L155.7,70.6L154.7,69.8L152.8,71.4L152.2,73.7L154.8,66.8L152.4,68.0L154.2,63.5L153.6,61.6L150.8,62.0L150.2,64.7L151.2,65.9L149.3,65.7L149.3,67.5L151.8,69.3L149.2,68.2L150.6,71.3L146.7,72.6L146.4,73.7L148.3,74.6L146.8,74.6L148.7,75.5L146.9,75.5L144.4,79.9ZM151.4,61.2L155.2,56.7L155.7,52.0L150.2,57.9L148.8,63.6L149.5,64.3L150.3,62.8L149.9,60.6L151.4,61.2ZM155.6,77.0L159.6,76.2L158.7,73.1L157.2,73.4L156.1,76.0L157.4,76.1L155.6,77.0ZM157.1,61.9L159.4,64.0L161.1,63.6L160.5,61.5L157.6,60.9L157.1,61.9ZM162.4,59.1L166.2,58.3L164.9,59.5L166.1,60.3L169.0,55.1L170.6,56.6L174.4,55.3L172.9,54.2L173.9,53.5L172.9,51.8L175.0,50.6L174.7,48.5L173.5,48.9L174.6,47.0L173.5,46.1L172.2,47.9L172.6,44.5L171.8,45.8L170.2,44.0L170.8,47.2L168.8,43.9L170.4,47.7L167.9,45.7L167.5,48.0L166.1,46.7L169.0,48.6L167.1,48.9L168.2,50.6L166.3,49.0L163.0,50.1L166.1,50.8L163.4,51.8L164.9,53.4L166.0,52.6L165.7,54.3L163.5,54.1L163.4,55.2L166.4,55.1L162.6,57.3L162.4,59.1ZM163.1,68.3L166.5,67.3L165.1,64.4L163.1,68.3ZM165.7,63.2L167.0,66.4L169.6,64.2L168.3,62.8L166.6,63.1L167.8,64.6L165.7,63.2ZM173.9,44.8L176.0,46.2L181.3,44.9L180.8,42.8L183.5,39.8L183.1,37.8L180.2,36.1L180.8,41.4L179.7,38.2L178.4,40.0L176.8,38.7L176.8,40.7L179.6,41.4L175.4,40.9L176.3,43.2L177.6,43.1L176.5,44.4L174.3,43.3L173.9,44.8ZM180.1,34.6L184.1,38.7L186.5,37.6L189.2,32.8L188.4,32.1L187.9,33.2L187.0,31.3L186.1,32.9L184.4,30.2L182.9,30.9L183.4,32.6L181.2,32.1L181.4,34.5L180.1,34.6ZM187.0,37.2L190.0,36.8L190.8,32.8L187.0,37.2ZM187.0,26.0L189.6,31.0L193.3,30.0L190.3,26.9L189.7,28.3L188.2,24.8L187.0,26.0ZM195.6,30.4L197.0,31.4L197.2,30.0L197.6,31.9L199.8,31.3L199.4,26.7L196.9,26.5L195.6,30.4ZM208.7,14.8L209.9,16.5L212.3,15.8L211.4,19.6L212.5,17.7L213.0,19.2L214.1,17.9L215.1,19.0L215.7,17.2L217.2,18.4L218.4,18.0L217.8,16.7L219.4,16.9L219.9,13.2L221.0,13.7L222.6,10.5L220.6,8.5L220.9,11.3L218.6,9.9L219.5,11.8L218.1,14.2L217.8,12.4L215.4,11.8L217.0,14.4L216.0,15.7L214.1,12.6L214.0,13.8L212.4,13.2L213.0,15.3L211.0,13.9L211.5,15.0L208.7,14.8ZM213.6,23.3L216.0,25.4L220.2,25.8L217.5,21.8L217.1,23.4L216.3,21.8L216.5,22.9L215.3,22.1L214.8,23.7L213.6,23.3ZM217.7,21.3L219.9,23.4L220.6,21.4L220.9,24.9L223.0,24.3L222.5,23.2L225.3,20.5L223.8,15.5L222.0,15.5L223.9,17.7L221.2,17.4L221.3,19.8L220.3,17.4L220.7,19.2L219.2,18.8L218.1,20.2L219.1,21.5L217.7,21.3ZM224.3,15.9L227.4,18.6L229.2,15.9L227.5,13.1L225.6,13.3L225.6,11.9L224.4,11.9L224.3,15.9ZM237.5,3.4L240.2,3.9L239.1,5.0L240.9,6.7L246.4,3.9L243.6,4.6L242.8,2.8L244.4,1.7L241.8,1.6L241.8,0.0L239.6,0.5L241.7,2.9L239.0,1.6L237.5,3.4ZM286.6,39.5L290.0,37.8L288.3,38.0L288.7,36.3L286.9,35.2L286.6,39.5Z" fill="#E3E3E3"></path><circle class="om-ovr" cx="11.0" cy="342.4" r="9" fill="#E31119"></circle><circle cx="11.0" cy="342.4" r="9" fill="#E31119"></circle></svg></div>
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
const off=s.off||'stv';const selStv=()=>this.setState({off:'stv'});const selSns=()=>this.setState({off:'sns'});const kk=(f)=>(e)=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();f();}};const offIsStv=off==='stv',offIsSns=off==='sns';const offStvCls='om-reg'+(offIsStv?' on':''),offSnsCls='om-reg'+(offIsSns?' on':''),pinStvCls='om-pin'+(offIsStv?' on':''),pinSnsCls='om-pin'+(offIsSns?' on':''),cardStvCls='om-card'+(offIsStv?' on':''),cardSnsCls='om-card'+(offIsSns?' on':''),keyStv=kk(selStv),keySns=kk(selSns),offPS=offIsStv?'true':'false',offPN=offIsSns?'true':'false';const lineCls='om-line'+(offIsSns?' sns':'');const ex={lineCls,offPS,offPN,selStv,selSns,keyStv,keySns,offIsStv,offIsSns,offStvCls,offSnsCls,pinStvCls,pinSnsCls,cardStvCls,cardSnsCls,rev,revPrev,revNext,revHold,revGo,revPrevL,revNextL,why,stats,pr,faq,isNo:lang==='no',isEn:lang==='en',vidPaused,vidPlaying:!vidPaused,vidToggle,vidLabel,vidCls,vidMove,vidLeave};`;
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
