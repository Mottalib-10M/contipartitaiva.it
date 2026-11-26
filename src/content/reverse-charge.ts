import { defineGuide } from '../lib/guide-types';
import type { Helpers } from '../lib/guide-types';

const ej = (H: Helpers) => {
  const v = H.M.J(2026);
  const ex = H.P.exemple.valeurs;
  const fino = v.reverseChargeTemporanei.fino;
  const ivaCliente = H.M.c2(ex.compenso * v.iva.ordinaria);
  return { v, ex, fino, ivaCliente };
};

export default defineGuide({
  id: 'reverse-charge',
  group: 'iva',
  order: 1,
  mini: 'reverse',
  tool: 'mini',
  related: ['partita-iva-comunitaria', 'split-payment', 'fattura-elettronica', 'dichiarazione-iva'],
  sources: ['dpr633', 'tuIva'],
  it: {
    slug: 'reverse-charge',
    nav: 'Reverse charge',
    card: 'Se la tua fattura va in inversione contabile, con quale codice natura e dicitura.',
    title: 'Reverse charge 2026: quando la fattura va senza IVA',
    description: 'Reverse charge 2026: verifica se la fattura va in inversione contabile (edilizia, servizi UE, elettronica), con codice natura, dicitura e casi in scadenza.',
    h1: 'Reverse charge: quando l’IVA la paga il cliente',
    intro: 'Reverse charge: in alcune operazioni non sei tu a mettere l’IVA in fattura: la applica e la versa il cliente. Scegli che cosa fatturi e a chi: il calcolatore ti dice se scatta l’inversione contabile, quale codice natura usare nella fattura elettronica e che cosa scrivere.',
    resume: (H) => {
      const { fino } = ej(H);
      return `<p>Con il reverse charge, in italiano inversione contabile, chi vende emette la fattura senza IVA e il cliente, che deve essere un soggetto con partita IVA, integra la fattura con l’imposta e la registra sia tra le vendite sia tra gli acquisti: se ha diritto alla detrazione, per lui l’effetto è nullo, e il Fisco evita il rischio che il fornitore incassi l’IVA senza versarla. Si applica in casi precisi. Nell’edilizia, ai lavori resi in subappalto a imprese del settore e alle prestazioni di pulizia, demolizione, installazione di impianti e completamento di edifici. Nei rapporti con l’estero, ai servizi resi a imprese di altri Paesi UE e agli acquisti da fornitori esteri. Per alcuni beni a rischio di frode, come telefoni cellulari, tablet, laptop e console venduti a rivenditori, la regola è temporanea e vale fino al ${H.date(fino)}. In fattura indichi il codice natura dell’operazione e la dicitura «inversione contabile» con l’articolo applicato. La consulenza a un’impresa italiana resta invece con IVA ordinaria.</p>`;
    },
    body: (H) => {
      const { v, ex, fino, ivaCliente } = ej(H);
      return `<h2>Reverse charge: i casi più comuni</h2>
${H.table(['Operazione', 'Reverse charge', 'Codice natura', 'Norma'], [
  ['Lavori edili in subappalto a un’impresa edile', 'Sì', 'N6.3', 'art. 17 c. 6 lett. a'],
  ['Pulizia, demolizione, impianti, completamento di edifici', 'Sì', 'N6.7', 'art. 17 c. 6 lett. a-ter'],
  ['Telefoni cellulari a un rivenditore', `Sì, fino al ${H.date(fino)}`, 'N6.5', 'art. 17 c. 6 lett. b'],
  ['Tablet, laptop, console a un rivenditore', `Sì, fino al ${H.date(fino)}`, 'N6.6', 'art. 17 c. 6 lett. c'],
  ['Servizio generico a un’impresa di un altro Paese UE', 'Sì, lo applica il cliente estero', 'N2.1', 'art. 7-ter'],
  ['Consulenza a un’impresa italiana', 'No', '—', 'IVA ordinaria'],
], 'D.P.R. 633/1972; dal 2027 testo unico IVA, art. 64', ['l', 'l', 'l', 'l'])}
<p>Le regole stanno nell’${H.src('dpr633', 'art. 17 del D.P.R. 633/1972')}, commi 2, 5 e 6. Dal 2027 passano all’art. 64, commi 5-8, del ${H.src('tuIva', 'testo unico IVA')}, che conferma le stesse ipotesi e mantiene il limite del ${H.date(fino)} per quelle temporanee. Quelle ipotesi dipendono da un’autorizzazione europea a tempo: per le operazioni dopo quella data verifica se è stata prorogata prima di continuare a fatturare senza IVA.</p>
<h2>Come si scrive la fattura</h2>
<p>Nella fattura elettronica non indichi l’aliquota ma il codice natura dell’operazione, e aggiungi la dicitura «inversione contabile» con il riferimento alla norma, per esempio «art. 17 c. 6 lett. a-ter D.P.R. 633/72». Il cliente riceve il file dallo SdI, calcola l’IVA e la integra con un documento elettronico proprio. Se in fattura metti per errore l’IVA in un’operazione in reverse charge, o viceversa, le conseguenze sono diverse a seconda dei casi, ma in generale l’imposta non va persa: va corretta con una nota di variazione.</p>
<h2>Il caso di Luca con un cliente UE</h2>
<p>Luca fattura ${H.eur(ex.compenso)} di consulenza a un’impresa tedesca. Il servizio è generico e il cliente è un’impresa, quindi per l’${H.src('dpr633', 'art. 7-ter')} l’operazione è tassata nel Paese del cliente: Luca emette fattura senza IVA, codice natura N2.1, dicitura «inversione contabile», e la trasmette allo SdI con il codice destinatario di sette X. Il cliente tedesco applica l’IVA del suo Paese. Prima di fatturare Luca verifica che la partita IVA del cliente sia attiva nel VIES, e anche la sua deve esserlo: vedi ${H.a('partita-iva-comunitaria', 'partita IVA comunitaria')}. Poiché la fattura non porta IVA e supera la soglia, applica anche il ${H.a('bollo-fattura-elettronica', 'bollo')}.</p>
<h2>Quando sei tu il cliente</h2>
<p>Il reverse charge vale anche al contrario. Se Luca compra un servizio da un fornitore di un altro Paese UE, riceve una fattura senza IVA italiana e deve integrarla lui: calcola l’IVA al ${H.pct(v.iva.ordinaria, 0)}, nell’esempio ${H.eur(ivaCliente, 2)} su ${H.eur(ex.compenso)}, la registra a debito e a credito e trasmette allo SdI il documento di integrazione. In regime ordinario l’effetto è neutro. Il forfettario, invece, non può detrarre: l’IVA integrata la versa davvero, entro il ${H.num(v.termini.versamentoGiorno)} del mese successivo. Le operazioni in reverse charge finiscono poi nella ${H.a('dichiarazione-iva', 'dichiarazione IVA')}.</p>`;
    },
    faqs: (H) => {
      const { fino } = ej(H);
      return [
        { q: 'L’elettricista che lavora per un’impresa edile deve fatturare in reverse charge?', a: 'Dipende dal tipo di lavoro e dal cliente. L’installazione di impianti relativi a edifici rientra nella lettera a-ter dell’art. 17 c. 6: si applica il reverse charge se il cliente è un soggetto IVA, qualunque sia il suo settore. Se lavori in subappalto per un’impresa edile su un cantiere, vale anche la lettera a. Al privato fatturi sempre con IVA.' },
        { q: 'Che succede al reverse charge su telefoni e computer dopo la scadenza di fine anno?', a: `Per cellulari, tablet, laptop e console venduti a rivenditori il reverse charge vale fino al ${H.date(fino)}, perché si regge su un’autorizzazione europea a tempo. Per le vendite successive verifica se è stata prorogata: se non lo fosse, si tornerebbe alla fattura con IVA ordinaria. Il sito non ha ancora letto una proroga e lo segnala.` },
        { q: 'Il forfettario che fattura a un’impresa edile applica il reverse charge?', a: 'No, in vendita. Il forfettario non applica l’IVA alle proprie fatture, quindi non c’è imposta da invertire: emette la fattura senza IVA citando il regime forfettario. Quando invece è il forfettario a comprare servizi da un fornitore UE, deve integrare la fattura e versare l’IVA, senza poterla detrarre.' },
        { q: 'Quale codice natura metto nella fattura elettronica per un servizio a un’impresa UE?', a: 'Per i servizi generici resi a un’impresa di un altro Paese UE si usa il codice N2.1, operazione non soggetta per l’art. 7-ter. I codici N6, da N6.1 a N6.9, riguardano invece il reverse charge interno, tra soggetti italiani. Scegliere il codice giusto conta: lo SdI lo usa anche per la dichiarazione IVA precompilata.' },
      ];
    },
  },
  en: {
    slug: 'italian-reverse-charge',
    nav: 'Reverse charge',
    card: 'Whether your invoice uses the reverse charge, with which nature code and wording.',
    title: 'Reverse charge 2026: when an Italian invoice has no VAT',
    description: 'Reverse charge 2026: check whether your invoice uses the reverse charge (building, EU services, electronics), with nature code, wording and expiring cases.',
    h1: 'Reverse charge: when the client pays the VAT',
    intro: 'For some transactions in Italy you do not put VAT on the invoice: the client applies and pays it. Pick what you are invoicing and to whom: the calculator tells you whether the reverse charge (inversione contabile) applies, which nature code to use on the e-invoice and what to write.',
    resume: (H) => {
      const { fino } = ej(H);
      return `<p>Under the reverse charge, inversione contabile in Italian, the seller issues an invoice without VAT and the client, who must hold a VAT number, adds the tax to the invoice and records it both as sales and as purchases: if it can recover VAT, the net effect is nil, and the state avoids the risk of a supplier collecting VAT and never paying it over. It applies in set cases. In construction, to work subcontracted to building firms and to cleaning, demolition, installation and completion work on buildings. Across borders, to services supplied to businesses in other EU countries and to purchases from foreign suppliers. For some fraud-prone goods, such as mobile phones, tablets, laptops and consoles sold to resellers, the rule is temporary and runs until ${H.date(fino)}. On the invoice you give the transaction’s nature code and the words “inversione contabile” with the article applied. Consulting for an Italian business, by contrast, carries normal VAT.</p>`;
    },
    body: (H) => {
      const { v, ex, fino, ivaCliente } = ej(H);
      return `<h2>Reverse charge: the most common cases</h2>
${H.table(['Transaction', 'Reverse charge', 'Nature code', 'Rule'], [
  ['Building work subcontracted to a construction firm', 'Yes', 'N6.3', 'art. 17(6)(a)'],
  ['Cleaning, demolition, installation, completion of buildings', 'Yes', 'N6.7', 'art. 17(6)(a-ter)'],
  ['Mobile phones to a reseller', `Yes, until ${H.date(fino)}`, 'N6.5', 'art. 17(6)(b)'],
  ['Tablets, laptops, consoles to a reseller', `Yes, until ${H.date(fino)}`, 'N6.6', 'art. 17(6)(c)'],
  ['General service to a business in another EU country', 'Yes, applied by the foreign client', 'N2.1', 'art. 7-ter'],
  ['Consulting for an Italian business', 'No', '—', 'Normal VAT'],
], 'Decree 633/1972; from 2027 consolidated VAT code, art. 64', ['l', 'l', 'l', 'l'])}
<p>The rules are in ${H.src('dpr633', 'art. 17 of Decree 633/1972')}, paragraphs 2, 5 and 6. From 2027 they move to art. 64(5)-(8) of the ${H.src('tuIva', 'consolidated VAT code')}, which keeps the same cases and the ${H.date(fino)} limit for the temporary ones. Those cases depend on a time-limited EU authorisation: for transactions after that date, check whether it has been extended before carrying on invoicing without VAT.</p>
<h2>How to write the invoice</h2>
<p>On the electronic invoice you give no VAT rate but the transaction’s nature code (codice natura), and you add the words “inversione contabile” with the legal reference, for instance “art. 17 c. 6 lett. a-ter D.P.R. 633/72”. The client receives the file from the SdI exchange system, works out the VAT and adds it with an electronic document of its own. If you charge VAT by mistake on a reverse-charge transaction, or the other way round, the consequences vary, but generally the tax is not lost: it is put right with a credit or debit note.</p>
<h2>Luca and an EU client</h2>
<p>Luca invoices ${H.eur(ex.compenso)} of consulting to a German company. It is a general service and the client is a business, so under ${H.src('dpr633', 'art. 7-ter')} it is taxed in the client’s country: Luca issues an invoice without VAT, nature code N2.1, wording “inversione contabile”, and sends it to the SdI with a recipient code of seven Xs. The German client applies its own country’s VAT. Before invoicing, Luca checks that the client’s VAT number is active in VIES, and his own must be too: see ${H.a('partita-iva-comunitaria', 'EU VAT number')}. As the invoice has no VAT and is above the threshold, he also adds ${H.a('bollo-fattura-elettronica', 'stamp duty')}.</p>
<h2>When you are the client</h2>
<p>The reverse charge also works the other way. If Luca buys a service from a supplier in another EU country, he receives an invoice without Italian VAT and must self-account for it: he works out VAT at ${H.pct(v.iva.ordinaria, 0)}, in the example ${H.eur(ivaCliente, 2)} on ${H.eur(ex.compenso)}, records it as both output and input VAT and sends the self-billing document to the SdI. Under the ordinary regime the effect is neutral. A flat-rate taxpayer, however, cannot recover it: the VAT self-accounted is actually paid, by the ${H.num(v.termini.versamentoGiorno)}th of the following month. Reverse-charge transactions then go into the ${H.a('dichiarazione-iva', 'annual VAT return')}.</p>`;
    },
    faqs: (H) => {
      const { fino } = ej(H);
      return [
        { q: 'Must an electrician working for a construction firm invoice under the reverse charge?', a: 'It depends on the job and the client. Installing systems in buildings falls under letter a-ter of art. 17(6): the reverse charge applies if the client is a VAT-registered business, whatever its sector. If you work as a subcontractor for a building firm on a site, letter a applies as well. A private customer is always invoiced with VAT.' },
        { q: 'What happens to the reverse charge on phones and computers after the year-end deadline?', a: `For mobile phones, tablets, laptops and consoles sold to resellers, the reverse charge runs until ${H.date(fino)}, because it rests on a time-limited EU authorisation. For later sales, check whether it has been extended: if not, normal VAT invoicing would return. The site has not yet read any extension and says so plainly.` },
        { q: 'Does a flat-rate taxpayer invoicing a building firm apply the reverse charge?', a: 'Not on sales. A flat-rate taxpayer charges no VAT on its own invoices, so there is no tax to reverse: the invoice goes out without VAT, quoting the flat-rate scheme. When the flat-rate taxpayer buys services from an EU supplier, though, it must self-account for the invoice and pay the VAT, with no right to recover it.' },
        { q: 'Which nature code goes on the e-invoice for a service to an EU business?', a: 'For general services to a business in another EU country you use N2.1, a transaction outside the scope of VAT under art. 7-ter. The N6 codes, N6.1 to N6.9, cover the domestic reverse charge between Italian businesses. Picking the right code matters: the SdI also feeds it into the pre-filled VAT return.' },
      ];
    },
  },
});
