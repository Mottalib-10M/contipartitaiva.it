import { bolloTrimestri, J } from '../engine';
import { T, eur, data, EX, annoFeld, annoDe, type L, pagina } from './_kit';
import type { MiniSpec } from '../mini-types';
/** Bollo virtuale sur e-fatture : montant et échéance par trimestre. */
export default (l: L): MiniSpec => ({
  title: T(l, 'Calcola il bollo delle fatture e la scadenza', 'Work out the stamp duty on your invoices and its due date'),
  cta: T(l, 'Vedi tutti i tuoi adempimenti', 'See all your obligations'),
  ensuite: { texte: T(l, 'Paga il bollo di ogni trimestre con l’F24 entro la data indicata, con il codice tributo della riga.', 'Pay each quarter’s stamp duty by F24 by the date shown, with the tax code on that line.'), lien: [T(l, 'Cosa scrivere nell’F24 →', 'What to write on the F24 →'), pagina(l, 'modello-f24', 'f24-payment-form')] },
  exemple: (v) => T(l, `Esempio: ${v.q1} fatture senza IVA oltre ${eur(J(2026).bollo.soglia, l)} per trimestre`, `Example: ${v.q1} invoices without VAT over ${eur(J(2026).bollo.soglia, l)} per quarter`),
  inputs: [
    { id: 'q1', label: T(l, `Fatture senza IVA oltre ${eur(J(2026).bollo.soglia, l)}, 1° trimestre`, `Invoices without VAT over ${eur(J(2026).bollo.soglia, l)}, Q1`), def: EX.fattureSenzaIva, max: 100000 },
    { id: 'q2', label: T(l, 'Fatture così nel 2° trimestre', 'Such invoices in Q2'), def: EX.fattureSenzaIva, max: 100000 },
    { id: 'q3', label: T(l, 'Fatture così nel 3° trimestre', 'Such invoices in Q3'), def: EX.fattureSenzaIva, max: 100000 },
    { id: 'q4', label: T(l, 'Fatture così nel 4° trimestre', 'Such invoices in Q4'), def: EX.fattureSenzaIva, max: 100000 },
    annoFeld(l),
  ],
  run: (v) => {
    const b = bolloTrimestri([v.q1, v.q2, v.q3, v.q4], annoDe(v));
    const tot = b.reduce((s, x) => s + x.importo, 0);
    return {
      head: [T(l, 'Bollo dell’anno', 'Stamp duty for the year'), eur(tot, l)],
      rows: b.map((x) => [T(l, `${x.trimestre}° trimestre: ${eur(x.importo, l)} (codice ${x.codice})`, `Q${x.trimestre}: ${eur(x.importo, l)} (code ${x.codice})`), data(x.scadenza, l)] as [string, string]),
      note: T(l, 'Il bollo lo calcola l’Agenzia sulle fatture inviate al Sistema di Interscambio; tu lo paghi con l’F24.', 'The Agency works out the duty from the invoices sent through the exchange system (SdI); you pay it by F24.'),
      sources: T(l, 'D.P.R. 642/1972, tariffa art. 13; DM 17 giugno 2014 art. 6; DL 124/2019 art. 17 c. 1-bis; guida dell’Agenzia delle Entrate, giugno 2026.', 'Decree 642/1972, tariff art. 13; Ministerial Decree of 17 June 2014 art. 6; Decree-Law 124/2019 art. 17(1-bis); Revenue Agency guide, June 2026.'),
    };
  },
});
