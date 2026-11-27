import { defineGuide } from '../lib/guide-types';
import type { Helpers } from '../lib/guide-types';

const d = (H: Helpers) => ({ v: H.M.J(2026), c: H.M.calendarioRedditi(2026) });

export default defineGuide({
  id: 'pagare-f24-online',
  group: 'pagamenti',
  order: 3,
  mini: 'f24online',
  tool: 'mini',
  related: ['modello-f24', 'f24-semplificato', 'dichiarazione-iva', 'home'],
  sources: ['tuVersamenti'],
  it: {
    slug: 'pagare-f24-online',
    nav: 'Pagare l’F24 online',
    card: 'Home banking, F24 web o intermediario: quale canale puoi usare.',
    title: 'Pagare F24 online 2026: canali ammessi con la partita IVA',
    description: 'Pagare l’F24 online nel 2026 con partita IVA: quando basta l’home banking, quando servono F24 web o un intermediario per compensare, e il tetto dei crediti.',
    h1: 'Pagare l’F24 online: quale canale puoi usare',
    intro: 'Pagare F24 online non è sempre una scelta libera: indica se hai la partita IVA e se usi un credito in compensazione e il calcolatore ti dice con quale canale devi pagare.',
    resume: (H) => {
      const { v } = d(H);
      return `<p>Chi ha la partita IVA deve pagare tutti i suoi F24 per via telematica: allo sportello di banca o posta, con il modulo di carta, non può. Il canale più semplice è l’home banking della propria banca, che accetta l’F24 ordinario e quello semplificato. Le regole cambiano quando nel modulo usi un credito in compensazione, per esempio un credito IVA o IRPEF dell’anno precedente: dal 1° luglio 2024 un F24 con compensazioni si può presentare solo con i servizi dell’Agenzia delle Entrate, cioè F24 web o F24 online nell’area riservata, oppure tramite un intermediario abilitato come il commercialista. Questo vale anche quando la compensazione porta il saldo dell’F24 a zero. Le compensazioni hanno inoltre un tetto annuo di ${H.eur(v.compensazione.limiteAnnuo)}. Chi non ha la partita IVA può ancora pagare allo sportello, se non compensa nulla.</p>`;
    },
    body: (H) => {
      const { v, c } = d(H);
      return `<h2>Pagare F24 online: i canali a confronto</h2>
${H.table(['Canale', 'Senza compensazioni', 'Con compensazioni'], [
  ['Home banking della banca', 'Sì', 'No'],
  ['F24 web o F24 online dell’Agenzia', 'Sì', 'Sì'],
  ['Intermediario abilitato (Entratel)', 'Sì', 'Sì'],
  ['Sportello di banca o posta, su carta', 'No, con partita IVA', 'No'],
], 'Regole per chi ha la partita IVA', ['l', 'l', 'l'])}
<h2>Da dove vengono queste regole</h2>
<p>L’obbligo di pagamento telematico per i titolari di partita IVA è in vigore da anni; il ${H.src('tuVersamenti', 'testo unico dei versamenti (d.lgs. 33/2025)')}, applicabile dal 1° gennaio 2027, lo riprende all’art. 5. Lo stesso articolo riserva ai servizi dell’Agenzia gli F24 che contengono compensazioni, anche parziali, e quelli a saldo zero. Il limite annuo ai crediti compensabili è all’art. 3.</p>
<h2>Come si paga con i servizi dell’Agenzia</h2>
<p>Serve l’accesso all’area riservata del sito dell’Agenzia con SPID, CIE o CNS. Da lì F24 web permette di compilare il modulo e addebitarlo sul conto corrente indicato; F24 online, con il software dell’Agenzia, permette di preparare il file e inviarlo. In entrambi i casi la ricevuta arriva nell’area riservata dopo qualche giorno. Si può anche prenotare il pagamento con una data futura, utile per non mancare il ${H.date(c.saldo)}.</p>
<h2>Quando compensare conviene</h2>
<p>Se la dichiarazione IVA o il modello Redditi chiudono a credito, puoi usare quel credito per pagare altre imposte o i contributi invece di chiederlo a rimborso, che richiede tempi lunghi. Per i crediti IVA sopra una certa soglia serve prima il visto di conformità sulla dichiarazione; per alcuni crediti, la compensazione è possibile solo dopo l’invio della dichiarazione. Sono condizioni che vanno verificate caso per caso: in caso di dubbio, il commercialista o l’Agenzia.</p>
<h2>Cosa succede se paghi con il canale sbagliato</h2>
<p>Un F24 con compensazioni inviato con l’home banking viene scartato: il debito risulta non pagato e scattano sanzioni e interessi se la scadenza passa. Controlla sempre l’esito nella ricevuta. Un pagamento su carta di chi ha la partita IVA è irregolare; conviene ripeterlo online e chiedere poi il rimborso di quanto versato in eccesso. I versamenti seguono la regola del ${v.termini.versamentoGiorno} del mese, spostata al primo giorno lavorativo: le date sono in ${H.a('modello-f24', 'modello F24')}.</p>`;
    },
    faqs: (H) => {
      const { v } = d(H);
      return [
        { q: 'Con la partita IVA posso pagare l’F24 a saldo zero con l’home banking?', a: 'No. Un F24 a saldo zero, dove i crediti compensano interamente i debiti, si presenta solo con i servizi telematici dell’Agenzia delle Entrate o tramite un intermediario abilitato. La banca non può riceverlo, anche se non c’è nulla da addebitare sul conto.' },
        { q: 'Quanti crediti posso compensare in un anno con l’F24?', a: `Il tetto annuo è ${H.eur(v.compensazione.limiteAnnuo)} per contribuente, sommando i crediti di imposte e contributi usati in compensazione orizzontale. Oltre, il credito eccedente va chiesto a rimborso o portato all’anno successivo. Per alcuni crediti, come quelli IVA più alti, valgono limiti e condizioni aggiuntive.` },
        { q: 'Posso far pagare l’F24 al commercialista con il suo canale?', a: 'Sì: l’intermediario abilitato usa Entratel e può inviare F24 con o senza compensazioni, addebitandoli sul tuo conto con la tua delega. È la soluzione più comune per chi affida la contabilità a uno studio e non vuole gestire da sé l’area riservata.' },
        { q: 'Senza partita IVA posso ancora pagare l’F24 in posta?', a: 'Sì, se l’F24 non contiene compensazioni chi non ha la partita IVA può pagare su carta allo sportello di banca o posta. Con compensazioni, anche parziali, vale anche per lui la regola dal 1° luglio 2024: solo i servizi telematici dell’Agenzia o un intermediario.' },
      ];
    },
  },
  en: {
    slug: 'pay-f24-online',
    nav: 'Paying the F24 online',
    card: 'Online banking, F24 web or an intermediary: which channel you may use.',
    title: 'Pagare F24 online 2026: allowed channels with a VAT number',
    description: 'Paying the Italian F24 online in 2026 with a VAT number: when online banking will do, when offsets need F24 web or an intermediary, and the yearly credit cap.',
    h1: 'Paying the F24 online: which channel you can use',
    intro: 'Pagare F24 online (paying the F24 online) is not always optional: say whether you have a VAT number and whether you are offsetting a credit and the calculator tells you which channel you must use.',
    resume: (H) => {
      const { v } = d(H);
      return `<p>Anyone with an Italian VAT number must pay every F24 online: paying on paper at a bank or post office counter is not allowed. The simplest channel is your bank’s online banking, which accepts the ordinary and the simplified F24. The rules change when you offset a credit on the form, for instance a VAT or income tax credit from last year: since 1 July 2024 an F24 with offsets can only be submitted through the Revenue Agency’s services, meaning F24 web or F24 online in your reserved area, or through an authorised intermediary such as your accountant (commercialista). This also applies when the offset brings the F24 total to zero. Offsets are also capped at ${H.eur(v.compensazione.limiteAnnuo)} a year. People without a VAT number can still pay at the counter if they offset nothing.</p>`;
    },
    body: (H) => {
      const { v, c } = d(H);
      return `<h2>Pagare F24 online: channels compared</h2>
${H.table(['Channel', 'No offsets', 'With offsets'], [
  ['Your bank’s online banking', 'Yes', 'No'],
  ['Agency F24 web or F24 online', 'Yes', 'Yes'],
  ['Authorised intermediary (Entratel)', 'Yes', 'Yes'],
  ['Bank or post office counter, on paper', 'No, with a VAT number', 'No'],
], 'Rules for VAT-number holders', ['l', 'l', 'l'])}
<h2>Where these rules come from</h2>
<p>Online payment has been compulsory for VAT-number holders for years; the ${H.src('tuVersamenti', 'consolidated payments code (Legislative Decree 33/2025)')}, applicable from 1 January 2027, restates it in art. 5. The same article reserves to the Agency’s services any F24 containing offsets, even partial, and any zero-total F24. The yearly cap on offsettable credits is in art. 3.</p>
<h2>Paying through the Agency’s services</h2>
<p>You need access to the reserved area of the Agency’s website with SPID, CIE or CNS digital identity. There, F24 web lets you fill in the form and debit it to the bank account you give; F24 online, with the Agency’s software, lets you prepare a file and send it. Either way the receipt appears in the reserved area after a few days. You can also schedule the payment for a future date, which helps you not to miss ${H.date(c.saldo)}.</p>
<h2>When offsetting makes sense</h2>
<p>If your VAT or income tax return ends in credit, you can use that credit to pay other taxes or contributions instead of asking for a refund, which takes a long time. VAT credits above a certain threshold first need a compliance stamp (visto di conformità) on the return, and some credits can only be offset after the return is filed. These conditions must be checked case by case: if in doubt, ask an accountant or the Agency.</p>
<h2>If you pay through the wrong channel</h2>
<p>An F24 with offsets sent through online banking is rejected: the debt counts as unpaid, and penalties and interest run once the deadline passes. Always check the outcome on the receipt. A paper payment by a VAT-number holder is irregular; it is safest to pay again online and then claim back any overpayment. Payments follow the ${v.termini.versamentoGiorno}th-of-the-month rule, moved to the next working day: dates are in ${H.a('modello-f24', 'F24 form')}.</p>`;
    },
    faqs: (H) => {
      const { v } = d(H);
      return [
        { q: 'With a VAT number, can I send a zero-total F24 through online banking?', a: 'No. A zero-total F24, where credits fully cover the debts, can only be sent through the Revenue Agency’s online services or an authorised intermediary. The bank cannot accept it, even though nothing at all is debited from your bank account.' },
        { q: 'How much in credits can I offset on the F24 each year?', a: `The yearly cap is ${H.eur(v.compensazione.limiteAnnuo)} per taxpayer, adding up tax and contribution credits used to pay other items. Above that, the excess must be claimed as a refund or carried to the next year. Some credits have further limits and conditions of their own.` },
        { q: 'Can my accountant pay the F24 through their own channel?', a: 'Yes: an authorised intermediary uses Entratel and can send F24s with or without offsets, debiting your account under your mandate. This is the usual route for anyone who hands their bookkeeping to a firm and does not want to manage the reserved area themselves.' },
        { q: 'Without a VAT number, can I still pay the F24 at the post office?', a: 'Yes, if the F24 contains no offsets, someone without a VAT number can pay on paper at a bank or post office. With offsets, even partial ones, the rule in force since 1 July 2024 applies to them too: only the Agency’s online services or an intermediary.' },
      ];
    },
  },
});
