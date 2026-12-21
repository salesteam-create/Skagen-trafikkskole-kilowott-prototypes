const { B, I, gBadge, gBadgeSm, stars, pill, head, faqBlock, FAQ_JS, page } = require('./lib');

const no = {
  eyebrow: 'Stavanger og Sandnes · siden 1998',
  h1a: 'Trafikkskole i Stavanger og Sandnes', h1b: 'siden 1998',
  lead: 'Vi hjelper deg trygt fram til førerkortet, fra første kjøretime til førerprøven. Manuell eller automat, på norsk eller engelsk.',
  cta1: 'Bestill første kjøretime', cta2: 'Se priser',
  rating: '4,2 av 5 på Google', ratingSub: '44 anmeldelser',
  altHero: 'Kort film: kjøring på landevei, i skog og i mørket',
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
  offer: '15 % rabatt for nye elever i klasse B', offerSub: 'Gjelder oppstart før 31.12.2026', see: 'Se avdeling', call: 'Ring',
  ctaH: 'Klar for første kjøretime?', ctaP: 'Velg førerkort og avdeling, så finner vi en tid som passer deg.', ctaB1: 'Bestill time', ctaB2: 'Kontakt oss',
  altCta: 'Ung elev med hendene på rattet i sin første kjøretime',
};
const en = {
  eyebrow: 'Stavanger and Sandnes · since 1998',
  h1a: 'Driving school in Stavanger and Sandnes', h1b: 'since 1998',
  lead: 'We help you get your licence safely, from your first lesson to the driving test. Manual or automatic, in Norwegian or English.',
  cta1: 'Book your first lesson', cta2: 'See prices',
  rating: '4.2 out of 5 on Google', ratingSub: '44 reviews',
  altHero: 'Short film: driving on country roads, through forest and at night',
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
  offer: '15% off for new class B students', offerSub: 'For students starting before 31.12.2026', see: 'See office', call: 'Call',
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
  thH: 'Teori', thAlt: 'Lærer som underviser en klasse med unge elever', th: ['Trafikalt grunnkurs med førstehjelp', 'Trafikant i mørket', 'Gratis teorifilm.no i 24 måneder (klasse B)', 'Nettbasert teorikurs, live på Teams'],
  thLead: 'Teorien gir deg grunnlaget: trafikkregler, risikoforståelse og førstehjelp, på kurs og i ditt eget tempo.', thBtn: 'Se kurs og datoer', pcLead: 'Med en trafikklærer ved siden av bygger du trygghet bak rattet, fra første kjøretime til førerprøven.', pcBtn: 'Bestill kjøretime',
  pcH: 'Praksis', pcAlt: 'Elev som kjører bil med trafikklæreren i passasjersetet', pc: ['Kjøretimer med trafikklærer, manuell eller automat', 'Sikkerhetskurs på øvingsbane', 'Sikkerhetskurs på veg', 'Trinnvurderinger og førerprøve'],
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
  thH: 'Theory', thAlt: 'Teacher giving a class to young students', th: ['Basic traffic course with first aid', 'Night-time traffic course', 'Free teorifilm.no for 24 months (class B)', 'Online theory course, live on Teams'],
  thLead: 'Theory gives you the foundation: traffic rules, risk awareness and first aid, in class and at your own pace.', thBtn: 'See courses and dates', pcLead: 'With an instructor beside you, you build confidence behind the wheel, from the first lesson to the driving test.', pcBtn: 'Book a driving lesson',
  pcH: 'Practice', pcAlt: 'Student driving with the instructor in the passenger seat', pc: ['Driving lessons with an instructor, manual or automatic', 'Safety course on a training track', 'Road safety course', 'Stage assessments and the driving test'],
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
<div class="tp-img"><img src="${B('h_theory3')}" alt="{{t.thAlt}}"></div>
</div><span class="tp-dim" aria-hidden="true"></span></div></div>
<div class="tp-panel tp-dark tp-flip"><div class="tp-in"><div class="tp-grid">
<div class="tp-tx"><div class="tp-txi">
<span class="tp-num">02</span>
<h3 class="tp-h">{{t.pcH}}</h3>
<p class="tp-lead">{{t.pcLead}}</p>
<div class="tp-list"><sc-for list="{{t.pc}}" as="x" hint-placeholder-count="4"><span class="tp-li"><span aria-hidden="true" class="tp-ck">${I.check}</span><span>{{x}}</span></span></sc-for></div>
<a class="btn btn-red" href="Bestill.dc.html" style="align-self:flex-start">{{t.pcBtn}}${I.arrow}</a>
</div></div>
<div class="tp-img"><img src="${B('h_prac3')}" alt="{{t.pcAlt}}"></div>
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

<section style="${sec};background:#F6F6F6">
<div class="wrap" style="display:flex;flex-direction:column;gap:44px">
${head('{{t.flEb}}', '{{t.flH}}', '{{t.flLead}}', false, false, '{{t.flH2}}')}
<div class="hs" style="display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:14px">
<sc-for list="{{t.fl}}" as="x" hint-placeholder-count="3"><div class="dcard" style="padding:0 0 22px;overflow:hidden;display:flex;flex-direction:column;gap:16px"><div style="overflow:hidden;aspect-ratio:4 / 3;background:#EDEDED"><img src="{{x.img}}" alt="{{x.alt}}" style="width:100%;height:100%;object-fit:cover;display:block"></div><div style="padding:0 20px;display:flex;flex-direction:column;gap:4px"><span style="font-weight:600;font-size:16px">{{x.name}}</span><span style="font-size:14px;line-height:1.55;color:#6B6B6B">{{x.p}}</span></div></div></sc-for>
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

<section class="dk" style="${sec};background:#0E0E0E;color:#fff;border-top:1px solid #222">
<div class="wrap" style="display:flex;flex-direction:column;gap:40px">
<div style="display:flex;flex-wrap:wrap;justify-content:space-between;align-items:flex-end;gap:20px 40px">${head('{{t.arEb}}', '{{t.arH}}', '', false, true, '{{t.arH2}}')}<a class="btn btn-ghost" href="Lappen.dc.html" style="flex:none">{{t.arAll}}${I.arrow}</a></div>
<div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,480px),1fr));gap:1px;background:#262626;border:1px solid #262626">
<sc-for list="{{t.ar}}" as="x" hint-placeholder-count="2"><a class="card" href="{{x.href}}" style="background:#0E0E0E;color:#fff;padding:14px;display:flex;flex-direction:row;flex-wrap:wrap;gap:20px;align-items:stretch"><span style="flex:0 0 200px;max-width:100%;border-radius:6px;overflow:hidden;aspect-ratio:4 / 3;background:#161616"><img src="{{x.img}}" alt="{{x.alt}}" style="width:100%;height:100%;object-fit:cover;display:block"></span><span style="flex:1 1 200px;display:flex;flex-direction:column;gap:10px;padding:6px 0"><span style="font-family:Google Sans Flex,system-ui,sans-serif;font-weight:500;letter-spacing:-0.02em;font-size:22px;line-height:1.2;color:#fff">{{x.h}}</span><span style="font-size:14px;line-height:1.6;color:#A3A3A3">{{x.p}}</span><span style="margin-top:auto;font-size:14px;color:#fff;text-decoration:underline;text-underline-offset:4px">{{t.readMore}}</span></span></a></sc-for>
</div>
</div>
</section>

