import { defineGuide } from '../lib/guide-types';
import type { Helpers } from '../lib/guide-types';

const ej = (H: Helpers) => {
  const v = H.M.J(2026);
  const ex = H.P.exemple.valeurs;
  const mar = H.M.terminiFattura(H.M.isoDe(2026, ex.meseOperazione, 1), 'differita', 2026);
  const dic = H.M.terminiFattura(H.M.isoDe(2026, 12, 1), 'differita', 2026);
  const versIva = H.M.proroga(H.M.isoDe(2026, ex.meseOperazione + 1, v.termini.versamentoGiorno));
  const f = H.M.fattura({ compenso: ex.compenso, rivalsa: !!ex.rivalsa, aliquotaIva: v.iva.ordinaria, sostituto: true, forfettario: false, anno: 2026 });
  return { v, ex, mar, dic, versIva, f };
};

export default defineGuide({
  id: 'fattura-differita',
  group: 'fatture',
  order: 2,
  mini: 'differita',
  tool: 'mini',
  related: ['fattura-elettronica', 'modello-f24', 'dichiarazione-iva', 'bollo-fattura-elettronica'],
  sources: ['dpr633', 'tuIva'],
  it: {
    slug: 'fattura-differita',
    nav: 'Fattura differita',
    card: 'Entro quando emettere la fattura differita del mese e in quale liquidazione IVA va.',
    title: 'Fattura differita 2026: scadenza e mese dell’IVA dovuta',
    description: 'Fattura differita 2026: calcola entro quando emettere la fattura del mese, quali documenti servono per beni e servizi e in quale liquidazione va l’IVA.',
    h1: 'Fattura differita: entro quando fatturare il mese',
    intro: 'Se nello stesso mese consegni merce o rendi servizi più volte allo stesso cliente, non devi fare una fattura per ogni operazione. Scegli il mese: il calcolatore ti dice l’ultimo giorno per emettere la fattura differita e in quale liquidazione IVA finisce l’imposta.',
    resume: (H) => {
      const { v, ex, mar } = ej(H);
      return `<p>La fattura differita raccoglie in un solo documento tutte le operazioni fatte nello stesso mese verso lo stesso cliente. Si può usare per le cessioni di beni accompagnate da un documento di trasporto (DDT) o da un documento equivalente, e per le prestazioni di servizi individuabili da documenti come contratti, ordini, rapportini o ricevute di pagamento. Va emessa entro il ${H.num(v.termini.differitaGiorno)} del mese successivo a quello delle operazioni, e la trasmetti allo SdI come una normale fattura elettronica, indicando i riferimenti ai documenti che raggruppa. Il punto che confonde di più è l’IVA: anche se la fattura parte nel mese dopo, l’imposta va nella liquidazione del mese in cui sono avvenute le operazioni. Per le consegne o i servizi di marzo 2026 l’ultimo giorno per la fattura è il ${H.date(mar.ultimoGiorno)}, e l’IVA entra nella liquidazione di marzo. Per i servizi conta la data del pagamento, non quella del lavoro.</p>`;
    },
    body: (H) => {
      const { v, ex, mar, dic, versIva, f } = ej(H);
      return `<h2>Il termine della fattura differita</h2>
${H.table(['Operazioni del mese di', 'Ultimo giorno per la fattura', 'Liquidazione IVA'], [
  ['Marzo 2026', H.date(mar.ultimoGiorno), 'Marzo 2026'],
  ['Dicembre 2026', H.date(dic.ultimoGiorno), 'Dicembre 2026'],
], 'Termine: art. 21 c. 4 lett. a del D.P.R. 633/1972', ['l', 'r', 'l'])}
<p>La regola è nell’${H.src('dpr633', 'art. 21 c. 4 lett. a del D.P.R. 633/1972')}, che dal 2027 diventa l’art. 72 c. 4 lett. a del ${H.src('tuIva', 'testo unico IVA')} con lo stesso contenuto. Il caso di dicembre è il più delicato: la fattura si emette a gennaio, ma l’IVA appartiene all’anno precedente e va nella liquidazione di dicembre e nella dichiarazione IVA di quell’anno.</p>
<h2>Che cosa la giustifica</h2>
<p>Per i beni serve il DDT, con data, numero, descrizione e quantità, emesso al momento della consegna o della spedizione. Per i servizi la legge chiede che la prestazione sia individuabile attraverso idonea documentazione: un contratto, un ordine, una nota di lavoro firmata, la ricevuta del pagamento. In fattura richiami i documenti, uno per uno, così che ogni operazione sia ricollegabile. Senza questi documenti la differita non è ammessa e ogni operazione va fatturata con la ${H.a('fattura-elettronica', 'fattura immediata')}, entro ${H.num(v.termini.fattura)} giorni.</p>
<h2>Il caso di Luca</h2>
<p>A marzo Luca riceve tre pagamenti dalla stessa società per tre interventi di consulenza, ciascuno da ${H.eur(ex.compenso)} più rivalsa e IVA, documentati da un ordine e da un rapportino firmato. Invece di tre fatture ne emette una sola entro il ${H.date(mar.ultimoGiorno)}. Ogni intervento porta ${H.eur(f.iva, 2)} di IVA, in tutto ${H.eur(f.iva * 3, 2)}, che Luca mette nella liquidazione di marzo. Se liquida l’IVA ogni mese, la versa con l’${H.a('modello-f24', 'F24')} entro il ${H.date(versIva)}: la fattura arriva il giorno prima della scadenza, quindi conviene prepararla presto.</p>
<h2>Che data mettere</h2>
<p>Nel campo data della fattura elettronica puoi indicare la data dell’ultima operazione del mese, oppure una data qualsiasi entro il termine: l’Agenzia accetta entrambe, purché i riferimenti alle singole operazioni siano chiari. La data di trasmissione allo SdI non deve superare il ${H.num(v.termini.differitaGiorno)} del mese successivo. Se la fattura riguarda servizi a un’impresa UE, il termine è lo stesso, perché anche quelle fatture vanno emesse entro il ${H.num(v.termini.differitaGiorno)} del mese dopo.</p>
<h2>Fattura differita e controlli</h2>
<p>La differita non sposta l’IVA: sposta solo il documento. Per questo nei controlli l’Agenzia confronta le date dei DDT e dei pagamenti con la liquidazione in cui hai messo l’imposta. Un’IVA di marzo finita ad aprile è un versamento tardivo, anche se la fattura era in termine. A fine anno le stesse operazioni confluiscono nella ${H.a('dichiarazione-iva', 'dichiarazione IVA')}.</p>`;
    },
    faqs: (H) => {
      const { v, dic } = ej(H);
      return [
        { q: 'Posso fare la fattura differita per i servizi senza DDT?', a: 'Sì. Il DDT riguarda le merci. Per i servizi basta una documentazione che permetta di individuare ogni prestazione: un contratto, un ordine, un rapportino firmato o la ricevuta del pagamento. Conservala e richiamala in fattura. Senza nessun documento la differita non è possibile e devi fatturare ogni servizio con una fattura immediata.' },
        { q: 'La fattura differita di dicembre emessa a gennaio va nell’IVA di quale anno?', a: `Dell’anno delle operazioni. Le consegne o i pagamenti di dicembre si fatturano entro il ${H.date(dic.ultimoGiorno)}, ma l’IVA va nella liquidazione di dicembre e nella dichiarazione IVA dell’anno appena chiuso. Per il cliente la detrazione segue regole proprie: deve registrare la fattura entro i termini previsti per lui.` },
        { q: 'Si può fare una fattura differita per più clienti insieme?', a: 'No. La fattura differita raggruppa le operazioni di un mese verso lo stesso cliente. Se nello stesso mese lavori per tre clienti, emetti tre fatture differite, una per ciascuno, ognuna con i riferimenti ai propri documenti. Non puoi nemmeno mettere nella stessa fattura operazioni di mesi diversi.' },
        { q: 'Cosa rischio se emetto la fattura differita oltre il termine del mese successivo?', a: `La fattura è tardiva e scattano le sanzioni per omessa o tardiva fatturazione, riducibili con il ravvedimento operoso se regolarizzi prima di un controllo. Il punto più costoso, però, è l’IVA: se non l’hai messa nella liquidazione giusta, il versamento risulta tardivo. Rispetta il ${H.num(v.termini.differitaGiorno)} e liquida l’imposta nel mese delle operazioni.` },
      ];
    },
  },
  en: {
    slug: 'italian-deferred-invoice',
    nav: 'Deferred invoice',
    card: 'When to issue the month’s deferred invoice and which VAT settlement it goes in.',
    title: 'Fattura differita 2026: deadline and the VAT month',
    description: 'Fattura differita 2026: work out when to issue the summary invoice for a month, which documents goods and services need, and which VAT settlement it goes in.',
    h1: 'Deferred invoice: when to invoice the month (fattura differita)',
    intro: 'If you deliver goods or provide services to the same client several times in a month, you do not need one invoice per transaction. Pick the month: the calculator gives the last day to issue the deferred invoice (fattura differita) and the VAT settlement the tax belongs to.',
    resume: (H) => {
      const { v, ex, mar } = ej(H);
      return `<p>A deferred invoice (fattura differita) gathers into one document all the transactions carried out in the same month for the same client. You can use it for goods that travel with a delivery note (DDT, documento di trasporto) or an equivalent document, and for services that can be identified from documents such as contracts, orders, signed timesheets or payment receipts. It must be issued by the ${H.num(v.termini.differitaGiorno)}th of the month after the transactions, and you send it to the SdI exchange system like any electronic invoice, quoting the documents it covers. The part that trips people up is VAT: even though the invoice goes out the following month, the tax belongs to the settlement for the month in which the transactions took place. For deliveries or services in March 2026 the last day for the invoice is ${H.date(mar.ultimoGiorno)}, and the VAT goes into the March settlement. For services, what counts is the payment date, not the date of the work.</p>`;
    },
    body: (H) => {
      const { v, ex, mar, dic, versIva, f } = ej(H);
      return `<h2>Fattura differita: the deferred invoice deadline</h2>
${H.table(['Transactions in', 'Last day for the invoice', 'VAT settlement'], [
  ['March 2026', H.date(mar.ultimoGiorno), 'March 2026'],
  ['December 2026', H.date(dic.ultimoGiorno), 'December 2026'],
], 'Deadline: art. 21(4)(a) of Decree 633/1972', ['l', 'r', 'l'])}
<p>The rule is in ${H.src('dpr633', 'art. 21(4)(a) of Decree 633/1972')}, which becomes art. 72(4)(a) of the ${H.src('tuIva', 'consolidated VAT code')} from 2027 with the same content. December is the tricky case: the invoice is issued in January, but the VAT belongs to the year before and goes into the December settlement and that year’s annual VAT return.</p>
<h2>What supports it</h2>
<p>For goods you need the delivery note, with date, number, description and quantity, issued at delivery or shipment. For services the law asks that each service be identifiable from suitable documents: a contract, an order, a signed work note, the payment receipt. The invoice quotes those documents one by one, so each transaction can be traced. Without them a deferred invoice is not allowed and each transaction must be billed with an ${H.a('fattura-elettronica', 'immediate invoice')} within ${H.num(v.termini.fattura)} days.</p>
<h2>Luca’s case</h2>
<p>In March Luca receives three payments from the same company for three consulting jobs, each worth ${H.eur(ex.compenso)} plus the INPS surcharge and VAT, backed by an order and a signed timesheet. Instead of three invoices he issues one by ${H.date(mar.ultimoGiorno)}. Each job carries ${H.eur(f.iva, 2)} of VAT, ${H.eur(f.iva * 3, 2)} in all, which Luca puts into the March settlement. If he settles VAT monthly, he pays it by ${H.a('modello-f24', 'F24')} by ${H.date(versIva)}: the invoice deadline falls the day before, so it is worth preparing it early.</p>
<h2>Which date to use</h2>
<p>In the date field of the electronic invoice you can put the date of the last transaction of the month, or any date up to the deadline: the Agency accepts both, as long as the references to each transaction are clear. Transmission to the SdI must not go beyond the ${H.num(v.termini.differitaGiorno)}th of the following month. Services to an EU business follow the same deadline, since those invoices are also due by the ${H.num(v.termini.differitaGiorno)}th of the next month.</p>
<h2>Deferred invoices and tax checks</h2>
<p>A deferred invoice does not move the VAT, only the document. That is why in an audit the Agency compares the dates of delivery notes and payments with the settlement in which you put the tax. March VAT that ended up in April is a late payment, even if the invoice itself was on time. At year end the same transactions flow into the ${H.a('dichiarazione-iva', 'annual VAT return')}.</p>`;
    },
    faqs: (H) => {
      const { v, dic } = ej(H);
      return [
        { q: 'Can I issue a deferred invoice for services without a delivery note?', a: 'Yes. Delivery notes are for goods. For services you only need documents that identify each job: a contract, an order, a signed timesheet or the payment receipt. Keep them and quote them on the invoice. With no document at all a deferred invoice is not possible and every service must be billed with an immediate invoice.' },
        { q: 'A December deferred invoice issued in January: which year’s VAT is it?', a: `The year of the transactions. December deliveries or payments are invoiced by ${H.date(dic.ultimoGiorno)}, but the VAT goes into the December settlement and the VAT return for the year just ended. For the client, input VAT recovery has its own rules: they must record the invoice within the time limits that apply to them.` },
        { q: 'Can one deferred invoice cover several clients at once?', a: 'No. A deferred invoice groups one month’s transactions for the same client. If you work for three clients in the same month, you issue three deferred invoices, one each, each quoting its own documents. Nor can you put transactions from different months on the same invoice: each month needs its own.' },
        { q: 'What happens if I issue the deferred invoice after the deadline in the next month?', a: `The invoice is late and penalties for late invoicing apply, which can be reduced through voluntary correction (ravvedimento operoso) if you put it right before an audit. The costlier part is VAT: if it did not go into the right settlement, the payment is late. Keep to the ${H.num(v.termini.differitaGiorno)}th and settle the tax in the month of the transactions.` },
      ];
    },
  },
});
