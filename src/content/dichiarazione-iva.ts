import { defineGuide } from '../lib/guide-types';
import type { Helpers } from '../lib/guide-types';

const ej = (H: Helpers) => {
  const v = H.M.J(2026);
  const ex = H.P.exemple.valeurs;
  const c = H.M.calendarioIva(2026);
  const saldo = ex.compenso;
  const unica = H.M.piano(saldo, 1, c.saldo, 2027);
  const max = H.M.piano(saldo, 12, c.saldo, 2027);
  const totMax = H.M.c2(max.reduce((s, x) => s + x.totale, 0));
  const ultima = max[max.length - 1];
  return { v, ex, c, saldo, unica, max, totMax, ultima };
};

export default defineGuide({
  id: 'dichiarazione-iva',
  group: 'iva',
  order: 4,
  mini: 'dichIva',
  tool: 'mini',
  related: ['modello-f24', 'split-payment', 'reverse-charge', 'modello-redditi-pf'],
  sources: ['dpr322', 'tuVersamenti', 'tuIva'],
  it: {
    slug: 'dichiarazione-iva',
    nav: 'Dichiarazione IVA',
    card: 'Quando inviare la dichiarazione IVA annuale e come pagare il saldo, anche a rate.',
    title: 'Dichiarazione IVA 2027: scadenze, saldo e rate mensili',
    description: 'Dichiarazione IVA 2027 per l’anno 2026: finestra di invio, scadenza del saldo annuale, piano di rate mensili con interessi e chi è esonerato, come i forfettari.',
    h1: 'Dichiarazione IVA: quando inviarla e come pagare il saldo',
    intro: 'Ogni anno chi ha la partita IVA in regime ordinario riepiloga l’IVA dell’anno prima nella dichiarazione annuale. Inserisci il saldo a debito e in quante rate vuoi pagarlo: il calcolatore ti dà le date di invio, la scadenza della prima rata e il piano con gli interessi.',
    resume: (H) => {
      const { v, c, saldo, max, totMax } = ej(H);
      return `<p>La dichiarazione IVA annuale riepiloga tutte le operazioni dell’anno, le liquidazioni periodiche e i versamenti fatti, e determina il saldo finale a debito o il credito. Per l’anno d’imposta 2026 si invia in via telematica dal ${H.date(c.invioDal)} al ${H.date(c.invioEntro)}, da solo o tramite un intermediario. Il saldo a debito si paga con l’F24 entro il ${H.date(c.saldo)}, in un’unica soluzione oppure in rate mensili di pari importo, da versare il ${H.num(v.termini.versamentoGiorno)} di ogni mese e da chiudere entro dicembre; le rate successive alla prima portano interessi dello ${H.pct(v.acconti.interesseRateMensile, 2)} al mese. Con un saldo di ${H.eur(saldo)} puoi arrivare a ${H.num(max.length)} rate e pagare in tutto ${H.eur(totMax, 2)}. Non presenta la dichiarazione IVA chi è in regime forfettario, perché non applica l’IVA, né chi fa solo operazioni esenti. Il credito che emerge dalla dichiarazione si può riportare, usare in compensazione nell’F24 o chiedere a rimborso, alle condizioni previste.</p>`;
    },
    body: (H) => {
      const { v, c, saldo, unica, max, totMax, ultima } = ej(H);
      return `<h2>Le date per l’anno d’imposta 2026</h2>
${H.table(['Adempimento', 'Data'], [
  ['Acconto IVA dell’anno', H.date(c.acconto)],
  ['Inizio invio della dichiarazione', H.date(c.invioDal)],
  ['Saldo, o prima rata', H.date(c.saldo)],
  ['Fine invio della dichiarazione', H.date(c.invioEntro)],
], 'D.P.R. 322/1998, art. 8; date spostate al primo giorno lavorativo', ['l', 'r'])}
<p>I termini sono fissati dall’${H.src('dpr322', 'art. 8 del D.P.R. 322/1998')}. L’acconto di dicembre, con il metodo storico, vale l’${H.pct(v.iva.accontoDicembre, 0)} dell’IVA dovuta per l’ultimo mese o trimestre dell’anno prima; dal 2027 la regola è all’art. 111 del ${H.src('tuIva', 'testo unico IVA')}. L’acconto non si può rateizzare.</p>
<h2>Il saldo a rate</h2>
${H.table(['Rata', 'Scadenza', 'Quota', 'Interessi', 'Totale'], max.map((r) => [H.num(r.n), H.date(r.data), H.eur(r.quota, 2), H.eur(r.interessi, 2), H.eur(r.totale, 2)]), `Saldo di ${H.eur(saldo)}, rateazione massima`, ['l', 'r', 'r', 'r', 'r'])}
<p>La rateazione è regolata dall’art. 10 del ${H.src('tuVersamenti', 'testo unico versamenti')}: rate mensili di pari importo, la prima alla scadenza del saldo, le altre il ${H.num(v.termini.versamentoGiorno)} di ogni mese, l’ultima non oltre dicembre. Pagando in un’unica soluzione versi ${H.eur(unica[0].totale, 2)}; con ${H.num(max.length)} rate, l’ultima il ${H.date(ultima.data)}, versi ${H.eur(totMax, 2)}. Gli interessi sono bassi, ma una rata saltata può far perdere il beneficio: tieni le scadenze in calendario. Nell’F24 ogni rata riporta il numero della rata e il totale delle rate. È anche possibile spostare il saldo alla scadenza delle imposte sui redditi, con una maggiorazione per ogni mese o frazione di mese dopo la data ordinaria: verifica la percentuale con il tuo consulente prima di sceglierlo.</p>
<h2>Chi non la presenta</h2>
<p>Sono esonerati i contribuenti in regime forfettario, che non addebitano IVA e non la detraggono, e chi nell’anno ha fatto soltanto operazioni esenti senza obblighi di liquidazione. Chi ha chiuso la partita IVA nell’anno, invece, presenta la dichiarazione per la frazione d’anno in cui è stato attivo. Se hai liquidato l’IVA ogni trimestre, ricordati che ai versamenti trimestrali si aggiungono gli interessi dell’${H.pct(v.iva.maggiorazioneTrimestrale, 0)}, e che il saldo del quarto trimestre si regola proprio in dichiarazione.</p>
<h2>Credito IVA e casi particolari</h2>
<p>Se l’anno chiude a credito, come capita a chi lavora in ${H.a('split-payment', 'split payment')} o ha molte operazioni in ${H.a('reverse-charge', 'reverse charge')}, puoi riportarlo all’anno dopo, usarlo in compensazione con l’${H.a('modello-f24', 'F24')} o chiederlo a rimborso. Oltre certe soglie la compensazione richiede il visto di conformità e può partire solo dopo l’invio della dichiarazione: controlla gli importi in vigore. La dichiarazione IVA si invia in modo autonomo, separata dal ${H.a('modello-redditi-pf', 'modello Redditi PF')}.</p>`;
    },
    faqs: (H) => {
      const { v, c } = ej(H);
      return [
        { q: 'Posso pagare il saldo IVA annuale a rate anche se ho inviato la dichiarazione dopo?', a: `Sì. La scadenza del saldo e quella di invio sono indipendenti: paghi il saldo, o la prima rata, entro il ${H.date(c.saldo)} e puoi inviare la dichiarazione fino al ${H.date(c.invioEntro)}. Il piano di rate si decide pagando: basta indicare nell’F24 il numero della rata e il totale, senza chiedere autorizzazioni.` },
        { q: 'Il forfettario deve presentare la dichiarazione IVA annuale?', a: 'No. Il forfettario non applica l’IVA alle vendite e non la detrae sugli acquisti, quindi non ha un saldo da dichiarare. Restano però alcuni obblighi: se compra servizi da fornitori esteri in reverse charge, versa l’IVA integrata entro il mese successivo, e deve conservare le fatture e presentare gli elenchi Intrastat quando richiesti.' },
        { q: 'Che interessi si pagano sulle rate del saldo della dichiarazione IVA?', a: `Lo ${H.pct(v.acconti.interesseRateMensile, 2)} al mese, che si applica dalla seconda rata in poi e cresce con il numero della rata: la seconda paga un mese di interessi, la terza due, e così via. La prima rata non ha interessi. Il calcolatore aggiunge gli interessi a ogni rata e ti mostra il totale effettivo.` },
        { q: 'Cosa succede se dimentico di inviare la dichiarazione IVA entro il termine?', a: 'Per un periodo limitato dopo la scadenza la dichiarazione tardiva è ancora valida, con una sanzione ridotta se la regolarizzi con il ravvedimento. Oltre quel periodo, da verificare con il tuo consulente, la dichiarazione si considera omessa, con sanzioni più pesanti e la possibilità di un accertamento. Se non hai mai versato il saldo, si aggiungono sanzioni e interessi sul versamento.' },
      ];
    },
  },
  en: {
    slug: 'italian-annual-vat-return',
    nav: 'Annual VAT return',
    card: 'When to file the annual VAT return and how to pay the balance, in instalments too.',
    title: 'Dichiarazione IVA 2027: deadlines, balance, instalments',
    description: 'Dichiarazione IVA 2027 for tax year 2026: the filing window, the balance due date, monthly instalments with interest, and who is exempt, such as flat-raters.',
    h1: 'Annual VAT return: when to file and how to pay the balance (dichiarazione IVA)',
    intro: 'Every year anyone with an Italian VAT number under the ordinary regime sums up the previous year’s VAT in the annual return (dichiarazione IVA). Enter the balance due and how many instalments you want: the calculator gives the filing dates, the first due date and the plan with interest.',
    resume: (H) => {
      const { v, c, saldo, max, totMax } = ej(H);
      return `<p>The annual VAT return sums up all the year’s transactions, periodic settlements and payments made, and fixes the final balance due or the credit. For tax year 2026 it is filed online from ${H.date(c.invioDal)} to ${H.date(c.invioEntro)}, by you or through an intermediary. A balance due is paid by F24 by ${H.date(c.saldo)}, in one go or in equal monthly instalments paid on the ${H.num(v.termini.versamentoGiorno)}th of each month and finished by December; instalments after the first carry interest of ${H.pct(v.acconti.interesseRateMensile, 2)} a month. With a balance of ${H.eur(saldo)} you can spread it over up to ${H.num(max.length)} instalments and pay ${H.eur(totMax, 2)} in all. Flat-rate taxpayers do not file a VAT return, because they charge no VAT, and nor do people making only exempt supplies. A credit shown in the return can be carried forward, offset on the F24 or claimed back, on the conditions set by law.</p>`;
    },
    body: (H) => {
      const { v, c, saldo, unica, max, totMax, ultima } = ej(H);
      return `<h2>Dichiarazione IVA: dates for tax year 2026</h2>
${H.table(['Obligation', 'Date'], [
  ['VAT advance for the year', H.date(c.acconto)],
  ['Filing window opens', H.date(c.invioDal)],
  ['Balance, or first instalment', H.date(c.saldo)],
  ['Filing window closes', H.date(c.invioEntro)],
], 'Decree 322/1998, art. 8; dates moved to the next working day', ['l', 'r'])}
<p>The deadlines are set by ${H.src('dpr322', 'art. 8 of Decree 322/1998')}. The December advance, under the historical method, is ${H.pct(v.iva.accontoDicembre, 0)} of the VAT due for the last month or quarter of the year before; from 2027 the rule sits in art. 111 of the ${H.src('tuIva', 'consolidated VAT code')}. The advance cannot be paid in instalments.</p>
<h2>Paying the balance in instalments</h2>
${H.table(['Instalment', 'Due', 'Share', 'Interest', 'Total'], max.map((r) => [H.num(r.n), H.date(r.data), H.eur(r.quota, 2), H.eur(r.interessi, 2), H.eur(r.totale, 2)]), `Balance of ${H.eur(saldo)}, longest plan`, ['l', 'r', 'r', 'r', 'r'])}
<p>Instalments are governed by art. 10 of the ${H.src('tuVersamenti', 'consolidated payments code')}: equal monthly amounts, the first on the balance due date, the rest on the ${H.num(v.termini.versamentoGiorno)}th of each month, the last no later than December. Paying in one go you pay ${H.eur(unica[0].totale, 2)}; with ${H.num(max.length)} instalments, the last on ${H.date(ultima.data)}, you pay ${H.eur(totMax, 2)}. The interest is low, but a missed instalment can cost you the benefit: keep the dates in your diary. On the F24 each instalment shows its number and the total number of instalments. You may also move the balance to the income tax due date, with a surcharge for each month or part month after the normal date: check the rate with your adviser before choosing it.</p>
<h2>Who does not file</h2>
<p>Flat-rate taxpayers are exempt, since they neither charge nor recover VAT, and so are people who made only exempt supplies in the year with no settlement duties. Anyone who closed their VAT number during the year still files for the part of the year they were active. If you settled VAT quarterly, remember that quarterly payments carry ${H.pct(v.iva.maggiorazioneTrimestrale, 0)} interest, and that the fourth quarter’s balance is settled in the return itself.</p>
<h2>VAT credits and special cases</h2>
<p>If the year ends in credit, as often happens under ${H.a('split-payment', 'split payment')} or with many ${H.a('reverse-charge', 'reverse-charge')} transactions, you can carry it forward, offset it on the ${H.a('modello-f24', 'F24')} or claim a refund. Above certain amounts, offsetting needs a compliance certificate (visto di conformità) and can only start after the return is filed: check the current thresholds. The VAT return is filed on its own, separately from the ${H.a('modello-redditi-pf', 'Redditi PF income tax return')}.</p>`;
    },
    faqs: (H) => {
      const { v, c } = ej(H);
      return [
        { q: 'Can I pay the annual VAT balance in instalments if I file the return later?', a: `Yes. The balance due date and the filing deadline are separate: you pay the balance, or the first instalment, by ${H.date(c.saldo)} and can file the return up to ${H.date(c.invioEntro)}. You choose the instalment plan simply by paying: the F24 shows the instalment number and the total, with no approval needed.` },
        { q: 'Does a flat-rate taxpayer have to file the annual VAT return?', a: 'No. A flat-rate taxpayer charges no VAT on sales and recovers none on purchases, so there is no balance to declare. Some duties remain: when buying services from foreign suppliers under the reverse charge, it pays the self-accounted VAT by the following month, and it must keep invoices and file Intrastat lists where required.' },
        { q: 'What interest is charged on VAT return balance instalments?', a: `${H.pct(v.acconti.interesseRateMensile, 2)} a month, applied from the second instalment onwards and growing with the instalment number: the second carries one month of interest, the third two, and so on. The first instalment carries none. The calculator adds the interest to each instalment and shows the real total.` },
        { q: 'What happens if I miss the VAT return filing deadline?', a: 'For a limited period after the deadline a late return is still valid, with a reduced penalty if you correct it through voluntary correction (ravvedimento). Beyond that period, to be checked with your adviser, it counts as not filed, with heavier penalties and the risk of an assessment. If the balance was never paid, penalties and interest on the payment come on top.' },
      ];
    },
  },
});
