import { defineGuide } from '../lib/guide-types';
import type { Helpers } from '../lib/guide-types';

const ej = (H: Helpers) => {
  const v = H.M.J(2026);
  const ex = H.P.exemple.valeurs;
  const base = { compenso: ex.occasionaleCompenso, cumuloPrima: ex.occasionaleCumulo, anno: 2026 as const };
  const o = H.M.occasionale({ ...base, sostituto: true, altraCopertura: false });
  const primo = H.M.occasionale({ ...base, cumuloPrima: 0, sostituto: true, altraCopertura: false });
  const privato = H.M.occasionale({ ...base, cumuloPrima: 0, sostituto: false, altraCopertura: false });
  const pens = H.M.occasionale({ ...base, sostituto: true, altraCopertura: true });
  return { v, g: v.gs, ex, o, primo, privato, pens };
};

export default defineGuide({
  id: 'prestazione-occasionale',
  group: 'inps',
  order: 3,
  mini: 'occasionale',
  tool: 'mini',
  related: ['iscrizione-gestione-separata', 'ritenuta-d-acconto', 'ricevuta-fiscale', 'aprire-partita-iva'],
  sources: ['dpr600', 'dl269', 'circInps8', 'dpr642'],
  it: {
    slug: 'prestazione-occasionale',
    nav: 'Prestazione occasionale',
    card: 'Quanto ti resta della ricevuta occasionale dopo ritenuta, INPS oltre soglia e bollo.',
    title: 'Prestazione occasionale 2026: netto della ricevuta',
    description: 'Prestazione occasionale 2026: calcola il netto della ricevuta senza partita IVA, con ritenuta d’acconto, contributi INPS oltre la soglia annua e marca da bollo.',
    h1: 'Prestazione occasionale: quanto ti resta della ricevuta',
    intro: 'Hai fatto un lavoro senza partita IVA e devi preparare la ricevuta. Inserisci il compenso lordo, quanto hai già incassato quest’anno con altri lavori occasionali e chi ti paga: il calcolatore toglie la ritenuta, la tua quota di contributi se hai superato la soglia, e ti dice il netto.',
    resume: (H) => {
      const { g, v, ex, o } = ej(H);
      return `<p>Sulla ricevuta per prestazione occasionale non c’è IVA, perché il lavoro non è abituale e non hai partita IVA. Se ti paga un’impresa, un professionista o un ente, questo trattiene una ritenuta d’acconto del ${H.pct(v.ritenuta.autonomo, 0)} sul lordo e la versa al Fisco per te; se ti paga un privato, la ritenuta non c’è e l’imposta la paghi tu in dichiarazione. I contributi INPS scattano solo quando, sommando tutti i committenti, superi ${H.eur(g.sogliaOccasionale)} di compensi nell’anno: sulla parte che eccede l’aliquota è del ${H.pct(g.aliquotaOccasionali, 2)}, un terzo a tuo carico e due terzi a carico del committente. Se la ricevuta supera ${H.eur(v.bollo.soglia, 2)} serve una marca da bollo da ${H.eur(v.bollo.importo)}. Nell’esempio del calcolatore, una ricevuta da ${H.eur(ex.occasionaleCompenso)} con ${H.eur(ex.occasionaleCumulo)} già incassati nell’anno, ti restano ${H.eur(o.netto, 2)}: la ritenuta è ${H.eur(o.ritenuta, 2)} e la tua quota INPS ${H.eur(o.quotaLavoratore, 2)}.</p>`;
    },
    body: (H) => {
      const { g, v, ex, o, primo, privato, pens } = ej(H);
      return `<h2>Tre ricevute a confronto</h2>
${H.table(['Situazione', 'Ritenuta', 'INPS a tuo carico', 'Netto'], [
  [`Committente impresa, ${H.eur(ex.occasionaleCumulo)} già incassati`, H.eur(o.ritenuta, 2), H.eur(o.quotaLavoratore, 2), H.eur(o.netto, 2)],
  ['Committente impresa, prima ricevuta dell’anno', H.eur(primo.ritenuta, 2), H.eur(primo.quotaLavoratore, 2), H.eur(primo.netto, 2)],
  ['Committente privato, prima ricevuta dell’anno', H.eur(privato.ritenuta, 2), H.eur(privato.quotaLavoratore, 2), H.eur(privato.netto, 2)],
  [`Pensionato, ${H.eur(ex.occasionaleCumulo)} già incassati`, H.eur(pens.ritenuta, 2), H.eur(pens.quotaLavoratore, 2), H.eur(pens.netto, 2)],
], `Ricevuta lorda di ${H.eur(ex.occasionaleCompenso)}, valori 2026`, ['l', 'r', 'r', 'r'])}
<h2>La ritenuta d’acconto</h2>
<p>Quando il committente è un sostituto d’imposta, cioè un’impresa, un professionista o un ente, trattiene il ${H.pct(v.ritenuta.autonomo, 0)} del lordo e lo versa con l’F24 entro il ${H.num(v.termini.versamentoGiorno)} del mese dopo il pagamento (${H.src('dpr600', 'D.P.R. 600/1973, art. 25')}). Non è una tassa in più: è un anticipo della tua IRPEF. Nella dichiarazione dei redditi indichi il compenso tra i redditi diversi e scali la ritenuta già subita; il committente ti rilascia la certificazione unica con gli importi. Se il tuo reddito complessivo è basso, la ritenuta può tornarti in parte come rimborso. Per il meccanismo nelle fatture vedi la pagina sulla ${H.a('ritenuta-d-acconto', 'ritenuta d’acconto')}.</p>
<h2>I contributi oltre la soglia</h2>
<p>La soglia di ${H.eur(g.sogliaOccasionale)} si conta sull’anno solare e su tutti i committenti insieme (${H.src('dl269', 'decreto-legge 269/2003, art. 44 c. 2')}). Nell’esempio avevi già incassato ${H.eur(ex.occasionaleCumulo)}: con questa ricevuta superi la soglia di ${H.eur(o.quotaSoggetta)}, e solo quella parte paga contributi, ${H.eur(o.contributi, 2)} in tutto. Il committente ne paga ${H.eur(o.quotaCommittente, 2)} e ti trattiene ${H.eur(o.quotaLavoratore, 2)}. Se sei pensionato o hai già un’altra previdenza obbligatoria l’aliquota è del ${H.pct(g.aliquotaAltraCopertura, 0)} secondo la ${H.src('circInps8', 'circolare INPS 8/2026')}. Superata la soglia devi anche iscriverti alla Gestione separata: vedi ${H.a('iscrizione-gestione-separata', 'iscrizione alla Gestione separata')}.</p>
<h2>La marca da bollo</h2>
<p>La ricevuta non ha IVA, quindi sopra ${H.eur(v.bollo.soglia, 2)} va applicata una marca da bollo da ${H.eur(v.bollo.importo)} sull’originale (${H.src('dpr642', 'D.P.R. 642/1972, tariffa art. 13')}). Di solito la si addebita al committente, ma conta l’accordo tra voi: per il Fisco entrambi rispondete del pagamento.</p>
<h2>Quando non è più occasionale</h2>
<p>La soglia di ${H.eur(g.sogliaOccasionale)} vale solo per l’INPS: non è un limite oltre il quale scatta la partita IVA. Quello che conta è la natura del lavoro. Se lavori con regolarità, per gli stessi clienti, con una tua organizzazione, l’attività è abituale e serve la partita IVA anche con compensi bassi; un lavoro sporadico resta occasionale anche se vale qualche migliaio di euro. Se ti riconosci nel primo caso, leggi ${H.a('aprire-partita-iva', 'come aprire la partita IVA')}.</p>`;
    },
    faqs: (H) => {
      const { g, v } = ej(H);
      return [
        { q: 'Cosa deve contenere la ricevuta per prestazione occasionale?', a: 'I tuoi dati e codice fiscale, quelli del committente, la data, la descrizione del lavoro, il compenso lordo, la ritenuta se il committente è sostituto d’imposta, l’eventuale quota INPS trattenuta e il netto da pagare. Aggiungi la dicitura che la prestazione è occasionale e fuori campo IVA per mancanza di abitualità, e la marca da bollo se serve.' },
        { q: 'Un privato mi paga un lavoro occasionale: devo trattenere io qualcosa?', a: `No. Il privato non è sostituto d’imposta, quindi non trattiene la ritenuta e ti versa il lordo. L’IRPEF la paghi tu nella dichiarazione dei redditi, sommando il compenso ai tuoi altri redditi. Se superi ${H.eur(g.sogliaOccasionale)} nell’anno, sulla parte eccedente sono dovuti i contributi alla Gestione separata: chiedi all’INPS come versarli quando chi ti paga è un privato.` },
        { q: 'La ritenuta sulla prestazione occasionale si calcola sul lordo o sul netto INPS?', a: `Sul compenso lordo indicato in ricevuta. La quota di contributi a tuo carico non riduce la base della ritenuta del ${H.pct(v.ritenuta.autonomo, 0)}; la riduce invece in dichiarazione, perché i contributi previdenziali obbligatori sono deducibili dal reddito complessivo. Il committente versa ritenuta e contributi con lo stesso F24, in sezioni diverse.` },
        { q: 'Esiste un numero massimo di giorni per una prestazione occasionale?', a: 'Le norme fiscali non fissano un numero di giorni. Il criterio è l’abitualità: lavoro saltuario, senza coordinamento con il committente e senza un’organizzazione stabile. Un lavoro breve ma ripetuto ogni mese per lo stesso cliente rischia di essere considerato abituale, e allora serve la partita IVA. Nel dubbio fai verificare il tuo caso.' },
        { q: 'Con più ricevute occasionali nell’anno, come comunico ai committenti il mio cumulo?', a: `Scrivi in ogni ricevuta, o in una dichiarazione allegata, quanto hai già incassato nell’anno da lavoro occasionale. Serve al committente per sapere se hai superato ${H.eur(g.sogliaOccasionale)} e su quale parte calcolare i contributi. Se la dichiarazione è falsa o incompleta, le differenze di contributi ricadono su di te.` },
      ];
    },
  },
  en: {
    slug: 'occasional-work-receipt',
    nav: 'Occasional work',
    card: 'What you keep from an occasional-work receipt after withholding, INPS above the threshold and stamp duty.',
    title: 'Prestazione occasionale 2026: net pay on your receipt',
    description: 'Prestazione occasionale 2026: work out the net on an occasional-work receipt in Italy with no VAT number, after withholding, INPS above the threshold and stamp.',
    h1: 'Occasional work: what you keep from your receipt',
    intro: 'You did a job in Italy without a VAT number and need to write the receipt. Enter the gross fee, what you have already received this year from other occasional work and who is paying you: the calculator takes off the withholding tax and your share of contributions if you are over the threshold, and gives the net.',
    resume: (H) => {
      const { g, v, ex, o } = ej(H);
      return `<p>A receipt for occasional work (prestazione occasionale) carries no VAT, because the work is not habitual and you have no VAT number. If you are paid by a business, a professional or a public body, it withholds ${H.pct(v.ritenuta.autonomo, 0)} of the gross fee as a tax advance (ritenuta d’acconto) and pays it to the tax office for you; if a private individual pays you, nothing is withheld and you pay the tax in your return. INPS contributions start only when your fees from all clients together go above ${H.eur(g.sogliaOccasionale)} in the year: on the excess the rate is ${H.pct(g.aliquotaOccasionali, 2)}, one third paid by you and two thirds by the client. A receipt above ${H.eur(v.bollo.soglia, 2)} needs a ${H.eur(v.bollo.importo)} revenue stamp. In the calculator’s example, a ${H.eur(ex.occasionaleCompenso)} receipt with ${H.eur(ex.occasionaleCumulo)} already received in the year, you keep ${H.eur(o.netto, 2)}: withholding is ${H.eur(o.ritenuta, 2)} and your INPS share ${H.eur(o.quotaLavoratore, 2)}.</p>`;
    },
    body: (H) => {
      const { g, v, ex, o, primo, privato, pens } = ej(H);
      return `<h2>Three receipts side by side</h2>
${H.table(['Situation', 'Withholding', 'Your INPS share', 'Net'], [
  [`Business client, ${H.eur(ex.occasionaleCumulo)} already received`, H.eur(o.ritenuta, 2), H.eur(o.quotaLavoratore, 2), H.eur(o.netto, 2)],
  ['Business client, first receipt of the year', H.eur(primo.ritenuta, 2), H.eur(primo.quotaLavoratore, 2), H.eur(primo.netto, 2)],
  ['Private client, first receipt of the year', H.eur(privato.ritenuta, 2), H.eur(privato.quotaLavoratore, 2), H.eur(privato.netto, 2)],
  [`Retired, ${H.eur(ex.occasionaleCumulo)} already received`, H.eur(pens.ritenuta, 2), H.eur(pens.quotaLavoratore, 2), H.eur(pens.netto, 2)],
], `Gross receipt of ${H.eur(ex.occasionaleCompenso)}, 2026 values`, ['l', 'r', 'r', 'r'])}
<h2>Withholding tax</h2>
<p>When the client is a withholding agent (sostituto d’imposta), meaning a business, a professional or a public body, it keeps ${H.pct(v.ritenuta.autonomo, 0)} of the gross fee and pays it by F24 by the ${H.num(v.termini.versamentoGiorno)}th of the month after payment (${H.src('dpr600', 'Decree 600/1973, art. 25')}). It is not an extra tax but an advance on your IRPEF income tax. In your return you declare the fee as miscellaneous income (redditi diversi) and subtract the amount withheld; the client gives you a certificate (certificazione unica) with the figures. If your total income is low, part of it may come back as a refund. How it works on invoices is on the ${H.a('ritenuta-d-acconto', 'withholding tax')} page.</p>
<h2>Contributions above the threshold</h2>
<p>The ${H.eur(g.sogliaOccasionale)} threshold covers the calendar year and all clients together (${H.src('dl269', 'Decree-Law 269/2003, art. 44(2)')}). In the example you had already received ${H.eur(ex.occasionaleCumulo)}: this receipt takes you ${H.eur(o.quotaSoggetta)} over the threshold, and only that part pays contributions, ${H.eur(o.contributi, 2)} in all. The client pays ${H.eur(o.quotaCommittente, 2)} and deducts ${H.eur(o.quotaLavoratore, 2)} from you. If you are retired or already in another compulsory scheme, the rate is ${H.pct(g.aliquotaAltraCopertura, 0)} under ${H.src('circInps8', 'INPS circular 8/2026')}. Once over the threshold you must also join the separate scheme: see ${H.a('iscrizione-gestione-separata', 'separate scheme registration')}.</p>
<h2>The revenue stamp</h2>
<p>The receipt has no VAT, so above ${H.eur(v.bollo.soglia, 2)} you fix a ${H.eur(v.bollo.importo)} revenue stamp (marca da bollo) to the original (${H.src('dpr642', 'Decree 642/1972, tariff art. 13')}). It is usually passed on to the client, but it is a matter of agreement between you: for the tax office both of you are liable for it.</p>
<h2>When it stops being occasional</h2>
<p>The ${H.eur(g.sogliaOccasionale)} threshold only matters to INPS: it is not a point beyond which you need a VAT number. What counts is the nature of the work. If you work regularly, for the same clients, with your own set-up, the activity is habitual and needs a VAT number even on small fees; a one-off job stays occasional even if it is worth a few thousand euros. If the first description fits you, read ${H.a('aprire-partita-iva', 'how to open a VAT number')}.</p>`;
    },
    faqs: (H) => {
      const { g, v } = ej(H);
      return [
        { q: 'What must an occasional-work receipt show?', a: 'Your details and tax code (codice fiscale), the client’s details, the date, a description of the work, the gross fee, the withholding if the client is a withholding agent, any INPS share deducted and the net to be paid. Add a line saying the work is occasional and outside the scope of VAT because it is not habitual, plus the revenue stamp where needed.' },
        { q: 'A private individual pays me for occasional work: is anything withheld?', a: `No. A private individual is not a withholding agent, so nothing is withheld and you receive the gross fee. You pay IRPEF yourself in your tax return, adding the fee to your other income. If you go above ${H.eur(g.sogliaOccasionale)} in the year, separate scheme contributions are due on the excess: ask INPS how to pay them when your client is a private individual.` },
        { q: 'Is withholding on occasional work worked out on the gross fee or after INPS?', a: `On the gross fee shown on the receipt. Your share of contributions does not reduce the base for the ${H.pct(v.ritenuta.autonomo, 0)} withholding; it reduces your taxable income in the return instead, because compulsory pension contributions are deductible. The client pays both the withholding and the contributions on the same F24, in different sections.` },
        { q: 'Is there a maximum number of days for occasional work in Italy?', a: 'Tax law sets no number of days. The test is whether the work is habitual: occasional, not coordinated with the client and with no stable set-up of your own. A short job repeated every month for the same client may well be treated as habitual, and then you need a VAT number. If in doubt, have your case checked.' },
        { q: 'With several occasional receipts in a year, how do I tell clients my running total?', a: `State on each receipt, or in a signed note attached, how much you have already received in the year from occasional work. The client needs it to know whether you are over ${H.eur(g.sogliaOccasionale)} and on which part to charge contributions. If the statement is wrong or incomplete, any shortfall in contributions falls on you.` },
      ];
    },
  },
});
