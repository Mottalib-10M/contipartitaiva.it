import { T, data, EX, meseNome, type L, pagina } from './_kit';
import { isoDe, proroga, scadenzaMese } from '../engine';
import type { MiniSpec } from '../mini-types';
/** Modello F24 : code tributo, année de référence, échéance. Codes relus le 2026-11-26 : 4001, 4033, 4034, 1792, 1790, 1791 (istruzioni Redditi PF 2026, fasc. 1 §7), 1040 et 6099 (pages « come e quando si versa » de l'Agenzia). À relire chaque année. */
const VOCI = [
  { it: 'Saldo IRPEF', en: 'IRPEF balance', codice: '4001', rif: -1, scad: [6, 30] },
  { it: 'Primo acconto IRPEF', en: 'First IRPEF instalment', codice: '4033', rif: 0, scad: [6, 30] },
  { it: 'Secondo acconto IRPEF', en: 'Second IRPEF instalment', codice: '4034', rif: 0, scad: [11, 30] },
  { it: 'Saldo imposta sostitutiva forfettario', en: 'Flat-rate substitute tax balance', codice: '1792', rif: -1, scad: [6, 30] },
  { it: 'Primo acconto sostitutiva forfettario', en: 'First flat-rate tax instalment', codice: '1790', rif: 0, scad: [6, 30] },
  { it: 'Secondo acconto sostitutiva forfettario', en: 'Second flat-rate tax instalment', codice: '1791', rif: 0, scad: [11, 30] },
  { it: 'Ritenute sui compensi pagati a professionisti', en: 'Withholding on fees paid to professionals', codice: '1040', rif: 0, scad: [0, 16] },
  { it: 'Saldo IVA annuale', en: 'Annual VAT balance', codice: '6099', rif: -1, scad: [3, 16] },
];
export default (l: L): MiniSpec => ({
  title: T(l, 'Cosa scrivere nell’F24', 'What to write on the F24'),
  cta: T(l, 'Vedi tutti i tuoi adempimenti', 'See all your obligations'),
  ensuite: { texte: T(l, 'Compila la sezione Erario con questo codice e l’anno indicato, poi paga l’F24 entro la scadenza.', 'Fill in the Erario section with this code and the year shown, then pay the F24 by the due date.'), lien: [T(l, 'Come posso pagare il mio F24 →', 'How I can pay my F24 →'), pagina(l, 'pagare-f24-online', 'pay-f24-online')] },
  exemple: (v) => T(l, `Esempio: «${VOCI[v.voce - 1].it}» nel ${v.anno}`, `Example: “${VOCI[v.voce - 1].en}” in ${v.anno}`),
  inputs: [
    { id: 'voce', label: T(l, 'Cosa paghi?', 'What are you paying?'), def: 1, options: VOCI.map((x, i) => ({ value: String(i + 1), label: T(l, x.it, x.en) })) },
    { id: 'mese', label: T(l, 'Mese in cui hai pagato il professionista', 'Month you paid the professional'), def: EX.meseOperazione, options: Array.from({ length: 12 }, (_, i) => ({ value: String(i + 1), label: meseNome(i + 1, l) })), showIf: (v) => v.voce === 7 },
    { id: 'anno', label: T(l, 'Anno del pagamento', 'Year of payment'), def: 2026, dateExemple: { joursAvant: 0, partie: 'a' }, options: [{ value: '2026', label: '2026' }, { value: '2027', label: '2027' }] },
  ],
  run: (v) => {
    const x = VOCI[Math.min(VOCI.length, Math.max(1, Math.round(v.voce))) - 1];
    const a = v.anno === 2027 ? 2027 : 2026;
    let scad: string, rif = String(a + x.rif);
    if (x.codice === '1040') { const m = Math.round(v.mese || 1); scad = m === 12 ? scadenzaMese(a + 1, 1, a) : scadenzaMese(a, m + 1, a); rif = `${String(m).padStart(2, '0')}/${a}`; }
    else scad = proroga(isoDe(a, x.scad[0], x.scad[1]));
    return {
      head: [T(l, 'Codice tributo', 'Tax code'), x.codice],
      rows: [[T(l, 'Anno di riferimento da scrivere', 'Reference year to write'), rif], [T(l, 'Sezione', 'Section'), T(l, 'Erario (imposte dello Stato)', 'Erario (Treasury)')], [T(l, 'Scadenza', 'Due date'), data(scad, l)]],
      note: T(l, 'Il saldo si riferisce all’anno prima, gli acconti all’anno in corso.', 'The balance refers to the previous year, instalments to the current year.'),
      sources: T(l, 'Agenzia delle Entrate, istruzioni Redditi PF 2026 e schede sui versamenti F24.', 'Revenue Agency, 2026 Redditi PF instructions and F24 payment pages.'),
    };
  },
});
