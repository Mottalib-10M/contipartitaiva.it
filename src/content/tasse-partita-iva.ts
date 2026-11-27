import { defineGuide } from '../lib/guide-types';
import type { Helpers } from '../lib/guide-types';

const d = (H: Helpers) => {
  const a = H.M.J(2026).acconti;
  const ex = H.P.exemple.valeurs;
  const isa = H.M.acconti(ex.imposta, true, 2026);
  const alt = H.M.acconti(ex.imposta, false, 2026);
  const piccolo = H.M.acconti(a.sogliaPrimaRata * 2, false, 2026);
  return { a, ex, isa, alt, piccolo };
};

export default defineGuide({
  id: 'tasse-partita-iva',
  group: 'pagamenti',
  order: 4,
  mini: 'acconti',
  tool: 'mini',
  related: ['modello-redditi-pf', 'modello-f24', 'costi-partita-iva', 'home'],
  sources: ['dpr435', 'istruzioniRedditi', 'tuVersamenti'],
  it: {
    slug: 'tasse-partita-iva',
    nav: 'Acconti delle tasse',
    card: 'Quanto versi di acconto a giugno e a novembre, e quando non è dovuto.',
    title: 'Tasse partita IVA 2026: acconti di giugno e novembre',
    description: 'Tasse della partita IVA 2026: calcola primo e secondo acconto di IRPEF o imposta sostitutiva, divisione 50/50 o 40/60, soglie minime e date dei versamenti F24.',
    h1: 'Tasse della partita IVA: quanto versi di acconto',
    intro: 'Le tasse partita IVA dell’anno in corso si versano in parte in acconto: inserisci l’imposta dell’anno scorso e il calcolatore divide l’acconto dell’anno in corso tra giugno e novembre secondo la tua situazione e ti dice le date.',
    resume: (H) => {
      const { a, ex, isa } = d(H);
      return `<p>Chi ha la partita IVA paga le imposte in due tempi: a giugno salda l’anno precedente e versa il primo acconto dell’anno in corso, a novembre versa il secondo acconto. L’acconto totale è pari al ${H.pct(a.quota, 0)} dell’imposta dell’anno prima, quella che trovi nel rigo «differenza» della dichiarazione. Chi è soggetto agli indici sintetici di affidabilità (ISA) o è in regime forfettario lo divide in due metà; gli altri versano il ${H.pct(a.altri[0], 0)} a giugno e il ${H.pct(a.altri[1], 0)} a novembre. Se l’imposta dell’anno prima non supera ${H.eur(a.sogliaNessuno, 2)} non si versa alcun acconto; se la prima rata non supera ${H.eur(a.sogliaPrimaRata)}, si paga tutto a novembre. Con ${H.eur(ex.imposta)} di imposta dell’anno scorso e gli ISA, Luca versa ${H.eur(isa.primo, 2)} il ${H.date(isa.giugno)} e ${H.eur(isa.secondo, 2)} il ${H.date(isa.novembre)}. Le stesse regole valgono per l’imposta sostitutiva del forfettario.</p>`;
    },
    body: (H) => {
      const { a, ex, isa, alt, piccolo } = d(H);
      return `<h2>Tasse partita IVA: perché si pagano gli acconti</h2>
<p>Il dipendente paga le imposte mese per mese attraverso la busta paga. Il lavoratore autonomo no: le imposte del suo reddito le versa da sé, e la legge gli chiede di anticiparle durante l’anno in cui guadagna, prendendo come misura l’anno prima. La regola è questa: acconto pari all’imposta dell’anno precedente, in due rate. Dal 2027 la raccoglie l’articolo 72 del ${H.src('tuVersamenti', 'testo unico dei versamenti')}.</p>
<h2>Come si divide l’acconto</h2>
${H.table(['Situazione', 'Giugno', 'Novembre'], [
  ['Soggetto agli ISA o in forfettario', H.pct(a.isa[0], 0), H.pct(a.isa[1], 0)],
  ['Altri contribuenti', H.pct(a.altri[0], 0), H.pct(a.altri[1], 0)],
], 'Quote dell’acconto totale', ['l', 'r', 'r'])}
<p>Gli ISA si applicano a quasi tutte le partite IVA in regime ordinario che non superano la soglia di ricavi prevista. Ne restano fuori i forfettari, che però per legge dividono a metà anche loro. Nel dubbio, la dichiarazione dell’anno prima indica se hai compilato il modello ISA.</p>
<h2>Luca con e senza ISA</h2>
<p>Luca ha avuto ${H.eur(ex.imposta)} di imposta. Con gli ISA versa ${H.eur(isa.primo, 2)} a giugno e ${H.eur(isa.secondo, 2)} a novembre. Se non fosse soggetto agli ISA verserebbe ${H.eur(alt.primo, 2)} a giugno e ${H.eur(alt.secondo, 2)} a novembre: il totale non cambia, cambia solo quanto anticipi prima dell’estate.</p>
<h2>Le soglie</h2>
<p>Sotto ${H.eur(a.sogliaNessuno, 2)} di imposta dell’anno prima non si versa nulla. Quando la prima rata non supera ${H.eur(a.sogliaPrimaRata)}, la si salta e si paga tutto a novembre: con un’imposta di ${H.eur(a.sogliaPrimaRata * 2)} senza ISA, ad esempio, versi ${H.eur(piccolo.secondo, 2)} in un’unica volta a novembre. Queste soglie vengono dall’${H.src('dpr435', 'art. 17 c. 3 del d.P.R. 435/2001')} e sono confermate dalle ${H.src('istruzioniRedditi', 'istruzioni del modello Redditi PF 2026')}.</p>
<h2>Il metodo previsionale</h2>
<p>Se sai che quest’anno guadagnerai meno, puoi versare acconti calcolati sul reddito previsto invece che su quello dell’anno prima. È una scelta a tuo rischio: se a consuntivo l’imposta dovuta risulta più alta, paghi sanzioni e interessi sulla differenza non versata. Conviene solo quando il calo è certo, per esempio dopo la perdita di un cliente importante.</p>
<h2>Contributi e rateizzazione</h2>
<p>Anche i contributi della ${H.a('gestione-separata-inps', 'Gestione separata')} hanno acconti, con le stesse date. Il saldo e il primo acconto di giugno possono essere rateizzati in rate mensili con interessi, come spiegato in ${H.a('modello-redditi-pf', 'modello Redditi PF')}; il secondo acconto di novembre no. Il codice da usare nell’F24 è in ${H.a('modello-f24', 'modello F24')}.</p>`;
    },
    faqs: (H) => {
      const { a } = d(H);
      return [
        { q: 'Nel primo anno di partita IVA devo versare gli acconti?', a: 'Di regola no: l’acconto si calcola sull’imposta dell’anno prima, e se nell’anno prima non avevi reddito d’impresa o di lavoro autonomo la base è spesso zero. Attenzione all’anno dopo: a giugno arrivano insieme il saldo del primo anno e il primo acconto del secondo.' },
        { q: 'Dove trovo l’importo su cui calcolare l’acconto IRPEF?', a: 'Nel rigo «differenza» del modello Redditi dell’anno prima, cioè l’imposta netta meno le ritenute già subite. Se i clienti ti hanno trattenuto molte ritenute, quel rigo può essere basso o zero, e con esso l’acconto da versare per l’anno in corso.' },
        { q: `Cosa succede se l’imposta dell’anno scorso è di poco sopra ${H.eur(a.sogliaNessuno, 2)}?`, a: `L’acconto è dovuto ma la prima rata sarebbe minima: se non supera ${H.eur(a.sogliaPrimaRata)} non la versi a giugno e paghi l’intero acconto in un’unica soluzione entro la scadenza di novembre, senza interessi e senza alcuna sanzione per aver saltato la rata di giugno.` },
        { q: 'Posso pagare il secondo acconto a rate?', a: 'No. La rateizzazione mensile è ammessa per il saldo e il primo acconto di giugno, non per il secondo acconto di novembre, che va versato per intero entro la scadenza. Se non riesci, il ravvedimento operoso riduce la sanzione, tanto più quanto prima paghi.' },
      ];
    },
  },
  en: {
    slug: 'tax-instalments-vat-number',
    nav: 'Tax instalments',
    card: 'How much you pay in advance in June and November, and when nothing is due.',
    title: 'Tasse partita IVA 2026: June and November instalments',
    description: 'Italian VAT number taxes 2026: work out the first and second income tax or flat-rate tax instalment, the 50/50 or 40/60 split, minimum thresholds and F24 dates.',
    h1: 'Italian VAT number taxes: your advance instalments (tasse partita IVA)',
    intro: 'Tasse partita IVA (VAT number taxes) are paid partly in advance: enter last year’s tax and the calculator splits this year’s advance between June and November according to your situation and gives you the dates.',
    resume: (H) => {
      const { a, ex, isa } = d(H);
      return `<p>Self-employed people in Italy pay tax in two stages: in June they settle the previous year and pay the first advance instalment (acconto) for the current year, and in November they pay the second instalment. The total advance equals ${H.pct(a.quota, 0)} of last year’s tax, the figure on the “differenza” line of the return. Those subject to the reliability indices (ISA) or in the flat-rate scheme split it into two halves; others pay ${H.pct(a.altri[0], 0)} in June and ${H.pct(a.altri[1], 0)} in November. If last year’s tax was ${H.eur(a.sogliaNessuno, 2)} or less, no advance is due; if the first instalment would be ${H.eur(a.sogliaPrimaRata)} or less, everything is paid in November. With ${H.eur(ex.imposta)} of tax last year and ISA, Luca pays ${H.eur(isa.primo, 2)} on ${H.date(isa.giugno)} and ${H.eur(isa.secondo, 2)} on ${H.date(isa.novembre)}. The same rules apply to the flat-rate scheme’s substitute tax.</p>`;
    },
    body: (H) => {
      const { a, ex, isa, alt, piccolo } = d(H);
      return `<h2>Tasse partita IVA: why advance instalments exist</h2>
<p>An employee pays tax month by month through payroll. A self-employed person does not: they pay their own tax, and the law asks them to pay it in advance during the year they earn it, using the previous year as the yardstick. The rule is this: an advance equal to last year’s tax, in two instalments. From 2027 it sits in article 72 of the ${H.src('tuVersamenti', 'consolidated payments code')}.</p>
<h2>How the advance is split</h2>
${H.table(['Situation', 'June', 'November'], [
  ['Subject to ISA or in the flat-rate scheme', H.pct(a.isa[0], 0), H.pct(a.isa[1], 0)],
  ['Other taxpayers', H.pct(a.altri[0], 0), H.pct(a.altri[1], 0)],
], 'Shares of the total advance', ['l', 'r', 'r'])}
<p>ISA applies to almost every ordinary-regime VAT number below the revenue threshold set for the indices. Flat-rate workers are outside ISA, but the law gives them the same half-and-half split. If unsure, last year’s return shows whether you filled in the ISA form.</p>
<h2>Luca with and without ISA</h2>
<p>Luca had ${H.eur(ex.imposta)} of tax. With ISA he pays ${H.eur(isa.primo, 2)} in June and ${H.eur(isa.secondo, 2)} in November. Without ISA he would pay ${H.eur(alt.primo, 2)} in June and ${H.eur(alt.secondo, 2)} in November: the total is the same, only the amount paid before the summer changes.</p>
<h2>The thresholds</h2>
<p>At ${H.eur(a.sogliaNessuno, 2)} or less of last year’s tax, nothing is due. When the first instalment would be ${H.eur(a.sogliaPrimaRata)} or less, you skip it and pay everything in November: with tax of ${H.eur(a.sogliaPrimaRata * 2)} and no ISA, for instance, you pay ${H.eur(piccolo.secondo, 2)} in one go in November. These thresholds come from ${H.src('dpr435', 'art. 17(3) of Decree 435/2001')} and are confirmed by the ${H.src('istruzioniRedditi', 'instructions for the 2026 Redditi PF return')}.</p>
<h2>The forecast method</h2>
<p>If you know you will earn less this year, you may pay instalments worked out on expected income instead of last year’s. It is at your own risk: if the tax finally due turns out higher, you pay penalties and interest on the shortfall. It only makes sense when the drop is certain, for instance after losing a major client.</p>
<h2>Contributions and paying in instalments</h2>
<p>${H.a('gestione-separata-inps', 'Separate scheme')} contributions also have advance instalments, on the same dates. The June balance and first instalment can be spread over monthly payments with interest, as explained in ${H.a('modello-redditi-pf', 'Redditi PF return')}; the November instalment cannot. The F24 code to use is in ${H.a('modello-f24', 'F24 form')}.</p>`;
    },
    faqs: (H) => {
      const { a } = d(H);
      return [
        { q: 'Do I pay advance instalments in my first year with a VAT number?', a: 'Usually not: the advance is based on last year’s tax, and if you had no self-employed income the year before the base is often zero. Watch the following year: in June the first year’s balance and the second year’s first instalment arrive together.' },
        { q: 'Where do I find the figure for my income tax advance?', a: 'On the “differenza” line of last year’s Redditi return, meaning net tax minus withholding already suffered. If clients withheld a lot during the year, that line may be low or zero, and so will the advance you owe for the current year.' },
        { q: `What if last year’s tax was only just above ${H.eur(a.sogliaNessuno, 2)}?`, a: `The advance is due but the first instalment would be tiny: if it is ${H.eur(a.sogliaPrimaRata)} or less you skip the June payment and pay the whole advance in one go by the November deadline, with no interest and no penalty for skipping June.` },
        { q: 'Can the November instalment be paid in monthly parts?', a: 'No. Monthly instalments are allowed for the June balance and first advance, not for the second advance in November, which must be paid in full by the deadline. If you cannot, voluntary correction (ravvedimento operoso) reduces the penalty, the more so the sooner you pay.' },
      ];
    },
  },
});
