import { defineGuide } from '../lib/guide-types';
import type { Helpers } from '../lib/guide-types';

const ej = (H: Helpers) => {
  const v = H.M.J(2026);
  const ex = H.P.exemple.valeurs;
  const op = H.M.isoDe(2026, ex.meseOperazione, ex.dataOperazione);
  const imm = H.M.terminiFattura(op, 'immediata', 2026);
  const ue = H.M.terminiFattura(op, 'ue', 2026);
  const f = H.M.fattura({ compenso: ex.compenso, rivalsa: !!ex.rivalsa, aliquotaIva: v.iva.ordinaria, sostituto: true, forfettario: false, anno: 2026 });
  return { v, ex, op, imm, ue, f };
};

export default defineGuide({
  id: 'fattura-elettronica',
  group: 'fatture',
  order: 1,
  mini: 'fatturaTermini',
  tool: 'mini',
  related: ['fattura-differita', 'bollo-fattura-elettronica', 'ritenuta-d-acconto', 'ricevuta-fiscale'],
  sources: ['dpr633', 'tuIva', 'dlgs127'],
  it: {
    slug: 'fattura-elettronica',
    nav: 'Fattura elettronica',
    card: 'Entro quando inviare la fattura elettronica al SdI, per data dell’operazione.',
    title: 'Fattura elettronica 2026: entro quando inviarla al SdI',
    description: 'Fattura elettronica 2026: calcola l’ultimo giorno per inviarla al Sistema di Interscambio, fattura immediata o servizio UE, e cosa fare se viene scartata.',
    h1: 'Fattura elettronica: l’ultimo giorno per inviarla',
    intro: 'Hai consegnato un lavoro o ti hanno pagato un servizio: da quel giorno corre il termine per emettere la fattura elettronica. Inserisci la data dell’operazione e il tipo di fattura: il calcolatore ti dice l’ultimo giorno utile per trasmetterla al Sistema di Interscambio.',
    resume: (H) => {
      const { v, ex, imm, ue } = ej(H);
      return `<p>La fattura elettronica è un file XML che trasmetti al Sistema di Interscambio (SdI) dell’Agenzia delle Entrate, che lo controlla e lo recapita al cliente. Dal 2024 la deve emettere quasi ogni partita IVA, forfettari compresi, verso imprese, professionisti e anche privati. La fattura immediata va trasmessa entro ${H.num(v.termini.fattura)} giorni dalla data dell’operazione, e in fattura scrivi la data dell’operazione, non quella di invio. Per le merci l’operazione è la consegna; per i servizi è il pagamento, oppure l’emissione della fattura se arriva prima. I servizi resi a un’impresa di un altro Paese UE si fatturano entro il ${H.num(v.termini.differitaGiorno)} del mese dopo. Nell’esempio di Luca, pagato il ${H.date(H.M.isoDe(2026, ex.meseOperazione, ex.dataOperazione))}, l’ultimo giorno per la fattura immediata è il ${H.date(imm.ultimoGiorno)}; per un cliente UE sarebbe il ${H.date(ue.ultimoGiorno)}. L’IVA della fattura va comunque nel periodo in cui è avvenuta l’operazione.</p>`;
    },
    body: (H) => {
      const { v, ex, op, imm, ue, f } = ej(H);
      return `<h2>Fattura elettronica: i termini di emissione</h2>
${H.table(['Tipo di fattura', 'Entro quando', 'Esempio'], [
  ['Immediata', `${H.num(v.termini.fattura)} giorni dall’operazione`, H.date(imm.ultimoGiorno)],
  ['Differita (più operazioni documentate)', `${H.num(v.termini.differitaGiorno)} del mese successivo`, H.date(H.M.terminiFattura(op, 'differita', 2026).ultimoGiorno)],
  ['Servizio a impresa UE', `${H.num(v.termini.differitaGiorno)} del mese successivo`, H.date(ue.ultimoGiorno)],
], `Operazione del ${H.date(op)}`, ['l', 'l', 'r'])}
<p>La regola è nell’${H.src('dpr633', 'art. 21 c. 4 del D.P.R. 633/1972')}; dal 2027 passa all’art. 72 c. 4 del ${H.src('tuIva', 'testo unico IVA')} senza cambiare i termini. L’obbligo di emettere le fatture in formato elettronico tramite SdI viene dall’${H.src('dlgs127', 'art. 1 c. 3 del D.Lgs. 127/2015')}.</p>
<h2>Quando avviene l’operazione</h2>
<p>Il termine parte dalla data dell’operazione, che non sempre coincide con il giorno in cui hai finito il lavoro. Per la vendita di beni conta la consegna o la spedizione. Per le prestazioni di servizi conta il pagamento del compenso (art. 6 c. 3 del D.P.R. 633/1972): se il cliente paga a fine mese, la fattura si emette da lì. Se emetti la fattura prima di essere pagato, l’operazione si considera effettuata alla data della fattura, e l’IVA diventa esigibile da quel momento.</p>
<h2>Il caso di Luca</h2>
<p>Luca fattura ${H.eur(ex.compenso)} di consulenza a una società e riceve il pagamento il ${H.date(op)}. Aggiunge la rivalsa INPS di ${H.eur(f.rivalsa, 2)} e l’IVA al ${H.pct(v.iva.ordinaria, 0)} di ${H.eur(f.iva, 2)}, per un totale di ${H.eur(f.totale, 2)}; la società trattiene ${H.eur(f.ritenuta, 2)} di ${H.a('ritenuta-d-acconto', 'ritenuta d’acconto')}. Può trasmettere la fattura fino al ${H.date(imm.ultimoGiorno)}, con data ${H.date(op)}. L’IVA va nella liquidazione di marzo, anche se la fattura parte ad aprile.</p>
<h2>Cosa succede dopo l’invio</h2>
<p>Lo SdI controlla il file e ti restituisce una ricevuta. Con la ricevuta di consegna la fattura è emessa e recapitata. Con la mancata consegna, per esempio perché il cliente non ha un indirizzo telematico attivo, la fattura è comunque emessa: la trovi nell’area riservata del cliente e gli mandi una copia di cortesia. Con lo scarto, invece, la fattura si considera non emessa: correggi l’errore e la ritrasmetti subito, con la stessa data e lo stesso numero se l’Agenzia lo consente per quel tipo di scarto.</p>
<h2>Clienti privati ed esteri</h2>
<p>Al cliente privato la fattura arriva nella sua area sul sito dell’Agenzia; nel campo del codice destinatario si indicano sette zeri e gli consegni una copia in PDF o su carta. Per un cliente estero il codice destinatario è fatto di sette X: la trasmissione allo SdI sostituisce la vecchia comunicazione delle operazioni con l’estero. Se la fattura non porta IVA e supera una certa cifra, aggiungi il ${H.a('bollo-fattura-elettronica', 'bollo virtuale')}. Più lavori nello stesso mese per lo stesso cliente si possono raggruppare in una ${H.a('fattura-differita', 'fattura differita')}.</p>`;
    },
    faqs: (H) => {
      const { v } = ej(H);
      return [
        { q: 'La data della fattura elettronica è quella dell’operazione o quella di invio allo SdI?', a: `Quella dell’operazione. Nel campo data scrivi il giorno della consegna o del pagamento del servizio, anche se trasmetti il file qualche giorno dopo, entro i ${H.num(v.termini.fattura)} giorni. La data di trasmissione la registra lo SdI per conto suo. Così l’IVA resta nel mese giusto e la fattura risulta tempestiva.` },
        { q: 'Cosa devo fare se lo SdI scarta la mia fattura elettronica?', a: 'Leggi il codice di errore nella ricevuta di scarto, correggi il file e ritrasmettilo subito. La fattura scartata non esiste per il Fisco, quindi finché non la reinvii non hai emesso nulla. Se la correzione arriva a ridosso del termine, conserva la ricevuta di scarto: dimostra che avevi provato a emetterla in tempo.' },
        { q: 'Per un servizio pagato in anticipo, quando parte il termine della fattura elettronica?', a: `Dal giorno in cui incassi l’anticipo. Per i servizi l’operazione si considera effettuata al pagamento, anche parziale, e solo per l’importo pagato. Emetti quindi una fattura per l’acconto entro ${H.num(v.termini.fattura)} giorni dall’incasso e un’altra per il saldo quando arriva. L’IVA segue le stesse date.` },
        { q: 'Il cliente privato deve darmi un codice destinatario per la fattura elettronica?', a: 'No. Per un privato metti il suo codice fiscale e un codice destinatario di sette zeri. Lo SdI rende la fattura disponibile nell’area riservata del cliente sul sito dell’Agenzia delle Entrate. A lui consegni una copia analogica o un PDF, salvo che rinunci per iscritto alla copia.' },
        { q: 'Dove conservo le fatture elettroniche emesse e per quanto tempo?', a: 'Puoi aderire al servizio gratuito di conservazione dell’Agenzia delle Entrate, nell’area Fatture e Corrispettivi, oppure usare un conservatore privato. Le fatture vanno conservate in formato elettronico finché possono servire per un accertamento, cioè per diversi anni dopo la dichiarazione: la copia nell’area dell’Agenzia non basta se non hai aderito al servizio.' },
      ];
    },
  },
  en: {
    slug: 'italian-e-invoice-deadline',
    nav: 'E-invoicing',
    card: 'When your Italian e-invoice must reach the SdI, from the transaction date.',
    title: 'Fattura elettronica 2026: when to send it to the SdI',
    description: 'Fattura elettronica 2026: find the last day to send an Italian e-invoice to the SdI, for immediate invoices or EU services, and what to do if it is rejected.',
    h1: 'Italian e-invoicing: the last day to send it (fattura elettronica)',
    intro: 'You have delivered a job or been paid for a service: from that day the clock runs for issuing the electronic invoice (fattura elettronica). Enter the transaction date and type of invoice: the calculator gives the last day to send it to the Exchange System (Sistema di Interscambio, SdI).',
    resume: (H) => {
      const { v, ex, imm, ue } = ej(H);
      return `<p>An Italian electronic invoice is an XML file you send to the Revenue Agency’s Exchange System (SdI), which checks it and delivers it to the client. Since 2024 almost every VAT number must issue one, flat-rate taxpayers included, to businesses, professionals and private individuals alike. An immediate invoice must be sent within ${H.num(v.termini.fattura)} days of the transaction date, and the invoice carries the transaction date, not the sending date. For goods the transaction is delivery; for services it is payment, or the invoice itself if issued first. Services to a business in another EU country are invoiced by the ${H.num(v.termini.differitaGiorno)}th of the following month. In Luca’s example, paid on ${H.date(H.M.isoDe(2026, ex.meseOperazione, ex.dataOperazione))}, the last day for an immediate invoice is ${H.date(imm.ultimoGiorno)}; for an EU client it would be ${H.date(ue.ultimoGiorno)}. Either way, the VAT belongs to the period when the transaction took place.</p>`;
    },
    body: (H) => {
      const { v, ex, op, imm, ue, f } = ej(H);
      return `<h2>Fattura elettronica: issuing deadlines</h2>
${H.table(['Type of invoice', 'Deadline', 'Example'], [
  ['Immediate', `${H.num(v.termini.fattura)} days after the transaction`, H.date(imm.ultimoGiorno)],
  ['Deferred (several documented transactions)', `${H.num(v.termini.differitaGiorno)}th of the following month`, H.date(H.M.terminiFattura(op, 'differita', 2026).ultimoGiorno)],
  ['Service to an EU business', `${H.num(v.termini.differitaGiorno)}th of the following month`, H.date(ue.ultimoGiorno)],
], `Transaction on ${H.date(op)}`, ['l', 'l', 'r'])}
<p>The rule is in ${H.src('dpr633', 'art. 21(4) of Decree 633/1972')}; from 2027 it moves to art. 72(4) of the ${H.src('tuIva', 'consolidated VAT code')} with the same deadlines. The duty to issue invoices electronically through the SdI comes from ${H.src('dlgs127', 'art. 1(3) of Legislative Decree 127/2015')}.</p>
<h2>When the transaction happens</h2>
<p>The deadline runs from the transaction date, which is not always the day you finished the work. For goods it is delivery or shipment. For services it is payment of the fee (art. 6(3) of Decree 633/1972): if the client pays at the end of the month, the clock starts then. If you issue the invoice before being paid, the transaction is treated as taking place on the invoice date, and VAT becomes due from then.</p>
<h2>Luca’s case</h2>
<p>Luca invoices ${H.eur(ex.compenso)} of consulting to a company and is paid on ${H.date(op)}. He adds the INPS surcharge of ${H.eur(f.rivalsa, 2)} and VAT at ${H.pct(v.iva.ordinaria, 0)} of ${H.eur(f.iva, 2)}, for a total of ${H.eur(f.totale, 2)}; the company keeps back ${H.eur(f.ritenuta, 2)} as ${H.a('ritenuta-d-acconto', 'withholding tax')}. He can send the invoice up to ${H.date(imm.ultimoGiorno)}, dated ${H.date(op)}. The VAT goes into the March settlement, even though the invoice leaves in April.</p>
<h2>After you send it</h2>
<p>The SdI checks the file and sends you back a receipt. A delivery receipt means the invoice is issued and delivered. A failed-delivery receipt, for instance because the client has no active electronic address, still means the invoice is issued: it sits in the client’s online area and you send a courtesy copy. A rejection (scarto) means the invoice counts as never issued: fix the error and send it again at once, keeping the same date and number where the Agency allows it for that kind of rejection.</p>
<h2>Private and foreign clients</h2>
<p>For a private client the invoice lands in their area on the Agency’s website; the recipient code field takes seven zeros and you hand over a PDF or paper copy. For a foreign client the recipient code is seven Xs: sending it through the SdI replaces the old report of cross-border transactions. If the invoice carries no VAT and goes over a set amount, add the ${H.a('bollo-fattura-elettronica', 'virtual stamp duty')}. Several jobs in one month for the same client can be grouped in a ${H.a('fattura-differita', 'deferred invoice')}.</p>`;
    },
    faqs: (H) => {
      const { v } = ej(H);
      return [
        { q: 'Is the e-invoice date the transaction date or the day I send it to the SdI?', a: `The transaction date. In the date field you enter the day of delivery or of payment for the service, even if you send the file a few days later, within the ${H.num(v.termini.fattura)} days. The SdI records the sending date on its own. That keeps the VAT in the right month and shows the invoice was on time.` },
        { q: 'What do I do if the SdI rejects my electronic invoice?', a: 'Read the error code on the rejection receipt, fix the file and send it again straight away. A rejected invoice does not exist for tax purposes, so until you resend it you have issued nothing. If the fix comes close to the deadline, keep the rejection receipt: it shows you tried to issue the invoice in time.' },
        { q: 'For a service paid in advance, when does the e-invoice deadline start?', a: `From the day you receive the advance. For services the transaction takes place on payment, even partial, and only for the amount paid. So you issue an invoice for the advance within ${H.num(v.termini.fattura)} days of receiving it, and another for the balance when it arrives. VAT follows the same dates.` },
        { q: 'Does a private client have to give me a recipient code for the e-invoice?', a: 'No. For a private individual you enter their tax code (codice fiscale) and a recipient code of seven zeros. The SdI makes the invoice available in the client’s online area on the Revenue Agency website. You give them a paper or PDF copy, unless they waive it in writing.' },
        { q: 'Where do I store the e-invoices I issue, and for how long?', a: 'You can sign up to the Revenue Agency’s free storage service in the Invoices and Takings (Fatture e Corrispettivi) area, or use a private provider. Invoices must be kept electronically for as long as they may be needed in a tax audit, which means several years after the return: the copy in the Agency’s area is not enough unless you have signed up.' },
      ];
    },
  },
});
