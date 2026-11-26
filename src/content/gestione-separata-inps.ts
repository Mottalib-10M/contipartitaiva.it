import { defineGuide } from '../lib/guide-types';
import type { Helpers } from '../lib/guide-types';

const ej = (H: Helpers) => {
  const g = H.M.J(2026).gs;
  const ex = H.P.exemple.valeurs;
  const r = H.M.contributiGS(ex.reddito, 'senzaCassa', 2026);
  const basso = H.M.contributiGS(g.minimale / 2, 'senzaCassa', 2026);
  const alto = H.M.contributiGS(g.massimale + g.minimale, 'senzaCassa', 2026);
  const ac = { primo: H.M.c2(r.contributi * g.accontoQuota), secondo: H.M.c2(r.contributi * g.accontoQuota) };
  return { g, ex, r, basso, alto, ac };
};

export default defineGuide({
  id: 'gestione-separata-inps',
  group: 'inps',
  order: 1,
  mini: 'gs',
  tool: 'mini',
  related: ['iscrizione-gestione-separata', 'costi-partita-iva', 'tasse-partita-iva', 'home'],
  sources: ['circInps8', 'l335', 'tuVersamenti'],
  it: {
    slug: 'gestione-separata-inps',
    nav: 'Gestione separata INPS',
    card: 'Quanto versi all’INPS sul tuo reddito, con aliquote 2026, minimale e massimale.',
    title: 'Gestione separata INPS 2026: calcolo contributi e aliquote',
    description: 'Gestione separata INPS 2026: calcola i contributi del professionista senza cassa, aliquota 26,07% o 24%, minimale, massimale, mesi accreditati e scadenze F24.',
    h1: 'Gestione separata INPS: quanto paghi nel 2026',
    intro: 'Se lavori con partita IVA e la tua professione non ha una cassa propria, versi i contributi alla Gestione separata dell’INPS. Inserisci il reddito: il calcolo applica l’aliquota del 2026, il massimale e ti dice quanti mesi di pensione ti vengono accreditati.',
    resume: (H) => {
      const { g, ex, r } = ej(H);
      return `<p>La Gestione separata è la cassa dell’INPS per i professionisti con partita IVA che non hanno un ordine con previdenza propria (consulenti, grafici, sviluppatori, formatori) e per i collaboratori. Nel 2026 il professionista che non ha altra copertura paga il ${H.pct(g.aliquotaSenzaCassa, 2)} del reddito: è la somma dell’aliquota per la pensione e di piccole quote per maternità, malattia e indennità ISCRO. Chi è già pensionato o iscritto a un’altra gestione obbligatoria paga il ${H.pct(g.aliquotaAltraCopertura, 0)}. Il calcolo si fa sul reddito, cioè compensi meno spese, fino al massimale di ${H.eur(g.massimale)}; sopra non si versa nulla. Non esiste un contributo minimo obbligatorio: con un reddito sotto ${H.eur(g.minimale)} paghi meno, ma l’anno vale meno di dodici mesi di pensione. Con un reddito di ${H.eur(ex.reddito)}, il caso del nostro esempio, i contributi sono ${H.eur(r.contributi, 2)} e l’anno conta per intero. Si versano con l’F24 alle date delle tasse: saldo e primo acconto a giugno, secondo acconto a novembre.</p>`;
    },
    body: (H) => {
      const { g, ex, r, basso, alto, ac } = ej(H);
      return `<h2>Gestione separata INPS: le aliquote del 2026</h2>
${H.table(['Chi sei', 'Aliquota 2026'], [
  ['Professionista con partita IVA, senza altra previdenza', H.pct(g.aliquotaSenzaCassa, 2)],
  ['Professionista già pensionato o iscritto a un’altra gestione', H.pct(g.aliquotaAltraCopertura, 0)],
  ['Collaboratore (co.co.co.) senza altra previdenza, con DIS-COLL', H.pct(g.aliquotaCollaboratori, 2)],
  ['Lavoratore autonomo occasionale oltre la soglia annua', H.pct(g.aliquotaOccasionali, 2)],
], 'Fonte: circolare INPS n. 8 del 3 febbraio 2026', ['l', 'r'])}
<p>La ${H.src('circInps8', 'circolare INPS 8/2026')} conferma le aliquote dell’anno prima. Per il professionista l’aliquota è tutta a suo carico; per il collaboratore due terzi li paga il committente e un terzo il lavoratore.</p>
<h2>Minimale e massimale</h2>
<p>Il massimale del 2026 è ${H.eur(g.massimale)}: il reddito oltre questa cifra non paga contributi. Con ${H.eur(g.massimale + g.minimale)} di reddito versi ${H.eur(alto.contributi, 2)}, come con ${H.eur(g.massimale)}. Il minimale è ${H.eur(g.minimale)}: è il reddito che serve perché l’anno valga dodici mesi per la pensione. Con metà di quella cifra (${H.eur(g.minimale / 2)}) versi ${H.eur(basso.contributi, 2)} e l’INPS ti accredita ${H.num(basso.mesi)} mesi. Puoi versare un’integrazione volontaria per arrivare a dodici, ma non è un obbligo.</p>
<h2>Il caso di Luca</h2>
<p>Luca, consulente informatico in regime ordinario, ha dichiarato ${H.eur(ex.reddito)} di reddito. Paga ${H.eur(r.contributi, 2)} di contributi. Questa somma è deducibile: abbassa il reddito su cui calcola l’IRPEF. Poiché quest’anno ha pagato contributi, l’anno prossimo verserà anche gli acconti: ${H.eur(ac.primo, 2)} a giugno e ${H.eur(ac.secondo, 2)} a novembre, se il reddito resta uguale.</p>
<h2>Quando si paga</h2>
<p>I contributi della Gestione separata seguono le date delle imposte sui redditi (${H.src('tuVersamenti', 'art. 8 c. 4 del testo unico versamenti')}): saldo dell’anno prima e primo acconto entro il ${H.date(H.M.calendarioRedditi(2026).saldo)}, secondo acconto entro il ${H.date(H.M.calendarioRedditi(2026).secondoAcconto)}. Nell’F24 usi la sezione INPS. Gli acconti sono due, ciascuno pari al ${H.pct(g.accontoQuota, 0)} dei contributi dell’anno prima, secondo le istruzioni INPS: controlla la tua causale nel cassetto previdenziale.</p>
<p>Per il 2027 la circolare INPS uscirà a inizio anno: fino ad allora il calcolatore usa i valori del 2026 e lo dice.</p>`;
    },
    faqs: (H) => {
      const { g } = ej(H);
      return [
        { q: 'La Gestione separata ha un contributo minimo obbligatorio come artigiani e commercianti?', a: `No. Versi una percentuale del reddito che dichiari, anche se è basso. Il minimale di ${H.eur(g.minimale)} serve solo a contare i mesi per la pensione: sotto quella cifra l’anno vale meno di dodici mesi. Puoi colmare la differenza con un versamento volontario, ma non sei obbligato e nessuno te lo chiederà.` },
        { q: 'Con la Gestione separata pago sul fatturato o sul reddito?', a: 'Sul reddito: compensi incassati meno spese deducibili in regime ordinario, oppure il reddito forfettario se sei in forfettario. Non si calcola sul fatturato lordo né sull’IVA, e la rivalsa del 4% che addebiti ai clienti fa parte dei compensi su cui li calcoli.' },
        { q: `Sono dipendente e ho anche la partita IVA: quale aliquota della Gestione separata pago?`, a: `Se sei già iscritto a un’altra previdenza obbligatoria, come quella dei dipendenti, paghi il ${H.pct(g.aliquotaAltraCopertura, 0)} sul reddito della partita IVA, non il ${H.pct(g.aliquotaSenzaCassa, 2)}. Il datore di lavoro continua a versare per lo stipendio come prima: le due posizioni restano separate.` },
        { q: 'Posso far pagare al cliente il 4% di rivalsa per la Gestione separata?', a: 'Sì, puoi addebitarlo in fattura come rivalsa INPS. Fa parte del compenso: entra nell’imponibile IVA e nella base della ritenuta. Non riduce i contributi che devi versare tu, che restano calcolati sul tuo reddito. Nel forfettario la rivalsa si addebita allo stesso modo, ma senza IVA.' },
      ];
    },
  },
  en: {
    slug: 'inps-separate-scheme-contributions',
    nav: 'INPS separate scheme',
    card: 'What you pay INPS on your income, with 2026 rates, minimum and ceiling.',
    title: 'Gestione separata INPS 2026: contributions calculator',
    description: 'Gestione separata INPS 2026: work out a freelancer’s contributions at 26.07% or 24%, the minimum and ceiling, months credited and the F24 due dates in Italy.',
    h1: 'INPS separate scheme: what you pay in 2026',
    intro: 'If you work with an Italian VAT number and your profession has no fund of its own, you pay contributions to the INPS separate scheme (Gestione separata). Enter your income: the calculator applies the 2026 rate and the ceiling and tells you how many months of pension you are credited.',
    resume: (H) => {
      const { g, ex, r } = ej(H);
      return `<p>The Gestione separata is the INPS fund for self-employed people with a VAT number whose profession has no pension fund of its own (consultants, designers, developers, trainers) and for collaborators. In 2026 a freelancer with no other cover pays ${H.pct(g.aliquotaSenzaCassa, 2)} of income: the pension rate plus small amounts for maternity, sickness and the ISCRO allowance. Someone already retired or enrolled in another compulsory scheme pays ${H.pct(g.aliquotaAltraCopertura, 0)}. It is charged on income, meaning fees minus expenses, up to a ceiling of ${H.eur(g.massimale)}; nothing is due above it. There is no compulsory minimum payment: with income below ${H.eur(g.minimale)} you pay less, but the year counts for fewer than twelve months of pension. With income of ${H.eur(ex.reddito)}, our example, contributions come to ${H.eur(r.contributi, 2)} and the year counts in full. They are paid by F24 on the income tax dates: balance and first instalment in June, second instalment in November.</p>`;
    },
    body: (H) => {
      const { g, ex, r, basso, alto, ac } = ej(H);
      return `<h2>Gestione separata INPS: the 2026 rates</h2>
${H.table(['Who you are', '2026 rate'], [
  ['Freelancer with a VAT number, no other pension cover', H.pct(g.aliquotaSenzaCassa, 2)],
  ['Freelancer already retired or in another scheme', H.pct(g.aliquotaAltraCopertura, 0)],
  ['Collaborator (co.co.co.) with no other cover, with DIS-COLL', H.pct(g.aliquotaCollaboratori, 2)],
  ['Occasional self-employed worker above the yearly threshold', H.pct(g.aliquotaOccasionali, 2)],
], 'Source: INPS circular No. 8 of 3 February 2026', ['l', 'r'])}
<p>${H.src('circInps8', 'INPS circular 8/2026')} keeps last year’s rates. A freelancer bears the whole rate; for a collaborator the client pays two thirds and the worker one third.</p>
<h2>Minimum and ceiling</h2>
<p>The 2026 ceiling is ${H.eur(g.massimale)}: income above it pays nothing. On ${H.eur(g.massimale + g.minimale)} you pay ${H.eur(alto.contributi, 2)}, the same as on ${H.eur(g.massimale)}. The minimum is ${H.eur(g.minimale)}: the income needed for the year to count as twelve months. On half of it (${H.eur(g.minimale / 2)}) you pay ${H.eur(basso.contributi, 2)} and INPS credits ${H.num(basso.mesi)} months. You may top up voluntarily to reach twelve, but you do not have to.</p>
<h2>Luca’s case</h2>
<p>Luca, an IT consultant under the ordinary regime, declared income of ${H.eur(ex.reddito)}. He pays ${H.eur(r.contributi, 2)} in contributions, which are deductible: they lower the income on which his IRPEF income tax is worked out. Having paid contributions this year, next year he also pays instalments: ${H.eur(ac.primo, 2)} in June and ${H.eur(ac.secondo, 2)} in November if his income stays the same.</p>
<h2>When you pay</h2>
<p>Separate scheme contributions follow the income tax dates (${H.src('tuVersamenti', 'art. 8(4) of the consolidated payments code')}): last year’s balance and the first instalment by ${H.date(H.M.calendarioRedditi(2026).saldo)}, the second instalment by ${H.date(H.M.calendarioRedditi(2026).secondoAcconto)}. On the F24 you use the INPS section. There are two instalments, each ${H.pct(g.accontoQuota, 0)} of last year’s contributions, under INPS instructions: check your payment code in your INPS account.</p>
<p>The INPS circular for 2027 will come out early in the year; until then the calculator uses the 2026 values and says so.</p>`;
    },
    faqs: (H) => {
      const { g } = ej(H);
      return [
        { q: 'Does the separate scheme have a compulsory minimum like craftsmen and traders?', a: `No. You pay a percentage of the income you declare, however low. The ${H.eur(g.minimale)} minimum only decides how many months count for your pension: below it the year counts for fewer than twelve. You may make up the difference with a voluntary payment, but you do not have to and nobody will ask you to.` },
        { q: 'Are separate scheme contributions charged on turnover or on income?', a: 'On income: fees received minus deductible expenses under the ordinary regime, or the flat-rate income if you are in the flat-rate scheme. Never on gross turnover or VAT, and the 4% surcharge you charge clients counts as part of your fees.' },
        { q: 'I am employed and also have a VAT number: which separate scheme rate applies?', a: `If you already belong to another compulsory scheme, such as the employees’ one, you pay ${H.pct(g.aliquotaAltraCopertura, 0)} on your self-employed income, not ${H.pct(g.aliquotaSenzaCassa, 2)}. Your employer keeps paying on your salary as before: the two positions stay separate and do not affect each other.` },
        { q: 'Can I charge clients the 4% surcharge for the separate scheme?', a: 'Yes, as an INPS surcharge on the invoice. It is part of your fee: it goes into the VAT base and the withholding base. It does not reduce the contributions you owe, which are still worked out on your income. Under the flat-rate scheme you charge it the same way, but without VAT.' },
      ];
    },
  },
});
