import { defineGuide } from '../lib/guide-types';
import type { Helpers } from '../lib/guide-types';

const ej = (H: Helpers) => {
  const g = H.M.J(2026).gs;
  const ex = H.P.exemple.valeurs;
  const cumulo = ex.occasionaleCumulo + ex.occasionaleCompenso;
  const o = H.M.occasionale({ compenso: cumulo, cumuloPrima: 0, sostituto: false, altraCopertura: false, anno: 2026 });
  const sotto = H.M.occasionale({ compenso: ex.occasionaleCumulo, cumuloPrima: 0, sostituto: false, altraCopertura: false, anno: 2026 });
  const r = H.M.contributiGS(ex.reddito, 'senzaCassa', 2026);
  return { g, ex, cumulo, o, sotto, r };
};

export default defineGuide({
  id: 'iscrizione-gestione-separata',
  group: 'inps',
  order: 2,
  mini: 'iscrizione',
  tool: 'mini',
  related: ['gestione-separata-inps', 'prestazione-occasionale', 'aprire-partita-iva', 'partita-iva-e-lavoro-dipendente'],
  sources: ['l335', 'dl269', 'circInps8'],
  it: {
    slug: 'iscrizione-gestione-separata',
    nav: 'Iscrizione Gestione separata',
    card: 'Se devi iscriverti alla Gestione separata INPS e da quale soglia, secondo come lavori.',
    title: 'Iscrizione Gestione separata 2026: chi deve iscriversi',
    description: 'Iscrizione alla Gestione separata INPS 2026: chi è obbligato tra professionisti senza cassa, collaboratori e occasionali oltre soglia, e come si fa online.',
    h1: 'Iscrizione alla Gestione separata: tocca a te?',
    intro: 'Non tutti quelli che lavorano in proprio finiscono nella Gestione separata dell’INPS. Scegli come lavori e, se fai lavoro occasionale, inserisci quanto hai incassato nell’anno: il calcolatore ti dice se l’iscrizione è obbligatoria e quanta parte dei compensi paga contributi.',
    resume: (H) => {
      const { g } = ej(H);
      return `<p>Devi iscriverti alla Gestione separata dell’INPS in tre casi. Il primo: apri la partita IVA per un’attività professionale che non ha una cassa propria, come il consulente, il grafico, lo sviluppatore o il formatore; l’iscrizione si fa all’avvio dell’attività, anche se il primo anno incassi poco. Il secondo: lavori in modo occasionale, senza partita IVA, e nell’anno superi ${H.eur(g.sogliaOccasionale)} di compensi sommando tutti i committenti; da quel momento la parte che eccede paga contributi al ${H.pct(g.aliquotaOccasionali, 2)}, un terzo a tuo carico e due terzi a carico di chi ti paga. Il terzo: sei collaboratore coordinato e continuativo (co.co.co.). Non ti iscrivi invece se sei artigiano o commerciante, perché hai una gestione INPS diversa, né se la tua professione ha la cassa del proprio ordine, come avvocati, ingegneri o commercialisti. L’iscrizione è gratuita e si fa online sul sito dell’INPS; i contributi li paghi solo quando c’è un reddito su cui calcolarli.</p>`;
    },
    body: (H) => {
      const { g, ex, cumulo, o, sotto, r } = ej(H);
      return `<h2>Iscrizione Gestione separata: chi si iscrive e chi no</h2>
${H.table(['Come lavori', 'Gestione separata', 'Dove versi invece'], [
  ['Partita IVA, professione senza cassa', 'Sì, dall’avvio', '—'],
  ['Lavoro occasionale senza partita IVA', `Sì, oltre ${H.eur(g.sogliaOccasionale)} nell’anno`, 'Nulla sotto la soglia'],
  ['Collaborazione coordinata e continuativa', 'Sì', '—'],
  ['Partita IVA da artigiano o commerciante', 'No', 'Gestione artigiani o commercianti'],
  ['Professione ordinistica con cassa', 'No', 'Cassa dell’ordine'],
], 'Fonte: legge 335/1995 e decreto-legge 269/2003', ['l', 'l', 'l'])}
<p>La regola generale sta nella ${H.src('l335', 'legge 335/1995, art. 2 c. 26')}: la Gestione separata raccoglie chi esercita per professione abituale un’attività di lavoro autonomo senza un’altra forma di previdenza obbligatoria legata a quell’attività. Per il lavoro occasionale vale il ${H.src('dl269', 'decreto-legge 269/2003, art. 44 c. 2')}, che fa scattare l’obbligo solo sopra la soglia annua.</p>
<h2>Il lavoro occasionale oltre la soglia</h2>
<p>La soglia di ${H.eur(g.sogliaOccasionale)} si conta sui compensi lordi incassati nell’anno solare da tutti i committenti messi insieme, non cliente per cliente. Sotto la soglia non c’è iscrizione e non ci sono contributi: con ${H.eur(ex.occasionaleCumulo)} incassati la parte soggetta è di ${H.eur(sotto.quotaSoggetta)}. Nell’esempio del calcolatore i compensi arrivano a ${H.eur(cumulo)}: la parte oltre la soglia è ${H.eur(o.quotaSoggetta)} e su quella i contributi sono ${H.eur(o.contributi, 2)}, di cui ${H.eur(o.quotaLavoratore, 2)} a tuo carico. Il committente versa all’INPS l’intera somma con l’F24 e trattiene la tua quota dal compenso; tu devi comunque risultare iscritto, altrimenti il versamento non trova la tua posizione. Se sei già pensionato o hai un’altra previdenza obbligatoria l’aliquota scende al ${H.pct(g.aliquotaAltraCopertura, 0)}, come indica la ${H.src('circInps8', 'circolare INPS 8/2026')}. Il calcolo della ricevuta è nella pagina sulla ${H.a('prestazione-occasionale', 'prestazione occasionale')}.</p>
<h2>Il professionista con partita IVA</h2>
<p>Per il professionista senza cassa non esiste una soglia d’ingresso: ti iscrivi quando inizi, anche con il primo anno vuoto. Luca, consulente informatico in regime ordinario, si è iscritto il giorno in cui ha aperto la partita IVA. Con ${H.eur(ex.reddito)} di reddito oggi versa ${H.eur(r.contributi, 2)} all’anno, calcolati come spiegato nella pagina sulla ${H.a('gestione-separata-inps', 'Gestione separata INPS')}. Se un anno non avesse reddito, non pagherebbe nulla: la Gestione separata non ha un contributo fisso.</p>
<h2>Come si fa l’iscrizione</h2>
<p>Entri nel sito dell’INPS con SPID, CIE o CNS e cerchi il servizio di iscrizione alla Gestione separata. Indichi il tipo di attività (professionista, collaboratore, lavoratore occasionale) e la data di inizio, che per chi ha la partita IVA coincide con quella dichiarata all’Agenzia delle Entrate. Non ci sono costi. Se ti accorgi tardi di dover essere iscritto, regolarizza appena puoi: i contributi restano dovuti dall’inizio e sul ritardo maturano sanzioni civili e interessi. Per i passi di apertura vedi ${H.a('aprire-partita-iva', 'come aprire la partita IVA')}.</p>
<h2>Se sei anche dipendente</h2>
<p>Il lavoro dipendente non ti esonera: per il reddito della partita IVA ti iscrivi comunque, ma paghi l’aliquota ridotta del ${H.pct(g.aliquotaAltraCopertura, 0)} perché hai già un’altra copertura. Le due posizioni restano separate; trovi i dettagli su ${H.a('partita-iva-e-lavoro-dipendente', 'partita IVA e lavoro dipendente')}.</p>`;
    },
    faqs: (H) => {
      const { g } = ej(H);
      return [
        { q: 'Mi iscrivo alla Gestione separata appena apro la partita IVA o dopo il primo incasso?', a: 'Appena apri la partita IVA, se la tua professione non ha una cassa propria. La data di inizio dell’iscrizione coincide con quella dell’attività dichiarata all’Agenzia delle Entrate. Il primo incasso non conta per l’iscrizione: conta per i contributi, che paghi solo sul reddito effettivo dell’anno, con la dichiarazione dell’anno successivo.' },
        { q: 'La soglia occasionale per l’iscrizione all’INPS si conta per committente o in totale?', a: `In totale. Sommi tutti i compensi lordi da lavoro autonomo occasionale incassati nell’anno solare, da qualsiasi committente. Quando la somma supera ${H.eur(g.sogliaOccasionale)} scatta l’obbligo di iscrizione, e i contributi riguardano solo la parte che eccede. Conta la data di incasso, non quella della prestazione o della ricevuta.` },
        { q: 'Superata la soglia occasionale, chi versa all’INPS la mia parte di contributi?', a: 'Il committente. Calcola i contributi sulla parte del compenso oltre la soglia, trattiene dalla ricevuta il terzo a tuo carico, aggiunge i due terzi suoi e versa tutto con l’F24. Tu devi comunicargli quanto hai già incassato nell’anno da altri e risultare iscritto alla Gestione separata, altrimenti la posizione non si allinea.' },
        { q: 'Ho la partita IVA da commerciante: devo iscrivermi anche alla Gestione separata?', a: 'Per l’attività di commercio no: versi alla gestione commercianti dell’INPS, che si apre con la Comunicazione unica alla Camera di commercio. La Gestione separata entra in gioco solo se svolgi anche un’attività professionale distinta, senza cassa, che produce un reddito di lavoro autonomo separato. È un caso da verificare con il tuo consulente.' },
        { q: 'Cosa rischio se mi iscrivo in ritardo alla Gestione separata?', a: 'I contributi sono dovuti comunque dalla data di inizio dell’attività o dal superamento della soglia occasionale. Iscrivendoti tardi li versi in ritardo, con sanzioni civili e interessi calcolati dall’INPS. Prima regolarizzi, meno paghi. Anche i mesi di pensione si accreditano solo quando i contributi risultano versati.' },
      ];
    },
  },
  en: {
    slug: 'inps-separate-scheme-registration',
    nav: 'Separate scheme registration',
    card: 'Whether you must join the INPS separate scheme, and from what threshold, depending on how you work.',
    title: 'Gestione separata registration 2026: who must join it',
    description: 'Gestione separata registration 2026: who must join the separate scheme, from freelancers with no fund to occasional workers over the limit, and how to do it.',
    h1: 'Joining the INPS separate scheme: does it apply to you? (gestione separata registration)',
    intro: 'Not everyone who works for themselves in Italy ends up in the INPS separate scheme (Gestione separata). Pick how you work and, for occasional work, enter what you have received this year: the calculator tells you whether registration is compulsory and how much of your fees pays contributions.',
    resume: (H) => {
      const { g } = ej(H);
      return `<p>You must join the INPS separate scheme in three cases. First, you open a VAT number (partita IVA) for a professional activity that has no pension fund of its own, such as consultant, designer, developer or trainer; you register when you start, even if you earn little in the first year. Second, you do occasional work without a VAT number and in the year your fees from all clients together go above ${H.eur(g.sogliaOccasionale)}; from then on the excess pays contributions at ${H.pct(g.aliquotaOccasionali, 2)}, one third paid by you and two thirds by whoever pays you. Third, you are a coordinated and continuous collaborator (co.co.co.). You do not join if you are a craftsman or trader, who have their own INPS scheme, or if your profession has a fund run by its professional body, as lawyers, engineers and accountants do. Registration is free and done online on the INPS website; contributions are only due when there is income to charge them on.</p>`;
    },
    body: (H) => {
      const { g, ex, cumulo, o, sotto, r } = ej(H);
      return `<h2>Gestione separata registration: who joins and who does not</h2>
${H.table(['How you work', 'Separate scheme', 'Where you pay instead'], [
  ['VAT number, profession with no fund', 'Yes, from the start', '—'],
  ['Occasional work, no VAT number', `Yes, above ${H.eur(g.sogliaOccasionale)} a year`, 'Nothing below the threshold'],
  ['Coordinated and continuous collaboration', 'Yes', '—'],
  ['VAT number as craftsman or trader', 'No', 'Craftsmen or traders scheme'],
  ['Regulated profession with its own fund', 'No', 'The professional body’s fund'],
], 'Source: Law 335/1995 and Decree-Law 269/2003', ['l', 'l', 'l'])}
<p>The general rule is in ${H.src('l335', 'Law 335/1995, art. 2(26)')}: the separate scheme covers people who habitually work on their own account without another compulsory pension scheme linked to that activity. For occasional work, ${H.src('dl269', 'Decree-Law 269/2003, art. 44(2)')} brings in the duty only above the annual threshold.</p>
<h2>Occasional work above the threshold</h2>
<p>The ${H.eur(g.sogliaOccasionale)} threshold is counted on gross fees received in the calendar year from all clients together, not client by client. Below it there is no registration and nothing to pay: on ${H.eur(ex.occasionaleCumulo)} received, the part subject to contributions is ${H.eur(sotto.quotaSoggetta)}. In the calculator’s example fees reach ${H.eur(cumulo)}: the part above the threshold is ${H.eur(o.quotaSoggetta)}, contributions on it are ${H.eur(o.contributi, 2)} and your share is ${H.eur(o.quotaLavoratore, 2)}. The client pays the whole amount to INPS by F24 and deducts your share from the fee; you still have to be registered, or the payment has no account to land in. If you are retired or already in another compulsory scheme the rate drops to ${H.pct(g.aliquotaAltraCopertura, 0)}, as ${H.src('circInps8', 'INPS circular 8/2026')} sets out. The receipt itself is worked out on the ${H.a('prestazione-occasionale', 'occasional work')} page.</p>
<h2>Freelancers with a VAT number</h2>
<p>A freelancer with no fund has no entry threshold: you register when you start, even if the first year brings nothing in. Luca, an IT consultant under the ordinary regime, registered on the day he opened his VAT number. On income of ${H.eur(ex.reddito)} he now pays ${H.eur(r.contributi, 2)} a year, worked out as explained on the ${H.a('gestione-separata-inps', 'INPS separate scheme')} page. In a year with no income he would pay nothing: the scheme has no fixed contribution.</p>
<h2>How to register</h2>
<p>Log in to the INPS website with SPID, CIE or CNS (the Italian digital identity options) and find the separate scheme registration service. You state the kind of activity (freelancer, collaborator, occasional worker) and the start date, which for a VAT number is the one declared to the Revenue Agency (Agenzia delle Entrate). It costs nothing. If you find out late that you should have joined, put it right quickly: contributions are owed from the start and INPS adds civil penalties and interest for the delay. For the opening steps, see ${H.a('aprire-partita-iva', 'how to open a VAT number')}.</p>
<h2>If you are also an employee</h2>
<p>Being employed does not exempt you: you still register for your self-employed income, but you pay the reduced ${H.pct(g.aliquotaAltraCopertura, 0)} rate because you already have other cover. The two positions stay apart; details are on ${H.a('partita-iva-e-lavoro-dipendente', 'VAT number and employment')}.</p>`;
    },
    faqs: (H) => {
      const { g } = ej(H);
      return [
        { q: 'Do I join the separate scheme when I open my VAT number or after my first payment?', a: 'When you open the VAT number, if your profession has no fund of its own. Your registration starts on the activity start date declared to the Revenue Agency. Your first payment does not matter for registration: it matters for contributions, which you pay only on the income you actually earn, through the following year’s tax return.' },
        { q: 'Is the occasional-work threshold for INPS counted per client or in total?', a: `In total. You add up all the gross occasional self-employed fees received in the calendar year, from any client. Once the sum goes above ${H.eur(g.sogliaOccasionale)} you must register, and contributions apply only to the excess. What counts is the date you are paid, not the date of the work or of the receipt.` },
        { q: 'Once over the occasional threshold, who pays my share of contributions to INPS?', a: 'The client. It works out contributions on the part of the fee above the threshold, deducts your third from the receipt, adds its own two thirds and pays it all by F24. You must tell the client how much you have already received from others in the year and be registered in the separate scheme, or your account will not match.' },
        { q: 'I hold a trader’s VAT number: do I also have to join the separate scheme?', a: 'Not for the trading activity: you pay into the INPS traders’ scheme, opened through the single notice (Comunicazione unica) to the Chamber of Commerce. The separate scheme only comes in if you also run a distinct professional activity, with no fund, producing separate self-employed income. That is a case to check with your adviser.' },
        { q: 'What happens if I join the separate scheme late?', a: 'Contributions are owed anyway from the start of the activity or from the moment you crossed the occasional threshold. Joining late means paying late, with civil penalties and interest worked out by INPS. The sooner you put it right, the less you pay. Pension months are only credited once the contributions show as paid.' },
      ];
    },
  },
});
