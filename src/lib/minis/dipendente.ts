import { accessoForfettario } from '../engine';
import { T, eur, siNo, annoDe, type L, pagina } from './_kit';
import type { MiniSpec } from '../mini-types';
/** Partita IVA e lavoro dipendente : compatibilité et accès au forfettario (statut seulement). */
export default (l: L): MiniSpec => ({
  title: T(l, 'Posso aprire la partita IVA se sono dipendente?', 'Can I open a VAT number while employed?'),
  cta: T(l, 'Vedi tutti i tuoi adempimenti', 'See all your obligations'),
  ensuite: { texte: T(l, 'Apri la partita IVA entro 30 giorni dall’inizio dell’attività, con il modello AA9/12.', 'Open the VAT number within 30 days of starting, with form AA9/12.'), lien: [T(l, 'Entro quando aprire la partita IVA →', 'Deadline to open your VAT number →'), pagina(l, 'aprire-partita-iva', 'open-vat-number')] },
  exemple: (v) => T(l, `Esempio: stipendio di ${eur(v.stipendio, l)} nel ${v.anno - 1}, forfettario nel ${v.anno}`, `Example: salary of ${eur(v.stipendio, l)} in ${v.anno - 1}, flat-rate scheme in ${v.anno}`),
  inputs: [
    { id: 'stipendio', label: T(l, 'Stipendio lordo dell’anno prima (reddito da lavoro dipendente)', 'Gross salary the year before (employment income)'), def: 32000, unit: '€', max: 10000000 },
    { id: 'cessato', label: T(l, 'Il rapporto di lavoro è già finito?', 'Has the job already ended?'), def: 0, options: siNo(l) },
    { id: 'exdatore', label: T(l, 'Lavoreresti soprattutto per il datore attuale o di questi due anni?', 'Would you mainly work for your current or recent employer?'), def: 0, options: siNo(l) },
    { id: 'pubblico', label: T(l, 'Sei dipendente pubblico a tempo pieno?', 'Are you a full-time public employee?'), def: 0, options: siNo(l), avance: true, decisif: true },
    { id: 'anno', label: T(l, 'In che anno vuoi usare il forfettario?', 'In which year do you want the flat-rate scheme?'), def: 2027, options: [{ value: '2026', label: '2026' }, { value: '2027', label: '2027' }] },
  ],
  run: (v) => {
    const a = accessoForfettario({ ricavi: 0, dipendente: v.stipendio, rapportoCessato: !!v.cessato, clienteExDatore: !!v.exdatore, anno: annoDe(v) });
    if (v.pubblico) return { verdict: true, reponse: T(l, 'Di regola no', 'As a rule, no'), head: [T(l, 'Perché', 'Why'), T(l, 'Il dipendente pubblico a tempo pieno ha bisogno dell’autorizzazione della sua amministrazione', 'A full-time public employee needs their employer’s authorisation')], rows: [], ensuite: { texte: T(l, 'Prima di aprire, chiedi l’autorizzazione alla tua amministrazione.', 'Before opening one, ask your employer for authorisation.') } };
    return {
      verdict: true,
      reponse: a.ammesso ? T(l, 'Sì, anche in forfettario', 'Yes, including the flat-rate scheme') : T(l, 'Sì, ma in regime ordinario', 'Yes, but under the ordinary regime'),
      head: [T(l, `Stipendio massimo per il forfettario nel ${annoDe(v)}`, `Maximum salary for the flat-rate scheme in ${annoDe(v)}`), eur(a.sogliaDipendente, l)],
      rows: [],
      alert: a.cause.includes('exDatore') ? T(l, 'Lavorare soprattutto per il datore attuale o recente esclude il forfettario.', 'Working mainly for your current or recent employer rules out the flat-rate scheme.') : a.cause.includes('dipendente') ? T(l, 'Stipendio oltre la soglia con il lavoro ancora in corso: niente forfettario.', 'Salary above the threshold with the job still running: no flat-rate scheme.') : undefined,
      sources: T(l, 'L. 190/2014 art. 1 c. 57; L. 207/2024 art. 1 c. 12 (2025 e 2026); TU imposte sui redditi art. 233 (dal 2027).', 'Law 190/2014 art. 1(57); Law 207/2024 art. 1(12) (2025 and 2026); consolidated income tax code art. 233 (from 2027).'),
    };
  },
});
