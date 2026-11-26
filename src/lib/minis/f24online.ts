import { T, siNo, type L } from './_kit';
import type { MiniSpec } from '../mini-types';
/** Canal de paiement admis (TU versamenti art. 5 c. 2-3). */
export default (l: L): MiniSpec => ({
  title: T(l, 'Come posso pagare il mio F24', 'How I can pay my F24'),
  cta: T(l, 'Vedi tutti i tuoi adempimenti', 'See all your obligations'),
  inputs: [
    { id: 'piva', label: T(l, 'Hai la partita IVA?', 'Do you have a VAT number?'), def: 1, options: siNo(l) },
    { id: 'comp', label: T(l, 'Compensi un credito (IVA, IRPEF, contributi) nell’F24?', 'Are you offsetting a credit (VAT, income tax, contributions) on the F24?'), def: 0, options: siNo(l) },
  ],
  run: (v) => {
    if (v.comp) return { verdict: true, head: [T(l, 'Canale ammesso', 'Allowed channel'), T(l, 'Solo servizi dell’Agenzia', 'Agency services only')], rows: [[T(l, 'Come', 'How'), T(l, 'F24 web, Fisconline/Entratel o un intermediario abilitato', 'F24 web, Fisconline/Entratel or an authorised intermediary')], [T(l, 'Home banking', 'Online banking'), T(l, 'No, con compensazioni (dal 1° luglio 2024)', 'No, with offsets (since 1 July 2024)')]] };
    if (v.piva) return { verdict: true, head: [T(l, 'Canale ammesso', 'Allowed channel'), T(l, 'Telematico', 'Online')], rows: [[T(l, 'Come', 'How'), T(l, 'Home banking, F24 web, Fisconline o intermediario', 'Online banking, F24 web, Fisconline or an intermediary')], [T(l, 'Carta', 'Paper'), T(l, 'No, con partita IVA', 'No, with a VAT number')]] };
    return { verdict: true, head: [T(l, 'Canale ammesso', 'Allowed channel'), T(l, 'Online o allo sportello', 'Online or at the counter')], rows: [[T(l, 'Come', 'How'), T(l, 'Home banking, F24 web, banca o posta', 'Online banking, F24 web, bank or post office')]] };
  },
});
