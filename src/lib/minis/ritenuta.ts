import { fattura } from '../engine';
import { T, eur, EX, siNo, annoFeld, annoDe, type L, pagina } from './_kit';
import type { MiniSpec } from '../mini-types';
/** Ritenuta d'acconto sur une facture de professionnel (TU versamenti art. 38). */
export default (l: L): MiniSpec => ({
  title: T(l, 'Calcola ritenuta e netto della fattura', 'Work out the withholding and net of your invoice'),
  cta: T(l, 'Vedi tutti i tuoi adempimenti', 'See all your obligations'),
  ensuite: { texte: T(l, 'Emetti la fattura con questi importi: il cliente versa la ritenuta con l’F24 entro il 16 del mese dopo il pagamento e ti rilascia la certificazione unica.', 'Issue the invoice with these amounts: the client pays the withholding by F24 by the 16th of the month after payment and gives you the certificazione unica.'), lien: [T(l, 'Prestazione occasionale senza partita IVA →', 'Occasional work without a VAT number →'), pagina(l, 'prestazione-occasionale', 'occasional-work-receipt')] },
  exemple: (v) => T(l, `Esempio: compenso di ${eur(v.compenso, l)} a una società, con rivalsa INPS 4%`, `Example: a ${eur(v.compenso, l)} fee to a company, with the 4% INPS surcharge`),
  inputs: [
    { id: 'compenso', label: T(l, 'Compenso pattuito (senza IVA)', 'Agreed fee (excluding VAT)'), def: EX.compenso, unit: '€', max: 10000000, remember: 'cpi-compenso' },
    { id: 'sostituto', label: T(l, 'Il cliente è un’impresa, un professionista o un ente?', 'Is the client a business, a professional or a public body?'), help: T(l, 'Un privato non fa la ritenuta.', 'A private person does not withhold.'), def: 1, options: siNo(l) },
    { id: 'rivalsa', label: T(l, 'Addebiti la rivalsa INPS 4% (Gestione separata)?', 'Do you add the 4% INPS surcharge (separate scheme)?'), def: EX.rivalsa, options: siNo(l), avance: true },
    { id: 'iva', label: T(l, 'Aliquota IVA', 'VAT rate'), def: EX.iva, options: [{ value: '22', label: '22%' }, { value: '10', label: '10%' }, { value: '0', label: T(l, 'Nessuna (forfettario o esente)', 'None (flat-rate or exempt)') }], avance: true },
    annoFeld(l),
  ],
  run: (v) => {
    const forf = v.iva === 0;
    const f = fattura({ compenso: v.compenso, rivalsa: !!v.rivalsa, aliquotaIva: v.iva / 100, sostituto: !!v.sostituto, forfettario: forf, anno: annoDe(v) });
    return {
      head: [T(l, 'Ti viene bonificato', 'You are paid'), eur(f.netto, l)],
      rows: [
        [T(l, 'Ritenuta trattenuta dal cliente (20%)', 'Withholding kept by the client (20%)'), eur(f.ritenuta, l)],
        [T(l, 'Totale fattura', 'Invoice total'), eur(f.totale, l)],
        [T(l, 'Imponibile (compenso + rivalsa)', 'Taxable amount (fee + surcharge)'), eur(f.imponibile, l)],
        [T(l, 'IVA', 'VAT'), eur(f.iva, l)],
      ],
      alert: forf ? T(l, 'In forfettario nessuna ritenuta: scrivi in fattura che il reddito è soggetto a imposta sostitutiva.', 'Flat-rate scheme: no withholding; state on the invoice that the income is subject to the substitute tax.') : !v.sostituto ? T(l, 'Cliente privato: nessuna ritenuta, incassi tutto.', 'Private client: no withholding, you receive the full amount.') : undefined,
      note: T(l, 'Il bonifico può superare il compenso: comprende rivalsa e IVA, meno la ritenuta. La ritenuta non è persa: la scali dalle tue tasse dell’anno.', 'The payment can exceed the fee: it includes the surcharge and VAT, minus the withholding. The withholding is not lost: you deduct it from your tax for the year.'),
      sources: T(l, 'D.P.R. 600/1973 art. 25; dal 2027 TU versamenti (D.Lgs. 33/2025) art. 38; L. 662/1996 art. 1 c. 212 (rivalsa 4%).', 'Decree 600/1973 art. 25; from 2027 Legislative Decree 33/2025 art. 38; Law 662/1996 art. 1(212) (4% surcharge).'),
    };
  },
});
