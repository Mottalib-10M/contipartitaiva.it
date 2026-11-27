import { defineGuide } from '../lib/guide-types';
import type { Helpers } from '../lib/guide-types';

const d = (H: Helpers) => {
  const c = H.M.calendarioRedditi(2026), c7 = H.M.calendarioRedditi(2027);
  const a = H.M.J(2026).acconti;
  const p = H.M.piano(H.P.exemple.valeurs.imposta, 6, c.saldo, 2026);
  const ult = p[p.length - 1];
  const interessi = p.reduce((s, x) => s + x.interessi, 0);
  return { c, c7, a, p, ult, interessi, ex: H.P.exemple.valeurs };
};

export default defineGuide({
  id: 'modello-redditi-pf',
  group: 'pagamenti',
  order: 5,
  mini: 'redditi',
  tool: 'mini',
  related: ['tasse-partita-iva', 'modello-f24', 'dichiarazione-iva', 'home'],
  sources: ['dpr322', 'dpr435', 'istruzioniRedditi', 'tuVersamenti'],
  it: {
    slug: 'modello-redditi-pf',
    nav: 'Modello Redditi PF',
    card: 'Le date per inviare la dichiarazione e pagare saldo e acconti, anche a rate.',
    title: 'Modello Redditi PF 2026: scadenze, versamenti e rate',
    description: 'Modello Redditi PF 2026 con partita IVA: data di invio, saldo e primo acconto a giugno o luglio con maggiorazione, secondo acconto e rate mensili con interessi.',
    h1: 'Modello Redditi PF: le date del 2026 e del 2027',
    intro: 'Con il modello Redditi PF dichiari e paghi le tasse dell’anno: inserisci quanto devi versare a giugno e in quante rate e il calcolatore ti dà le date della dichiarazione, dei versamenti e dell’ultima rata.',
    resume: (H) => {
      const { c, a } = d(H);
      return `<p>Il modello Redditi PF è la dichiarazione dei redditi delle persone fisiche con partita IVA, in ordinario come in forfettario: il modello 730 non è ammesso per il reddito di lavoro autonomo o d’impresa. Nel 2026 si dichiarano i redditi del 2025. Il saldo delle imposte e dei contributi e il primo acconto si versano entro il ${H.date(c.saldo)}, oppure entro il ${H.date(c.saldoMaggiorato)} con la maggiorazione dello ${H.pct(a.maggiorazioneDifferimento, 2)}. La dichiarazione si invia online entro il ${H.date(c.invio)}, da soli con le credenziali dell’Agenzia o tramite un intermediario. Il secondo acconto si paga entro il ${H.date(c.secondoAcconto)}. Saldo e primo acconto possono essere divisi in rate mensili di pari importo, con interessi dalla seconda rata e l’ultima entro dicembre. Tutte le date che cadono di sabato, domenica o in un giorno festivo slittano al primo giorno lavorativo: il calcolatore le mostra già spostate.</p>`;
    },
    body: (H) => {
      const { c, c7, a, p, ult, interessi, ex } = d(H);
      return `<h2>Il calendario</h2>
${H.table(['Cosa', '2026 (redditi 2025)', '2027 (redditi 2026)'], [
  ['Saldo e primo acconto', H.date(c.saldo), H.date(c7.saldo)],
  [`Gli stessi, con la maggiorazione dello ${H.pct(a.maggiorazioneDifferimento, 2)}`, H.date(c.saldoMaggiorato), H.date(c7.saldoMaggiorato)],
  ['Invio della dichiarazione', H.date(c.invio), H.date(c7.invio)],
  ['Secondo acconto', H.date(c.secondoAcconto), H.date(c7.secondoAcconto)],
], 'Date già spostate al primo giorno lavorativo', ['l', 'r', 'r'])}
<p>I termini di invio vengono dall’${H.src('dpr322', 'art. 2 del d.P.R. 322/1998')}, quelli di versamento dall’${H.src('dpr435', 'art. 17 del d.P.R. 435/2001')}. Le date del 2026 sono confermate dalle ${H.src('istruzioniRedditi', 'istruzioni del modello Redditi PF 2026')}: invio dal 15 aprile al 2 novembre 2026, perché il 31 ottobre è sabato. Lo spostamento al primo giorno lavorativo è previsto dall’art. 8 del ${H.src('tuVersamenti', 'testo unico versamenti')}.</p>
<h2>Cosa entra nel modello</h2>
<p>Per chi ha la partita IVA i quadri chiave sono il quadro LM per il forfettario, il quadro RE per il lavoro autonomo in ordinario e il quadro RG per l’impresa in contabilità semplificata. Il quadro RR riporta i contributi INPS di artigiani, commercianti e Gestione separata, che si versano con le stesse date delle imposte. Chi è soggetto agli ISA allega anche il relativo modello. Le ritenute subite durante l’anno, che trovi nelle certificazioni dei clienti, si scalano dall’imposta e possono generare un credito.</p>
<h2>Pagare a rate</h2>
<p>Il saldo e il primo acconto si possono dividere in rate mensili di pari importo (${H.src('tuVersamenti', 'art. 10 del testo unico versamenti')}). La prima rata scade con il saldo, le altre il ${H.M.J(2026).termini.versamentoGiorno} di ogni mese, quella di agosto entro il ${H.M.J(2026).termini.agostoGiorno}; l’ultima non può andare oltre il ${H.M.J(2026).termini.versamentoGiorno} dicembre. Gli interessi sono al ${H.pct(a.interesseAnnuo, 0)} annuo: sulla seconda rata lo ${H.pct(p[1].tasso, 2)}, perché dalla prima passano pochi giorni, poi lo ${H.pct(a.interesseRateMensile, 2)} in più per ogni mese, come nelle ${H.src('istruzioniRedditi', 'istruzioni del modello')}. Se Luca divide ${H.eur(ex.imposta)} in ${p.length} rate dal ${H.date(c.saldo)}, l’ultima scade il ${H.date(ult.data)} e paga in tutto ${H.eur(interessi, 2)} di interessi.</p>
<h2>Cosa succede se paghi in ritardo</h2>
<p>Una rata o un saldo pagati dopo la scadenza fanno scattare sanzioni e interessi. Il ravvedimento operoso permette di regolarizzare con una sanzione ridotta, tanto più bassa quanto prima si rimedia; nel F24 si indicano imposta, sanzione e interessi con i loro codici. Una dichiarazione inviata entro novanta giorni dalla scadenza è considerata tardiva ma valida; oltre, è omessa.</p>
<h2>Da dove partire</h2>
<p>Per calcolare gli acconti del rigo «differenza» usa ${H.a('tasse-partita-iva', 'tasse della partita IVA')}; per compilare l’F24 con il codice tributo e l’anno giusti, ${H.a('modello-f24', 'modello F24')}. Chi è in ordinario ha anche la ${H.a('dichiarazione-iva', 'dichiarazione IVA')}, con un calendario separato.</p>`;
    },
    faqs: (H) => {
      const { c, a } = d(H);
      return [
        { q: 'Con la partita IVA posso usare il 730 invece del modello Redditi?', a: 'No, se hai redditi di lavoro autonomo o d’impresa da partita IVA devi presentare il modello Redditi PF. Il 730 resta per chi ha solo redditi da lavoro dipendente, pensione e pochi altri redditi, e non prevede i quadri per il forfettario o per il lavoro autonomo.' },
        { q: 'Conviene pagare il saldo a luglio con la maggiorazione?', a: `Lo ${H.pct(a.maggiorazioneDifferimento, 2)} in più vale per un mese di slittamento e si applica a tutto ciò che versi in quella data. Se a giugno ti manca liquidità può convenire, ma spesso è meglio rateizzare dal ${H.date(c.saldo)}, perché gli interessi della rateizzazione partono solo dalla seconda rata.` },
        { q: 'Se invio il modello Redditi in ritardo perdo i crediti?', a: 'Una dichiarazione inviata entro novanta giorni dalla scadenza è tardiva ma valida: paghi una sanzione fissa ridotta con il ravvedimento. Oltre quel termine la dichiarazione si considera omessa, con sanzioni più pesanti e il rischio di non poter usare in compensazione i crediti che ne risultano.' },
        { q: 'Le rate del modello Redditi valgono anche per i contributi INPS?', a: 'Sì: i contributi della Gestione separata e quelli di artigiani e commercianti calcolati nel quadro RR seguono le stesse date delle imposte e si possono rateizzare con lo stesso piano. Le rate si pagano tutte con l’F24, nelle sezioni Erario e INPS.' },
      ];
    },
  },
  en: {
    slug: 'redditi-pf-income-tax-return',
    nav: 'Redditi PF return',
    card: 'The dates to file your return and pay the balance and instalments, even in parts.',
    title: 'Modello Redditi PF 2026: deadlines, payments, instalments',
    description: 'Redditi PF return 2026 for VAT-number holders in Italy: filing date, balance and first instalment in June or July, second instalment and monthly payment plans.',
    h1: 'Redditi PF return: the 2026 and 2027 dates',
    intro: 'The modello Redditi PF is how you file and pay your income tax: enter what you owe in June and how many instalments you want and the calculator gives the filing date, the payment dates and the last instalment.',
    resume: (H) => {
      const { c, a } = d(H);
      return `<p>The Redditi PF form is the Italian income tax return for individuals with a VAT number, under the ordinary or the flat-rate regime: the simpler 730 form cannot be used for self-employed or business income. In 2026 you declare 2025 income. The balance of taxes and contributions and the first instalment are paid by ${H.date(c.saldo)}, or by ${H.date(c.saldoMaggiorato)} with a ${H.pct(a.maggiorazioneDifferimento, 2)} surcharge. The return is filed online by ${H.date(c.invio)}, yourself with Agency credentials or through an intermediary. The second instalment is due by ${H.date(c.secondoAcconto)}. The balance and first instalment can be split into equal monthly payments, with interest from the second one and the last by December. Any date that falls on a Saturday, Sunday or public holiday moves to the next working day: the calculator shows dates already moved.</p>`;
    },
    body: (H) => {
      const { c, c7, a, p, ult, interessi, ex } = d(H);
      return `<h2>Modello Redditi PF: the calendar</h2>
${H.table(['What', '2026 (2025 income)', '2027 (2026 income)'], [
  ['Balance and first instalment', H.date(c.saldo), H.date(c7.saldo)],
  [`The same, with a ${H.pct(a.maggiorazioneDifferimento, 2)} surcharge`, H.date(c.saldoMaggiorato), H.date(c7.saldoMaggiorato)],
  ['Return filed', H.date(c.invio), H.date(c7.invio)],
  ['Second instalment', H.date(c.secondoAcconto), H.date(c7.secondoAcconto)],
], 'Dates already moved to the next working day', ['l', 'r', 'r'])}
<p>Filing deadlines come from ${H.src('dpr322', 'art. 2 of Decree 322/1998')}, payment deadlines from ${H.src('dpr435', 'art. 17 of Decree 435/2001')}. The 2026 dates are confirmed by the ${H.src('istruzioniRedditi', 'instructions for the 2026 Redditi PF return')}: filing from 15 April to 2 November 2026, because 31 October is a Saturday. The move to the next working day is set by art. 8 of the ${H.src('tuVersamenti', 'consolidated payments code')}.</p>
<h2>What goes into the return</h2>
<p>For VAT-number holders the key sections are LM for the flat-rate scheme, RE for self-employment under the ordinary regime and RG for a business on simplified accounts. Section RR carries the INPS contributions of craftsmen, traders and the separate scheme, paid on the same dates as the taxes. Anyone subject to ISA also attaches that form. Withholding suffered during the year, shown on your clients’ certificates, is deducted from the tax and may leave you in credit.</p>
<h2>Paying in instalments</h2>
<p>The balance and first instalment can be split into equal monthly payments (${H.src('tuVersamenti', 'art. 10 of the consolidated payments code')}). The first falls with the balance, the others on the ${H.M.J(2026).termini.versamentoGiorno}th of each month, the August one by the ${H.M.J(2026).termini.agostoGiorno}th; the last cannot go beyond ${H.M.J(2026).termini.versamentoGiorno} December. Interest runs at ${H.pct(a.interesseAnnuo, 0)} a year: ${H.pct(p[1].tasso, 2)} on the second payment, because only a few days have passed since the first, then ${H.pct(a.interesseRateMensile, 2)} more for each month, as set out in the ${H.src('istruzioniRedditi', 'form’s instructions')}. If Luca splits ${H.eur(ex.imposta)} into ${p.length} payments from ${H.date(c.saldo)}, the last is due on ${H.date(ult.data)} and he pays ${H.eur(interessi, 2)} of interest in all.</p>
<h2>What happens if you pay late</h2>
<p>A balance or instalment paid after its deadline triggers penalties and interest. Voluntary correction (ravvedimento operoso) lets you put it right with a reduced penalty, lower the sooner you act; on the F24 you enter tax, penalty and interest with their codes. A return filed within ninety days of the deadline counts as late but valid; after that it counts as not filed.</p>
<h2>Where to start</h2>
<p>To work out the advance from the “differenza” line, use ${H.a('tasse-partita-iva', 'VAT number taxes')}; to fill in the F24 with the right tax code and year, ${H.a('modello-f24', 'F24 form')}. Ordinary-regime workers also have the ${H.a('dichiarazione-iva', 'annual VAT return')}, on a separate calendar.</p>`;
    },
    faqs: (H) => {
      const { c, a } = d(H);
      return [
        { q: 'With a VAT number, can I use the 730 instead of Redditi PF?', a: 'No. If you have self-employed or business income from a VAT number you must file Redditi PF. The 730 is for people with only employment, pension and a few other kinds of income, and it has no sections for the flat-rate scheme or self-employment.' },
        { q: 'Is it worth paying the balance in July with the surcharge?', a: `The extra ${H.pct(a.maggiorazioneDifferimento, 2)} buys one month and applies to everything paid on that date. If cash is short in June it can help, but spreading payments from ${H.date(c.saldo)} is often better, because instalment interest only starts from the second payment.` },
        { q: 'If I file Redditi late, do I lose my tax credits?', a: 'A return filed within ninety days of the deadline is late but valid: you pay a reduced fixed penalty through voluntary correction. After that the return counts as not filed, with heavier penalties and the risk of not being able to offset the credits it shows.' },
        { q: 'Do Redditi instalments also cover INPS contributions?', a: 'Yes: separate scheme contributions and those of craftsmen and traders worked out in section RR follow the same dates as taxes and can be spread on the same plan. Every instalment is paid by F24, in the Treasury (Erario) and INPS sections.' },
      ];
    },
  },
});
