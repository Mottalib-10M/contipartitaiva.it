import { splitPayment, J } from '../engine';
import { T, eur, EX, siNo, type L } from './_kit';
import type { MiniSpec } from '../mini-types';
/** Split payment (art. 17-ter DPR 633/72). */
export default (l: L): MiniSpec => ({
  title: T(l, 'Quanto ti paga la pubblica amministrazione', 'How much the public body pays you'),
  cta: T(l, 'Vedi tutti i tuoi adempimenti', 'See all your obligations'),
  ensuite: { texte: T(l, 'Emetti la fattura elettronica e inviala al Sistema di Interscambio entro 12 giorni; con lo split payment scrivi «scissione dei pagamenti».', 'Issue the e-invoice and send it through the exchange system (SdI) within 12 days; with split payment, write “scissione dei pagamenti”.') },
  exemple: (v) => T(l, `Esempio: fattura da ${eur(v.imponibile, l)} + IVA a un Comune`, `Example: a ${eur(v.imponibile, l)} + VAT invoice to a municipality`),
  inputs: [
    { id: 'imponibile', label: T(l, 'Imponibile della fattura', 'Invoice taxable amount'), def: EX.compenso, unit: '€', max: 100000000 },
    { id: 'pa', label: T(l, 'Il cliente è una pubblica amministrazione o una società pubblica?', 'Is the client a public body or public company?'), def: 1, options: siNo(l) },
    { id: 'ritenuta', label: T(l, 'Sei un professionista con ritenuta d’acconto?', 'Are you a professional subject to withholding?'), def: 0, options: siNo(l) },
    { id: 'forf', label: T(l, 'Sei in regime forfettario?', 'Are you in the flat-rate scheme?'), def: 0, options: siNo(l), avance: true, decisif: true },
  ],
  run: (v) => {
    const s = splitPayment({ imponibile: v.imponibile, aliquotaIva: 0.22, clientePA: !!v.pa, ritenuta: !!v.ritenuta, forfettario: !!v.forf });
    return {
      head: [T(l, 'Incassi', 'You receive'), eur(s.incasso, l)],
      rows: [
        [T(l, 'Split payment', 'Split payment'), s.applicabile ? T(l, 'Sì', 'Yes') : 'No'],
        [T(l, 'IVA versata dal cliente all’Erario', 'VAT paid by the client to the Treasury'), eur(s.ivaVersataDalCliente, l)],
        [T(l, 'IVA in fattura (22%)', 'VAT on the invoice (22%)'), eur(s.iva, l)],
      ],
      alert: v.pa && v.ritenuta ? T(l, 'Con la ritenuta d’acconto lo split payment non si applica: incassi l’IVA e la versi tu.', 'With withholding, split payment does not apply: you collect the VAT and pay it yourself.') : undefined,
      note: T(l, 'In fattura scrivi «scissione dei pagamenti».', 'On the invoice write “scissione dei pagamenti”.'),
      sources: T(l, 'D.P.R. 633/1972 art. 17-ter; TU IVA art. 65; Decisione ' + J(2026).splitPayment.decisione + '.', 'Decree 633/1972 art. 17-ter; consolidated VAT code art. 65; Decision ' + J(2026).splitPayment.decisione.replace('UE', 'EU') + '.'),
    };
  },
});
