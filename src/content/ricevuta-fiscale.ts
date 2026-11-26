import { defineGuide } from '../lib/guide-types';
import type { Helpers } from '../lib/guide-types';

const ej = (H: Helpers) => {
  const v = H.M.J(2026);
  const ex = H.P.exemple.valeurs;
  const f = H.M.fattura({ compenso: ex.compenso, rivalsa: !!ex.rivalsa, aliquotaIva: v.iva.ordinaria, sostituto: false, forfettario: false, anno: 2026 });
  return { v, ex, f };
};

export default defineGuide({
  id: 'ricevuta-fiscale',
  group: 'fatture',
  order: 5,
  mini: 'ricevuta',
  tool: 'mini',
  related: ['fattura-elettronica', 'prestazione-occasionale', 'bollo-fattura-elettronica', 'aprire-partita-iva'],
  sources: ['dlgs127', 'dpr633', 'dpr642'],
  it: {
    slug: 'ricevuta-fiscale',
    nav: 'Ricevuta fiscale',
    card: 'Fattura, documento commerciale o ricevuta occasionale: quale documento rilasciare.',
    title: 'Ricevuta fiscale 2026: che documento rilasciare oggi',
    description: 'Ricevuta fiscale 2026: scopri se devi emettere fattura elettronica, documento commerciale con corrispettivi telematici o ricevuta per prestazione occasionale.',
    h1: 'Ricevuta fiscale: che documento devi dare',
    intro: 'Molti cercano ancora la «ricevuta fiscale», ma il vecchio blocchetto non si usa più. Rispondi a tre domande, partita IVA, chi paga e se vendi al banco: il calcolatore ti dice quale documento devi rilasciare oggi e come.',
    resume: (H) => {
      const { v } = ej(H);
      return `<p>La ricevuta fiscale su carta non esiste più come documento a sé: dal 2020 negozi, bar, ristoranti, artigiani che lavorano per privati e le altre attività che non devono fare fattura rilasciano il documento commerciale, emesso con un registratore telematico o con la procedura web dell’Agenzia delle Entrate, che invia ogni giorno all’Agenzia i corrispettivi incassati. Chi ha la partita IVA e lavora per imprese o professionisti emette sempre la fattura elettronica, da trasmettere allo SdI entro ${H.num(v.termini.fattura)} giorni dall’operazione. Il professionista emette fattura elettronica anche verso i privati, ai quali consegna una copia. Chi non ha la partita IVA e fa un lavoro saltuario rilascia invece una ricevuta per prestazione occasionale, senza IVA, con la marca da bollo da ${H.eur(v.bollo.importo)} se supera ${H.eur(v.bollo.soglia, 2)}. La scelta quindi dipende da tre cose: se hai la partita IVA, se il cliente è un’impresa o un privato, e se la tua attività rientra tra quelle che possono certificare l’incasso senza fattura.</p>`;
    },
    body: (H) => {
      const { v, ex, f } = ej(H);
      return `<h2>Quale documento, caso per caso</h2>
${H.table(['Chi sei e a chi vendi', 'Documento', 'Come'], [
  ['Partita IVA, cliente impresa o professionista', 'Fattura elettronica', `Allo SdI entro ${H.num(v.termini.fattura)} giorni`],
  ['Professionista, cliente privato', 'Fattura elettronica', 'Allo SdI, più una copia al cliente'],
  ['Negozio, bar, artigiano al banco, cliente privato', 'Documento commerciale', 'Registratore telematico o procedura web'],
  ['Senza partita IVA, lavoro saltuario', 'Ricevuta occasionale', `Su carta, bollo oltre ${H.eur(v.bollo.soglia, 2)}`],
], 'Fonti: D.Lgs. 127/2015 e D.P.R. 633/1972', ['l', 'l', 'l'])}
<h2>Il documento commerciale</h2>
<p>L’${H.src('dlgs127', 'art. 2 del D.Lgs. 127/2015')} obbliga chi vende al dettaglio o presta servizi al pubblico senza fattura a memorizzare e trasmettere ogni giorno i corrispettivi all’Agenzia. Il documento che consegni al cliente è il documento commerciale: lo stampa il registratore telematico, oppure lo generi con la procedura web gratuita dell’area Fatture e Corrispettivi, utile se emetti pochi scontrini. Non serve al cliente privato per la detrazione, salvo che indichi il suo codice fiscale, ad esempio per spese sanitarie o lavori in casa. Se il cliente chiede la fattura al momento del pagamento, la emetti in formato elettronico e il documento commerciale resta come riferimento.</p>
<h2>Chi può non fare fattura</h2>
<p>L’esonero dalla fattura riguarda le attività dell’art. 22 del ${H.src('dpr633', 'D.P.R. 633/1972')}: commercio al minuto, somministrazione di cibi e bevande, alberghi, servizi resi nell’esercizio di imprese in locali aperti al pubblico o presso il cliente, e poche altre. I professionisti non vi rientrano: consulenti, grafici, sviluppatori come Luca emettono sempre fattura, anche verso privati. Se Luca lavora per un privato, gli addebita ${H.eur(f.compenso)} più rivalsa e IVA, per ${H.eur(f.totale, 2)} in tutto senza ritenuta, perché il privato non è sostituto d’imposta. Le regole della fattura sono nella pagina sulla ${H.a('fattura-elettronica', 'fattura elettronica')}.</p>
<h2>La ricevuta per prestazione occasionale</h2>
<p>Senza partita IVA non emetti né fattura né documento commerciale: rilasci una ricevuta firmata con i tuoi dati, quelli del committente, la descrizione del lavoro e il compenso. Non c’è IVA, quindi sopra ${H.eur(v.bollo.soglia, 2)} applichi la marca da bollo da ${H.eur(v.bollo.importo)} secondo il ${H.src('dpr642', 'D.P.R. 642/1972')}. Se il committente è un’impresa, sulla ricevuta indichi anche la ritenuta d’acconto. Il calcolo del netto è nella pagina sulla ${H.a('prestazione-occasionale', 'prestazione occasionale')}. Se il lavoro diventa abituale, serve la partita IVA: vedi ${H.a('aprire-partita-iva', 'aprire la partita IVA')}.</p>
<h2>Scontrino, ricevuta, fattura: le parole</h2>
<p>Nel linguaggio di tutti i giorni «ricevuta» indica qualunque prova di pagamento. Per il Fisco contano solo tre documenti: la fattura, che va allo SdI; il documento commerciale, che nasce dai corrispettivi telematici; la ricevuta occasionale, che riguarda chi non ha la partita IVA. Un semplice foglio con scritto «ricevuto» non certifica nulla ai fini fiscali, anche se dimostra il pagamento tra le parti. Ricorda poi che anche la fattura senza IVA, come quella del forfettario sopra soglia, porta il ${H.a('bollo-fattura-elettronica', 'bollo virtuale')}.</p>`;
    },
    faqs: (H) => {
      const { v } = ej(H);
      return [
        { q: 'Esiste ancora il blocchetto della ricevuta fiscale per artigiani e ristoratori?', a: 'No. Le ricevute fiscali su carta e gli scontrini fiscali sono stati sostituiti dal documento commerciale, emesso con registratore telematico o con la procedura web dell’Agenzia. I corrispettivi incassati vengono trasmessi in via telematica. I vecchi blocchetti avanzati non hanno più valore fiscale e non vanno usati per certificare gli incassi.' },
        { q: 'Un professionista può rilasciare il documento commerciale invece della fattura al privato?', a: 'No. L’esonero dalla fattura vale per il commercio al minuto e le attività assimilate, non per le professioni. Il professionista emette sempre la fattura elettronica, anche al cliente privato, indicando il suo codice fiscale e un codice destinatario di sette zeri. Al cliente consegni una copia su carta o in PDF.' },
        { q: 'Con la procedura web dell’Agenzia serve comprare il registratore telematico?', a: 'No. La procedura web «documento commerciale online», nell’area Fatture e Corrispettivi, sostituisce il registratore e trasmette i corrispettivi in automatico. È gratuita e adatta a chi emette pochi documenti al giorno. Richiede una connessione al momento della vendita: se lavori in mobilità senza rete, valuta un registratore o un’app collegata.' },
        { q: 'Senza partita IVA posso rilasciare una ricevuta a un’impresa che mi paga?', a: `Sì, se il lavoro è occasionale. Rilasci una ricevuta per prestazione occasionale: l’impresa trattiene la ritenuta del ${H.pct(v.ritenuta.autonomo, 0)} e la versa, e sopra ${H.eur(v.bollo.soglia, 2)} applichi il bollo. Se lavori per quell’impresa con regolarità, però, l’attività non è più occasionale e serve la partita IVA.` },
      ];
    },
  },
  en: {
    slug: 'italian-receipt-which-document',
    nav: 'Receipts and invoices',
    card: 'Invoice, commercial receipt or occasional-work receipt: which document to issue.',
    title: 'Ricevuta fiscale 2026: which document to issue in Italy',
    description: 'Ricevuta fiscale 2026: find out whether you must issue an e-invoice, a commercial receipt with online takings, or an occasional-work receipt, by client type.',
    h1: 'Ricevuta fiscale: which document you must give',
    intro: 'Many people still look for the “ricevuta fiscale”, the old Italian tax receipt, but the paper pad is no longer used. Answer three questions, VAT number, who pays and whether you sell over the counter: the calculator tells you which document you must issue today and how.',
    resume: (H) => {
      const { v } = ej(H);
      return `<p>The paper tax receipt (ricevuta fiscale) no longer exists as a document of its own: since 2020 shops, bars, restaurants, craftsmen working for private customers and the other activities that need not invoice issue a commercial receipt (documento commerciale), produced by an online cash register or the Revenue Agency’s web procedure, which sends the day’s takings to the Agency. Anyone with a VAT number working for businesses or professionals always issues an electronic invoice, sent to the SdI exchange system within ${H.num(v.termini.fattura)} days of the transaction. A professional issues an electronic invoice to private clients too, and gives them a copy. Someone with no VAT number doing occasional work issues an occasional-work receipt instead, with no VAT and a ${H.eur(v.bollo.importo)} revenue stamp above ${H.eur(v.bollo.soglia, 2)}. So the choice depends on three things: whether you have a VAT number, whether the client is a business or a private individual, and whether your activity is one that may record takings without an invoice.</p>`;
    },
    body: (H) => {
      const { v, ex, f } = ej(H);
      return `<h2>Ricevuta fiscale: which document, case by case</h2>
${H.table(['Who you are and who buys', 'Document', 'How'], [
  ['VAT number, business or professional client', 'Electronic invoice', `To the SdI within ${H.num(v.termini.fattura)} days`],
  ['Professional, private client', 'Electronic invoice', 'To the SdI, plus a copy for the client'],
  ['Shop, bar, over-the-counter craftsman, private client', 'Commercial receipt', 'Online cash register or web procedure'],
  ['No VAT number, occasional work', 'Occasional-work receipt', `On paper, stamp above ${H.eur(v.bollo.soglia, 2)}`],
], 'Sources: Legislative Decree 127/2015 and Decree 633/1972', ['l', 'l', 'l'])}
<h2>The commercial receipt</h2>
<p>${H.src('dlgs127', 'Art. 2 of Legislative Decree 127/2015')} requires anyone selling retail or providing services to the public without an invoice to record and send their takings (corrispettivi) to the Agency every day. The document you hand the customer is the commercial receipt: the online cash register prints it, or you generate it with the free web procedure in the Invoices and Takings area, handy if you issue few receipts. A private customer cannot use it to claim tax relief unless it shows their tax code, for instance for medical costs or home works. If the customer asks for an invoice when paying, you issue it electronically and the commercial receipt stays as a reference.</p>
<h2>Who may skip the invoice</h2>
<p>The exemption from invoicing covers the activities in art. 22 of ${H.src('dpr633', 'Decree 633/1972')}: retail trade, serving food and drink, hotels, services provided by businesses on premises open to the public or at the customer’s home, and a few others. Professionals are not among them: consultants, designers and developers like Luca always issue an invoice, even to private clients. If Luca works for a private client, he charges ${H.eur(f.compenso)} plus the INPS surcharge and VAT, ${H.eur(f.totale, 2)} in all with no withholding, because a private individual is not a withholding agent. Invoice rules are on the ${H.a('fattura-elettronica', 'e-invoicing')} page.</p>
<h2>The occasional-work receipt</h2>
<p>Without a VAT number you issue neither an invoice nor a commercial receipt: you give a signed receipt with your details, the client’s, a description of the work and the fee. There is no VAT, so above ${H.eur(v.bollo.soglia, 2)} you add a ${H.eur(v.bollo.importo)} revenue stamp under ${H.src('dpr642', 'Decree 642/1972')}. If the client is a business, the receipt also shows the withholding tax. The net is worked out on the ${H.a('prestazione-occasionale', 'occasional work')} page. If the work becomes habitual you need a VAT number: see ${H.a('aprire-partita-iva', 'opening a VAT number')}.</p>
<h2>Till receipt, receipt, invoice: the words</h2>
<p>In everyday Italian “ricevuta” means any proof of payment. For tax purposes only three documents count: the invoice, which goes through the SdI; the commercial receipt, which comes from online takings; and the occasional-work receipt, for people with no VAT number. A plain note saying “received” certifies nothing for tax purposes, even if it proves payment between the parties. And remember that an invoice without VAT, such as a flat-rate taxpayer’s above the threshold, carries ${H.a('bollo-fattura-elettronica', 'virtual stamp duty')}.</p>`;
    },
    faqs: (H) => {
      const { v } = ej(H);
      return [
        { q: 'Is the paper ricevuta fiscale pad still used by craftsmen and restaurants?', a: 'No. Paper tax receipts and old till receipts have been replaced by the commercial receipt, issued by an online cash register or the Agency’s web procedure. Takings are sent electronically. Leftover old pads have no tax value any more and must not be used to record what you take in from customers.' },
        { q: 'Can a professional give a private client a commercial receipt instead of an invoice?', a: 'No. The exemption from invoicing covers retail and similar activities, not the professions. A professional always issues an electronic invoice, even to a private client, entering the client’s tax code and a recipient code of seven zeros. You give the client a paper or PDF copy.' },
        { q: 'With the Agency’s web procedure, do I need to buy an online cash register?', a: 'No. The web procedure for online commercial receipts, in the Invoices and Takings area, replaces the cash register and sends your takings automatically. It is free and suits anyone issuing a few receipts a day. It needs a connection at the time of sale: if you work on the move without signal, consider a register or a linked app.' },
        { q: 'Without a VAT number, can I give a receipt to a business that pays me?', a: `Yes, if the work is occasional. You issue an occasional-work receipt: the business withholds ${H.pct(v.ritenuta.autonomo, 0)} and pays it over, and above ${H.eur(v.bollo.soglia, 2)} you add the revenue stamp. If you work for that business regularly, though, the activity is no longer occasional and you need a VAT number.` },
      ];
    },
  },
});