<section class="dk" style="background:#0E0E0E;padding:10px 0">
<div class="wide" style="display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,460px),1fr));gap:10px">
<div style="position:relative;border-radius:6px;overflow:hidden;min-height:520px;display:flex;align-items:flex-end;justify-content:flex-start;text-align:left;background:#000"><img src="${B('h_cta2')}" alt="{{t.altCta}}" style="position:absolute;inset:0;width:100%;height:100%;object-fit:cover;object-position:center 35%"><span aria-hidden="true" style="position:absolute;inset:0;background:linear-gradient(to top,rgba(0,0,0,0.88) 0%,rgba(0,0,0,0.55) 38%,rgba(0,0,0,0) 72%)"></span><div style="position:relative;display:flex;flex-direction:column;align-items:flex-start;gap:14px;padding:clamp(24px,3vw,40px);max-width:480px"><span class="pill pill-dk" style="align-self:flex-start"><i></i>{{t.ctaEb}}</span><h2 style="font-size:clamp(30px,3.2vw,44px);line-height:1.05;color:#fff">{{t.ctaH}}</h2><p style="margin:0;font-size:16px;line-height:1.6;color:#E6E6E6">{{t.ctaP}}</p><a class="btn btn-red" href="Bestill.dc.html">{{t.ctaB1}}${I.arrow}</a></div></div>
<div style="position:relative;border-radius:6px;overflow:hidden;min-height:520px;display:flex;align-items:flex-end;justify-content:flex-start;text-align:left;background:#000"><img src="${B('h_par2')}" alt="{{t.altPar}}" style="position:absolute;inset:0;width:100%;height:100%;object-fit:cover;object-position:85% 35%"><span aria-hidden="true" style="position:absolute;inset:0;background:linear-gradient(to top,rgba(0,0,0,0.88) 0%,rgba(0,0,0,0.55) 38%,rgba(0,0,0,0) 72%)"></span><div style="position:relative;display:flex;flex-direction:column;align-items:flex-start;gap:14px;padding:clamp(24px,3vw,40px);max-width:480px"><span class="pill pill-dk" style="align-self:flex-start"><i></i>{{t.parEb2}}</span><h2 style="font-size:clamp(30px,3.2vw,44px);line-height:1.05;color:#fff">{{t.parH}}</h2><p style="margin:0;font-size:16px;line-height:1.6;color:#E6E6E6">{{t.parP2}}</p><a class="btn btn-red" href="Foreldre.dc.html">{{t.parCta}}${I.arrow}</a></div></div>
</div>
</section>

