import { occasionale, J } from '../engine';
const S = J(2026).gs.sogliaOccasionale;
import { T, eur, EX, siNo, type L, pagina } from './_kit';
import type { MiniSpec } from '../mini-types';
/** Ricevuta per prestazione occasionale : ritenuta, INPS au-delà de 5 000 €, bollo. */
export default (l: L): MiniSpec => ({
  title: T(l, 'Calcola il netto della ricevuta occasionale', 'Work out the net of your occasional-work receipt'),
  cta: T(l, 'Vedi tutti i tuoi adempimenti', 'See all your obligations'),
  ensuite: { texte: T(l, `Rilascia al committente la ricevuta con il compenso lordo, la ritenuta e, sopra ${eur(J(2026).bollo.soglia, l)}, la marca da bollo.`, `Give the client a receipt showing the gross fee, the withholding and, above ${eur(J(2026).bollo.soglia, l)}, the revenue stamp.`) },
  exemple: (v) => T(l, `Esempio: ricevuta da ${eur(v.ricevuta, l)}, già ${eur(v.prima, l)} incassati quest’anno`, `Example: a ${eur(v.ricevuta, l)} receipt, ${eur(v.prima, l)} already received this year`),
  inputs: [
    { id: 'ricevuta', label: T(l, 'Compenso lordo di questa ricevuta', 'Gross fee on this receipt'), def: EX.occasionaleCompenso, unit: '€', max: 1000000 },
    { id: 'prima', label: T(l, 'Compensi occasionali già incassati quest’anno', 'Occasional fees already received this year'), def: EX.occasionaleCumulo, unit: '€', max: 1000000 },
    { id: 'sostituto', label: T(l, 'Il committente è un’impresa, un professionista o un ente?', 'Is the client a business, a professional or a public body?'), def: 1, options: siNo(l) },
    { id: 'altra', label: T(l, 'Sei pensionato o hai già un’altra previdenza obbligatoria?', 'Are you retired or already in another compulsory scheme?'), def: 0, options: siNo(l), avance: true, decisif: true },
  ],
  run: (v) => {
    const o = occasionale({ compenso: v.ricevuta, cumuloPrima: v.prima, sostituto: !!v.sostituto, altraCopertura: !!v.altra, anno: 2026 });
    return {
      head: [T(l, 'Ti resta in tasca', 'You keep'), eur(o.netto, l)],
      rows: [
        [T(l, 'Ritenuta d’acconto (20%)', 'Withholding (20%)'), eur(o.ritenuta, l)],
        [T(l, 'Contributi INPS a tuo carico (un terzo)', 'INPS contributions you pay (one third)'), eur(o.quotaLavoratore, l)],
        ...(o.bollo ? [[T(l, `Marca da bollo da ${eur(o.bollo, l)}: di solito la paga il committente`, `${eur(o.bollo, l)} revenue stamp: usually paid by the client`), T(l, `se la paghi tu, ti restano ${eur(o.netto - o.bollo, l)}`, `if you pay it, you keep ${eur(o.netto - o.bollo, l)}`)] as [string, string]] : []),
      ],
      note: o.ritenuta ? T(l, 'La ritenuta non è persa: è un anticipo della tua IRPEF, la scali nella dichiarazione dei redditi.', 'The withholding is not lost: it is an advance on your IRPEF, deducted in your tax return.') : undefined,
      go: [T(l, 'Devo iscrivermi alla Gestione separata? →', 'Do I have to join the separate scheme? →'), pagina(l, 'iscrizione-gestione-separata', 'inps-separate-scheme-registration')],
      alert: o.iscrizione ? T(l, `Con questa ricevuta superi ${eur(S, l)} nell’anno: serve l’iscrizione alla Gestione separata.`, `With this receipt you go over ${eur(S, l)} for the year: you must join the INPS separate scheme.`) : undefined,
      details: [[T(l, `Parte oltre ${eur(S, l)} soggetta a INPS`, `Part above ${eur(S, l)} subject to INPS`), eur(o.quotaSoggetta, l)], [T(l, 'Contributi a carico del committente (2/3)', 'Contributions paid by the client (2/3)'), eur(o.quotaCommittente, l)], [T(l, 'Bollo', 'Stamp'), T(l, 'Di solito addebitato al committente, ma conta l’accordo tra voi: per il Fisco ne rispondete entrambi', 'Usually charged to the client, but what you agree counts: both of you are liable to the tax office')]],
      sources: T(l, 'D.P.R. 600/1973 art. 25; DL 269/2003 art. 44; circolare INPS 8/2026; D.P.R. 642/1972.', 'Decree 600/1973 art. 25; Decree-Law 269/2003 art. 44; INPS circular 8/2026; Decree 642/1972.'),
    };
  },
});
