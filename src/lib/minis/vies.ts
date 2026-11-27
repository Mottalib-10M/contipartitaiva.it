import { viesEsclusione } from '../engine';
import { T, type L } from './_kit';
import type { MiniSpec } from '../mini-types';
/** VIES : trimestre à partir duquel l'exclusion est présumée. */
export default (l: L): MiniSpec => ({
  title: T(l, 'Quando rischi di uscire dal VIES', 'When you may be removed from VIES'),
  cta: T(l, 'Vedi tutti i tuoi adempimenti', 'See all your obligations'),
  ensuite: { texte: T(l, 'Per non essere escluso, fai un’operazione con un’impresa UE e presenta l’elenco Intrastat prima di quel trimestre.', 'To avoid removal, make a transaction with an EU business and file the Intrastat list before that quarter.') },
  exemple: (v) => T(l, `Esempio: ultimo elenco Intrastat nel ${v.trimestre}° trimestre ${v.anno}`, `Example: last Intrastat list in Q${v.trimestre} ${v.anno}`),
  inputs: [
    { id: 'trimestre', label: T(l, 'Trimestre dell’ultimo elenco Intrastat presentato', 'Quarter of the last Intrastat list filed'), def: 1, options: [1, 2, 3, 4].map((t) => ({ value: String(t), label: T(l, `${t}° trimestre`, `Q${t}`) })) },
    { id: 'anno', label: T(l, 'Anno', 'Year'), def: 2026, options: [{ value: '2025', label: '2025' }, { value: '2026', label: '2026' }, { value: '2027', label: '2027' }] },
  ],
  run: (v) => {
    const e = viesEsclusione(Math.round(v.anno), Math.round(v.trimestre));
    return {
      head: [T(l, 'Esclusione possibile dal', 'Removal possible from'), T(l, `${e.trimestre}° trimestre ${e.anno}`, `Q${e.trimestre} ${e.anno}`)],
      rows: [[T(l, 'Trimestri vuoti consecutivi', 'Consecutive empty quarters'), String(e.trimestriVuoti)], [T(l, 'Prima di escluderti', 'Before removal'), T(l, 'L’Agenzia ti invia una comunicazione', 'The Agency writes to you')]],
      note: T(l, 'Fai un acquisto o un servizio UE e presenta l’elenco: il conteggio riparte.', 'Make an EU purchase or service and file the list: the count restarts.'),
      sources: T(l, 'D.P.R. 633/1972 art. 35 c. 15-bis; TU IVA art. 68 c. 9 dal 2027.', 'Decree 633/1972 art. 35(15-bis); consolidated VAT code art. 68(9) from 2027.'),
    };
  },
});
