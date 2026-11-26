import { termine30 } from '../engine';
import { T, data, EX, giornoFeld, meseFeld, annoFeld, annoDe, isoDa, siNo, type L } from './_kit';
import type { MiniSpec } from '../mini-types';
/** Apertura : dichiarazione di inizio attività entro 30 giorni (art. 35 DPR 633/72). */
export default (l: L): MiniSpec => ({
  title: T(l, 'Entro quando aprire la partita IVA', 'Deadline to open your VAT number'),
  cta: T(l, 'Vedi tutti i tuoi adempimenti', 'See all your obligations'),
  exemple: (v) => T(l, `Esempio: primo lavoro il ${data(isoDa(v), l)}`, `Example: first job on ${data(isoDa(v), l)}`),
  inputs: [giornoFeld(l, 10, T(l, 'Giorno di inizio dell’attività', 'Day the activity starts')), meseFeld(l, EX.meseApertura), { id: 'impresa', label: T(l, 'Sei artigiano o commerciante?', 'Are you a craftsman or trader?'), def: 0, options: siNo(l) }, annoFeld(l)],
  run: (v) => {
    const inizio = isoDa(v);
    const fine = termine30(inizio, annoDe(v));
    return {
      head: [T(l, 'Ultimo giorno per il modello AA9/12', 'Last day for form AA9/12'), data(fine, l)],
      rows: v.impresa ? [[T(l, 'Come', 'How'), T(l, 'Comunicazione unica al Registro imprese: vale anche per INPS e Agenzia', 'Comunicazione unica to the Business Register: covers INPS and the Agency too')], [T(l, 'Gestione INPS', 'INPS scheme'), T(l, 'Artigiani o commercianti', 'Craftsmen or traders')]] : [[T(l, 'Come', 'How'), T(l, 'Online sul sito dell’Agenzia, da solo o con un intermediario', 'Online on the Agency website, yourself or via an intermediary')], [T(l, 'Gestione INPS', 'INPS scheme'), T(l, 'Gestione separata, se non hai una cassa', 'Separate scheme, if you have no professional fund')]],
      sources: T(l, 'D.P.R. 633/1972 art. 35; TU IVA art. 68 c. 1 dal 2027.', 'Decree 633/1972 art. 35; consolidated VAT code art. 68(1) from 2027.'),
    };
  },
});
