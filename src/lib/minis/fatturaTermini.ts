import { terminiFattura } from '../engine';
import { T, data, EX, giornoFeld, meseFeld, annoFeld, annoDe, isoDa, type L } from './_kit';
import type { MiniSpec } from '../mini-types';
/** Fattura elettronica : dernier jour pour l'envoyer au SdI (art. 21 c. 4 DPR 633/72). */
export default (l: L): MiniSpec => ({
  title: T(l, 'Entro quando inviare la fattura elettronica', 'When the e-invoice must be sent'),
  cta: T(l, 'Vedi tutti i tuoi adempimenti', 'See all your obligations'),
  ensuite: { texte: T(l, 'Invia la fattura al Sistema di Interscambio (SdI) entro questa data, con la data dell’operazione indicata.', 'Send the invoice through the exchange system (SdI) by this date, dated with the transaction date shown.') },
  exemple: (v) => T(l, `Esempio: lavoro consegnato il ${data(isoDa(v), l)}`, `Example: work delivered on ${data(isoDa(v), l)}`),
  inputs: [
    { ...giornoFeld(l, EX.dataOperazione, T(l, 'Giorno dell’operazione (consegna o pagamento del servizio)', 'Day of the transaction (delivery or payment for the service)')), dateExemple: { joursAvant: 0, partie: 'j' } },
    { ...meseFeld(l, EX.meseOperazione), dateExemple: { joursAvant: 0, partie: 'm' } },
    { id: 'tipo', label: T(l, 'Che fattura è?', 'What kind of invoice?'), def: 1, options: [{ value: '1', label: T(l, 'Immediata', 'Immediate') }, { value: '2', label: T(l, 'Servizio a cliente UE', 'Service to an EU business') }] },
    { ...annoFeld(l), dateExemple: { joursAvant: 0, partie: 'a' } },
  ],
  run: (v) => {
    const op = isoDa(v);
    const t = terminiFattura(op, v.tipo === 2 ? 'ue' : 'immediata', annoDe(v));
    return {
      head: [T(l, 'Ultimo giorno per emetterla', 'Last day to issue it'), data(t.ultimoGiorno, l)],
      rows: [[T(l, 'Data da scrivere in fattura', 'Date to put on the invoice'), data(op, l)], [T(l, 'Regola', 'Rule'), v.tipo === 2 ? T(l, 'Entro il 15 del mese dopo', 'By the 15th of the following month') : T(l, '12 giorni dall’operazione', '12 days after the transaction')]],
      note: T(l, 'Più fatture nello stesso mese allo stesso cliente? Puoi farne una sola, differita.', 'Several jobs for the same client in a month? You can issue one deferred invoice.'),
      sources: T(l, 'D.P.R. 633/1972 art. 21 c. 4; TU IVA art. 72 c. 4 dal 2027.', 'Decree 633/1972 art. 21(4); consolidated VAT code art. 72(4) from 2027.'),
    };
  },
});
