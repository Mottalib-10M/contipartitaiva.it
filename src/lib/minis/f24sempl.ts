import { T, siNo, type L } from './_kit';
import type { MiniSpec } from '../mini-types';
/** Quel modèle F24 : ordinario, semplificato, Elide. */
export default (l: L): MiniSpec => ({
  title: T(l, 'Quale modello F24 usare', 'Which F24 form to use'),
  cta: T(l, 'Vedi tutti i tuoi adempimenti', 'See all your obligations'),
  inputs: [
    { id: 'inps', label: T(l, 'Devi pagare contributi INPS o premi INAIL?', 'Do you need to pay INPS contributions or INAIL premiums?'), def: 1, options: siNo(l) },
    { id: 'registro', label: T(l, 'Paghi l’imposta di registro di un affitto?', 'Are you paying registration tax on a lease?'), def: 0, options: siNo(l) },
  ],
  run: (v) => {
    if (v.registro) return { verdict: true, head: [T(l, 'Modello', 'Form'), 'F24 Elide'], rows: [[T(l, 'Per cosa', 'For what'), T(l, 'Registro dei contratti di locazione e tributi con elementi identificativi', 'Lease registration tax and payments with identifying data')]] };
    if (v.inps) return { verdict: true, head: [T(l, 'Modello', 'Form'), T(l, 'F24 ordinario', 'Ordinary F24')], rows: [[T(l, 'Perché', 'Why'), T(l, 'Ha le sezioni INPS e INAIL; il semplificato no', 'It has INPS and INAIL sections; the simplified one does not')]] };
    return { verdict: true, head: [T(l, 'Modello', 'Form'), T(l, 'F24 semplificato o ordinario', 'Simplified or ordinary F24')], rows: [[T(l, 'Semplificato', 'Simplified'), T(l, 'Erario, regioni, IMU e tributi locali in un’unica sezione', 'Treasury, regional, IMU and local taxes in one section')]] };
  },
});
