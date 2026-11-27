import { accantonamento } from '../engine';
import { T, eur, pct, EX, siNo, annoFeld, annoDe, type L, pagina } from './_kit';
import type { MiniSpec } from '../mini-types';
/** Quanto accantonare in regime ordinario : GS + IRPEF lorda. */
export default (l: L): MiniSpec => ({
  title: T(l, 'Quanto mettere da parte ogni mese', 'How much to set aside each month'),
  cta: T(l, 'Vedi tutti i tuoi adempimenti', 'See all your obligations'),
  ensuite: { texte: T(l, 'Versa contributi e IRPEF con l’F24 l’anno dopo: saldo e primo acconto entro il 30 giugno, secondo acconto entro il 30 novembre.', 'Pay contributions and IRPEF by F24 the following year: balance and first instalment by 30 June, second instalment by 30 November.'), lien: [T(l, 'Tasse e acconti della partita IVA →', 'Tax instalments →'), pagina(l, 'tasse-partita-iva', 'tax-instalments-vat-number')] },
  exemple: (v) => T(l, `Esempio: ${eur(v.ricavi, l)} incassati, ${eur(v.spese, l)} di spese, regime ordinario`, `Example: ${eur(v.ricavi, l)} received, ${eur(v.spese, l)} of expenses, ordinary regime`),
  inputs: [
    { id: 'ricavi', label: T(l, 'Compensi incassati nell’anno (senza IVA)', 'Fees received in the year (excluding VAT)'), def: EX.ricavi, unit: '€', max: 10000000 },
    { id: 'spese', label: T(l, 'Spese dell’attività', 'Business expenses'), def: EX.spese, unit: '€', max: 10000000 },
    { id: 'altra', label: T(l, 'Prendi già una pensione o hai un’altra previdenza obbligatoria (per esempio sei anche dipendente)?', 'Do you already draw a pension or have other compulsory cover (for example you are also employed)?'), def: 0, options: siNo(l), avance: true, decisif: true },
    annoFeld(l),
  ],
  run: (v) => {
    const a = accantonamento(v.ricavi, v.spese, v.altra ? 'altraCopertura' : 'senzaCassa', annoDe(v));
    return {
      head: [T(l, 'Da mettere da parte ogni mese', 'To set aside each month'), eur(a.mensile, l)],
      rows: [
        [T(l, 'Contributi INPS (Gestione separata)', 'INPS contributions (separate scheme)'), eur(a.gs.contributi, l)],
        [T(l, 'IRPEF lorda', 'Gross income tax (IRPEF)'), eur(a.irpef.imposta, l)],
        [T(l, 'Totale dell’anno', 'Total for the year'), eur(a.totale, l)],
        [T(l, 'Parte del reddito (compensi meno spese)', 'Share of income (fees minus expenses)'), pct(a.quota, l, 1)],
        [T(l, 'IVA che incassi dai clienti', 'VAT you collect from clients'), T(l, 'Non compresa: tienila da parte a sé, va versata', 'Not included: keep it aside separately, it must be paid over')],
        [T(l, 'Ritenute già trattenute dai clienti', 'Tax already withheld by clients'), T(l, 'Non sottratte: le scali dall’IRPEF in dichiarazione', 'Not deducted: you offset them against IRPEF in your return')],
      ],
      note: T(l, 'IRPEF lorda: le detrazioni la abbassano, le addizionali regionali e comunali la alzano.', 'Gross IRPEF: tax credits lower it, regional and municipal surcharges raise it.'),
      sources: T(l, 'Art. 11 TUIR (scaglioni 23, 33, 43%); circolare INPS 8/2026.', 'Art. 11 of the Income Tax Code (23, 33, 43% bands); INPS circular 8/2026.'),
    };
  },
});
