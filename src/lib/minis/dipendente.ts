import { accessoForfettario } from '../engine';
import { T, eur, EX, siNo, annoFeld, annoDe, type L } from './_kit';
import type { MiniSpec } from '../mini-types';
/** Partita IVA e lavoro dipendente : compatibilité et accès au forfettario (statut seulement). */
export default (l: L): MiniSpec => ({
  title: T(l, 'Posso aprire la partita IVA se sono dipendente?', 'Can I open a VAT number while employed?'),
  cta: T(l, 'Vedi tutti i tuoi adempimenti', 'See all your obligations'),
  exemple: (v) => T(l, `Esempio: stipendio di ${eur(v.stipendio, l)} l’anno scorso`, `Example: last year’s salary of ${eur(v.stipendio, l)}`),
  inputs: [
    { id: 'stipendio', label: T(l, 'Redditi da lavoro dipendente dell’anno scorso', 'Employment income last year'), def: 32000, unit: '€', max: 10000000 },
    { id: 'cessato', label: T(l, 'Il rapporto di lavoro è già finito?', 'Has the job already ended?'), def: 0, options: siNo(l) },
    { id: 'exdatore', label: T(l, 'Lavoreresti soprattutto per il datore attuale o di questi due anni?', 'Would you mainly work for your current or recent employer?'), def: 0, options: siNo(l) },
    { id: 'pubblico', label: T(l, 'Sei dipendente pubblico a tempo pieno?', 'Are you a full-time public employee?'), def: 0, options: siNo(l), avance: true },
    annoFeld(l, true, 2027),
  ],
  run: (v) => {
    const a = accessoForfettario({ ricavi: 0, dipendente: v.stipendio, rapportoCessato: !!v.cessato, clienteExDatore: !!v.exdatore, anno: annoDe(v) });
    if (v.pubblico) return { verdict: true, head: [T(l, 'Partita IVA', 'VAT number'), T(l, 'Di regola no', 'As a rule, no')], rows: [[T(l, 'Perché', 'Why'), T(l, 'Il dipendente pubblico a tempo pieno ha bisogno dell’autorizzazione della sua amministrazione', 'A full-time public employee needs their employer’s authorisation')]] };
    return {
      verdict: true,
      head: [T(l, 'Partita IVA', 'VAT number'), T(l, 'Sì, puoi aprirla', 'Yes, you can open one')],
      rows: [[T(l, 'Regime forfettario', 'Flat-rate scheme'), a.ammesso ? T(l, 'Accessibile', 'Available') : T(l, 'Escluso: regime ordinario', 'Excluded: ordinary regime')], [T(l, 'Soglia dello stipendio', 'Salary threshold'), eur(a.sogliaDipendente, l)]],
      alert: a.cause.includes('exDatore') ? T(l, 'Lavorare soprattutto per il datore attuale o recente esclude il forfettario.', 'Working mainly for your current or recent employer rules out the flat-rate scheme.') : a.cause.includes('dipendente') ? T(l, 'Stipendio oltre la soglia con il lavoro ancora in corso: niente forfettario.', 'Salary above the threshold with the job still running: no flat-rate scheme.') : undefined,
      sources: T(l, 'L. 190/2014 art. 1 c. 57; TU imposte sui redditi art. 233 c. 1 lett. e-f.', 'Law 190/2014 art. 1(57); consolidated income tax code art. 233(1)(e)-(f).'),
    };
  },
});
