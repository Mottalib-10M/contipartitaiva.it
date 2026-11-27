import { J, occasionale } from '../engine';
import { T, eur, EX, type L } from './_kit';
import type { MiniSpec } from '../mini-types';
/** Iscrizione alla Gestione separata : obligatoire pour qui ? (DL 269/2003 art. 44 ; L. 335/1995 art. 2 c. 26). */
export default (l: L): MiniSpec => ({
  title: T(l, 'Devo iscrivermi alla Gestione separata?', 'Do I have to join the INPS separate scheme?'),
  cta: T(l, 'Vedi tutti i tuoi adempimenti', 'See all your obligations'),
  sansEnsuite: 'étape propre à chaque réponse (out.ensuite)',
  exemple: (v) => T(l, `Esempio: lavoro occasionale, ${eur(v.cumulo, l)} incassati quest’anno`, `Example: occasional work, ${eur(v.cumulo, l)} received this year`),
  inputs: [
    { id: 'tipo', label: T(l, 'Come lavori?', 'How do you work?'), def: 2, options: [{ value: '1', label: T(l, 'Partita IVA, professione senza cassa', 'VAT number, profession with no fund') }, { value: '2', label: T(l, 'Lavoro occasionale, senza partita IVA', 'Occasional work, no VAT number') }, { value: '3', label: T(l, 'Partita IVA da artigiano o commerciante', 'VAT number as craftsman or trader') }, { value: '4', label: T(l, 'Professione con cassa (avvocato, ingegnere…)', 'Profession with its own fund (lawyer, engineer…)') }] },
    { id: 'cumulo', label: T(l, 'Compensi occasionali incassati nell’anno, da tutti i committenti', 'Occasional fees received this year, from all clients'), def: EX.occasionaleCumulo + EX.occasionaleCompenso, unit: '€', max: 1000000, showIf: (v) => v.tipo === 2 },
  ],
  run: (v) => {
    const s = J(2026).gs.sogliaOccasionale;
    const t = Math.round(v.tipo);
    if (t === 1) return { verdict: true, reponse: T(l, 'Sì, è obbligatoria', 'Yes, it is compulsory'), head: [T(l, 'Quando', 'When'), T(l, 'All’avvio dell’attività, dal sito INPS', 'When you start, on the INPS website')], rows: [], ensuite: { texte: T(l, 'Iscriviti online sul sito dell’INPS all’avvio dell’attività: l’iscrizione è gratuita.', 'Register online on the INPS website when you start: registration is free.') } };
    if (t === 3) return { verdict: true, reponse: T(l, 'No, non nella Gestione separata', 'No, not the separate scheme'), head: [T(l, 'Gestione giusta', 'Right scheme'), T(l, 'Artigiani o commercianti, tramite la Comunicazione unica', 'Craftsmen or traders, via the Comunicazione unica')], rows: [], ensuite: { texte: T(l, 'Ti iscrivi alla gestione artigiani o commercianti con la Comunicazione unica al Registro imprese.', 'You join the craftsmen or traders scheme through the Comunicazione unica to the Business Register.') } };
    if (t === 4) return { verdict: true, reponse: T(l, 'No, non nella Gestione separata', 'No, not the separate scheme'), head: [T(l, 'Gestione giusta', 'Right scheme'), T(l, 'La cassa del tuo ordine professionale', 'Your professional body’s fund')], rows: [], ensuite: { texte: T(l, 'Chiedi alla cassa del tuo ordine professionale come iscriverti.', 'Ask your professional body’s fund how to register.') } };
    const o = occasionale({ compenso: v.cumulo, cumuloPrima: 0, sostituto: false, altraCopertura: false, anno: 2026 });
    return {
      verdict: true,
      reponse: o.iscrizione ? T(l, 'Sì, dal superamento della soglia', 'Yes, once over the limit') : T(l, 'Non ancora', 'Not yet'),
      head: [T(l, 'Soglia annua', 'Annual threshold'), eur(s, l)],
      ensuite: o.iscrizione ? { texte: T(l, 'Iscriviti online sul sito dell’INPS: il committente versa i contributi con l’F24 e trova così la tua posizione.', 'Register online on the INPS website: the client pays the contributions by F24 and needs your registration to match them.') } : { texte: T(l, `Tieni il conto dei compensi occasionali dell’anno, da tutti i committenti: oltre ${eur(s, l)} serve l’iscrizione.`, `Keep a running total of the year’s occasional fees from all clients: above ${eur(s, l)} you must register.`) },
      rows: [[T(l, 'Parte soggetta a contributi', 'Part subject to contributions'), eur(o.quotaSoggetta, l)], [T(l, 'Contributi su quella parte (1/3 a tuo carico)', 'Contributions on that part (1/3 paid by you)'), eur(o.contributi, l)]],
      sources: T(l, 'DL 269/2003 art. 44 c. 2; circolare INPS 8/2026 (aliquota 33,72%).', 'Decree-Law 269/2003 art. 44(2); INPS circular 8/2026 (33.72% rate).'),
    };
  },
});
