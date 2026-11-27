import { defineGuide } from '../lib/guide-types';
import type { Helpers } from '../lib/guide-types';

const d = (H: Helpers) => {
  const f = H.M.J(2026).forfettario, f7 = H.M.J(2027).forfettario, gs = H.M.J(2026).gs;
  return { f, f7, gs };
};

export default defineGuide({
  id: 'partita-iva-e-lavoro-dipendente',
  group: 'apertura',
  order: 4,
  mini: 'dipendente',
  tool: 'mini',
  related: ['partita-iva', 'aprire-partita-iva', 'gestione-separata-inps'],
  sources: ['l190', 'l207', 'tuRedditi', 'circInps8'],
  it: {
    slug: 'partita-iva-e-lavoro-dipendente',
    nav: 'Partita IVA e dipendente',
    card: 'Se puoi aprirla con uno stipendio e se il forfettario resta possibile.',
    title: 'Partita IVA e lavoro dipendente 2026: si può e a che prezzo',
    description: 'Partita IVA e lavoro dipendente nel 2026: quando puoi aprirla, soglia dello stipendio per il forfettario, divieto verso l’ex datore e caso del pubblico.',
    h1: 'Partita IVA e lavoro dipendente: puoi averle insieme?',
    intro: 'Partita IVA e lavoro dipendente si possono avere insieme, con alcuni limiti: indica lo stipendio dell’anno scorso e il tuo rapporto con il datore e il calcolatore ti dice se puoi aprire la partita IVA e se il forfettario resta accessibile.',
    resume: (H) => {
      const { f, f7, gs } = d(H);
      return `<p>Un dipendente del settore privato può aprire la partita IVA e lavorare in proprio accanto allo stipendio, purché il contratto non lo vieti e l’attività non faccia concorrenza al datore di lavoro. Il nodo è il regime fiscale. Il forfettario è escluso per chi, nell’anno prima, ha avuto redditi da lavoro dipendente sopra una soglia, salvo che il rapporto sia cessato: per il 2025 e il 2026 la soglia è di ${H.eur(f.sogliaDipendente)} (legge 207/2024, art. 1 c. 12); il testo unico in vigore dal 2027 la riporta a ${H.eur(f7.sogliaDipendente)}, salvo una nuova proroga. È escluso anche chi lavora soprattutto per il datore attuale o per quello dei due anni precedenti. Il dipendente pubblico a tempo pieno, di regola, non può aprire la partita IVA senza l’autorizzazione della sua amministrazione. Sul reddito della partita IVA, il dipendente già iscritto all’INPS versa alla Gestione separata il ${H.pct(gs.aliquotaAltraCopertura, 0)}.</p>`;
    },
    body: (H) => {
      const { f, f7, gs } = d(H);
      return `<h2>Partita IVA e lavoro dipendente: le cause di esclusione dal forfettario</h2>
<p>La ${H.src('l190', 'legge 190/2014, art. 1 c. 57')}, elenca chi non può usare il forfettario. Due cause riguardano chi ha uno stipendio. La prima: redditi da lavoro dipendente o assimilati sopra la soglia nell’anno precedente, a meno che il rapporto di lavoro sia cessato. La seconda: attività svolta prevalentemente nei confronti del datore di lavoro attuale o di quelli dei due anni precedenti, o di soggetti a loro riconducibili. Dal 2027 le stesse regole sono nell’art. 233 del ${H.src('tuRedditi', 'testo unico delle imposte sui redditi')}.</p>
<h2>La soglia dello stipendio, anno per anno</h2>
${H.table(['Anno in cui usi il forfettario', 'Stipendio massimo dell’anno prima', 'Fonte'], [
  ['2025 e 2026', H.eur(f.sogliaDipendente), 'Legge 207/2024, art. 1 c. 12'],
  ['2027', H.eur(f7.sogliaDipendente), 'Testo unico imposte sui redditi, art. 233'],
], undefined, ['l', 'r', 'l'])}
<p>La soglia più alta è stata prevista dalla ${H.src('l207', 'legge 207/2024')} solo per il 2025 e il 2026. Se nel 2026 hai uno stipendio tra le due cifre e vuoi il forfettario nel 2027, controlla la legge di bilancio 2027 quando sarà approvata: oggi la regola scritta è ${H.eur(f7.sogliaDipendente)}.</p>
<h2>Il dipendente pubblico</h2>
<p>Il dipendente pubblico a tempo pieno ha un regime di incompatibilità più severo: l’esercizio di attività professionali o commerciali è in genere vietato, e gli incarichi esterni richiedono l’autorizzazione dell’amministrazione. Il part-time fino alla metà dell’orario apre più possibilità. Le regole dipendono dal contratto e dall’ente: chiedile all’ufficio del personale prima di aprire.</p>
<h2>I contributi sul reddito autonomo</h2>
<p>Il dipendente è già iscritto all’INPS per lo stipendio. Sul reddito della partita IVA, se è un professionista senza cassa, versa alla ${H.a('gestione-separata-inps', 'Gestione separata')} con l’aliquota ridotta del ${H.pct(gs.aliquotaAltraCopertura, 0)} invece del ${H.pct(gs.aliquotaSenzaCassa, 2)} (${H.src('circInps8', 'circolare INPS 8/2026')}). Se l’attività è artigiana o commerciale, valgono le regole della gestione relativa, compresa la verifica di quale sia l’attività prevalente.</p>
<h2>In dichiarazione</h2>
<p>Stipendio e reddito della partita IVA finiscono nella stessa dichiarazione, il modello Redditi PF. In regime ordinario i due redditi si sommano e l’IRPEF sale di scaglione; nel forfettario il reddito della partita IVA è tassato a parte con l’imposta sostitutiva. Il datore di lavoro non conguaglia nulla per la partita IVA: imposte e contributi della parte autonoma li versi tu con l’F24.</p>
<p>Prima di aprire, verifica anche il contratto di lavoro: molti contratti collettivi richiedono di comunicare al datore un’attività esterna o ne vietano alcune. Il passo successivo è in ${H.a('aprire-partita-iva', 'aprire la partita IVA')}.</p>`;
    },
    faqs: (H) => {
      const { gs } = d(H);
      return [
        { q: 'Devo dire al mio datore di lavoro che apro la partita IVA?', a: 'La legge fiscale non lo richiede, ma molti contratti collettivi e regolamenti aziendali sì, e l’obbligo di fedeltà vieta comunque attività in concorrenza con il datore. Leggi il contratto prima di aprire: una violazione è un problema di lavoro, non fiscale, ma può costarti il posto.' },
        { q: 'Se mi licenzio a metà anno posso entrare nel forfettario?', a: 'La causa di esclusione legata allo stipendio non si applica se il rapporto di lavoro è cessato. Resta però il divieto di lavorare soprattutto per l’ex datore o per chi gli è collegato nei due anni successivi: se il tuo primo cliente è l’azienda che hai lasciato, il forfettario non è possibile.' },
        { q: 'Da dipendente pago la Gestione separata piena sulla partita IVA?', a: `No. Chi è già iscritto a un’altra previdenza obbligatoria, come i dipendenti, versa alla Gestione separata il ${H.pct(gs.aliquotaAltraCopertura, 0)} del reddito della partita IVA invece del ${H.pct(gs.aliquotaSenzaCassa, 2)}. In compenso quei contributi valgono meno per la pensione di quanto varrebbero con l’aliquota piena.` },
        { q: 'Un insegnante di ruolo può aprire la partita IVA per lezioni private?', a: 'Il personale docente ha regole proprie: le lezioni private sono in genere ammesse con comunicazione al dirigente e con limiti verso gli studenti della propria scuola, mentre altre attività richiedono autorizzazione. Verifica con la tua scuola prima di aprire, perché le regole cambiano con il contratto.' },
      ];
    },
  },
  en: {
    slug: 'vat-number-and-employment',
    nav: 'VAT number and a job',
    card: 'Whether you can open one alongside a salary, and keep the flat-rate scheme.',
    title: 'Partita IVA and employment 2026: can you have both?',
    description: 'Italian VAT number alongside a job in 2026: when you may open one, the salary threshold for the flat-rate scheme, the former-employer ban and public employees.',
    h1: 'VAT number and employment: can you have both? (partita IVA and employment)',
    intro: 'Partita IVA and employment can go together, within limits: give last year’s salary and your relationship with your employer and the calculator tells you whether you can open a VAT number and whether the flat-rate scheme stays open.',
    resume: (H) => {
      const { f, f7, gs } = d(H);
      return `<p>A private-sector employee in Italy may open a VAT number and work on their own account alongside their salary, provided the contract does not forbid it and the work does not compete with the employer. The sticking point is the tax regime. The flat-rate scheme (forfettario) is closed to anyone whose employment income last year exceeded a threshold, unless the job has ended: for 2025 and 2026 the threshold is ${H.eur(f.sogliaDipendente)} (Law 207/2024, art. 1(12)); the consolidated code in force from 2027 brings it back to ${H.eur(f7.sogliaDipendente)}, unless it is extended again. Also excluded is anyone working mainly for their current employer or one from the previous two years. A full-time public employee generally cannot open a VAT number without their administration’s authorisation. On self-employed income, an employee already enrolled with INPS pays the separate scheme ${H.pct(gs.aliquotaAltraCopertura, 0)}.</p>`;
    },
    body: (H) => {
      const { f, f7, gs } = d(H);
      return `<h2>Partita IVA and employment: exclusions from the flat-rate scheme</h2>
<p>${H.src('l190', 'Law 190/2014, art. 1(57)')} lists who cannot use the flat-rate scheme. Two exclusions concern people with a salary. First: employment or similar income above the threshold in the previous year, unless the job has ended. Second: work done mainly for the current employer or those of the previous two years, or parties connected with them. From 2027 the same rules are in art. 233 of the ${H.src('tuRedditi', 'consolidated income tax code')}.</p>
<h2>The salary threshold, year by year</h2>
${H.table(['Year you use the flat-rate scheme', 'Maximum salary the year before', 'Source'], [
  ['2025 and 2026', H.eur(f.sogliaDipendente), 'Law 207/2024, art. 1(12)'],
  ['2027', H.eur(f7.sogliaDipendente), 'Consolidated income tax code, art. 233'],
], undefined, ['l', 'r', 'l'])}
<p>The higher threshold was set by ${H.src('l207', 'Law 207/2024')} for 2025 and 2026 only. If your 2026 salary falls between the two figures and you want the flat-rate scheme in 2027, check the 2027 budget law once it is passed: as written today, the rule is ${H.eur(f7.sogliaDipendente)}.</p>
<h2>Public employees</h2>
<p>Full-time public employees face stricter incompatibility rules: professional or commercial activity is generally forbidden, and outside assignments need the administration’s authorisation. Part-time work up to half the hours opens more options. The rules depend on the contract and the body: ask your personnel office before opening.</p>
<h2>Contributions on self-employed income</h2>
<p>An employee is already enrolled with INPS for their salary. On VAT-number income, a professional with no fund pays the ${H.a('gestione-separata-inps', 'separate scheme')} at the reduced ${H.pct(gs.aliquotaAltraCopertura, 0)} rate instead of ${H.pct(gs.aliquotaSenzaCassa, 2)} (${H.src('circInps8', 'INPS circular 8/2026')}). For craft or trading work, the rules of that scheme apply, including the test of which activity is the main one.</p>
<h2>In the tax return</h2>
<p>Salary and VAT-number income go on the same return, the Redditi PF form. Under the ordinary regime the two incomes are added up and IRPEF moves up a band; under the flat-rate scheme VAT-number income is taxed separately with the substitute tax. The employer adjusts nothing for the VAT number: you pay the taxes and contributions on the self-employed part yourself by F24.</p>
<p>Before opening, check your employment contract too: many collective agreements require you to tell the employer about outside work or forbid some kinds. The next step is in ${H.a('aprire-partita-iva', 'opening a VAT number')}.</p>`;
    },
    faqs: (H) => {
      const { gs } = d(H);
      return [
        { q: 'Must I tell my employer I am opening a VAT number?', a: 'Tax law does not require it, but many collective agreements and company rules do, and the duty of loyalty forbids competing with your employer anyway. Read your contract before opening: a breach is an employment problem, not a tax one, but it can cost you your job.' },
        { q: 'If I resign mid-year, can I join the flat-rate scheme?', a: 'The salary exclusion does not apply once the job has ended. The ban on working mainly for your former employer, or anyone connected with them, still applies for the following two years: if your first client is the company you left, the flat-rate scheme is not available.' },
        { q: 'As an employee, do I pay the full separate scheme rate on VAT-number income?', a: `No. Anyone already in another compulsory scheme, as employees are, pays the separate scheme ${H.pct(gs.aliquotaAltraCopertura, 0)} of VAT-number income instead of ${H.pct(gs.aliquotaSenzaCassa, 2)}. In return those contributions build less pension than they would at the full rate, since the pension is worked out on what you pay in.` },
        { q: 'Can a permanent state-school teacher open a VAT number for private lessons?', a: 'Teaching staff have their own rules: private lessons are generally allowed after notifying the head teacher and with limits on teaching pupils of your own school, while other activities need authorisation. Check with your school before opening, as the rules vary with the contract.' },
      ];
    },
  },
});
