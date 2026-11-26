import { calendarioRedditi, calendarioIva, bolloTrimestri, J } from '../engine';
import { T, data, siNo, eur, type L } from './_kit';
import type { MiniSpec } from '../mini-types';
/** Accueil : les obligations de l'année selon le statut. */
export default (l: L): MiniSpec => ({
  title: T(l, 'I tuoi adempimenti e le date dell’anno', 'Your obligations and dates for the year'),
  cta: '',
  inputs: [
    { id: 'regime', label: T(l, 'In che regime sei?', 'Which regime are you in?'), def: 0, choisir: T(l, 'Scegli il regime', 'Choose your regime'), options: [{ value: '1', label: T(l, 'Ordinario', 'Ordinary') }, { value: '2', label: T(l, 'Forfettario', 'Flat-rate') }] },
    { id: 'gs', label: T(l, 'Sei in Gestione separata INPS?', 'Are you in the INPS separate scheme?'), def: 1, options: siNo(l), showIf: (v) => v.regime > 0 },
    { id: 'trim', label: T(l, 'Liquidi l’IVA ogni tre mesi?', 'Do you settle VAT every three months?'), def: 1, options: siNo(l), showIf: (v) => v.regime === 1 },
    { id: 'anno', label: T(l, 'Anno', 'Year'), def: 2026, options: [{ value: '2026', label: '2026' }, { value: '2027', label: '2027' }], avance: true },
  ],
  run: (v) => {
    if (!v.regime) return { vide: true, head: ['', ''], rows: [] };
    const a = v.anno === 2027 ? 2027 : 2026;
    const r = calendarioRedditi(a), iva = calendarioIva(a - 1), b = bolloTrimestri([1, 1, 1, 1], a);
    const rows: Array<[string, string]> = [[T(l, 'Saldo e 1° acconto tasse' + (v.gs ? ' e INPS' : ''), 'Tax' + (v.gs ? ' and INPS' : '') + ' balance and 1st instalment'), data(r.saldo, l)], [T(l, 'Dichiarazione dei redditi', 'Income tax return'), data(r.invio, l)], [T(l, '2° acconto', '2nd instalment'), data(r.secondoAcconto, l)]];
    if (v.regime === 1) {
      rows.unshift([T(l, 'Saldo IVA e dichiarazione IVA', 'VAT balance and VAT return'), `${data(iva.saldo, l)} · ${data(iva.invioEntro, l)}`]);
      rows.push([v.trim ? T(l, 'IVA trimestrale', 'Quarterly VAT') : T(l, 'IVA mensile', 'Monthly VAT'), v.trim ? T(l, '16 maggio, 20 agosto, 16 novembre', '16 May, 20 August, 16 November') : T(l, 'il 16 di ogni mese', 'the 16th of every month')]);
      rows.push([T(l, 'Acconto IVA', 'VAT advance'), data(calendarioIva(a).acconto, l)]);
    } else rows.push([T(l, `Bollo sulle fatture (sotto ${eur(J(a).bollo.sogliaRinvio, l)})`, `Invoice stamp duty (under ${eur(J(a).bollo.sogliaRinvio, l)})`), `${data(b[0].scadenza, l)} · ${data(b[3].scadenza, l)}`]);
    return {
      head: [T(l, 'Prossima grande scadenza', 'Next big deadline'), data(v.regime === 1 ? iva.saldo : r.saldo, l)],
      rows,
      note: v.regime === 2 ? T(l, `In forfettario: niente IVA, niente ritenuta, fattura elettronica sì, bollo da ${eur(J(a).bollo.importo, l)} oltre ${eur(J(a).bollo.soglia, l)}.`, `Flat-rate: no VAT, no withholding, e-invoices yes, ${eur(J(a).bollo.importo, l)} stamp above ${eur(J(a).bollo.soglia, l)}.`) : T(l, 'Se i clienti sono imprese, ti trattengono il 20% di ritenuta.', 'If your clients are businesses, they withhold 20%.'),
      sources: T(l, 'D.P.R. 435/2001 art. 17; D.P.R. 322/1998; istruzioni Redditi PF 2026 dell’Agenzia delle Entrate.', 'Decree 435/2001 art. 17; Decree 322/1998; Revenue Agency 2026 Redditi PF instructions.'),
    };
  },
});
