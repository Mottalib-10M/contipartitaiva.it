import { defineGuide } from '../lib/guide-types';
import type { Helpers } from '../lib/guide-types';

const ej = (H: Helpers) => {
  const v = H.M.J(2026);
  const ex = H.P.exemple.valeurs;
  const al = v.iva.ordinaria;
  const sp = v.splitPayment;
  const impresa = H.M.splitPayment({ imponibile: ex.compenso, aliquotaIva: al, clientePA: true, ritenuta: false, forfettario: false });
  const privatoCliente = H.M.splitPayment({ imponibile: ex.compenso, aliquotaIva: al, clientePA: false, ritenuta: false, forfettario: false });
  const luca = H.M.fattura({ compenso: ex.compenso, rivalsa: !!ex.rivalsa, aliquotaIva: al, sostituto: true, forfettario: false, anno: 2026 });
  const lucaSp = H.M.splitPayment({ imponibile: luca.imponibile, aliquotaIva: al, clientePA: true, ritenuta: true, forfettario: false });
  const forf = H.M.splitPayment({ imponibile: ex.compenso, aliquotaIva: al, clientePA: true, ritenuta: false, forfettario: true });
  return { v, ex, al, sp, impresa, privatoCliente, luca, lucaSp, forf };
};

export default defineGuide({
  id: 'split-payment',
  group: 'iva',
  order: 2,
  mini: 'split',
  tool: 'mini',
  related: ['reverse-charge', 'ritenuta-d-acconto', 'fattura-elettronica', 'dichiarazione-iva'],
  sources: ['dpr633', 'tuIva', 'ueSplit'],
  it: {
    slug: 'split-payment',
    nav: 'Split payment',
    card: 'Quanto ti paga davvero la pubblica amministrazione e chi versa l’IVA della fattura.',
    title: 'Split payment 2026: quanto ti paga la PA in fattura',
    description: 'Split payment 2026: calcola quanto incassi da una pubblica amministrazione, chi versa l’IVA, quando non si applica (ritenuta, forfettario) e la proroga UE.',
    h1: 'Split payment: quanto ti paga la pubblica amministrazione',
    intro: 'Quando fatturi a un ente pubblico o a una società pubblica, spesso l’IVA non arriva a te: la versa direttamente il cliente. Inserisci l’imponibile e rispondi a due domande: il calcolatore ti dice se scatta lo split payment, quanto incassi e quanta IVA versa la PA.',
    resume: (H) => {
      const { v, ex, al, sp, impresa } = ej(H);
      return `<p>Lo split payment, in italiano scissione dei pagamenti, riguarda le fatture emesse a pubbliche amministrazioni, enti pubblici economici, società controllate da enti pubblici e alcune società quotate. Il fornitore scrive l’IVA in fattura come al solito, ma il cliente gli paga solo l’imponibile e versa l’IVA direttamente all’Erario. Per un imponibile di ${H.eur(ex.compenso)} con IVA al ${H.pct(al, 0)} incassi quindi ${H.eur(impresa.incasso)}, mentre i ${H.eur(impresa.ivaVersataDalCliente)} di IVA li versa l’ente. Lo split payment non si applica ai compensi soggetti a ritenuta d’acconto, come quelli dei professionisti, né a chi è in forfettario, che non addebita IVA, né alle operazioni in reverse charge. In fattura scrivi «scissione dei pagamenti» con il riferimento all’art. 17-ter. Un punto va controllato: il meccanismo si regge su un’autorizzazione europea che, nei testi letti dal sito, arriva al ${H.date(sp.autorizzatoFino)}. Una proroga successiva non è stata verificata qui: prima di fatturare controlla che lo split payment sia ancora in vigore.</p>`;
    },
    body: (H) => {
      const { v, ex, al, sp, impresa, privatoCliente, luca, lucaSp, forf } = ej(H);
      return `<h2>Split payment: quattro fatture a confronto</h2>
${H.table(['Situazione', 'Split payment', 'IVA in fattura', 'Incassi'], [
  ['Impresa senza ritenuta, cliente PA', impresa.applicabile ? 'Sì' : 'No', H.eur(impresa.iva, 2), H.eur(impresa.incasso, 2)],
  ['Impresa senza ritenuta, cliente privato', privatoCliente.applicabile ? 'Sì' : 'No', H.eur(privatoCliente.iva, 2), H.eur(privatoCliente.incasso, 2)],
  ['Luca, professionista con ritenuta, cliente PA', lucaSp.applicabile ? 'Sì' : 'No', H.eur(luca.iva, 2), H.eur(luca.netto, 2)],
  ['Forfettario, cliente PA', forf.applicabile ? 'Sì' : 'No', H.eur(forf.iva, 2), H.eur(forf.incasso, 2)],
], `Imponibile di ${H.eur(ex.compenso)}; per Luca compenso più rivalsa INPS, al netto della ritenuta`, ['l', 'l', 'r', 'r'])}
<p>La regola sta nell’${H.src('dpr633', 'art. 17-ter del D.P.R. 633/1972')}, che dal 2027 diventa l’art. 65 del ${H.src('tuIva', 'testo unico IVA')}. L’esclusione dei compensi soggetti a ritenuta è nello stesso articolo: per questo Luca, che fattura consulenze a un Comune, riceve l’IVA, la versa lui con le sue liquidazioni e subisce la ${H.a('ritenuta-d-acconto', 'ritenuta d’acconto')} del ${H.pct(v.ritenuta.autonomo, 0)}.</p>
<h2>La proroga europea da verificare</h2>
<p>Lo split payment deroga alle regole comuni dell’IVA, quindi l’Italia può applicarlo solo con un’autorizzazione del Consiglio dell’Unione europea. L’ultima letta dal sito è la ${H.src('ueSplit', 'decisione di esecuzione (UE) 2023/1552')}, che lo autorizza fino al ${H.date(sp.autorizzatoFino)}. Il testo unico IVA lo riprende dal 2027, ma la sua applicazione dopo quella data dipende da una nuova decisione europea che qui non è stata verificata. Prima di emettere una fattura a una PA controlla, sul sito dell’Agenzia delle Entrate o con il tuo consulente, se lo split payment è stato prorogato: se non lo fosse, l’IVA tornerebbe a esserti pagata e la verseresti tu.</p>
<h2>Come si fattura alla PA</h2>
<p>Alle pubbliche amministrazioni la fattura elettronica si invia allo SdI con il codice univoco dell’ufficio destinatario, che trovi nell’Indice delle pubbliche amministrazioni. Nel file indichi l’esigibilità dell’IVA in scissione dei pagamenti e la dicitura «scissione dei pagamenti, art. 17-ter D.P.R. 633/72». L’IVA resta scritta in fattura e la registri, ma non entra nella tua liquidazione a debito. Le regole generali della fattura sono nella pagina sulla ${H.a('fattura-elettronica', 'fattura elettronica')}.</p>
<h2>L’effetto sulla tua IVA</h2>
<p>Con lo split payment incassi meno IVA ma continui a pagarla sui tuoi acquisti. Chi lavora molto con la PA accumula così un credito IVA, che emerge nella ${H.a('dichiarazione-iva', 'dichiarazione IVA')} annuale e che può chiedere a rimborso o usare in compensazione. Per ridurre il credito conviene tenere sotto controllo la quota di fatturato in split. Non va confuso con il ${H.a('reverse-charge', 'reverse charge')}: lì l’IVA in fattura non c’è e la applica il cliente; qui c’è, ma la versa il cliente.</p>`;
    },
    faqs: (H) => {
      const { sp } = ej(H);
      return [
        { q: 'Lo split payment si applica alla fattura di un professionista verso un Comune?', a: 'No, se il compenso è soggetto a ritenuta d’acconto, come accade per i professionisti in regime ordinario. In quel caso il Comune paga imponibile e IVA, trattiene la ritenuta e la versa. L’IVA la incassi tu e la versi con le tue liquidazioni. Lo split payment resta per le imprese e per i compensi senza ritenuta.' },
        { q: 'Lo split payment vale ancora dopo la scadenza dell’autorizzazione europea?', a: `Il sito ha letto un’autorizzazione europea valida fino al ${H.date(sp.autorizzatoFino)} e non ha verificato una proroga successiva. Il testo unico IVA del 2027 riprende la regola, ma la sua applicazione dipende dall’autorizzazione del Consiglio UE. Prima di fatturare a una PA controlla lo stato della proroga sul sito dell’Agenzia delle Entrate o con il tuo consulente.` },
        { q: 'Il forfettario che fattura a una pubblica amministrazione subisce lo split payment?', a: 'No. Il forfettario non addebita IVA, quindi non c’è imposta da scindere: la fattura alla PA riporta la frase sul regime forfettario e, sopra la soglia, il bollo. La PA paga l’intero importo. Serve comunque la fattura elettronica con il codice univoco dell’ufficio destinatario.' },
        { q: 'Con lo split payment, come recupero il credito IVA che si accumula?', a: 'Il credito emerge nella dichiarazione IVA annuale. Puoi chiederlo a rimborso, e chi lavora in split payment ha accesso ai rimborsi in via prioritaria, oppure usarlo in compensazione nell’F24 con altri tributi e contributi. Oltre certe soglie la compensazione richiede il visto di conformità: verifica gli importi in vigore con il tuo consulente.' },
      ];
    },
  },
  en: {
    slug: 'italian-split-payment',
    nav: 'Split payment',
    card: 'How much an Italian public body actually pays you and who pays the VAT on the invoice.',
    title: 'Split payment 2026: what an Italian public body pays you',
    description: 'Split payment 2026: what you receive from an Italian public body, who pays the VAT, when it does not apply (withholding, flat-rate) and the EU extension issue.',
    h1: 'Split payment: what a public body pays you',
    intro: 'When you invoice an Italian public body or publicly owned company, the VAT often never reaches you: the client pays it straight to the state. Enter the taxable amount and answer two questions: the calculator tells you whether split payment applies, what you receive and how much VAT the public body pays.',
    resume: (H) => {
      const { ex, al, sp, impresa } = ej(H);
      return `<p>Split payment (scissione dei pagamenti) covers invoices to public administrations, public economic bodies, companies controlled by public bodies and some listed companies. The supplier shows VAT on the invoice as usual, but the client pays only the taxable amount and pays the VAT straight to the Treasury. On a taxable amount of ${H.eur(ex.compenso)} with VAT at ${H.pct(al, 0)} you therefore receive ${H.eur(impresa.incasso)}, while the body pays the ${H.eur(impresa.ivaVersataDalCliente)} of VAT. Split payment does not apply to fees subject to withholding tax, such as those of freelance professionals, nor to flat-rate taxpayers, who charge no VAT, nor to reverse-charge transactions. On the invoice you write “scissione dei pagamenti” with a reference to art. 17-ter. One point must be checked: the mechanism rests on an EU authorisation which, in the texts this site has read, runs until ${H.date(sp.autorizzatoFino)}. Any later extension has not been verified here: before invoicing, check that split payment is still in force.</p>`;
    },
    body: (H) => {
      const { v, ex, impresa, privatoCliente, luca, lucaSp, forf, sp } = ej(H);
      return `<h2>Split payment: four invoices side by side</h2>
${H.table(['Situation', 'Split payment', 'VAT on invoice', 'You receive'], [
  ['Business with no withholding, public client', impresa.applicabile ? 'Yes' : 'No', H.eur(impresa.iva, 2), H.eur(impresa.incasso, 2)],
  ['Business with no withholding, private client', privatoCliente.applicabile ? 'Yes' : 'No', H.eur(privatoCliente.iva, 2), H.eur(privatoCliente.incasso, 2)],
  ['Luca, professional subject to withholding, public client', lucaSp.applicabile ? 'Yes' : 'No', H.eur(luca.iva, 2), H.eur(luca.netto, 2)],
  ['Flat-rate taxpayer, public client', forf.applicabile ? 'Yes' : 'No', H.eur(forf.iva, 2), H.eur(forf.incasso, 2)],
], `Taxable amount of ${H.eur(ex.compenso)}; for Luca, fee plus INPS surcharge, net of withholding`, ['l', 'l', 'r', 'r'])}
<p>The rule is in ${H.src('dpr633', 'art. 17-ter of Decree 633/1972')}, which becomes art. 65 of the ${H.src('tuIva', 'consolidated VAT code')} from 2027. The exclusion of fees subject to withholding is in the same article: that is why Luca, invoicing consulting to a town council, receives the VAT, pays it over in his own settlements and has ${H.pct(v.ritenuta.autonomo, 0)} ${H.a('ritenuta-d-acconto', 'withholding tax')} deducted.</p>
<h2>The EU extension to check</h2>
<p>Split payment departs from the common EU VAT rules, so Italy may only apply it with an authorisation from the Council of the European Union. The latest one this site has read is ${H.src('ueSplit', 'Council Implementing Decision (EU) 2023/1552')}, authorising it until ${H.date(sp.autorizzatoFino)}. The consolidated VAT code carries the rule into 2027, but applying it after that date depends on a new EU decision that has not been verified here. Before invoicing a public body, check on the Revenue Agency website or with your adviser whether split payment has been extended: if not, the VAT would be paid to you again and you would pay it over yourself.</p>
<h2>Invoicing a public body</h2>
<p>Electronic invoices to public administrations go through the SdI exchange system with the receiving office’s unique code, found in the public administrations index (Indice delle pubbliche amministrazioni). In the file you flag VAT as payable under split payment and add the words “scissione dei pagamenti, art. 17-ter D.P.R. 633/72”. VAT stays on the invoice and in your records, but does not go into your output VAT for the period. General invoice rules are on the ${H.a('fattura-elettronica', 'e-invoicing')} page.</p>
<h2>The effect on your VAT</h2>
<p>With split payment you collect less VAT but keep paying it on your purchases. If you work a lot with public bodies you build up a VAT credit, which shows in the ${H.a('dichiarazione-iva', 'annual VAT return')} and can be claimed back or offset. To keep the credit down, watch the share of your turnover under split payment. Do not confuse it with the ${H.a('reverse-charge', 'reverse charge')}: there, the invoice shows no VAT and the client applies it; here, it shows VAT but the client pays it over.</p>`;
    },
    faqs: (H) => {
      const { sp } = ej(H);
      return [
        { q: 'Does split payment apply to a freelancer’s invoice to an Italian town council?', a: 'No, if the fee is subject to withholding tax, as it is for professionals under the ordinary regime. The council then pays the taxable amount and the VAT, withholds tax and pays it over. You collect the VAT and pay it in your own settlements. Split payment remains for businesses and for fees without withholding.' },
        { q: 'Does split payment still apply after the EU authorisation date?', a: `This site has read an EU authorisation valid until ${H.date(sp.autorizzatoFino)} and has not verified any later extension. The 2027 consolidated VAT code carries the rule over, but applying it depends on the EU Council’s authorisation. Before invoicing a public body, check whether it has been extended on the Revenue Agency website or with your adviser.` },
        { q: 'Is a flat-rate taxpayer invoicing a public body subject to split payment?', a: 'No. A flat-rate taxpayer charges no VAT, so there is nothing to split: the invoice to the public body carries the flat-rate wording and, above the threshold, stamp duty. The body pays the full amount. You still need an electronic invoice with the receiving office’s unique code.' },
        { q: 'Under split payment, how do I recover the VAT credit that builds up?', a: 'The credit shows in the annual VAT return. You can claim a refund, and businesses working under split payment get priority refunds, or offset it on the F24 against other taxes and contributions. Above certain amounts, offsetting needs a compliance certificate (visto di conformità): check the current thresholds with your adviser.' },
      ];
    },
  },
});
