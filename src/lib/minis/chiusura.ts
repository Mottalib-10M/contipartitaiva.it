import { termine30, calendarioIva, calendarioRedditi, annoDi } from '../engine';
import { T, data, EX, giornoFeld, meseFeld, annoFeld, annoDe, isoDa, type L } from './_kit';
import type { MiniSpec } from '../mini-types';
/** Chiusura : 30 jours + dernières échéances. */
export default (l: L): MiniSpec => ({
  title: T(l, 'Entro quando chiudere la partita IVA', 'Deadline to close your VAT number'),
  cta: T(l, 'Vedi tutti i tuoi adempimenti', 'See all your obligations'),
  ensuite: { texte: T(l, 'Invia il modello AA9/12 di cessazione all’Agenzia delle Entrate entro questa data, poi le ultime dichiarazioni alle date indicate.', 'File the AA9/12 closure form with the Revenue Agency by this date, then the final returns on the dates shown.') },
  exemple: (v) => T(l, `Esempio: ultimo giorno di attività il ${data(isoDa(v), l)}`, `Example: last day of business on ${data(isoDa(v), l)}`),
  inputs: [{ ...giornoFeld(l, 31, T(l, 'Giorno di cessazione', 'Day you stop')), dateExemple: { joursAvant: 0, partie: 'j' } }, { ...meseFeld(l, EX.meseChiusura), dateExemple: { joursAvant: 0, partie: 'm' } }, { ...annoFeld(l), dateExemple: { joursAvant: 0, partie: 'a' } }],
  run: (v) => {
    const a = annoDe(v), fine = isoDa(v);
    const iva = calendarioIva(a), red = calendarioRedditi(annoDi(a + 1));
    return {
      head: [T(l, 'Ultimo giorno per la chiusura (AA9/12)', 'Last day to close (AA9/12)'), data(termine30(fine, a), l)],
      rows: [[T(l, 'Ultima dichiarazione IVA', 'Final VAT return'), data(iva.invioEntro, l)], [T(l, 'Saldo IRPEF e contributi dell’anno', 'Income tax and contributions balance'), data(red.saldo, l)], [T(l, 'Ultima dichiarazione dei redditi', 'Final income tax return'), data(red.invio, l)]],
      note: T(l, 'Prima di chiudere incassa le fatture aperte: dopo la chiusura restano da fatturare comunque.', 'Collect open invoices before closing: they still have to be invoiced after closure.'),
      sources: T(l, 'D.P.R. 633/1972 art. 35 c. 3; D.P.R. 322/1998 artt. 2 e 8.', 'Decree 633/1972 art. 35(3); Decree 322/1998 arts. 2 and 8.'),
    };
  },
});
