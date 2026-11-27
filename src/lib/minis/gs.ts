import { contributiGS, J } from '../engine';
import { T, eur, pct, num, EX, siNo, type L, pagina } from './_kit';
import type { MiniSpec } from '../mini-types';
/** Gestione separata : contributi d'un professionista sans caisse (circ. INPS 8/2026). */
export default (l: L): MiniSpec => ({
  title: T(l, 'Calcola i contributi della Gestione separata 2026', 'Work out your 2026 INPS separate scheme contributions'),
  cta: T(l, 'Vedi tutti i tuoi adempimenti', 'See all your obligations'),
  ensuite: { texte: T(l, 'Versa i contributi con l’F24, alle stesse date di saldo e acconti delle tasse.', 'Pay the contributions by F24, on the same dates as the income tax balance and instalments.'), lien: [T(l, 'Tasse e acconti della partita IVA →', 'Tax instalments →'), pagina(l, 'tasse-partita-iva', 'tax-instalments-vat-number')] },
  exemple: (v) => T(l, `Esempio: reddito di ${eur(v.reddito, l)}, nessuna altra pensione`, `Example: income of ${eur(v.reddito, l)}, no other pension cover`),
  inputs: [
    { id: 'reddito', label: T(l, 'Reddito della partita IVA (compensi meno spese)', 'Self-employed income (fees minus expenses)'), help: T(l, 'Il reddito che dichiari, non il fatturato.', 'The income you declare, not turnover.'), def: EX.reddito, unit: '€', max: 10000000, remember: 'cpi-reddito' },
    { id: 'altra', label: T(l, 'Hai già una pensione o un’altra cassa obbligatoria (es. sei anche dipendente)?', 'Do you already have a pension or other compulsory cover (e.g. you are also employed)?'), def: 0, options: siNo(l) },
  ],
  run: (v) => {
    const r = contributiGS(v.reddito, v.altra ? 'altraCopertura' : 'senzaCassa', 2026);
    const g = J(2026).gs;
    return {
      head: [T(l, 'Contributi INPS dovuti per il 2026', 'INPS contributions due for 2026'), eur(r.contributi, l)],
      rows: [
        [T(l, 'Aliquota applicata', 'Rate applied'), pct(r.aliquota, l, 2)],
        [T(l, 'Reddito su cui si calcola', 'Income it is charged on'), eur(r.base, l)],
        [T(l, 'Mesi accreditati per la pensione', 'Months credited towards your pension'), `${num(r.mesi, l)} / 12`],
      ],
      alert: r.oltreMassimale ? T(l, `Oltre ${eur(g.massimale, l)} di reddito non si paga più nulla.`, `Nothing more is due on income above ${eur(g.massimale, l)}.`) : r.mesi < 12 && !v.altra ? T(l, `Sotto ${eur(g.minimale, l)} di reddito l’anno non vale 12 mesi di pensione.`, `Below ${eur(g.minimale, l)} of income the year does not count as 12 months.`) : undefined,
      details: [[T(l, 'Contributo che vale 12 mesi', 'Contribution worth 12 months'), eur(r.minimo, l)], [T(l, 'Come si paga', 'How it is paid'), T(l, 'Con l’F24, alle stesse date di saldo e acconti delle tasse.', 'By F24, on the same dates as the income tax balance and instalments.')]],
      sources: T(l, 'Circolare INPS n. 8 del 3 febbraio 2026; L. 335/1995 art. 2.', 'INPS circular 8 of 3 February 2026; Law 335/1995 art. 2.'),
    };
  },
});
