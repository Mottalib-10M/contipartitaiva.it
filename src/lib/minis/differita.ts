import { terminiFattura, isoDe } from '../engine';
import { T, data, EX, meseFeld, meseNome, annoFeld, annoDe, type L } from './_kit';
import type { MiniSpec } from '../mini-types';
/** Fattura differita : le 15 du mois suivant (art. 21 c. 4 lett. a). */
export default (l: L): MiniSpec => ({
  title: T(l, 'Entro quando la fattura differita del mese', 'Deadline for the month’s deferred invoice'),
  cta: T(l, 'Vedi tutti i tuoi adempimenti', 'See all your obligations'),
  ensuite: { texte: T(l, 'Emetti la fattura differita con i riferimenti dei DDT entro questa data e mettine l’IVA nella liquidazione del mese delle consegne.', 'Issue the deferred invoice, quoting the delivery notes, by this date, and put its VAT in the return for the month of the deliveries.') },
  exemple: (v) => T(l, `Esempio: consegne di ${meseNome(v.mese, l)}`, `Example: deliveries in ${meseNome(v.mese, l)}`),
  inputs: [{ ...meseFeld(l, EX.meseOperazione, T(l, 'Mese delle consegne o dei servizi', 'Month of the deliveries or services')), dateExemple: { joursAvant: 0, partie: 'm' } }, { ...annoFeld(l), dateExemple: { joursAvant: 0, partie: 'a' } }],
  run: (v) => {
    const a = annoDe(v), m = Math.round(v.mese);
    const t = terminiFattura(isoDe(a, m, 1), 'differita', a);
    return {
      head: [T(l, 'Ultimo giorno per emetterla', 'Last day to issue it'), data(t.ultimoGiorno, l)],
      rows: [[T(l, 'IVA da liquidare nel mese di', 'VAT goes into the return for'), `${meseNome(m, l)} ${a}`], [T(l, 'Cosa serve', 'What you need'), T(l, 'Documento di trasporto (DDT) o altro documento che provi ogni consegna o servizio', 'A delivery note or document proving each delivery or service')]],
      note: T(l, 'L’IVA della fattura differita va nel mese delle operazioni, non in quello di emissione.', 'VAT on a deferred invoice belongs to the month of the transactions, not the month it is issued.'),
      sources: T(l, 'D.P.R. 633/1972 art. 21 c. 4 lett. a; TU IVA art. 72 c. 4 lett. a.', 'Decree 633/1972 art. 21(4)(a); consolidated VAT code art. 72(4)(a).'),
    };
  },
});
