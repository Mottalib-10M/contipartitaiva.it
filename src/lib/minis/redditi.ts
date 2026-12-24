import { calendarioRedditi, piano } from '../engine';
import { T, eur, pct, data, type L, pagina } from './_kit';
import type { MiniSpec } from '../mini-types';
/** Modello Redditi PF : calendrier et rates du solde. */
export default (l: L): MiniSpec => ({
  title: T(l, 'Le date del tuo modello Redditi', 'Your Redditi return dates'),
  cta: T(l, 'Vedi tutti i tuoi adempimenti', 'See all your obligations'),
  ensuite: { texte: T(l, 'Paga saldo e primo acconto con l’F24 entro la prima data e invia la dichiarazione online entro la data indicata.', 'Pay the balance and first instalment by F24 by the first date and file the return online by the date shown.'), lien: [T(l, 'Cosa scrivere nell’F24 →', 'What to write on the F24 →'), pagina(l, 'modello-f24', 'f24-payment-form')] },
  exemple: (v) => T(l, `Esempio: ${eur(v.importo, l)} tra saldo e primo acconto nel ${v.anno}`, `Example: ${eur(v.importo, l)} of balance and first instalment in ${v.anno}`),
  inputs: [
    { id: 'importo', label: T(l, 'Saldo + primo acconto da versare a giugno', 'Balance + first instalment due in June'), def: 5000, unit: '€', max: 100000000 },
    { id: 'rate', label: T(l, 'In quante rate?', 'How many instalments?'), def: 1, max: 7 },
    { id: 'anno', label: T(l, 'Anno in cui presenti la dichiarazione', 'Year you file the return'), def: 2026, dateExemple: { joursAvant: 0, partie: 'a' }, options: [{ value: '2026', label: '2026' }, { value: '2027', label: '2027' }] },
  ],
  run: (v) => {
    const a = v.anno === 2027 ? 2027 : 2026;
    const c = calendarioRedditi(a);
    const p = piano(v.importo, v.rate, c.saldo, a);
    return {
      head: [T(l, 'Saldo e primo acconto', 'Balance and first instalment'), data(c.saldo, l)],
      rows: [[T(l, `Oppure entro il ${data(c.saldoMaggiorato, l)}`, `Or by ${data(c.saldoMaggiorato, l)}`), T(l, `+${pct(c.maggiorazione, l, 2)}`, `+${pct(c.maggiorazione, l, 2)}`)], [T(l, 'Invio telematico', 'Online filing'), data(c.invio, l)], [T(l, 'Secondo acconto', 'Second instalment'), data(c.secondoAcconto, l)], [p.length === 1 ? T(l, 'In un’unica soluzione', 'In a single payment') : T(l, `In ${p.length} rate, ultima il ${data(p[p.length - 1].data, l)}, interessi compresi`, `In ${p.length} instalments, last on ${data(p[p.length - 1].data, l)}, interest included`), eur(p.reduce((s, x) => s + x.totale, 0), l)]],
      sources: T(l, 'D.P.R. 435/2001 art. 17; D.P.R. 322/1998 art. 2; istruzioni Redditi PF 2026 (rate e interessi).', 'Decree 435/2001 art. 17; Decree 322/1998 art. 2; 2026 Redditi PF instructions (instalments and interest).'),
    };
  },
});
