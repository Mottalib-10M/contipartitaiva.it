import { J } from '../engine';
import { T, eur, siNo, type L, pagina } from './_kit';
import type { MiniSpec } from '../mini-types';
/** Quel document remettre : fattura, documento commerciale, ricevuta occasionale. */
export default (l: L): MiniSpec => ({
  title: T(l, 'Che documento devo rilasciare?', 'Which document do I have to issue?'),
  cta: T(l, 'Vedi tutti i tuoi adempimenti', 'See all your obligations'),
  ensuite: { texte: T(l, 'Invia la fattura elettronica al Sistema di Interscambio (SdI) entro 12 giorni dall’operazione.', 'Send the e-invoice through the exchange system (SdI) within 12 days of the transaction.'), lien: [T(l, 'Entro quando inviare la fattura →', 'When the e-invoice must be sent →'), pagina(l, 'fattura-elettronica', 'italian-e-invoice-deadline')] },
  inputs: [
    { id: 'piva', label: T(l, 'Hai la partita IVA?', 'Do you have a VAT number?'), def: 1, options: siNo(l) },
    { id: 'cliente', label: T(l, 'Chi paga?', 'Who pays?'), def: 1, options: [{ value: '1', label: T(l, 'Un’impresa o un professionista', 'A business or professional') }, { value: '2', label: T(l, 'Un privato', 'A private person') }], showIf: (v) => v.piva === 1 },
    { id: 'negozio', label: T(l, 'Vendi al banco (negozio, bar, ambulante)?', 'Do you sell over the counter (shop, bar, market)?'), def: 0, options: siNo(l), showIf: (v) => v.piva === 1 && v.cliente === 2 },
  ],
  run: (v) => {
    if (!v.piva) return { verdict: true, reponse: T(l, 'Una ricevuta per prestazione occasionale', 'An occasional-work receipt'), head: [T(l, 'Bollo', 'Stamp'), T(l, `${eur(J(2026).bollo.importo, l)} se oltre ${eur(J(2026).bollo.soglia, l)}`, `${eur(J(2026).bollo.importo, l)} if above ${eur(J(2026).bollo.soglia, l)}`)], rows: [], ensuite: { texte: T(l, 'Calcola quanto ti resta della ricevuta dopo ritenuta e contributi.', 'Work out what you keep from the receipt after withholding and contributions.'), lien: [T(l, 'Netto della ricevuta occasionale →', 'Net of the occasional receipt →'), pagina(l, 'prestazione-occasionale', 'occasional-work-receipt')] } };
    if (v.cliente === 2 && v.negozio) return { verdict: true, reponse: T(l, 'Il documento commerciale', 'The commercial receipt (documento commerciale)'), head: [T(l, 'Come', 'How'), T(l, 'Registratore telematico o procedura web dell’Agenzia', 'Online cash register or the Agency’s web procedure')], rows: [[T(l, 'Fattura', 'Invoice'), T(l, 'Solo se il cliente la chiede', 'Only if the customer asks')]], ensuite: { texte: T(l, 'Emetti il documento commerciale a ogni vendita con il registratore telematico o la procedura web dell’Agenzia.', 'Issue the commercial receipt at each sale with the online cash register or the Agency’s web procedure.') } };
    return { verdict: true, reponse: T(l, 'La fattura elettronica', 'An e-invoice'), head: [T(l, 'Invio', 'Sending'), T(l, 'Al Sistema di Interscambio entro 12 giorni', 'To the SdI within 12 days')], rows: [ [T(l, 'A un privato', 'To a private person'), T(l, 'Gli dai anche una copia, se la vuole', 'Give them a copy too, if they want one')]] };
  },
});
