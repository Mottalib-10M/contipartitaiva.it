import { J } from '../engine';
import { T, eur, type L, pagina } from './_kit';
import type { MiniSpec } from '../mini-types';
/** Partita IVA : gestion INPS, inscriptions et obligations selon l'activité. */
const ATT = [
  { it: 'Professione senza albo o senza cassa (consulente, grafico, sviluppatore)', en: 'Profession with no professional fund (consultant, designer, developer)', inps: ['Gestione separata', 'Separate scheme'], reg: ['Solo Agenzia delle Entrate', 'Revenue Agency only'], rivalsa: true },
  { it: 'Professione con cassa (avvocato, ingegnere, commercialista…)', en: 'Profession with its own fund (lawyer, engineer, accountant…)', inps: ['Cassa del tuo ordine', 'Your professional body’s fund'], reg: ['Agenzia ed iscrizione all’albo', 'Agency and the professional register'], rivalsa: false },
  { it: 'Artigiano (idraulico, parrucchiere, elettricista…)', en: 'Craftsman (plumber, hairdresser, electrician…)', inps: ['Gestione artigiani', 'Craftsmen scheme'], reg: ['Comunicazione unica: Registro imprese, INPS, INAIL', 'Comunicazione unica: Business Register, INPS, INAIL'], rivalsa: false },
  { it: 'Commerciante (negozio, e-commerce, agente)', en: 'Trader (shop, e-commerce, agent)', inps: ['Gestione commercianti', 'Traders scheme'], reg: ['Comunicazione unica: Registro imprese, INPS', 'Comunicazione unica: Business Register, INPS'], rivalsa: false },
];
export default (l: L): MiniSpec => ({
  title: T(l, 'Che partita IVA apri e con quale INPS', 'Which VAT number you open and which INPS scheme'),
  cta: T(l, 'Vedi tutti i tuoi adempimenti', 'See all your obligations'),
  ensuite: { texte: T(l, 'Apri la partita IVA entro 30 giorni dall’inizio dell’attività: modello AA9/12, o Comunicazione unica se sei artigiano o commerciante.', 'Open the VAT number within 30 days of starting: form AA9/12, or the Comunicazione unica for craftsmen and traders.'), lien: [T(l, 'Entro quando aprire la partita IVA →', 'Deadline to open your VAT number →'), pagina(l, 'aprire-partita-iva', 'open-vat-number')] },
  inputs: [{ id: 'att', label: T(l, 'Che lavoro fai?', 'What work do you do?'), def: 1, options: ATT.map((a, i) => ({ value: String(i + 1), label: T(l, a.it, a.en) })) }],
  run: (v) => {
    const a = ATT[Math.min(ATT.length, Math.max(1, Math.round(v.att))) - 1];
    const f = J(2026).forfettario;
    return {
      verdict: true,
      reponse: T(l, a.inps[0], a.inps[1]),
      head: [T(l, 'Dove ti iscrivi', 'Where you register'), T(l, a.reg[0], a.reg[1])],
      rows: [[T(l, 'Rivalsa INPS 4% in fattura', '4% INPS surcharge on invoices'), a.rivalsa ? T(l, 'Possibile', 'Allowed') : 'No'], [T(l, 'Forfettario possibile fino a', 'Flat-rate scheme possible up to'), eur(f.sogliaRicavi, l)]],
      sources: T(l, 'L. 335/1995 art. 2 c. 26; D.P.R. 633/1972 art. 35; L. 190/2014 art. 1 c. 54.', 'Law 335/1995 art. 2(26); Decree 633/1972 art. 35; Law 190/2014 art. 1(54).'),
    };
  },
});