<section style="${sec}">
<div class="wrap" style="display:flex;flex-direction:column;gap:44px">
${head('{{t.locEb}}', '{{t.locH}}', '{{t.locLead}}', false, false, '{{t.locH2}}')}
<div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,380px),1fr));gap:14px">
<div class="dcard" style="padding:0 0 24px;overflow:hidden;display:flex;flex-direction:column;gap:20px">
<div style="overflow:hidden;aspect-ratio:16 / 9;background:#F6F6F6"><img src="${B('h_stv')}" alt="{{t.stvAlt}}" style="width:100%;height:100%;object-fit:cover;display:block"></div>
<div style="padding:0 24px;display:flex;flex-direction:column;gap:8px"><h3 style="font-size:26px">Stavanger</h3>
<span style="display:flex;align-items:center;gap:8px;color:#6B6B6B;font-size:16px">${I.pin}Kannikgata 22, 4008 Stavanger</span>
<a href="tel:+4751567310" style="display:flex;align-items:center;gap:8px;color:#000;text-decoration:none;min-height:32px;font-size:16px">${I.phone}51 56 73 10</a>
<a href="mailto:kontor@skagentrafikkskole.no" style="display:flex;align-items:center;gap:8px;color:#000;text-decoration:none;min-height:32px;font-size:16px">${I.mail}kontor@skagentrafikkskole.no</a></div>
<div style="padding:0 12px;display:flex;gap:8px;flex-wrap:wrap"><a class="btn btn-red" href="Stavanger.dc.html">{{t.see}}${I.arrow}</a><a class="btn btn-line" href="tel:+4751567310">${I.phone}{{t.call}}</a></div>
</div>
<div class="dcard" style="padding:0 0 24px;overflow:hidden;display:flex;flex-direction:column;gap:20px">
<div style="position:relative;overflow:hidden;aspect-ratio:16 / 9;background:#F6F6F6"><img src="${B('h_sns')}" alt="{{t.snsAlt}}" style="width:100%;height:100%;object-fit:cover;display:block"><span style="position:absolute;top:12px;left:12px;padding:7px 12px;border-radius:999px;background:#E31119;color:#fff;font-size:14px;font-weight:600">{{t.offer}}</span></div>
<div style="padding:0 24px;display:flex;flex-direction:column;gap:8px"><h3 style="font-size:26px">Sandnes</h3>
<span style="display:flex;align-items:center;gap:8px;color:#6B6B6B;font-size:16px">${I.pin}Jærveien 15, 4319 Sandnes</span>
<a href="tel:+4751662184" style="display:flex;align-items:center;gap:8px;color:#000;text-decoration:none;min-height:32px;font-size:16px">${I.phone}51 66 21 84</a>
<a href="mailto:sandnes@skagentrafikkskole.no" style="display:flex;align-items:center;gap:8px;color:#000;text-decoration:none;min-height:32px;font-size:16px">${I.mail}sandnes@skagentrafikkskole.no</a></div>
<div style="padding:0 12px;display:flex;gap:8px;flex-wrap:wrap"><a class="btn btn-red" href="Sandnes.dc.html">{{t.see}}${I.arrow}</a><a class="btn btn-line" href="tel:+4751662184">${I.phone}{{t.call}}</a></div>
</div>
</div>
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
const ex={rev,revPrev,revNext,revHold,revGo,revPrevL,revNextL,why,stats,pr,faq,isNo:lang==='no',isEn:lang==='en',vidPaused,vidPlaying:!vidPaused,vidToggle,vidLabel,vidCls,vidMove,vidLeave};`;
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
