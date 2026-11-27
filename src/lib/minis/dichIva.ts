import { calendarioIva, piano, annoDi, J } from '../engine';
import { T, eur, pct, data, type L, pagina } from './_kit';
import type { MiniSpec } from '../mini-types';
/** Dichiarazione IVA : date e rate del saldo. */
export default (l: L): MiniSpec => ({
  title: T(l, 'Date e rate del saldo IVA annuale', 'Annual VAT return dates and balance instalments'),
  cta: T(l, 'Vedi tutti i tuoi adempimenti', 'See all your obligations'),
  ensuite: { texte: T(l, 'Versa la prima rata con l’F24 (codice 6099, anno della dichiarazione) entro questa data e invia la dichiarazione IVA entro l’ultimo giorno indicato.', 'Pay the first instalment by F24 (code 6099, with the VAT year) by this date and file the VAT return by the last day shown.'), lien: [T(l, 'Cosa scrivere nell’F24 →', 'What to write on the F24 →'), pagina(l, 'modello-f24', 'f24-payment-form')] },
  exemple: (v) => T(l, `Esempio: saldo IVA ${v.anno} di ${eur(v.saldo, l)}`, `Example: ${v.anno} VAT balance of ${eur(v.saldo, l)}`),
  inputs: [
    { id: 'saldo', label: T(l, 'Saldo IVA a debito dell’anno', 'VAT balance due for the year'), def: 1200, unit: '€', max: 100000000 },
    { id: 'rate', label: T(l, 'In quante rate mensili?', 'How many monthly instalments?'), def: 1, max: 10 },
    { id: 'anno', label: T(l, 'Anno d’imposta', 'Tax year'), def: 2026, options: [{ value: '2026', label: '2026' }, { value: '2027', label: '2027' }] },
  ],
  run: (v) => {
    const a = Math.round(v.anno), c = calendarioIva(a);
    const p = piano(v.saldo, v.rate, c.saldo, annoDi(a + 1));
    const ult = p[p.length - 1];
    return {
      head: [T(l, 'Prima rata del saldo', 'First balance instalment'), data(c.saldo, l)],
      rows: [[T(l, 'Invio della dichiarazione', 'Filing window'), `${data(c.invioDal, l)} – ${data(c.invioEntro, l)}`], [p.length === 1 ? T(l, 'In un’unica soluzione', 'In a single payment') : T(l, `In ${p.length} rate, ultima il ${data(ult.data, l)}, interessi compresi`, `In ${p.length} instalments, last on ${data(ult.data, l)}, interest included`), eur(p.reduce((s, x) => s + x.totale, 0), l)]],
      note: T(l, `Le rate dopo la prima hanno interessi dello ${pct(J(2027).acconti.interesseRateMensile, l, 2)} al mese.`, `Instalments after the first carry ${pct(J(2027).acconti.interesseRateMensile, l, 2)} interest a month.`),
      sources: T(l, 'D.P.R. 322/1998 art. 8; TU versamenti art. 10.', 'Decree 322/1998 art. 8; Legislative Decree 33/2025 art. 10.'),
    };
  },
});
