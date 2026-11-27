import { defineGuide } from '../lib/guide-types';
import type { Helpers } from '../lib/guide-types';

const d = (H: Helpers) => {
  const g = H.M.gruppoAteco('62.01');
  return { g: g?.gruppo, f: H.M.J(2026).forfettario, C: H.P.coefficienti };
};

export default defineGuide({
  id: 'codice-ateco',
  group: 'apertura',
  order: 3,
  mini: 'ateco',
  tool: 'mini',
  related: ['partita-iva', 'aprire-partita-iva', 'costi-partita-iva'],
  sources: ['istatAteco', 'tuRedditi', 'l190'],
  it: {
    slug: 'codice-ateco',
    nav: 'Codice ATECO',
    card: 'Come leggere il codice, la sezione e il coefficiente del forfettario.',
    title: 'Codice ATECO 2026: come leggerlo e quale coefficiente',
    description: 'Codice ATECO 2026: com’è fatto, sezione e divisione, la classificazione ATECO 2025 in vigore e il coefficiente di redditività del forfettario per gruppo.',
    h1: 'Codice ATECO: cosa dice il tuo e quale coefficiente hai',
    intro: 'Scrivi le prime quattro cifre del codice: il calcolatore ti dice la sezione e, per il forfettario, il gruppo e il coefficiente di redditività.',
    resume: (H) => {
      const { g, f } = d(H);
      return `<p>Il codice ATECO è la sigla con cui l’ISTAT classifica le attività economiche, e ogni partita IVA ne ha almeno uno, scelto all’apertura. È composto da coppie di cifre che vanno dal generale al particolare: le prime due indicano la divisione, che appartiene a una sezione identificata da una lettera; le cifre successive indicano gruppo, classe, categoria e sottocategoria. Dal 1° aprile 2025 è in vigore la nuova classificazione ATECO 2025, che ha cambiato diversi codici. Per il regime forfettario, però, i coefficienti di redditività sono ancora fissati per gruppi di codici ATECO 2007: il reddito si ottiene moltiplicando i ricavi per il coefficiente del gruppo. Un’attività di produzione di software (62.01) non è nel gruppo delle attività professionali: rientra tra le «${g ? g.it.toLowerCase() : ''}», con un coefficiente del ${g ? H.pct(g.coeff, 0) : '—'}: su ${H.eur(f.sogliaRicavi)} di ricavi si tasserebbe un reddito di ${g ? H.eur(f.sogliaRicavi * g.coeff) : '—'}, prima dei contributi.</p>`;
    },
    body: (H) => {
      const { C } = d(H);
      return `<h2>Com’è fatto il codice</h2>
<p>Prendiamo 62.01. «62» è la divisione (produzione di software, consulenza informatica e attività connesse), che sta nella sezione J, servizi di informazione e comunicazione. «62.0» è il gruppo, «62.01» la classe. Le ultime cifre, quando ci sono, dettagliano la sottocategoria. La classificazione è pubblicata dall’${H.src('istatAteco', 'ISTAT')}: nell’aggiornamento ATECO 2025 alcune attività hanno cambiato numero, e l’Agenzia delle Entrate ha aggiornato d’ufficio i codici in archivio.</p>
<h2>I coefficienti del forfettario</h2>
${H.table(['Gruppo', 'Attività', 'Codici ATECO 2007', 'Coefficiente'], C.map((c) => [String(c.gruppo), c.it, c.codici, H.pct(c.coeff, 0)]), 'Allegato 4 della legge 190/2014; allegato D del testo unico dal 2027', ['l', 'l', 'l', 'r'])}
<p>La tabella viene dall’${H.src('l190', 'allegato 4 della legge 190/2014')}; dal 2027 la stessa tabella è l’allegato D del ${H.src('tuRedditi', 'testo unico delle imposte sui redditi')}, art. 235. Entrambi i testi fanno riferimento ai codici ATECO 2007: se il tuo codice è cambiato con l’ATECO 2025, il gruppo si trova sul codice 2007 corrispondente.</p>
<h2>Il caso del commercio</h2>
<p>Le divisioni 46 e 47 (commercio all’ingrosso e al dettaglio) sono divise tra più gruppi: alcuni codici del commercio al dettaglio, per esempio quelli ambulanti, hanno un coefficiente diverso dagli altri. Per questo, con quei codici, il calcolatore chiede anche le cifre dopo il punto. Se il risultato è ambiguo, controlla la tabella completa sulla fonte.</p>
<h2>Più attività, più codici</h2>
<p>Se svolgi attività diverse, indichi un codice principale e codici secondari. Nel forfettario ciascuna attività ha il suo coefficiente e i ricavi vanno tenuti distinti, mentre la soglia di accesso si verifica sulla somma. Cambiare o aggiungere un codice si fa con il modello di variazione entro ${H.M.J(2026).termini.inizioAttivita} giorni, come spiegato in ${H.a('aprire-partita-iva', 'aprire la partita IVA')}.</p>
<h2>Perché il codice conta anche fuori dal forfettario</h2>
<p>Il codice ATECO decide se sei soggetto agli indici sintetici di affidabilità e con quale modello, può determinare l’iscrizione al Registro delle imprese e la gestione INPS, e serve per statistiche, bandi e agevolazioni. Sceglierlo bene all’apertura evita correzioni successive. Per sapere quale previdenza segue al tuo codice, vedi ${H.a('partita-iva', 'quale partita IVA aprire')}.</p>`;
    },
    faqs: (H) => {
      const { f } = d(H);
      return [
        { q: 'Con l’ATECO 2025 sono cambiati i coefficienti del forfettario?', a: 'No. I coefficienti restano quelli della tabella di legge, che rimanda ai codici ATECO 2007. Se il tuo codice è stato rinumerato con l’ATECO 2025, il coefficiente si legge sul vecchio codice corrispondente. Dal 2027 la tabella passa nel testo unico senza cambiare i valori.' },
        { q: 'Dove trovo il codice ATECO della mia partita IVA?', a: 'Nel certificato di attribuzione della partita IVA, nel cassetto fiscale dell’area riservata dell’Agenzia delle Entrate o, per le imprese, nella visura camerale. Se dopo l’aggiornamento ATECO 2025 il codice risulta diverso, è perché l’Agenzia lo ha convertito d’ufficio senza che tu dovessi fare nulla.' },
        { q: 'Posso scegliere il codice ATECO con il coefficiente più basso?', a: 'No: il codice deve descrivere l’attività che svolgi davvero. Un codice scelto solo per pagare meno è un errore che l’Agenzia può contestare, con recupero dell’imposta e sanzioni. Se l’attività cambia, si aggiorna il codice con il modello di variazione.' },
        { q: `Il coefficiente del forfettario vale anche sopra ${H.eur(f.sogliaRicavi)} di ricavi?`, a: `Il coefficiente vale finché resti nel forfettario. Se nell’anno superi ${H.eur(f.sogliaRicavi)}, dall’anno dopo passi all’ordinario; se superi ${H.eur(f.sogliaUscita)}, esci subito dal regime e da quel momento il reddito si calcola sui costi effettivi, con IVA e ritenuta sulle fatture successive.` },
      ];
    },
  },
  en: {
    slug: 'ateco-code',
    nav: 'ATECO code',
    card: 'How to read the code, its section and its flat-rate coefficient.',
    title: 'Codice ATECO 2026: how to read it and your coefficient',
    description: 'Italian ATECO code 2026: how it is built, section and division, the ATECO 2025 classification in force and the flat-rate profitability coefficient by group.',
    h1: 'ATECO code: what yours says and which coefficient applies',
    intro: 'Your codice ATECO describes your activity and sets your flat-rate coefficient: type the first four digits of the code and the calculator gives the section and, for the flat-rate scheme, the group and profitability coefficient.',
    resume: (H) => {
      const { g, f } = d(H);
      return `<p>The ATECO code is the label ISTAT, Italy’s statistics office, uses to classify economic activities, and every VAT number has at least one, chosen at opening. It is built from pairs of digits running from general to specific: the first two give the division, which belongs to a section identified by a letter; the next digits give the group, class, category and subcategory. Since 1 April 2025 the new ATECO 2025 classification has been in force, and it changed several codes. For the flat-rate scheme, however, profitability coefficients are still set for groups of ATECO 2007 codes: taxable income is revenue multiplied by the group’s coefficient. Software development (62.01) is not in the professional group: it falls under “${g ? g.en.toLowerCase() : ''}”, with a coefficient of ${g ? H.pct(g.coeff, 0) : '—'}: on ${H.eur(f.sogliaRicavi)} of revenue the taxed income would be ${g ? H.eur(f.sogliaRicavi * g.coeff) : '—'}, before contributions.</p>`;
    },
    body: (H) => {
      const { C } = d(H);
      return `<h2>Codice ATECO: how the code is built</h2>
<p>Take 62.01. “62” is the division (computer programming, consultancy and related activities), in section J, information and communication. “62.0” is the group, “62.01” the class. Any further digits detail the subcategory. The classification is published by ${H.src('istatAteco', 'ISTAT')}: in the ATECO 2025 update some activities changed number, and the Revenue Agency updated the codes on file automatically.</p>
<h2>Flat-rate coefficients</h2>
${H.table(['Group', 'Activity', 'ATECO 2007 codes', 'Coefficient'], C.map((c) => [String(c.gruppo), c.en, c.codici, H.pct(c.coeff, 0)]), 'Annex 4 of Law 190/2014; annex D of the consolidated code from 2027', ['l', 'l', 'l', 'r'])}
<p>The table comes from ${H.src('l190', 'annex 4 of Law 190/2014')}; from 2027 the same table becomes annex D of the ${H.src('tuRedditi', 'consolidated income tax code')}, art. 235. Both refer to ATECO 2007 codes: if your code changed under ATECO 2025, the group is found on the matching 2007 code.</p>
<h2>The case of trade</h2>
<p>Divisions 46 and 47 (wholesale and retail trade) are split across several groups: some retail codes, such as street trading, have a different coefficient from the rest. That is why, for those codes, the calculator also asks for the digits after the point. If the result is ambiguous, check the full table at the source.</p>
<h2>Several activities, several codes</h2>
<p>If you carry on different activities you state a main code and secondary ones. Under the flat-rate scheme each activity has its own coefficient and revenue must be kept separate, while the entry threshold is checked on the total. Changing or adding a code is done with the variation form within ${H.M.J(2026).termini.inizioAttivita} days, as explained in ${H.a('aprire-partita-iva', 'opening a VAT number')}.</p>
<h2>Why the code matters beyond the flat-rate scheme</h2>
<p>The ATECO code decides whether you are subject to the reliability indices (ISA) and which form applies, can determine Business Register enrolment and your INPS scheme, and is used for statistics, grants and incentives. Choosing it well at opening saves later corrections. To see which pension scheme follows from your code, read ${H.a('partita-iva', 'which VAT number to open')}.</p>`;
    },
    faqs: (H) => {
      const { f } = d(H);
      return [
        { q: 'Did ATECO 2025 change the flat-rate coefficients?', a: 'No. The coefficients are those of the statutory table, which refers to ATECO 2007 codes. If your code was renumbered under ATECO 2025, read the coefficient on the old matching code. From 2027 the table moves into the consolidated code without changing its values.' },
        { q: 'Where do I find my VAT number’s ATECO code?', a: 'On the VAT number allocation certificate, in the tax drawer (cassetto fiscale) of the Revenue Agency’s reserved area or, for businesses, in the Chamber of Commerce register extract. If the code looks different after the ATECO 2025 update, the Agency converted it automatically.' },
        { q: 'Can I pick the ATECO code with the lowest coefficient?', a: 'No: the code must describe the work you actually do. A code chosen only to pay less is a mistake the Agency can challenge, recovering the tax with penalties. If your activity changes, you update the code with the variation form.' },
        { q: `Does the coefficient still apply above ${H.eur(f.sogliaRicavi)} of revenue?`, a: `The coefficient applies as long as you stay in the flat-rate scheme. If you pass ${H.eur(f.sogliaRicavi)} in a year, you move to the ordinary regime the next year; if you pass ${H.eur(f.sogliaUscita)}, you leave at once and income is then worked out on actual costs.` },
      ];
    },
  },
});
