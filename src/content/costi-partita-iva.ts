import { defineGuide } from '../lib/guide-types';
import type { Helpers } from '../lib/guide-types';

const ej = (H: Helpers) => {
  const v = H.M.J(2026);
  const ex = H.P.exemple.valeurs;
  const a = H.M.accantonamento(ex.ricavi, ex.spese, 'senzaCassa', 2026);
  const alt = H.M.accantonamento(ex.ricavi, ex.spese, 'altraCopertura', 2026);
  const sc = v.irpef.scaglioni as Array<[number | null, number]>;
  const cal = H.M.calendarioRedditi(2027);
  return { v, ex, a, alt, sc, cal };
};

export default defineGuide({
  id: 'costi-partita-iva',
  group: 'pagamenti',
  order: 4,
  mini: 'costi',
  tool: 'mini',
  related: ['gestione-separata-inps', 'tasse-partita-iva', 'modello-redditi-pf', 'partita-iva'],
  sources: ['circInps8', 'tuRedditi', 'tuVersamenti', 'l190'],
  it: {
    slug: 'costi-partita-iva',
    nav: 'Quanto mettere da parte',
    card: 'Quanto mettere da parte ogni mese per INPS e IRPEF in regime ordinario.',
    title: 'Costi partita IVA 2026: quanto accantonare ogni mese',
    description: 'Costi della partita IVA 2026 in regime ordinario: calcola quanto mettere da parte ogni mese per contributi della Gestione separata e IRPEF, da incassi e spese.',
    h1: 'Costi della partita IVA: quanto mettere da parte',
    intro: 'Il conto corrente di chi ha la partita IVA inganna: una parte di quello che entra appartiene già all’INPS e al Fisco. Inserisci compensi e spese dell’anno: il calcolatore stima contributi e IRPEF del regime ordinario e ti dice quanto accantonare ogni mese.',
    resume: (H) => {
      const { v, ex, a } = ej(H);
      return `<p>In regime ordinario, se sei un professionista senza cassa, i due costi principali della partita IVA sono i contributi della Gestione separata e l’IRPEF. Si parte dal reddito, cioè compensi incassati meno spese dell’attività. Sul reddito paghi i contributi INPS al ${H.pct(v.gs.aliquotaSenzaCassa, 2)}; i contributi sono deducibili, quindi l’IRPEF si calcola su quello che resta, a scaglioni del ${H.pct(v.irpef.scaglioni[0][1] as number, 0)}, ${H.pct(v.irpef.scaglioni[1][1] as number, 0)} e ${H.pct(v.irpef.scaglioni[2][1] as number, 0)}. Con ${H.eur(ex.ricavi)} incassati e ${H.eur(ex.spese)} di spese, il caso di Luca, il reddito è ${H.eur(a.reddito)}: contributi ${H.eur(a.gs.contributi, 2)}, IRPEF lorda ${H.eur(a.irpef.imposta, 2)}, in totale ${H.eur(a.totale, 2)}. Sono ${H.eur(a.mensile, 2)} da mettere da parte ogni mese, il ${H.pct(a.quota, 1)} del reddito. La cifra è prudente: non tiene conto delle detrazioni, che la riducono, né delle addizionali regionali e comunali, che la aumentano. L’IVA incassata dai clienti è a parte: non è un costo, ma va tenuta da parte fino al versamento.</p>`;
    },
    body: (H) => {
      const { v, ex, a, alt, sc, cal } = ej(H);
      let prec = 0;
      const righe = sc.map(([lim, al]) => { const da = prec; prec = lim ?? prec; return [lim ? `da ${H.eur(da)} a ${H.eur(lim)}` : `oltre ${H.eur(da)}`, H.pct(al, 0)]; });
      return `<h2>Costi partita IVA: gli scaglioni IRPEF del 2026</h2>
${H.table(['Reddito imponibile', 'Aliquota sulla fascia'], righe, 'Art. 11 TUIR, ripreso dal testo unico delle imposte sui redditi dal 2027', ['l', 'r'])}
<p>Ogni aliquota si applica solo alla parte di reddito che cade nella sua fascia. Dal 2027 la stessa tabella è all’art. 11 del ${H.src('tuRedditi', 'testo unico delle imposte sui redditi')}. Il calcolatore dà l’imposta lorda: le detrazioni per redditi di lavoro autonomo e quelle personali la abbassano, mentre le addizionali regionali e comunali la alzano con aliquote che dipendono da dove abiti.</p>
<h2>Il conto di Luca</h2>
${H.table(['Voce', 'Importo'], [
  ['Compensi incassati', H.eur(ex.ricavi)],
  ['Spese dell’attività', H.eur(ex.spese)],
  ['Reddito', H.eur(a.reddito)],
  [`Contributi Gestione separata (${H.pct(v.gs.aliquotaSenzaCassa, 2)})`, H.eur(a.gs.contributi, 2)],
  ['Reddito imponibile IRPEF', H.eur(a.imponibile, 2)],
  ['IRPEF lorda', H.eur(a.irpef.imposta, 2)],
  ['Totale da accantonare', H.eur(a.totale, 2)],
  ['Al mese', H.eur(a.mensile, 2)],
], undefined, ['l', 'r'])}
<p>I contributi si calcolano secondo la ${H.src('circInps8', 'circolare INPS 8/2026')}. Se Luca fosse già pensionato o avesse un’altra previdenza obbligatoria pagherebbe l’aliquota ridotta del ${H.pct(v.gs.aliquotaAltraCopertura, 0)}: il totale scenderebbe a ${H.eur(alt.totale, 2)}, cioè ${H.eur(alt.mensile, 2)} al mese. Il dettaglio dei contributi è nella pagina sulla ${H.a('gestione-separata-inps', 'Gestione separata INPS')}.</p>
<p>Attenzione alle ritenute. Se i tuoi clienti sono imprese o professionisti, trattengono il ${H.pct(v.ritenuta.autonomo, 0)} dei compensi come acconto della tua IRPEF: quella parte l’hanno già versata loro. Se tutti gli incassi di Luca arrivassero così, le ritenute subite sarebbero circa ${H.eur(ex.ricavi * v.ritenuta.autonomo)}, più della sua IRPEF lorda: in dichiarazione avrebbe un credito, e da accantonare resterebbero soprattutto i contributi. Vedi ${H.a('ritenuta-d-acconto', 'ritenuta d’acconto')}.</p>
<h2>Il secondo anno pesa di più</h2>
<p>Il primo anno di attività non versi acconti, perché non c’è un’imposta dell’anno prima su cui calcolarli. Il secondo anno, invece, paghi insieme il saldo del primo e gli acconti del secondo: entro il ${H.date(cal.saldo)} saldo e primo acconto, entro il ${H.date(cal.secondoAcconto)} il secondo acconto (${H.src('tuVersamenti', 'testo unico versamenti')}). Gli acconti IRPEF valgono in tutto il ${H.pct(v.acconti.quota, 0)} dell’imposta dovuta per l’anno prima, al netto di detrazioni e ritenute subite. Per questo conviene accantonare dal primo mese, anche se la prima scadenza sembra lontana. Le rate e le soglie degli acconti sono spiegate in ${H.a('tasse-partita-iva', 'tasse della partita IVA')}, le date della dichiarazione in ${H.a('modello-redditi-pf', 'modello Redditi PF')}.</p>
<h2>Gli altri costi</h2>
<p>Ci sono poi costi fissi che dipendono dalle tue scelte: il commercialista, la PEC, la firma digitale, un conto dedicato. Sono spese dell’attività e, in regime ordinario, riducono il reddito. Se invece sei artigiano o commerciante versi i contributi a un’altra gestione INPS, con una quota fissa annua sul minimale e il diritto annuale alla Camera di commercio: questo calcolatore non li comprende e il sito non ne pubblica gli importi, che vanno presi dalla circolare INPS dell’anno e dalla tua Camera di commercio.</p>
<h2>E il forfettario?</h2>
<p>Il calcolatore riguarda il regime ordinario. Nel forfettario non si deducono le spese reali e al posto dell’IRPEF si paga un’imposta sostitutiva del ${H.pct(v.forfettario.aliquota, 0)}, o del ${H.pct(v.forfettario.aliquotaStartup, 0)} nei primi anni se rispetti le condizioni della ${H.src('l190', 'legge 190/2014')}: i conti sono diversi e qui non li facciamo. Per capire che cosa comporta aprire la partita IVA, parti da ${H.a('partita-iva', 'partita IVA')}.</p>`;
    },
    faqs: (H) => {
      const { v, a } = ej(H);
      return [
        { q: 'Che percentuale degli incassi conviene accantonare con la partita IVA in ordinario?', a: `Dipende dal reddito, perché l’IRPEF è progressiva. Nel caso di Luca contributi e IRPEF lorda valgono il ${H.pct(a.quota, 1)} del reddito, cioè dei compensi meno le spese. Con redditi più alti la percentuale cresce, con redditi bassi scende. Calcolala sul tuo reddito previsto con il calcolatore e rifalla a metà anno.` },
        { q: 'L’IVA che incasso dai clienti va messa da parte insieme alle tasse?', a: 'Va messa da parte, ma separata: non è un tuo costo né un tuo ricavo. La incassi per conto dell’Erario e la versi con le liquidazioni periodiche, al netto dell’IVA sulle tue spese. Tenerla su un conto distinto evita di spenderla prima della scadenza. Il calcolatore lavora sui compensi senza IVA.' },
        { q: 'I contributi della Gestione separata riducono le tasse da accantonare?', a: `Sì. I contributi previdenziali obbligatori sono deducibili dal reddito, quindi l’IRPEF si calcola sul reddito già diminuito dei contributi. Nel caso di Luca l’imponibile IRPEF è ${H.eur(a.imponibile, 2)} invece di ${H.eur(a.reddito)}. Il calcolatore applica già questa deduzione: il totale che vedi la comprende.` },
        { q: 'Perché il calcolo dei costi della partita IVA esclude detrazioni e addizionali?', a: `Perché dipendono da fattori che il calcolatore non conosce: le detrazioni dal reddito complessivo e dalla situazione familiare, le addizionali dalla regione e dal comune di residenza. Si compensano in parte. Usare l’IRPEF lorda a scaglioni, con l’aliquota più alta al ${H.pct(v.irpef.scaglioni[2][1] as number, 0)}, dà una cifra prudente: meglio avere un avanzo a giugno che un buco.` },
        { q: 'Quanto costa la partita IVA nel primo anno se non incasso nulla?', a: 'Per un professionista nella Gestione separata, in regime ordinario, i contributi e l’IRPEF sono zero se il reddito è zero: non esiste un contributo minimo. Restano i costi che scegli tu, come commercialista, PEC e firma digitale. Diverso è il caso di artigiani e commercianti, che hanno contributi fissi da verificare sulla circolare INPS dell’anno.' },
      ];
    },
  },
  en: {
    slug: 'vat-number-costs-set-aside',
    nav: 'How much to set aside',
    card: 'How much to set aside each month for INPS and IRPEF under the ordinary regime.',
    title: 'Partita IVA costs 2026: what to set aside each month',
    description: 'Partita IVA costs 2026 under the ordinary regime: work out how much to set aside each month for separate scheme contributions and IRPEF, from fees and expenses.',
    h1: 'VAT number costs: how much to put aside (partita IVA costs)',
    intro: 'Partita IVA costs are easy to underestimate: the bank balance of someone with an Italian VAT number is misleading, because part of what comes in already belongs to INPS and the tax office. Enter your fees and expenses for the year: the calculator estimates contributions and income tax under the ordinary regime and tells you how much to set aside each month.',
    resume: (H) => {
      const { v, ex, a } = ej(H);
      return `<p>Under the ordinary regime, for a freelancer with no professional fund, the two main costs of a VAT number (partita IVA) are INPS separate scheme contributions and IRPEF income tax. You start from income: fees received minus business expenses. INPS takes ${H.pct(v.gs.aliquotaSenzaCassa, 2)} of income; contributions are deductible, so IRPEF is worked out on what is left, in bands of ${H.pct(v.irpef.scaglioni[0][1] as number, 0)}, ${H.pct(v.irpef.scaglioni[1][1] as number, 0)} and ${H.pct(v.irpef.scaglioni[2][1] as number, 0)}. With ${H.eur(ex.ricavi)} received and ${H.eur(ex.spese)} of expenses, Luca’s case, income is ${H.eur(a.reddito)}: contributions ${H.eur(a.gs.contributi, 2)}, gross IRPEF ${H.eur(a.irpef.imposta, 2)}, ${H.eur(a.totale, 2)} in all. That is ${H.eur(a.mensile, 2)} to put aside each month, ${H.pct(a.quota, 1)} of income. The figure is prudent: it leaves out tax credits, which lower it, and regional and municipal surcharges, which raise it. VAT collected from clients is separate: it is not a cost, but it must be kept aside until you pay it over.</p>`;
    },
    body: (H) => {
      const { v, ex, a, alt, sc, cal } = ej(H);
      let prec = 0;
      const righe = sc.map(([lim, al]) => { const da = prec; prec = lim ?? prec; return [lim ? `${H.eur(da)} to ${H.eur(lim)}` : `above ${H.eur(da)}`, H.pct(al, 0)]; });
      return `<h2>Partita IVA costs: the 2026 IRPEF bands</h2>
${H.table(['Taxable income', 'Rate on the band'], righe, 'Art. 11 of the Income Tax Code, carried into the consolidated income tax code from 2027', ['l', 'r'])}
<p>Each rate applies only to the slice of income within its band. From 2027 the same table sits in art. 11 of the ${H.src('tuRedditi', 'consolidated income tax code')}. The calculator gives gross tax: credits for self-employed income and personal credits (detrazioni) lower it, while regional and municipal surcharges (addizionali) raise it at rates that depend on where you live.</p>
<h2>Luca’s figures</h2>
${H.table(['Item', 'Amount'], [
  ['Fees received', H.eur(ex.ricavi)],
  ['Business expenses', H.eur(ex.spese)],
  ['Income', H.eur(a.reddito)],
  [`Separate scheme contributions (${H.pct(v.gs.aliquotaSenzaCassa, 2)})`, H.eur(a.gs.contributi, 2)],
  ['Taxable income for IRPEF', H.eur(a.imponibile, 2)],
  ['Gross IRPEF', H.eur(a.irpef.imposta, 2)],
  ['Total to set aside', H.eur(a.totale, 2)],
  ['Per month', H.eur(a.mensile, 2)],
], undefined, ['l', 'r'])}
<p>Contributions follow ${H.src('circInps8', 'INPS circular 8/2026')}. If Luca were already retired or in another compulsory scheme he would pay the reduced ${H.pct(v.gs.aliquotaAltraCopertura, 0)} rate: the total would drop to ${H.eur(alt.totale, 2)}, or ${H.eur(alt.mensile, 2)} a month. Contributions are covered in detail on the ${H.a('gestione-separata-inps', 'INPS separate scheme')} page.</p>
<p>Watch out for withholding. If your clients are businesses or professionals, they keep ${H.pct(v.ritenuta.autonomo, 0)} of your fees as an advance on your IRPEF (ritenuta d’acconto): that part they have already paid for you. If all of Luca’s fees came in this way, the tax withheld would be about ${H.eur(ex.ricavi * v.ritenuta.autonomo)}, more than his gross IRPEF: his return would show a credit, and what he needs to set aside would be mostly contributions. See ${H.a('ritenuta-d-acconto', 'withholding tax')}.</p>
<h2>The second year hurts more</h2>
<p>In your first year you pay no advance instalments (acconti), because there is no prior-year tax to base them on. In the second year you pay the first year’s balance and the second year’s instalments together: balance and first instalment by ${H.date(cal.saldo)}, second instalment by ${H.date(cal.secondoAcconto)} (${H.src('tuVersamenti', 'consolidated payments code')}). IRPEF instalments add up to ${H.pct(v.acconti.quota, 0)} of the previous year’s tax due, net of credits and tax already withheld. That is why it pays to set money aside from the first month, even if the first deadline feels far off. Instalment splits and thresholds are explained under ${H.a('tasse-partita-iva', 'VAT number taxes')}, return dates under ${H.a('modello-redditi-pf', 'the Redditi PF return')}.</p>
<h2>Other costs</h2>
<p>Then there are fixed costs that depend on your choices: an accountant (commercialista), certified email (PEC), a digital signature, a separate bank account. They are business expenses and, under the ordinary regime, reduce your income. Craftsmen and traders pay into a different INPS scheme, with a fixed yearly amount on a minimum income, and pay an annual fee to the Chamber of Commerce: this calculator leaves them out and the site does not publish those amounts, which come from that year’s INPS circular and your Chamber of Commerce.</p>
<h2>What about the flat-rate scheme?</h2>
<p>The calculator is for the ordinary regime. Under the flat-rate scheme (forfettario) real expenses are not deducted and instead of IRPEF you pay a substitute tax of ${H.pct(v.forfettario.aliquota, 0)}, or ${H.pct(v.forfettario.aliquotaStartup, 0)} in the first years if you meet the conditions of ${H.src('l190', 'Law 190/2014')}: the sums are different and we do not do them here. To see what opening a VAT number involves, start from ${H.a('partita-iva', 'the VAT number')}.</p>`;
    },
    faqs: (H) => {
      const { v, a } = ej(H);
      return [
        { q: 'What share of fees should I set aside under the ordinary regime?', a: `It depends on income, because IRPEF is progressive. In Luca’s case contributions and gross IRPEF come to ${H.pct(a.quota, 1)} of income, meaning fees minus expenses. On higher income the share grows, on lower income it falls. Work it out on your expected income with the calculator and run it again halfway through the year.` },
        { q: 'Should the VAT I collect from clients be set aside with my taxes?', a: 'Set it aside, but separately: it is neither your cost nor your revenue. You collect it on behalf of the state and pay it over with your periodic VAT settlements, net of the VAT on your own expenses. Keeping it in a separate account stops you spending it before the deadline. The calculator works on fees excluding VAT.' },
        { q: 'Do separate scheme contributions reduce the tax I need to put aside?', a: `Yes. Compulsory pension contributions are deductible, so IRPEF is worked out on income after contributions. In Luca’s case taxable income is ${H.eur(a.imponibile, 2)} instead of ${H.eur(a.reddito)}. The calculator already applies this deduction, so the total you see includes it and you do not need to subtract anything yourself.` },
        { q: 'Why does the VAT number cost estimate leave out tax credits and surcharges?', a: `Because they depend on things the calculator does not know: credits on your total income and family situation, surcharges on your region and town of residence. They partly cancel each other out. Using gross banded IRPEF, with a top rate of ${H.pct(v.irpef.scaglioni[2][1] as number, 0)}, gives a prudent figure: better a surplus in June than a shortfall.` },
        { q: 'What does a VAT number cost in the first year if I earn nothing?', a: 'For a freelancer in the separate scheme under the ordinary regime, contributions and IRPEF are zero if income is zero: there is no minimum contribution. What remains are the costs you choose, such as an accountant, certified email and a digital signature. Craftsmen and traders are different: they owe fixed contributions, to be checked in that year’s INPS circular.' },
      ];
    },
  },
});
