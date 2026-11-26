import { J } from '../engine';
import { T, eur, siNo, type L } from './_kit';
import type { MiniSpec } from '../mini-types';
/** Quel document remettre : fattura, documento commerciale, ricevuta occasionale. */
export default (l: L): MiniSpec => ({
  title: T(l, 'Che documento devo rilasciare?', 'Which document do I have to issue?'),
  cta: T(l, 'Vedi tutti i tuoi adempimenti', 'See all your obligations'),
  inputs: [
    { id: 'piva', label: T(l, 'Hai la partita IVA?', 'Do you have a VAT number?'), def: 1, options: siNo(l) },
    { id: 'cliente', label: T(l, 'Chi paga?', 'Who pays?'), def: 1, options: [{ value: '1', label: T(l, 'Un’impresa o un professionista', 'A business or professional') }, { value: '2', label: T(l, 'Un privato', 'A private person') }], showIf: (v) => v.piva === 1 },
    { id: 'negozio', label: T(l, 'Vendi al banco (negozio, bar, ambulante)?', 'Do you sell over the counter (shop, bar, market)?'), def: 0, options: siNo(l), showIf: (v) => v.piva === 1 && v.cliente === 2 },
  ],
  run: (v) => {
    if (!v.piva) return { verdict: true, head: [T(l, 'Documento', 'Document'), T(l, 'Ricevuta per prestazione occasionale', 'Occasional-work receipt')], rows: [[T(l, 'Bollo', 'Stamp'), T(l, `${eur(J(2026).bollo.importo, l)} se oltre ${eur(J(2026).bollo.soglia, l)}`, `${eur(J(2026).bollo.importo, l)} if above ${eur(J(2026).bollo.soglia, l)}`)]] };
    if (v.cliente === 2 && v.negozio) return { verdict: true, head: [T(l, 'Documento', 'Document'), T(l, 'Documento commerciale', 'Commercial receipt (documento commerciale)')], rows: [[T(l, 'Come', 'How'), T(l, 'Registratore telematico o procedura web dell’Agenzia', 'Online cash register or the Agency’s web procedure')], [T(l, 'Fattura', 'Invoice'), T(l, 'Solo se il cliente la chiede', 'Only if the customer asks')]] };
    return { verdict: true, head: [T(l, 'Documento', 'Document'), T(l, 'Fattura elettronica', 'E-invoice')], rows: [[T(l, 'Invio', 'Sending'), T(l, 'Al Sistema di Interscambio entro 12 giorni', 'To the SdI within 12 days')], [T(l, 'A un privato', 'To a private person'), T(l, 'Gli dai anche una copia, se la vuole', 'Give them a copy too, if they want one')]] };
  },
});
