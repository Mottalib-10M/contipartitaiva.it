import { acconti, J } from '../engine';
import { T, eur, data, EX, siNo, annoFeld, annoDe, type L, pagina } from './_kit';
import type { MiniSpec } from '../mini-types';
/** Acconti di giugno e novembre (TU versamenti art. 72). */
export default (l: L): MiniSpec => ({
  title: T(l, 'Calcola gli acconti di giugno e novembre', 'Work out your June and November instalments'),
  cta: T(l, 'Vedi tutti i tuoi adempimenti', 'See all your obligations'),
  ensuite: { texte: T(l, 'Versa gli acconti con l’F24 entro le date indicate: codice 4033 per il primo, 4034 per il secondo.', 'Pay the instalments by F24 by the dates shown: code 4033 for the first, 4034 for the second.'), lien: [T(l, 'Cosa scrivere nell’F24 →', 'What to write on the F24 →'), pagina(l, 'modello-f24', 'f24-payment-form')] },
  exemple: (v) => T(l, `Esempio: imposta dell’anno scorso di ${eur(v.imposta, l)}`, `Example: last year’s tax of ${eur(v.imposta, l)}`),
  inputs: [
    { id: 'imposta', label: T(l, 'Imposta dell’anno scorso (rigo «differenza» della dichiarazione)', 'Last year’s tax (the “differenza” line of the return)'), def: EX.imposta, unit: '€', max: 10000000 },
    { id: 'isa', label: T(l, 'Sei in forfettario o soggetto agli ISA?', 'Are you in the flat-rate scheme or subject to ISA?'), help: T(l, 'Gli ISA sono gli indici di affidabilità fiscale: riguardano quasi tutte le partite IVA in regime ordinario.', 'ISA are the tax reliability indices: they cover almost every VAT number under the ordinary regime.'), def: 1, options: siNo(l) },
    annoFeld(l),
  ],
  run: (v) => {
    const r = acconti(v.imposta, !!v.isa, annoDe(v));
    if (!r.dovuto) return { head: [T(l, 'Acconti', 'Instalments'), eur(0, l)], rows: [], alert: T(l, `Fino a ${eur(J(annoDe(v)).acconti.sogliaNessuno, l)} non si versano acconti.`, `No instalments are due at ${eur(J(annoDe(v)).acconti.sogliaNessuno, l)} or less.`) };
    return {
      head: [T(l, 'Acconti totali', 'Total instalments'), eur(r.totale, l)],
      rows: [[T(l, `Primo acconto, ${data(r.giugno, l)}`, `First instalment, ${data(r.giugno, l)}`), eur(r.primo, l)], [T(l, `Secondo acconto, ${data(r.novembre, l)}`, `Second instalment, ${data(r.novembre, l)}`), eur(r.secondo, l)]],
      alert: r.unica ? T(l, `La prima rata non supera ${eur(J(annoDe(v)).acconti.sogliaPrimaRata, l)}: paghi tutto a novembre.`, `The first instalment is ${eur(J(annoDe(v)).acconti.sogliaPrimaRata, l)} or less: you pay it all in November.`) : undefined,
      note: T(l, 'Se quest’anno guadagni meno, puoi versare acconti più bassi (metodo previsionale), a tuo rischio.', 'If you earn less this year you may pay lower instalments (forecast method), at your own risk.'),
      sources: T(l, 'D.P.R. 435/2001 art. 17 c. 3; istruzioni Redditi PF 2026; dal 2027 TU versamenti art. 72.', 'Decree 435/2001 art. 17(3); 2026 Redditi PF instructions; from 2027 Legislative Decree 33/2025 art. 72.'),
    };
  },
});
