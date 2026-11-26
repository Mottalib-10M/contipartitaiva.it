import { occasionale, J } from '../engine';
const S = J(2026).gs.sogliaOccasionale;
import { T, eur, EX, siNo, type L } from './_kit';
import type { MiniSpec } from '../mini-types';
/** Ricevuta per prestazione occasionale : ritenuta, INPS au-delà de 5 000 €, bollo. */
export default (l: L): MiniSpec => ({
  title: T(l, 'Calcola il netto della ricevuta occasionale', 'Work out the net of your occasional-work receipt'),
  cta: T(l, 'Vedi tutti i tuoi adempimenti', 'See all your obligations'),
  exemple: (v) => T(l, `Esempio: ricevuta da ${eur(v.compenso, l)}, già ${eur(v.prima, l)} incassati quest’anno`, `Example: a ${eur(v.compenso, l)} receipt, ${eur(v.prima, l)} already received this year`),
  inputs: [
    { id: 'compenso', label: T(l, 'Compenso lordo di questa ricevuta', 'Gross fee on this receipt'), def: EX.occasionaleCompenso, unit: '€', max: 1000000 },
    { id: 'prima', label: T(l, 'Compensi occasionali già incassati quest’anno', 'Occasional fees already received this year'), def: EX.occasionaleCumulo, unit: '€', max: 1000000 },
    { id: 'sostituto', label: T(l, 'Il committente è un’impresa, un professionista o un ente?', 'Is the client a business, a professional or a public body?'), def: 1, options: siNo(l) },
    { id: 'altra', label: T(l, 'Sei pensionato o hai già un’altra previdenza obbligatoria?', 'Are you retired or already in another compulsory scheme?'), def: 0, options: siNo(l), avance: true },
  ],
  run: (v) => {
    const o = occasionale({ compenso: v.compenso, cumuloPrima: v.prima, sostituto: !!v.sostituto, altraCopertura: !!v.altra, anno: 2026 });
    return {
      head: [T(l, 'Ti resta in tasca', 'You keep'), eur(o.netto, l)],
      rows: [
        [T(l, 'Ritenuta d’acconto (20%)', 'Withholding (20%)'), eur(o.ritenuta, l)],
        [T(l, 'Contributi INPS a tuo carico (1/3)', 'INPS contributions you pay (1/3)'), eur(o.quotaLavoratore, l)],
        [T(l, 'Marca da bollo sulla ricevuta', 'Revenue stamp on the receipt'), eur(o.bollo, l)],
      ],
      alert: o.iscrizione ? T(l, `Hai superato ${eur(S, l)}: serve l’iscrizione alla Gestione separata.`, `You are over ${eur(S, l)}: you must join the INPS separate scheme.`) : undefined,
      details: [[T(l, `Parte oltre ${eur(S, l)} soggetta a INPS`, `Part above ${eur(S, l)} subject to INPS`), eur(o.quotaSoggetta, l)], [T(l, 'Contributi a carico del committente (2/3)', 'Contributions paid by the client (2/3)'), eur(o.quotaCommittente, l)], [T(l, 'Bollo', 'Stamp'), T(l, 'Di solito a carico di chi riceve, salvo accordo diverso', 'Usually charged to the recipient unless agreed otherwise')]],
      sources: T(l, 'D.P.R. 600/1973 art. 25; DL 269/2003 art. 44; circolare INPS 8/2026; D.P.R. 642/1972.', 'Decree 600/1973 art. 25; Decree-Law 269/2003 art. 44; INPS circular 8/2026; Decree 642/1972.'),
    };
  },
});
