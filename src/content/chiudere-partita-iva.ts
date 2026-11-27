import { defineGuide } from '../lib/guide-types';
import type { Helpers } from '../lib/guide-types';

const d = (H: Helpers) => {
  const v = H.M.J(2026);
  const fine = H.M.isoDe(2026, 12, 31);
  const chiusura = H.M.termine30(fine, 2026);
  const iva = H.M.calendarioIva(2026), red = H.M.calendarioRedditi(2027);
  return { v, fine, chiusura, iva, red };
};

export default defineGuide({
  id: 'chiudere-partita-iva',
  group: 'apertura',
  order: 5,
  mini: 'chiusura',
  tool: 'mini',
  related: ['aprire-partita-iva', 'dichiarazione-iva', 'modello-redditi-pf', 'home'],
  sources: ['dpr633', 'dpr322', 'tuIva'],
  it: {
    slug: 'chiudere-partita-iva',
    nav: 'Chiudere la partita IVA',
    card: 'Entro quando comunicare la cessazione e quali scadenze restano.',
    title: 'Chiudere partita IVA 2026: termine e ultime scadenze',
    description: 'Chiudere la partita IVA nel 2026: entro quanti giorni comunicarlo, ultime dichiarazioni IVA e dei redditi, contributi da saldare e fatture ancora aperte.',
    h1: 'Chiudere la partita IVA: entro quando e cosa resta',
    intro: 'Per chiudere partita IVA in regola, inserisci l’ultimo giorno di attività e il calcolatore ti dà il termine per la chiusura e le date delle ultime dichiarazioni e dei saldi.',
    resume: (H) => {
      const { v, fine, chiusura, iva, red } = d(H);
      return `<p>Per chiudere la partita IVA si presenta la dichiarazione di cessazione, con lo stesso modello usato per l’apertura, entro ${v.termini.inizioAttivita} giorni dalla fine dell’attività. Chi ha smesso di lavorare il ${H.date(fine)} deve comunicarlo entro il ${H.date(chiusura)}. Il professionista usa il modello AA9/12 sul sito dell’Agenzia delle Entrate; artigiani, commercianti e imprese passano dalla Comunicazione unica, che cancella anche l’iscrizione al Registro delle imprese e all’INPS. Chiudere non chiude i conti: restano l’ultima dichiarazione IVA, da inviare entro il ${H.date(iva.invioEntro)} con il saldo del ${H.date(iva.saldo)} per chi era in ordinario, il saldo di imposte e contributi dell’ultimo anno il ${H.date(red.saldo)} e l’ultimo modello Redditi entro il ${H.date(red.invio)}. L’attività si considera cessata solo quando hai fatturato tutti i compensi e definito tutti i rapporti: una fattura incassata dopo la chiusura va comunque emessa, e il fisco può contestare una chiusura anticipata.</p>`;
    },
    body: (H) => {
      const { v, iva, red } = d(H);
      return `<h2>Chiudere partita IVA: il termine per chiudere</h2>
<p>La regola è nell’${H.src('dpr633', 'art. 35 c. 3 del d.P.R. 633/1972')}: le variazioni e la cessazione si comunicano entro ${v.termini.inizioAttivita} giorni. Dal 2027 la stessa regola è nell’art. 68 del ${H.src('tuIva', 'testo unico IVA')}. Il calcolatore conta i giorni e sposta la data al primo giorno lavorativo quando serve. Se non chiudi e la partita IVA resta inattiva per tre anni, l’Agenzia può chiuderla d’ufficio, ma è meglio non contarci: nel frattempo restano gli obblighi dichiarativi.</p>
<h2>Le ultime scadenze, se smetti a fine 2026</h2>
${H.table(['Cosa', 'Entro'], [
  ['Comunicazione di cessazione', H.date(d(H).chiusura)],
  ['Saldo IVA dell’ultimo anno (ordinario)', H.date(iva.saldo)],
  ['Ultima dichiarazione IVA (ordinario)', H.date(iva.invioEntro)],
  ['Saldo di imposte e contributi', H.date(red.saldo)],
  ['Ultimo modello Redditi PF', H.date(red.invio)],
], undefined, ['l', 'r'])}
<p>Le date della dichiarazione IVA e dei redditi seguono il ${H.src('dpr322', 'd.P.R. 322/1998')}. Dopo la chiusura non si versano più acconti per l’anno successivo, perché non ci sarà più reddito da lavoro autonomo: nel modello Redditi puoi tenerne conto con il metodo previsionale.</p>
<h2>Fatture aperte e crediti</h2>
<p>Una partita IVA non si può chiudere finché ci sono operazioni da completare. I compensi incassati dopo la cessazione restano compensi professionali e vanno fatturati: per questo conviene incassare tutto prima, o tenere aperta la partita IVA fino all’ultimo incasso. Un eventuale credito IVA si può chiedere a rimborso nell’ultima dichiarazione IVA. Beni dell’attività che passi a uso personale possono dover essere fatturati a te stesso con IVA.</p>
<h2>INPS e Camera di commercio</h2>
<p>Il professionista in Gestione separata non deve fare altro con l’INPS: i contributi si chiudono con l’ultimo saldo. Chi è iscritto alla gestione artigiani o commercianti viene cancellato con la Comunicazione unica; i contributi fissi si pagano fino al mese di chiusura. Anche il diritto camerale dell’anno in corso può restare dovuto. Gli importi li trovi nella circolare INPS dell’anno e presso la tua Camera di commercio.</p>
<h2>Riaprire in futuro</h2>
<p>Se un giorno riprendi l’attività, aprirai una nuova partita IVA con la stessa procedura: vedi ${H.a('aprire-partita-iva', 'aprire la partita IVA')}. Attenzione al forfettario con l’aliquota ridotta per le nuove attività: tra le condizioni c’è quella di non aver esercitato un’attività simile nei tre anni precedenti.</p>`;
    },
    faqs: () => [
      { q: 'Se non uso più la partita IVA, devo chiuderla per forza?', a: 'Sì: la cessazione va comunicata entro trenta giorni dalla fine dell’attività. Una partita IVA aperta ma inattiva continua a portare obblighi, come la dichiarazione dei redditi, e per artigiani e commercianti anche i contributi fissi e il diritto camerale. Chiudere per tempo evita costi e sanzioni.' },
      { q: 'Posso chiudere la partita IVA se un cliente non mi ha ancora pagato?', a: 'Puoi, ma il compenso incassato dopo resta reddito professionale e va fatturato, e questo dimostra che l’attività non era davvero cessata. Per evitare contestazioni, conviene attendere l’ultimo incasso o emettere la fattura prima della chiusura, se l’operazione è già conclusa.' },
      { q: 'Dopo la chiusura devo ancora pagare gli acconti di novembre?', a: 'Gli acconti dell’anno in cui chiudi si basano sull’anno prima e restano dovuti, salvo che tu scelga il metodo previsionale riducendoli. Per l’anno dopo la chiusura, senza più reddito autonomo, non versi acconti sulla parte della partita IVA, ma solo eventualmente su altri redditi.' },
      { q: 'Chiudere la partita IVA fa perdere i contributi già versati all’INPS?', a: 'No. I contributi versati restano sul tuo estratto conto e contano per la pensione, sia nella Gestione separata sia nelle gestioni artigiani e commercianti. Puoi verificarli nel tuo fascicolo previdenziale sul sito dell’INPS ed eventualmente sommarli ad altri periodi contributivi.' },
    ],
  },
  en: {
    slug: 'close-vat-number',
    nav: 'Closing a VAT number',
    card: 'The deadline to report closure and the obligations that remain.',
    title: 'Chiudere partita IVA 2026: deadline and final obligations',
    description: 'Closing an Italian VAT number in 2026: how many days you have to report it, the final VAT and income tax returns, contributions to settle and open invoices.',
    h1: 'Closing an Italian VAT number: by when and what remains (chiudere partita IVA)',
    intro: 'Chiudere partita IVA (closing a VAT number) has deadlines too: enter your last day of business and the calculator gives the closing deadline and the dates of the final returns and payments.',
    resume: (H) => {
      const { v, fine, chiusura, iva, red } = d(H);
      return `<p>To close an Italian VAT number you file a cessation notice, on the same form used to open it, within ${v.termini.inizioAttivita} days of the end of the activity. Someone who stopped working on ${H.date(fine)} must report it by ${H.date(chiusura)}. Professionals use form AA9/12 on the Revenue Agency’s website; craftsmen, traders and businesses go through the Comunicazione unica, which also removes them from the Business Register and INPS. Closing does not settle the accounts: the final VAT return is still due by ${H.date(iva.invioEntro)}, with the balance on ${H.date(iva.saldo)} for ordinary-regime workers, the last year’s tax and contribution balance on ${H.date(red.saldo)} and the last Redditi return by ${H.date(red.invio)}. The activity only counts as ended once all fees have been invoiced and all dealings wound up: an invoice collected after closure must still be issued, and the tax office can challenge a premature closure.</p>`;
    },
    body: (H) => {
      const { v, iva, red } = d(H);
      return `<h2>Chiudere partita IVA: the closing deadline</h2>
<p>The rule is in ${H.src('dpr633', 'art. 35(3) of Decree 633/1972')}: changes and cessation are reported within ${v.termini.inizioAttivita} days. From 2027 the same rule is in art. 68 of the ${H.src('tuIva', 'consolidated VAT code')}. The calculator counts the days and moves the date to the next working day when needed. If you do not close and the VAT number stays dormant for three years, the Agency may close it automatically, but do not rely on it: filing obligations continue meanwhile.</p>
<h2>Final deadlines if you stop at the end of 2026</h2>
${H.table(['What', 'By'], [
  ['Cessation notice', H.date(d(H).chiusura)],
  ['Last year’s VAT balance (ordinary)', H.date(iva.saldo)],
  ['Final VAT return (ordinary)', H.date(iva.invioEntro)],
  ['Tax and contribution balance', H.date(red.saldo)],
  ['Final Redditi PF return', H.date(red.invio)],
], undefined, ['l', 'r'])}
<p>VAT and income tax return dates follow ${H.src('dpr322', 'Decree 322/1998')}. After closing, no advance instalments are paid for the following year, since there will be no more self-employed income: the Redditi return lets you allow for that with the forecast method.</p>
<h2>Open invoices and credits</h2>
<p>A VAT number cannot be closed while transactions remain to be completed. Fees collected after cessation are still professional fees and must be invoiced: so it is best to collect everything first, or keep the VAT number open until the last payment. Any VAT credit can be claimed back in the final VAT return. Business assets you take for personal use may have to be invoiced to yourself with VAT.</p>
<h2>INPS and the Chamber of Commerce</h2>
<p>A professional in the separate scheme has nothing more to do with INPS: contributions end with the last balance. Members of the craftsmen or traders scheme are removed through the Comunicazione unica; fixed contributions are due up to the month of closure. The current year’s chamber of commerce fee may also remain due. The amounts are in that year’s INPS circular and available from your chamber of commerce.</p>
<h2>Reopening later</h2>
<p>If you start again one day, you open a new VAT number with the same procedure: see ${H.a('aprire-partita-iva', 'opening a VAT number')}. Watch the reduced flat-rate tax for new businesses: one condition is not having carried on a similar activity in the previous three years.</p>`;
    },
    faqs: () => [
      { q: 'If I no longer use my VAT number, must I close it?', a: 'Yes: cessation must be reported within thirty days of the end of the activity. An open but dormant VAT number still carries obligations, such as the income tax return, and for craftsmen and traders the fixed contributions and chamber fee too. Closing on time avoids costs and penalties.' },
      { q: 'Can I close my VAT number while a client still owes me money?', a: 'You can, but a fee collected afterwards is still professional income and must be invoiced, which shows the activity had not really ended. To avoid disputes, wait for the last payment or issue the invoice before closing, if the work is already complete.' },
      { q: 'After closing, do I still pay the November instalment?', a: 'Instalments for the year you close are based on the previous year and remain due, unless you choose the forecast method and reduce them. For the year after closure, with no self-employed income left, no instalments are due on the VAT-number side.' },
      { q: 'Does closing my VAT number wipe out INPS contributions already paid?', a: 'No. Contributions paid stay on your INPS record and count towards your pension, in the separate scheme as in the craftsmen and traders schemes. You can check them in your pension file on the INPS website and, where allowed, combine them with other periods.' },
    ],
  },
});
