import { acconti } from '../engine';
import { T, eur, data, EX, siNo, annoFeld, annoDe, type L } from './_kit';
import type { MiniSpec } from '../mini-types';
/** Acconti di giugno e novembre (TU versamenti art. 72). */
export default (l: L): MiniSpec => ({
  title: T(l, 'Calcola gli acconti di giugno e novembre', 'Work out your June and November instalments'),
  cta: T(l, 'Vedi tutti i tuoi adempimenti', 'See all your obligations'),
  exemple: (v) => T(l, `Esempio: imposta dell’anno scorso di ${eur(v.imposta, l)}`, `Example: last year’s tax of ${eur(v.imposta, l)}`),
  inputs: [
    { id: 'imposta', label: T(l, 'Imposta dell’anno scorso (rigo «differenza» della dichiarazione)', 'Last year’s tax (the “differenza” line of the return)'), def: EX.imposta, unit: '€', max: 10000000 },
    { id: 'isa', label: T(l, 'Sei in forfettario o soggetto agli ISA?', 'Are you in the flat-rate scheme or subject to ISA?'), help: T(l, 'Gli ISA valgono per quasi tutte le partite IVA sotto 5.164.569 € di ricavi.', 'ISA applies to almost every VAT number under €5,164,569 of revenue.'), def: 1, options: siNo(l) },
    annoFeld(l),
  ],
  run: (v) => {
    const r = acconti(v.imposta, !!v.isa, annoDe(v));
    if (!r.dovuto) return { head: [T(l, 'Acconti', 'Instalments'), eur(0, l)], rows: [], alert: T(l, 'Sotto 51,65 € non si versano acconti.', 'No instalments are due at €51.65 or less.') };
    return {
      head: [T(l, 'Acconti totali', 'Total instalments'), eur(r.totale, l)],
      rows: [[T(l, `Primo acconto, ${data(r.giugno, l)}`, `First instalment, ${data(r.giugno, l)}`), eur(r.primo, l)], [T(l, `Secondo acconto, ${data(r.novembre, l)}`, `Second instalment, ${data(r.novembre, l)}`), eur(r.secondo, l)]],
      alert: r.unica ? T(l, 'Prima rata sotto 103 €: paghi tutto a novembre.', 'First instalment under €103: you pay it all in November.') : undefined,
      note: T(l, 'Se quest’anno guadagni meno, puoi versare acconti più bassi (metodo previsionale), a tuo rischio.', 'If you earn less this year you may pay lower instalments (forecast method), at your own risk.'),
      sources: T(l, 'TU versamenti art. 72; L. 97/1977; D.P.R. 435/2001 art. 17.', 'Legislative Decree 33/2025 art. 72; Law 97/1977; Decree 435/2001 art. 17.'),
    };
  },
});
