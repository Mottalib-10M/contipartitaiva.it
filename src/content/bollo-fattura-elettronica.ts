import { defineGuide } from '../lib/guide-types';
import type { Helpers } from '../lib/guide-types';

const ej = (H: Helpers) => {
  const v = H.M.J(2026);
  const b = v.bollo;
  const ex = H.P.exemple.valeurs;
  const n = ex.fattureSenzaIva;
  const t = H.M.bolloTrimestri([n, n, n, n], 2026);
  const tot = t.reduce((s, x) => s + x.importo, 0);
  return { v, b, ex, n, t, tot };
};

export default defineGuide({
  id: 'bollo-fattura-elettronica',
  group: 'fatture',
  order: 3,
  mini: 'bollo',
  tool: 'mini',
  related: ['fattura-elettronica', 'modello-f24', 'pagare-f24-online', 'fattura-differita'],
  sources: ['guidaBollo', 'dpr642', 'l190', 'dpr633'],
  it: {
    slug: 'bollo-fattura-elettronica',
    nav: 'Bollo fattura elettronica',
    card: 'Quanto bollo paghi sulle fatture senza IVA e a quale scadenza trimestrale.',
    title: 'Bollo fattura elettronica 2026: importo e scadenze',
    description: 'Bollo sulla fattura elettronica 2026: quando si applica alle fatture senza IVA, quanto si paga per trimestre, le scadenze con rinvio e i codici tributo F24.',
    h1: 'Bollo sulle fatture elettroniche: quanto e quando',
    intro: 'Chi emette fatture senza IVA, come i forfettari o chi fattura servizi a imprese estere, deve pagare l’imposta di bollo in modo virtuale. Inserisci quante fatture di questo tipo emetti per trimestre: il calcolatore ti dice quanto versi e entro quale data.',
    resume: (H) => {
      const { b, n, t, tot } = ej(H);
      return `<p>L’imposta di bollo si applica alle fatture che non portano IVA, per esempio quelle dei forfettari, le operazioni esenti o quelle fuori campo IVA, quando l’importo supera ${H.eur(b.soglia, 2)}. Per ogni fattura così si pagano ${H.eur(b.importo)}. Sulla fattura elettronica non si incolla nessuna marca: nel file XML si indica che il bollo è assolto in modo virtuale, e a fine trimestre l’Agenzia delle Entrate calcola l’importo dovuto sulle fatture passate dallo SdI e lo mette nella tua area Fatture e Corrispettivi. Tu lo controlli, se serve lo integri, e lo paghi con l’F24, con un codice tributo diverso per ogni trimestre. Se il bollo di un trimestre è piccolo, il pagamento slitta: sotto ${H.eur(b.sogliaRinvio)} il primo trimestre si paga con il secondo, e se primo e secondo insieme restano sotto quella cifra si paga tutto con il terzo. Con ${H.num(n)} fatture a trimestre versi ${H.eur(t[0].importo)} a trimestre, ${H.eur(tot)} in un anno, e i primi tre trimestri scadono tutti il ${H.date(t[2].scadenza)}.</p>`;
    },
    body: (H) => {
      const { b, n, t, tot } = ej(H);
      return `<h2>Il calendario del 2026</h2>
${H.table(['Trimestre', 'Bollo', 'Codice tributo', 'Scadenza'], t.map((x) => [`${H.num(x.trimestre)}° trimestre`, H.eur(x.importo), x.codice, H.date(x.scadenza)]), `${H.num(n)} fatture senza IVA oltre ${H.eur(b.soglia, 2)} per trimestre; totale ${H.eur(tot)}`, ['l', 'r', 'l', 'r'])}
<p>Le scadenze ordinarie sono la fine del mese di maggio per il primo trimestre, settembre per il secondo, novembre per il terzo e febbraio dell’anno dopo per il quarto. Il rinvio vale finché il bollo resta sotto ${H.eur(b.sogliaRinvio)}, e per superarli servono migliaia di fatture: per una piccola partita IVA i primi tre trimestri si pagano quasi sempre insieme a novembre. Quando la scadenza cade di sabato o in un giorno festivo, slitta al primo giorno lavorativo.</p>
<h2>Quali fatture pagano il bollo</h2>
<p>Il bollo è dovuto sulle fatture che superano ${H.eur(b.soglia, 2)} e non contengono IVA, secondo l’${H.src('dpr642', 'art. 13 della tariffa allegata al D.P.R. 642/1972')}. Bollo e IVA sono alternativi: se la fattura porta IVA, il bollo non si paga. Rientrano nel bollo le fatture dei forfettari, che non applicano IVA per la ${H.src('l190', 'legge 190/2014')}; le operazioni esenti, come molte prestazioni sanitarie; le operazioni fuori campo IVA, come i servizi resi a imprese di altri Paesi, che il ${H.src('dpr633', 'D.P.R. 633/1972')} non tassa in Italia. La soglia si guarda sull’importo complessivo della fattura senza IVA, non sulla singola riga.</p>
<h2>Il caso di Luca</h2>
<p>Luca è in regime ordinario e quasi tutte le sue fatture portano IVA, quindi niente bollo. Ma ogni trimestre fattura ${H.num(n)} consulenze a imprese di altri Paesi UE: sono fuori campo IVA e superano ${H.eur(b.soglia, 2)}, quindi su ognuna c’è il bollo da ${H.eur(b.importo)}. Nel file XML segna il bollo virtuale. In un anno paga ${H.eur(tot)}: ${H.eur(t[0].importo * 3)} entro il ${H.date(t[2].scadenza)} per i primi tre trimestri e ${H.eur(t[3].importo)} entro il ${H.date(t[3].scadenza)} per il quarto.</p>
<h2>Come si paga</h2>
<p>Nell’area Fatture e Corrispettivi trovi, per ogni trimestre, l’elenco delle fatture con il bollo segnato e di quelle che secondo l’Agenzia avrebbero dovuto averlo. Puoi confermare o correggere l’elenco, poi paghi con l’addebito diretto sul conto dal portale oppure con l’${H.a('modello-f24', 'F24')}, usando il codice tributo del trimestre. Per i canali di pagamento vedi ${H.a('pagare-f24-online', 'pagare l’F24 online')}. Se paghi in ritardo l’Agenzia ti comunica l’importo con sanzioni e interessi; puoi ridurli con il ravvedimento.</p>
<h2>Si può addebitare al cliente?</h2>
<p>Sì, è prassi diffusa riportare in fattura i ${H.eur(b.importo)} del bollo e farli pagare al cliente. Per il Fisco però il versamento resta un tuo obbligo, perché sei tu che emetti la fattura elettronica. Importi, scadenze e rinvii sono quelli della ${H.src('guidaBollo', 'guida dell’Agenzia delle Entrate sul bollo delle fatture elettroniche')}, aggiornata a giugno 2026.</p>`;
    },
    faqs: (H) => {
      const { b } = ej(H);
      return [
        { q: 'Il forfettario paga il bollo anche sulle fatture elettroniche sotto la soglia?', a: `No. Il bollo da ${H.eur(b.importo)} è dovuto solo quando l’importo della fattura senza IVA supera ${H.eur(b.soglia, 2)}. Una fattura di importo pari o inferiore non paga bollo e non va segnata come bollo virtuale. Se il totale supera la soglia anche di poco, invece, il bollo è dovuto per intero, non in proporzione.` },
        { q: 'Una fattura con righe con IVA e righe esenti paga il bollo?', a: `Dipende dalla parte senza IVA. Se le righe esenti, non imponibili o fuori campo superano insieme ${H.eur(b.soglia, 2)}, il bollo è dovuto anche se la fattura contiene altre righe con IVA. Se quelle righe restano sotto la soglia, il bollo non si paga. Le spese anticipate in nome del cliente non contano.` },
        { q: 'Cosa succede se dimentico di segnare il bollo virtuale nel file XML?', a: 'L’Agenzia, a fine trimestre, ti mostra un secondo elenco con le fatture che secondo i suoi controlli avrebbero dovuto avere il bollo. Puoi confermarle e aggiungerle all’importo da pagare entro la scadenza, senza sanzioni. Se non le confermi e il bollo era dovuto, arriva una comunicazione con sanzione e interessi.' },
        { q: 'Con quale codice tributo pago il bollo delle fatture elettroniche del quarto trimestre?', a: `Con il codice del quarto trimestre, diverso da quelli dei primi tre: ogni trimestre ha il suo, indicato dal calcolatore e nell’area Fatture e Corrispettivi. Nell’F24 metti come anno di riferimento quello delle fatture, non quello del pagamento. Il quarto trimestre si paga a febbraio dell’anno successivo, anche se il bollo complessivo è basso.` },
      ];
    },
  },
  en: {
    slug: 'e-invoice-stamp-duty',
    nav: 'E-invoice stamp duty',
    card: 'How much stamp duty you pay on invoices without VAT and on which quarterly date.',
    title: 'Bollo fattura elettronica 2026: amount and due dates',
    description: 'Bollo on Italian e-invoices 2026: when invoices without VAT owe stamp duty, how much you pay each quarter, the deferred due dates and the F24 tax codes.',
    h1: 'Stamp duty on e-invoices: how much and when (bollo fattura elettronica)',
    intro: 'Bollo fattura elettronica is the stamp duty on e-invoices: if you issue invoices without VAT, as flat-rate taxpayers or people billing foreign businesses do, you must pay stamp duty (imposta di bollo) in virtual form. Enter how many such invoices you issue each quarter: the calculator tells you what you pay and by when.',
    resume: (H) => {
      const { b, n, t, tot } = ej(H);
      return `<p>Stamp duty (bollo) applies to invoices that carry no VAT, such as those issued under the flat-rate scheme, exempt transactions or transactions outside the scope of Italian VAT, when the amount is above ${H.eur(b.soglia, 2)}. Each such invoice costs ${H.eur(b.importo)}. On an electronic invoice there is no stamp to stick on: the XML file states that duty is paid virtually, and at the end of each quarter the Revenue Agency adds up what is due on the invoices that went through the SdI and posts it in your Invoices and Takings (Fatture e Corrispettivi) area. You check it, add to it if needed, and pay by F24, with a different tax code for each quarter. If a quarter’s duty is small, payment moves later: below ${H.eur(b.sogliaRinvio)} the first quarter is paid with the second, and if the first two together stay below that, everything is paid with the third. With ${H.num(n)} invoices a quarter you pay ${H.eur(t[0].importo)} a quarter, ${H.eur(tot)} a year, and the first three quarters all fall due on ${H.date(t[2].scadenza)}.</p>`;
    },
    body: (H) => {
      const { b, n, t, tot } = ej(H);
      return `<h2>Bollo fattura elettronica: the 2026 calendar</h2>
${H.table(['Quarter', 'Stamp duty', 'Tax code', 'Due date'], t.map((x) => [`Q${H.num(x.trimestre)}`, H.eur(x.importo), x.codice, H.date(x.scadenza)]), `${H.num(n)} invoices without VAT above ${H.eur(b.soglia, 2)} per quarter; total ${H.eur(tot)}`, ['l', 'r', 'l', 'r'])}
<p>The standard due dates are the end of May for the first quarter, September for the second, November for the third and February of the following year for the fourth. Deferral applies as long as the duty stays below ${H.eur(b.sogliaRinvio)}, and it takes thousands of invoices to go over that: for a small business the first three quarters are nearly always paid together in November. When a due date falls on a Saturday or public holiday, it moves to the next working day.</p>
<h2>Which invoices owe stamp duty</h2>
<p>Duty is owed on invoices above ${H.eur(b.soglia, 2)} that contain no VAT, under ${H.src('dpr642', 'art. 13 of the tariff annexed to Decree 642/1972')}. Stamp duty and VAT are alternatives: if the invoice carries VAT, no stamp duty is due. Invoices that do owe it include those of flat-rate taxpayers, who charge no VAT under ${H.src('l190', 'Law 190/2014')}; exempt transactions, such as many healthcare services; and transactions outside the scope of VAT, such as services to businesses in other countries, which ${H.src('dpr633', 'Decree 633/1972')} does not tax in Italy. The threshold is checked on the invoice’s total amount without VAT, not line by line.</p>
<h2>Luca’s case</h2>
<p>Luca is under the ordinary regime and nearly all his invoices carry VAT, so no stamp duty. But each quarter he bills ${H.num(n)} consulting jobs to businesses in other EU countries: they are outside the scope of VAT and above ${H.eur(b.soglia, 2)}, so each one owes ${H.eur(b.importo)}. He flags virtual stamp duty in the XML file. Over the year he pays ${H.eur(tot)}: ${H.eur(t[0].importo * 3)} by ${H.date(t[2].scadenza)} for the first three quarters and ${H.eur(t[3].importo)} by ${H.date(t[3].scadenza)} for the fourth.</p>
<h2>How to pay</h2>
<p>In the Invoices and Takings area you find, for each quarter, the list of invoices flagged with stamp duty and of those the Agency thinks should have been. You can confirm or correct the list, then pay by direct debit from the portal or by ${H.a('modello-f24', 'F24')}, using that quarter’s tax code. Payment channels are covered in ${H.a('pagare-f24-online', 'paying the F24 online')}. If you pay late the Agency sends you the amount with penalties and interest, which you can reduce through voluntary correction (ravvedimento).</p>
<h2>Can you pass it on to the client?</h2>
<p>Yes, it is common practice to show the ${H.eur(b.importo)} of duty on the invoice and have the client pay it. For the tax office, though, payment remains your duty, because you issue the electronic invoice. Amounts, due dates and deferrals are those in the ${H.src('guidaBollo', 'Revenue Agency’s guide to stamp duty on electronic invoices')}, updated in June 2026.</p>`;
    },
    faqs: (H) => {
      const { b } = ej(H);
      return [
        { q: 'Does a flat-rate taxpayer pay stamp duty on e-invoices below the threshold?', a: `No. The ${H.eur(b.importo)} duty is only owed when the invoice amount without VAT is above ${H.eur(b.soglia, 2)}. An invoice at or below that amount owes nothing and should not be flagged for virtual stamp duty. If the total goes over the threshold even slightly, the full duty is owed, not a proportion of it.` },
        { q: 'Does an invoice with both VAT lines and exempt lines owe stamp duty?', a: `It depends on the part without VAT. If the exempt, zero-rated or out-of-scope lines together exceed ${H.eur(b.soglia, 2)}, duty is owed even though other lines carry VAT. If those lines stay below the threshold, no duty is due. Expenses paid out on the client’s behalf do not count.` },
        { q: 'What if I forget to flag virtual stamp duty in the XML file?', a: 'At the end of the quarter the Agency shows you a second list with the invoices its checks say should have carried duty. You can confirm them and add them to the amount payable by the due date, with no penalty. If you do not confirm them and duty was owed, you will receive a notice with a penalty and interest.' },
        { q: 'Which tax code do I use for fourth-quarter stamp duty on e-invoices?', a: 'The fourth-quarter code, which differs from the first three: each quarter has its own, shown by the calculator and in the Invoices and Takings area. On the F24 the reference year is the year of the invoices, not the year you pay. The fourth quarter is paid in February of the following year, even if the total duty is small.' },
      ];
    },
  },
});
