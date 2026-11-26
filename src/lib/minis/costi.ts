import { accantonamento } from '../engine';
import { T, eur, pct, EX, siNo, annoFeld, annoDe, type L } from './_kit';
import type { MiniSpec } from '../mini-types';
/** Quanto accantonare in regime ordinario : GS + IRPEF lorda. */
export default (l: L): MiniSpec => ({
  title: T(l, 'Quanto mettere da parte ogni mese', 'How much to set aside each month'),
  cta: T(l, 'Vedi tutti i tuoi adempimenti', 'See all your obligations'),
  exemple: (v) => T(l, `Esempio: ${eur(v.ricavi, l)} incassati, ${eur(v.spese, l)} di spese, regime ordinario`, `Example: ${eur(v.ricavi, l)} received, ${eur(v.spese, l)} of expenses, ordinary regime`),
  inputs: [
    { id: 'ricavi', label: T(l, 'Compensi incassati nell’anno (senza IVA)', 'Fees received in the year (excluding VAT)'), def: EX.ricavi, unit: '€', max: 10000000 },
    { id: 'spese', label: T(l, 'Spese dell’attività', 'Business expenses'), def: EX.spese, unit: '€', max: 10000000 },
    { id: 'altra', label: T(l, 'Hai già una pensione o un’altra cassa obbligatoria?', 'Do you already have a pension or other compulsory cover?'), def: 0, options: siNo(l), avance: true },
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
        [T(l, 'Parte del reddito', 'Share of income'), pct(a.quota, l, 1)],
      ],
      note: T(l, 'Prima di detrazioni e addizionali regionali e comunali: è una cifra prudente.', 'Before deductions and regional and municipal surcharges: a prudent figure.'),
      sources: T(l, 'Art. 11 TUIR (scaglioni 23, 33, 43%); circolare INPS 8/2026.', 'Art. 11 of the Income Tax Code (23, 33, 43% bands); INPS circular 8/2026.'),
    };
  },
});
