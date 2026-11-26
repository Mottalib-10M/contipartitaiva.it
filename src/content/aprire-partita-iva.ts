import { defineGuide } from '../lib/guide-types';
import type { Helpers } from '../lib/guide-types';

const d = (H: Helpers) => {
  const v = H.M.J(2026);
  const inizio = H.M.isoDe(2026, 1, 10);
  return { v, inizio, fine: H.M.termine30(inizio, 2026) };
};

export default defineGuide({
  id: 'aprire-partita-iva',
  group: 'apertura',
  order: 2,
  mini: 'apertura',
  tool: 'mini',
  related: ['partita-iva', 'codice-ateco', 'iscrizione-gestione-separata', 'chiudere-partita-iva'],
  sources: ['dpr633', 'tuIva', 'l190'],
  it: {
    slug: 'aprire-partita-iva',
    nav: 'Aprire la partita IVA',
    card: 'Entro quando dichiarare l’inizio dell’attività e cosa fare dopo.',
    title: 'Aprire partita IVA 2026: entro quando e come si fa',
    description: 'Aprire la partita IVA nel 2026: termine di 30 giorni dall’inizio dell’attività, modello AA9/12 o Comunicazione unica, costi, codice ATECO e regime fiscale.',
    h1: 'Aprire la partita IVA: entro quando e come',
    intro: 'Aprire partita IVA: inserisci il giorno in cui inizi a lavorare: il calcolatore ti dice l’ultimo giorno utile per la dichiarazione e quale strada seguire.',
    resume: (H) => {
      const { v, inizio, fine } = d(H);
      return `<p>La partita IVA si apre con la dichiarazione di inizio attività, da presentare entro ${v.termini.inizioAttivita} giorni dal giorno in cui l’attività comincia davvero: il primo incarico, la prima vendita, l’apertura del locale. Se inizi il ${H.date(inizio)}, l’ultimo giorno utile è il ${H.date(fine)}. Il professionista e chi non deve iscriversi al Registro delle imprese usa il modello AA9/12, che può inviare da solo online dall’area riservata dell’Agenzia delle Entrate, senza costi, oppure tramite un intermediario. Artigiani, commercianti e imprese usano invece la Comunicazione unica al Registro delle imprese, che in un solo invio apre la partita IVA e comunica l’attività all’INPS e, se serve, all’INAIL. Nel modello si indicano il codice ATECO, il luogo dell’attività e il regime fiscale scelto, ordinario o forfettario. Il numero di partita IVA viene assegnato subito e va riportato su ogni fattura.</p>`;
    },
    body: (H) => {
      const { v } = d(H);
      return `<h2>Aprire partita IVA: il termine</h2>
<p>L’obbligo è nell’${H.src('dpr633', 'art. 35 del d.P.R. 633/1972')}; dal 2027 lo stesso termine passa all’art. 68 del ${H.src('tuIva', 'testo unico IVA')}. I ${v.termini.inizioAttivita} giorni si contano dal giorno di inizio e, se l’ultimo cade di sabato, domenica o in un giorno festivo, il calcolatore lo sposta al primo giorno lavorativo. Aprire in ritardo comporta una sanzione, che si riduce con il ravvedimento se ti accorgi da solo del ritardo.</p>
<h2>Le due strade</h2>
${H.table(['Chi sei', 'Modello', 'Dove'], [
  ['Professionista, con o senza albo', 'AA9/12', 'Area riservata dell’Agenzia o intermediario'],
  ['Artigiano, commerciante, impresa individuale', 'Comunicazione unica', 'Registro delle imprese della Camera di commercio'],
], undefined, ['l', 'l', 'l'])}
<p>Con il modello AA9/12 l’apertura è gratuita. La Comunicazione unica ha invece costi di segreteria e bollo e fa partire il diritto camerale annuo; questi importi non li abbiamo riletti sulle fonti ufficiali e non li riportiamo.</p>
<h2>Cosa decidere prima di inviare</h2>
<p>Tre scelte vanno fatte nel modello. La prima è il ${H.a('codice-ateco', 'codice ATECO')}, che descrive l’attività e, nel forfettario, fissa il coefficiente di redditività. La seconda è il regime: il forfettario (${H.src('l190', 'legge 190/2014')}) si sceglie barrando la casella apposita, se rispetti i requisiti; altrimenti sei in ordinario. La terza è il domicilio fiscale dell’attività, che può essere casa tua. Il tipo di partita IVA e la previdenza giusta sono spiegati in ${H.a('partita-iva', 'quale partita IVA aprire')}.</p>
<h2>Dopo l’apertura</h2>
<p>Il professionista senza cassa deve iscriversi da solo alla Gestione separata dell’INPS: vedi ${H.a('iscrizione-gestione-separata', 'iscrizione alla Gestione separata')}. Chi è iscritto a un ordine comunica la partita IVA alla propria cassa. Serve poi un modo per emettere fatture elettroniche, gratuito con i servizi dell’Agenzia o a pagamento con un software, e un conto da cui pagare l’F24 online. Un conto corrente dedicato non è obbligatorio per la persona fisica, ma semplifica i controlli.</p>
<h2>Prima fattura</h2>
<p>La prima fattura va emessa entro ${v.termini.fattura} giorni dalla prima prestazione. Se sei in forfettario non applichi l’IVA e, sopra ${H.eur(v.bollo.soglia, 2)}, aggiungi il bollo di ${H.eur(v.bollo.importo)}; se sei in ordinario applichi l’IVA e, se il cliente è un’impresa, subisci la ritenuta del ${H.pct(v.ritenuta.autonomo, 0)}.</p>`;
    },
    faqs: () => [
      { q: 'Posso fare il primo lavoro e aprire la partita IVA dopo?', a: 'Sì, entro il termine di trenta giorni dall’inizio dell’attività: il primo lavoro è proprio ciò che fa partire il conteggio. Oltre quel termine l’apertura è tardiva e c’è una sanzione. Se il lavoro è davvero occasionale, valuta prima la ricevuta per prestazione occasionale.' },
      { q: 'Aprire la partita IVA da soli online è davvero gratuito?', a: 'Per il professionista sì: il modello AA9/12 si invia dall’area riservata dell’Agenzia delle Entrate con SPID, CIE o CNS, senza alcun costo. Si paga solo se ti rivolgi a un intermediario. Per artigiani e commercianti la Comunicazione unica ha invece costi camerali.' },
      { q: 'Quale indirizzo metto nel modello se lavoro da casa?', a: 'Puoi indicare la tua abitazione come luogo di esercizio dell’attività e come domicilio fiscale. Non serve un ufficio separato. Se in futuro apri uno studio o un locale, comunichi la variazione con lo stesso modello entro trenta giorni dal cambiamento.' },
      { q: 'Il regime forfettario si sceglie all’apertura o dopo?', a: 'Si sceglie nel modello di apertura, se rispetti i requisiti. Per gli anni successivi il regime si applica di fatto, con il comportamento tenuto, e lo si conferma nella dichiarazione dei redditi. Se perdi i requisiti, passi all’ordinario dall’anno dopo, o subito oltre la soglia di uscita.' },
    ],
  },
  en: {
    slug: 'open-vat-number',
    nav: 'Opening a VAT number',
    card: 'The deadline to declare the start of business and what comes next.',
    title: 'Aprire partita IVA 2026: how to open one and by when',
    description: 'Opening an Italian VAT number in 2026: the 30-day deadline from the start of work, form AA9/12 or Comunicazione unica, costs, ATECO code and tax regime.',
    h1: 'Opening an Italian VAT number: by when and how (aprire partita IVA)',
    intro: 'Aprire partita IVA: enter the day you start working: the calculator gives the last day for your start-of-business notice and the route to follow.',
    resume: (H) => {
      const { v, inizio, fine } = d(H);
      return `<p>You open an Italian VAT number (partita IVA) with a start-of-business notice, filed within ${v.termini.inizioAttivita} days of the day the activity really begins: the first assignment, the first sale, the opening of premises. If you start on ${H.date(inizio)}, the last day is ${H.date(fine)}. Professionals and anyone not required to join the Business Register use form AA9/12, which they can send themselves online from the Revenue Agency’s reserved area, free of charge, or through an intermediary. Craftsmen, traders and businesses use the Comunicazione unica to the Business Register instead, which in one filing opens the VAT number and notifies INPS and, where needed, INAIL. The form states the ATECO activity code, the place of business and the chosen tax regime, ordinary or flat-rate. The VAT number is issued at once and must appear on every invoice.</p>`;
    },
    body: (H) => {
      const { v } = d(H);
      return `<h2>Aprire partita IVA: the deadline</h2>
<p>The obligation is in ${H.src('dpr633', 'art. 35 of Decree 633/1972')}; from 2027 the same deadline moves to art. 68 of the ${H.src('tuIva', 'consolidated VAT code')}. The ${v.termini.inizioAttivita} days run from the starting day and, if the last one falls on a weekend or holiday, the calculator moves it to the next working day. Opening late carries a penalty, reduced through voluntary correction if you spot the delay yourself.</p>
<h2>The two routes</h2>
${H.table(['Who you are', 'Form', 'Where'], [
  ['Professional, regulated or not', 'AA9/12', 'Agency reserved area or an intermediary'],
  ['Craftsman, trader, sole business', 'Comunicazione unica', 'Business Register at the Chamber of Commerce'],
], undefined, ['l', 'l', 'l'])}
<p>Opening with form AA9/12 is free. The Comunicazione unica carries filing and stamp fees and triggers the yearly chamber of commerce fee; we have not reread these amounts at official sources and do not quote them.</p>
<h2>What to decide before filing</h2>
<p>The form needs three choices. The first is the ${H.a('codice-ateco', 'ATECO code')}, describing the activity and, under the flat-rate scheme, setting the profitability coefficient. The second is the regime: the flat-rate scheme (${H.src('l190', 'Law 190/2014')}) is chosen by ticking the relevant box, if you meet the conditions; otherwise you are under the ordinary regime. The third is the business’s tax address, which can be your home. Which VAT number and pension scheme you need is explained in ${H.a('partita-iva', 'which VAT number to open')}.</p>
<h2>After opening</h2>
<p>A professional with no fund must join the INPS separate scheme themselves: see ${H.a('iscrizione-gestione-separata', 'joining the separate scheme')}. Members of a regulated body notify their fund of the VAT number. You then need a way to issue electronic invoices, free with the Agency’s services or paid with software, and an account from which to pay the F24 online. A dedicated bank account is not compulsory for an individual, but it makes checks easier.</p>
<h2>First invoice</h2>
<p>The first invoice is due within ${v.termini.fattura} days of the first job. Under the flat-rate scheme you charge no VAT and, above ${H.eur(v.bollo.soglia, 2)}, add ${H.eur(v.bollo.importo)} of stamp duty; under the ordinary regime you charge VAT and, if the client is a business, they withhold ${H.pct(v.ritenuta.autonomo, 0)}.</p>`;
    },
    faqs: () => [
      { q: 'Can I do my first job and open the VAT number afterwards?', a: 'Yes, within thirty days of the start of the activity: the first job is exactly what starts the clock. After that the opening is late and a penalty applies. If the work really is a one-off, consider an occasional-work receipt first instead of opening a VAT number.' },
      { q: 'Is opening a VAT number online by yourself really free?', a: 'For a professional, yes: form AA9/12 is sent from the Revenue Agency’s reserved area with SPID, CIE or CNS digital identity, at no cost. You only pay if you use an intermediary. For craftsmen and traders the Comunicazione unica carries chamber of commerce costs instead.' },
      { q: 'Which address goes on the form if I work from home?', a: 'You can give your home as both the place of business and the tax address. No separate office is needed. If you later open a studio or premises, you report the change on the same form within thirty days of it happening.' },
      { q: 'Is the flat-rate scheme chosen at opening or later?', a: 'It is chosen on the opening form, if you meet the conditions. In later years the regime applies through how you actually behave and is confirmed in the income tax return. If you lose the conditions, you move to the ordinary regime the next year, or at once above the exit threshold.' },
    ],
  },
});
