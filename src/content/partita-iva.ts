import { defineGuide } from '../lib/guide-types';
import type { Helpers } from '../lib/guide-types';

const d = (H: Helpers) => ({ v: H.M.J(2026), f: H.M.J(2026).forfettario });

export default defineGuide({
  id: 'partita-iva',
  group: 'apertura',
  order: 1,
  mini: 'partitaIva',
  tool: 'mini',
  related: ['aprire-partita-iva', 'codice-ateco', 'gestione-separata-inps', 'home'],
  sources: ['dpr633', 'l335', 'l190', 'circInps8'],
  it: {
    slug: 'partita-iva',
    nav: 'Che partita IVA aprire',
    card: 'Professionista, artigiano o commerciante: dove ti iscrivi e quale INPS paghi.',
    title: 'Partita IVA 2026: quale aprire e a quale INPS iscriversi',
    description: 'Partita IVA 2026: in base al tuo lavoro, a quale gestione INPS ti iscrivi, dove registri l’attività, se addebiti la rivalsa del 4% e il limite del forfettario.',
    h1: 'Partita IVA: quale apri e con quale INPS',
    intro: 'La partita IVA che apri dipende dal lavoro che fai: scegli il tipo di lavoro e il calcolatore ti dice a quale previdenza versi, dove ti registri e se puoi addebitare la rivalsa INPS in fattura.',
    resume: (H) => {
      const { v, f } = d(H);
      return `<p>Non esiste una sola partita IVA: il numero è lo stesso per tutti, ma ciò che lo accompagna cambia con il lavoro che fai. Il professionista senza albo, come il consulente, il grafico o lo sviluppatore, apre la partita IVA all’Agenzia delle Entrate e si iscrive alla Gestione separata dell’INPS, dove versa una percentuale del reddito e può addebitare ai clienti una rivalsa del ${H.pct(v.gs.rivalsa, 0)}. Il professionista iscritto a un ordine con cassa propria, come l’avvocato o l’ingegnere, versa invece alla sua cassa. L’artigiano e il commerciante passano dalla Comunicazione unica al Registro delle imprese, che li iscrive anche alla gestione INPS artigiani o commercianti, con un contributo fisso annuo anche senza guadagni. In tutti i casi il regime forfettario è possibile se i ricavi dell’anno prima non superano ${H.eur(f.sogliaRicavi)} e non ci sono cause di esclusione. Il codice ATECO scelto all’apertura decide il coefficiente di redditività del forfettario.</p>`;
    },
    body: (H) => {
      const { v, f } = d(H);
      return `<h2>Partita IVA: quattro strade</h2>
${H.table(['Attività', 'Dove ti registri', 'Previdenza'], [
  ['Professione senza albo o senza cassa', 'Agenzia delle Entrate', 'Gestione separata INPS'],
  ['Professione con cassa propria', 'Agenzia ed ordine professionale', 'Cassa dell’ordine'],
  ['Artigiano', 'Comunicazione unica al Registro imprese', 'Gestione artigiani INPS'],
  ['Commerciante, e-commerce, agente', 'Comunicazione unica al Registro imprese', 'Gestione commercianti INPS'],
], undefined, ['l', 'l', 'l'])}
<p>La dichiarazione di inizio attività è prevista dall’${H.src('dpr633', 'art. 35 del d.P.R. 633/1972')}. L’iscrizione alla Gestione separata per i professionisti senza cassa viene dall’${H.src('l335', 'art. 2 c. 26 della legge 335/1995')}.</p>
<h2>Gestione separata: contributi sul reddito</h2>
<p>Nella ${H.a('gestione-separata-inps', 'Gestione separata')} si paga il ${H.pct(v.gs.aliquotaSenzaCassa, 2)} del reddito nel 2026, senza minimo: se un anno guadagni poco, paghi poco. È la gestione tipica di chi lavora con il computer e vende servizi a imprese. La rivalsa del ${H.pct(v.gs.rivalsa, 0)} in fattura è facoltativa e recupera dal cliente una parte del costo.</p>
<h2>Artigiani e commercianti: contributo fisso</h2>
<p>Chi apre un’impresa artigiana o commerciale paga all’INPS un contributo calcolato almeno su un reddito minimo fissato ogni anno, in quattro rate, anche se l’attività non incassa nulla; sopra quel minimo si paga una percentuale del reddito. Gli importi cambiano ogni anno e questo sito non li calcola: li trovi nella circolare INPS dell’anno per artigiani e commercianti. All’iscrizione al Registro imprese si aggiunge il diritto camerale annuo.</p>
<h2>Il regime: forfettario o ordinario</h2>
<p>Al momento dell’apertura scegli anche il regime fiscale. Il forfettario (${H.src('l190', 'legge 190/2014')}) è aperto a chi resta sotto ${H.eur(f.sogliaRicavi)} di ricavi, con imposta sostitutiva del ${H.pct(f.aliquota, 0)}, o del ${H.pct(f.aliquotaStartup, 0)} per i primi ${f.anniStartup} anni di una nuova attività alle condizioni di legge. Il reddito si calcola con il coefficiente del tuo ${H.a('codice-ateco', 'codice ATECO')}. Chi supera ${H.eur(f.sogliaUscita)} in corso d’anno esce subito dal regime. Se hai anche uno stipendio, leggi ${H.a('partita-iva-e-lavoro-dipendente', 'partita IVA e lavoro dipendente')}.</p>
<h2>I passi successivi</h2>
<p>Una volta deciso il tipo di partita IVA, il calendario dell’apertura è in ${H.a('aprire-partita-iva', 'aprire la partita IVA')}: hai ${v.termini.inizioAttivita} giorni dall’inizio dell’attività. Dal primo giorno devi emettere fatture elettroniche e, se sei in ordinario, applicare l’IVA. L’elenco completo degli adempimenti dell’anno è nella ${H.a('home', 'pagina iniziale')}.</p>`;
    },
    faqs: (H) => {
      const { f } = d(H);
      return [
        { q: 'Uno sviluppatore software con partita IVA è artigiano o professionista?', a: 'Di regola è un professionista senza albo: apre la partita IVA all’Agenzia delle Entrate, non si iscrive al Registro imprese e versa alla Gestione separata dell’INPS. Diventa impresa solo se l’attività è organizzata come tale, per esempio con dipendenti e struttura commerciale propria.' },
        { q: 'Chi vende online con un e-commerce che gestione INPS paga?', a: 'La vendita di beni è un’attività commerciale: serve l’iscrizione al Registro delle imprese con la Comunicazione unica, e l’INPS iscrive il titolare alla gestione commercianti. Ci sono quindi un contributo fisso annuo e il diritto camerale, oltre alle imposte e all’IVA sulle vendite.' },
        { q: `Il limite di ${H.eur(f.sogliaRicavi)} del forfettario vale anche per artigiani e commercianti?`, a: 'Sì. La soglia di ricavi è la stessa per tutte le attività, professionali o d’impresa, e si guarda l’anno precedente. Cambia invece il coefficiente di redditività, che dipende dal codice ATECO: per il commercio è più basso di quello delle professioni, quindi il reddito tassato è minore.' },
        { q: 'Posso avere due attività diverse con la stessa partita IVA?', a: 'Sì, la partita IVA è una sola anche con più attività: indichi un codice ATECO principale e quelli secondari. Nel forfettario ciascuna attività usa il suo coefficiente, e la soglia di ricavi si calcola sommando tutte. Previdenza e iscrizioni dipendono dalla natura di ogni attività.' },
      ];
    },
  },
  en: {
    slug: 'which-vat-number',
    nav: 'Which VAT number',
    card: 'Professional, craftsman or trader: where you register and which INPS you pay.',
    title: 'Partita IVA 2026: which one to open and which INPS scheme',
    description: 'Italian VAT number 2026: by type of work, which INPS scheme you join, where you register, whether you may add the 4% surcharge, and the flat-rate limit.',
    h1: 'Partita IVA: which one you open and with which INPS',
    intro: 'The partita IVA you open depends on your work: choose your type of work and the calculator tells you which pension scheme you pay, where you register and whether you may add the INPS surcharge to invoices.',
    resume: (H) => {
      const { v, f } = d(H);
      return `<p>There is no single kind of partita IVA, Italy’s VAT number for the self-employed: the number works the same for everyone, but what comes with it depends on your work. A professional with no regulated body, such as a consultant, designer or developer, opens the VAT number with the Revenue Agency and joins the INPS separate scheme (Gestione separata), paying a percentage of income and optionally charging clients a ${H.pct(v.gs.rivalsa, 0)} surcharge. A professional in a regulated body with its own fund, such as a lawyer or engineer, pays that fund instead. Craftsmen and traders go through the Comunicazione unica to the Business Register, which also enrols them in the INPS craftsmen or traders scheme, with a fixed yearly contribution even without earnings. In every case the flat-rate scheme (forfettario) is possible if last year’s revenue did not exceed ${H.eur(f.sogliaRicavi)} and no exclusion applies. The ATECO code chosen at opening sets the flat-rate profitability coefficient.</p>`;
    },
    body: (H) => {
      const { v, f } = d(H);
      return `<h2>Partita IVA: four routes</h2>
${H.table(['Activity', 'Where you register', 'Pension scheme'], [
  ['Profession with no regulated body or fund', 'Revenue Agency', 'INPS separate scheme'],
  ['Profession with its own fund', 'Agency and professional body', 'The body’s fund'],
  ['Craftsman', 'Comunicazione unica to the Business Register', 'INPS craftsmen scheme'],
  ['Trader, e-commerce, agent', 'Comunicazione unica to the Business Register', 'INPS traders scheme'],
], undefined, ['l', 'l', 'l'])}
<p>The start-of-business notice is set by ${H.src('dpr633', 'art. 35 of Decree 633/1972')}. Enrolment of professionals without a fund in the separate scheme comes from ${H.src('l335', 'art. 2(26) of Law 335/1995')}.</p>
<h2>Separate scheme: contributions on income</h2>
<p>In the ${H.a('gestione-separata-inps', 'separate scheme')} you pay ${H.pct(v.gs.aliquotaSenzaCassa, 2)} of income in 2026, with no minimum: earn little in a year and you pay little. It is the usual scheme for people who work at a computer and sell services to businesses. The ${H.pct(v.gs.rivalsa, 0)} surcharge on invoices is optional and recovers part of the cost from the client.</p>
<h2>Craftsmen and traders: a fixed contribution</h2>
<p>Anyone opening a craft or trading business pays INPS a contribution worked out at least on a minimum income set each year, in four instalments, even if the business takes nothing; above that minimum a percentage of income applies. The amounts change every year and this site does not work them out: they are in that year’s INPS circular for craftsmen and traders. Registration with the Business Register also brings a yearly chamber of commerce fee.</p>
<h2>The regime: flat-rate or ordinary</h2>
<p>When opening you also choose the tax regime. The flat-rate scheme (${H.src('l190', 'Law 190/2014')}) is open to anyone below ${H.eur(f.sogliaRicavi)} of revenue, with a substitute tax of ${H.pct(f.aliquota, 0)}, or ${H.pct(f.aliquotaStartup, 0)} for the first ${f.anniStartup} years of a new business meeting the legal conditions. Income is worked out with the coefficient of your ${H.a('codice-ateco', 'ATECO code')}. Passing ${H.eur(f.sogliaUscita)} during the year takes you out of the scheme at once. If you also have a salary, read ${H.a('partita-iva-e-lavoro-dipendente', 'VAT number and employment')}.</p>
<h2>Next steps</h2>
<p>Once you know which VAT number you need, the opening timetable is in ${H.a('aprire-partita-iva', 'opening a VAT number')}: you have ${v.termini.inizioAttivita} days from the start of the activity. From day one you must issue electronic invoices and, under the ordinary regime, charge VAT. The full list of the year’s obligations is on the ${H.a('home', 'home page')}.</p>`;
    },
    faqs: (H) => {
      const { f } = d(H);
      return [
        { q: 'Is a freelance software developer a craftsman or a professional in Italy?', a: 'Usually a professional with no regulated body: they open the VAT number with the Revenue Agency, do not join the Business Register and pay the INPS separate scheme. They become a business only if the work is organised as one, for instance with employees and a commercial structure of their own.' },
        { q: 'Which INPS scheme does an online shop owner pay?', a: 'Selling goods is a trading activity: you must register with the Business Register through the Comunicazione unica, and INPS enrols the owner in the traders scheme. So there is a fixed yearly contribution and a chamber of commerce fee, on top of taxes and VAT on sales.' },
        { q: `Does the ${H.eur(f.sogliaRicavi)} flat-rate limit also apply to craftsmen and traders?`, a: 'Yes. The revenue threshold is the same for every activity, professional or business, and it looks at the previous year. What changes is the profitability coefficient, which depends on the ATECO code: for trade it is lower than for professions, so the taxed income is smaller.' },
        { q: 'Can I run two different activities under one VAT number?', a: 'Yes, there is one VAT number even with several activities: you state a main ATECO code and secondary ones. Under the flat-rate scheme each activity uses its own coefficient, and the revenue threshold adds them all up. Pension scheme and registrations depend on the nature of each activity.' },
      ];
    },
  },
});
