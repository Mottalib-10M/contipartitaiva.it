import { J } from '../engine';
import { T, data, type L } from './_kit';
import type { MiniSpec } from '../mini-types';
/** Reverse charge : l'opération est-elle en inversione contabile ? (art. 17 DPR 633/72 ; TU IVA art. 64). */
const CASI = [
  { it: 'Lavori edili a un’impresa edile come subappaltatore', en: 'Building work for a construction firm as subcontractor', si: true, n: 'N6.3', temp: false },
  { it: 'Pulizia, demolizione, impianti, completamento di edifici', en: 'Cleaning, demolition, installation or completion work on buildings', si: true, n: 'N6.7', temp: false },
  { it: 'Servizio a un’impresa di un altro Paese UE', en: 'Service to a business in another EU country', si: true, n: 'N2.1', temp: false },
  { it: 'Telefoni, tablet, laptop, console a un rivenditore', en: 'Phones, tablets, laptops, consoles to a reseller', si: true, n: 'N6.5 (telefoni) · N6.6 (tablet, PC, console)', temp: true },
  { it: 'Consulenza o servizio a un’impresa italiana', en: 'Consulting or service to an Italian business', si: false, n: '', temp: false },
];
export default (l: L): MiniSpec => ({
  title: T(l, 'La mia fattura va in reverse charge?', 'Does my invoice use the reverse charge?'),
  cta: T(l, 'Vedi tutti i tuoi adempimenti', 'See all your obligations'),
  sansEnsuite: 'étape propre à chaque réponse (out.ensuite)',
  inputs: [{ id: 'caso', label: T(l, 'Cosa fatturi e a chi?', 'What are you invoicing, and to whom?'), def: 1, options: CASI.map((c, i) => ({ value: String(i + 1), label: T(l, c.it, c.en) })) }],
  run: (v) => {
    const c = CASI[Math.min(CASI.length, Math.max(1, Math.round(v.caso))) - 1];
    if (!c.si) return { verdict: true, reponse: T(l, 'No, niente reverse charge', 'No reverse charge'), head: [T(l, 'In fattura', 'On the invoice'), T(l, 'IVA ordinaria, 22% o ridotta', 'Normal VAT, 22% or reduced')], rows: [], ensuite: { texte: T(l, 'Emetti la fattura con l’IVA e inviala al Sistema di Interscambio entro 12 giorni.', 'Issue the invoice with VAT and send it through the exchange system (SdI) within 12 days.') } };
    return {
      verdict: true,
      reponse: T(l, 'Sì, reverse charge', 'Yes, reverse charge'),
      head: [T(l, 'Codice natura nella fattura elettronica', 'Nature code on the e-invoice'), c.n],
      ensuite: { texte: T(l, `Emetti la fattura senza IVA, con il codice natura ${c.n} e la dicitura «inversione contabile».`, `Issue the invoice without VAT, with nature code ${c.n} and the wording “inversione contabile”.`) },
      rows: [[T(l, 'Dicitura', 'Wording'), c.n === 'N2.1' ? T(l, '«inversione contabile», operazione non soggetta (art. 7-ter)', '“inversione contabile”, out of scope (art. 7-ter)') : T(l, '«inversione contabile» e l’articolo applicato', '“inversione contabile” and the article applied')], [T(l, 'Chi versa l’IVA', 'Who pays the VAT'), T(l, 'Il tuo cliente', 'Your client')]],
      alert: c.temp ? T(l, `Per questi beni la regola vale fino al ${data(J(2026).reverseChargeTemporanei.fino, l)}.`, `For these goods the rule applies until ${data(J(2026).reverseChargeTemporanei.fino, l)}.`) : undefined,
      sources: T(l, 'D.P.R. 633/1972 art. 17 c. 2, 5, 6 e art. 7-ter; TU IVA art. 64 c. 5-8.', 'Decree 633/1972 art. 17(2), (5), (6) and art. 7-ter; consolidated VAT code art. 64(5)-(8).'),
    };
  },
});
