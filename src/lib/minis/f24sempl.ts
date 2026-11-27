import { T, siNo, type L, pagina } from './_kit';
import type { MiniSpec } from '../mini-types';
/** Quel modèle F24 : ordinario, semplificato, Elide. */
export default (l: L): MiniSpec => ({
  title: T(l, 'Quale modello F24 usare', 'Which F24 form to use'),
  cta: T(l, 'Vedi tutti i tuoi adempimenti', 'See all your obligations'),
  ensuite: { texte: T(l, 'Compila il modello indicato e pagalo entro la scadenza: con la partita IVA il pagamento è solo online.', 'Fill in the form shown and pay it by the due date: with a VAT number, payment is online only.'), lien: [T(l, 'Come posso pagare il mio F24 →', 'How I can pay my F24 →'), pagina(l, 'pagare-f24-online', 'pay-f24-online')] },
  inputs: [
    { id: 'inps', label: T(l, 'Devi pagare contributi INPS o premi INAIL?', 'Do you need to pay INPS contributions or INAIL premiums?'), def: 1, options: siNo(l) },
    { id: 'registro', label: T(l, 'Paghi l’imposta di registro di un affitto?', 'Are you paying registration tax on a lease?'), def: 0, options: siNo(l) },
  ],
  run: (v) => {
    if (v.registro) return { verdict: true, reponse: T(l, 'Usa l’F24 Elide', 'Use the F24 Elide'), head: [T(l, 'Per cosa', 'For what'), T(l, 'Registro dei contratti di locazione e tributi con elementi identificativi', 'Lease registration tax and payments with identifying data')], rows: [] };
    if (v.inps) return { verdict: true, reponse: T(l, 'Usa l’F24 ordinario', 'Use the ordinary F24'), head: [T(l, 'Perché', 'Why'), T(l, 'Ha le sezioni INPS e INAIL; il semplificato no', 'It has INPS and INAIL sections; the simplified one does not')], rows: [] };
    return { verdict: true, reponse: T(l, 'Semplificato o ordinario: vanno bene tutti e due', 'Simplified or ordinary: either will do'), head: [T(l, 'Semplificato', 'Simplified'), T(l, 'Erario, regioni, IMU e tributi locali in un’unica sezione', 'Treasury, regional, IMU and local taxes in one section')], rows: [] };
  },
});
