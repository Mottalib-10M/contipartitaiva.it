import { defineGuide } from '../lib/guide-types';
import type { Helpers } from '../lib/guide-types';

const ej = (H: Helpers) => {
  const v = H.M.J(2026);
  const ex = H.P.exemple.valeurs;
  const base = { compenso: ex.compenso, rivalsa: !!ex.rivalsa, aliquotaIva: v.iva.ordinaria, anno: 2026 as const };
  const f = H.M.fattura({ ...base, sostituto: true, forfettario: false });
  const priv = H.M.fattura({ ...base, sostituto: false, forfettario: false });
  const forf = H.M.fattura({ ...base, sostituto: true, forfettario: true });
  const pag = H.M.isoDe(2026, ex.meseOperazione, ex.dataOperazione);
  const vers = H.M.proroga(H.M.isoDe(2026, ex.meseOperazione + 1, v.termini.versamentoGiorno));
  const primoScaglione = (v.irpef.scaglioni[0][1] as number);
  return { v, ex, f, priv, forf, pag, vers, primoScaglione };
};

export default defineGuide({
  id: 'ritenuta-d-acconto',
  group: 'fatture',
  order: 4,
  mini: 'ritenuta',
  tool: 'mini',
  related: ['fattura-elettronica', 'prestazione-occasionale', 'split-payment', 'tasse-partita-iva'],
  sources: ['dpr600', 'tuVersamenti', 'l190'],
  it: {
    slug: 'ritenuta-d-acconto',
    nav: 'Ritenuta d’acconto',
    card: 'Quanto ti trattiene il cliente e quanto ti arriva sul conto per una fattura.',
    title: 'Ritenuta d’acconto 2026: calcolo e netto della fattura',
    description: 'Ritenuta d’acconto 2026: calcola quanto trattiene il cliente sulla fattura del professionista, con rivalsa INPS e IVA, quanto incassi e quando la versa.',
    h1: 'Ritenuta d’acconto: quanto ti arriva davvero',
    intro: 'Quando fatturi a un’impresa o a un altro professionista, sul conto non arriva il totale della fattura. Inserisci il compenso e chi è il cliente: il calcolatore aggiunge rivalsa INPS e IVA, toglie la ritenuta e ti dice quanto ti viene bonificato.',
    resume: (H) => {
      const { v, ex, f } = ej(H);
      return `<p>La ritenuta d’acconto è la parte del compenso che il cliente trattiene e versa al Fisco al posto tuo, come anticipo della tua IRPEF. Si applica quando un professionista in regime ordinario fattura a un sostituto d’imposta, cioè a un’impresa, a un altro professionista, a un condominio o a un ente; i privati non la fanno. È pari al ${H.pct(v.ritenuta.autonomo, 0)} della base, che comprende il compenso e la rivalsa INPS ma non l’IVA. Il cliente ti paga il totale della fattura meno la ritenuta e versa la ritenuta con l’F24 entro il ${H.num(v.termini.versamentoGiorno)} del mese dopo il pagamento. Nell’esempio di Luca, ${H.eur(ex.compenso)} di compenso a una società: rivalsa ${H.eur(f.rivalsa, 2)}, IVA ${H.eur(f.iva, 2)}, totale fattura ${H.eur(f.totale, 2)}, ritenuta ${H.eur(f.ritenuta, 2)}, bonifico ${H.eur(f.netto, 2)}. La ritenuta non è un costo: in dichiarazione la scali dall’IRPEF dovuta e, se è più alta dell’imposta, ti resta un credito. Chi è in forfettario non la subisce.</p>`;
    },
    body: (H) => {
      const { v, ex, f, priv, forf, pag, vers, primoScaglione } = ej(H);
      return `<h2>Ritenuta d’acconto: la fattura di Luca</h2>
${H.table(['Voce', 'Cliente società', 'Cliente privato', 'Forfettario'], [
  ['Compenso', H.eur(f.compenso, 2), H.eur(priv.compenso, 2), H.eur(forf.compenso, 2)],
  [`Rivalsa INPS ${H.pct(v.gs.rivalsa, 0)}`, H.eur(f.rivalsa, 2), H.eur(priv.rivalsa, 2), H.eur(forf.rivalsa, 2)],
  [`IVA ${H.pct(v.iva.ordinaria, 0)}`, H.eur(f.iva, 2), H.eur(priv.iva, 2), H.eur(forf.iva, 2)],
  ['Bollo', H.eur(f.bollo, 2), H.eur(priv.bollo, 2), H.eur(forf.bollo, 2)],
  ['Totale fattura', H.eur(f.totale, 2), H.eur(priv.totale, 2), H.eur(forf.totale, 2)],
  [`Ritenuta ${H.pct(v.ritenuta.autonomo, 0)}`, H.eur(f.ritenuta, 2), H.eur(priv.ritenuta, 2), H.eur(forf.ritenuta, 2)],
  ['Bonifico', H.eur(f.netto, 2), H.eur(priv.netto, 2), H.eur(forf.netto, 2)],
], `Compenso di ${H.eur(ex.compenso)}, valori 2026`, ['l', 'r', 'r', 'r'])}
<p>La ritenuta del ${H.pct(v.ritenuta.autonomo, 0)} sui compensi di lavoro autonomo è prevista dall’${H.src('dpr600', 'art. 25 del D.P.R. 600/1973')}, ripreso dal 2027 dall’art. 38 del ${H.src('tuVersamenti', 'testo unico versamenti')}. Nella colonna del forfettario l’IVA non c’è e compare il bollo, perché la fattura supera la soglia: lo trovi spiegato nella pagina sul ${H.a('bollo-fattura-elettronica', 'bollo delle fatture elettroniche')}.</p>
<h2>Cosa entra nella base</h2>
<p>La base della ritenuta è il compenso più la rivalsa INPS del ${H.pct(v.gs.rivalsa, 0)} della Gestione separata, che fa parte del corrispettivo. Non entrano l’IVA e le spese anticipate in nome e per conto del cliente, come i diritti pagati a un ufficio pubblico. Dal 2025 restano fuori anche le spese che sostieni per un incarico e riaddebiti al cliente voce per voce, con i documenti, come un viaggio o un albergo pagati con mezzi tracciabili: non sono più reddito (art. 54 c. 2 del TUIR). I rimborsi a forfait, senza documenti, sono invece compenso e entrano. Se invece la tua professione ha una cassa, il contributo integrativo che addebiti al cliente resta fuori dalla base.</p>
<h2>Chi la versa e quando</h2>
<p>Il cliente fa la ritenuta quando ti paga, non quando riceve la fattura. Se paga Luca il ${H.date(pag)}, deve versare ${H.eur(f.ritenuta, 2)} con l’F24, codice tributo 1040, entro il ${H.date(vers)}. All’inizio dell’anno dopo gli consegna la Certificazione Unica con compensi e ritenute. Se il cliente trattiene la ritenuta ma non la versa, il problema è anzitutto suo: conserva fatture, bonifici e certificazione, che dimostrano quanto ti è stato trattenuto.</p>
<h2>Quando non si applica</h2>
<p>Niente ritenuta se il cliente è un privato: in quel caso incassi il totale e l’IRPEF la versi tu con saldo e acconti. Niente ritenuta nemmeno se sei in forfettario, perché il tuo reddito paga un’imposta sostitutiva (${H.src('l190', 'legge 190/2014, c. 67')}): in fattura lo dichiari con una frase apposita. Gli agenti di commercio hanno una regola diversa: la ritenuta si calcola con l’aliquota del primo scaglione IRPEF, il ${H.pct(primoScaglione, 0)}, sul ${H.pct(v.ritenuta.provvigioniBase, 0)} delle provvigioni. Per un professionista non residente la ritenuta sale al ${H.pct(v.ritenuta.nonResidenti, 0)} ed è a titolo d’imposta, salvo diverse regole delle convenzioni contro le doppie imposizioni. Con una pubblica amministrazione, infine, la ritenuta esclude lo ${H.a('split-payment', 'split payment')}.</p>
<h2>Come la recuperi</h2>
<p>Nella dichiarazione dei redditi sommi tutte le ritenute subite nell’anno e le sottrai dall’IRPEF dovuta. Se lavori quasi solo per imprese, le ritenute spesso superano l’imposta e ti resta un credito da chiedere a rimborso o da compensare nell’F24. Ne tengono conto anche gli acconti dell’anno dopo: vedi ${H.a('tasse-partita-iva', 'tasse della partita IVA')}.</p>`;
    },
    faqs: (H) => {
      const { v } = ej(H);
      return [
        { q: 'La ritenuta d’acconto si calcola anche sulla rivalsa INPS della Gestione separata?', a: `Sì. La rivalsa della Gestione separata è parte del compenso, quindi entra nella base della ritenuta del ${H.pct(v.ritenuta.autonomo, 0)} e anche nell’imponibile IVA. Resta fuori solo l’IVA. È diverso per i professionisti con cassa: il contributo integrativo addebitato al cliente non entra nella base della ritenuta.` },
        { q: 'Un condominio deve fare la ritenuta d’acconto sulla mia fattura?', a: 'Sì. Il condominio è sostituto d’imposta anche se non ha partita IVA: trattiene la ritenuta sui compensi dei professionisti e la versa con l’F24 tramite l’amministratore. Diverso è il singolo privato che ti incarica per sé, che non trattiene nulla e ti paga l’intero totale della fattura.' },
        { q: 'Il cliente mi ha pagato senza trattenere la ritenuta: cosa faccio?', a: 'Se il cliente è un sostituto d’imposta, l’errore è suo ed è lui a rispondere della ritenuta non versata. Tu dichiari il compenso per intero e, non avendo ritenute da scalare, paghi tutta l’IRPEF in dichiarazione. Conviene segnalarglielo subito: spesso il cliente preferisce correggere il pagamento e versare la ritenuta con il ravvedimento.' },
        { q: 'In forfettario cosa scrivo in fattura al posto della ritenuta d’acconto?', a: 'Una frase che dica che il compenso non è soggetto a ritenuta perché il reddito è assoggettato all’imposta sostitutiva del regime forfettario, con il riferimento alla legge 190/2014. Il cliente così sa che deve pagarti l’intero importo. In fattura non metti IVA e, sopra la soglia, aggiungi il bollo.' },
        { q: 'Quando il cliente mi consegna la certificazione delle ritenute d’acconto?', a: 'Il cliente ti invia la Certificazione Unica all’inizio dell’anno successivo a quello in cui ti ha pagato, con il totale dei compensi e delle ritenute. Conta l’anno del pagamento, non quello della fattura: un compenso fatturato a dicembre e pagato a gennaio finisce nella certificazione e nella dichiarazione dell’anno dopo.' },
      ];
    },
  },
  en: {
    slug: 'italian-withholding-tax-invoice',
    nav: 'Withholding tax',
    card: 'How much the client keeps back and how much reaches your account for an invoice.',
    title: 'Ritenuta d’acconto 2026: withholding and invoice net',
    description: 'Ritenuta d’acconto 2026: work out how much a client in Italy withholds from a freelancer’s invoice with INPS surcharge and VAT, what you get and when it is due.',
    h1: 'Withholding tax: what actually reaches you (ritenuta d’acconto)',
    intro: 'When you invoice an Italian business or another professional, the invoice total is not what lands in your account. Enter the fee and who the client is: the calculator adds the INPS surcharge and VAT, takes off the withholding tax (ritenuta d’acconto) and tells you what you will be paid.',
    resume: (H) => {
      const { v, ex, f } = ej(H);
      return `<p>Withholding tax (ritenuta d’acconto) is the part of your fee that the client keeps back and pays to the tax office on your behalf, as an advance on your IRPEF income tax. It applies when a freelancer under the ordinary regime invoices a withholding agent (sostituto d’imposta): a business, another professional, a block of flats or a public body; private individuals do not withhold. It is ${H.pct(v.ritenuta.autonomo, 0)} of the base, which includes the fee and the INPS surcharge but not VAT. The client pays you the invoice total minus the withholding, and pays the withholding by F24 by the ${H.num(v.termini.versamentoGiorno)}th of the month after paying you. In Luca’s example, a ${H.eur(ex.compenso)} fee to a company: surcharge ${H.eur(f.rivalsa, 2)}, VAT ${H.eur(f.iva, 2)}, invoice total ${H.eur(f.totale, 2)}, withholding ${H.eur(f.ritenuta, 2)}, bank transfer ${H.eur(f.netto, 2)}. Withholding is not a cost: in your return you subtract it from the IRPEF due, and if it exceeds the tax you have a credit. Flat-rate taxpayers are not subject to it.</p>`;
    },
    body: (H) => {
      const { v, ex, f, priv, forf, pag, vers, primoScaglione } = ej(H);
      return `<h2>Ritenuta d’acconto: Luca’s invoice</h2>
${H.table(['Item', 'Company client', 'Private client', 'Flat-rate'], [
  ['Fee', H.eur(f.compenso, 2), H.eur(priv.compenso, 2), H.eur(forf.compenso, 2)],
  [`INPS surcharge ${H.pct(v.gs.rivalsa, 0)}`, H.eur(f.rivalsa, 2), H.eur(priv.rivalsa, 2), H.eur(forf.rivalsa, 2)],
  [`VAT ${H.pct(v.iva.ordinaria, 0)}`, H.eur(f.iva, 2), H.eur(priv.iva, 2), H.eur(forf.iva, 2)],
  ['Stamp duty', H.eur(f.bollo, 2), H.eur(priv.bollo, 2), H.eur(forf.bollo, 2)],
  ['Invoice total', H.eur(f.totale, 2), H.eur(priv.totale, 2), H.eur(forf.totale, 2)],
  [`Withholding ${H.pct(v.ritenuta.autonomo, 0)}`, H.eur(f.ritenuta, 2), H.eur(priv.ritenuta, 2), H.eur(forf.ritenuta, 2)],
  ['Bank transfer', H.eur(f.netto, 2), H.eur(priv.netto, 2), H.eur(forf.netto, 2)],
], `Fee of ${H.eur(ex.compenso)}, 2026 values`, ['l', 'r', 'r', 'r'])}
<p>The ${H.pct(v.ritenuta.autonomo, 0)} withholding on self-employed fees comes from ${H.src('dpr600', 'art. 25 of Decree 600/1973')}, carried from 2027 into art. 38 of the ${H.src('tuVersamenti', 'consolidated payments code')}. In the flat-rate column there is no VAT and stamp duty appears, because the invoice is above the threshold: see ${H.a('bollo-fattura-elettronica', 'stamp duty on e-invoices')}.</p>
<h2>What goes into the base</h2>
<p>The withholding base is the fee plus the ${H.pct(v.gs.rivalsa, 0)} INPS separate scheme surcharge, which is part of the consideration. VAT stays out, as do expenses paid out in the client’s name and on their behalf, such as fees paid to a public office. Since 2025, expenses you incur for an assignment and recharge to the client item by item, with receipts, such as travel or a hotel paid by traceable means, also stay out: they are no longer income (art. 54(2) of the Income Tax Code). Lump-sum allowances with no receipts count as fee and go in. If your profession has its own fund, the supplementary contribution you charge the client stays out of the base.</p>
<h2>Who pays it and when</h2>
<p>The client withholds when it pays you, not when it receives the invoice. If it pays Luca on ${H.date(pag)}, it must pay ${H.eur(f.ritenuta, 2)} by F24, tax code 1040, by ${H.date(vers)}. Early the following year it gives him the Certificazione Unica, a certificate of fees and amounts withheld. If the client withholds but does not pay it over, that is first of all the client’s problem: keep invoices, bank transfers and the certificate, which prove what was kept back.</p>
<h2>When it does not apply</h2>
<p>No withholding if the client is a private individual: you receive the full total and pay IRPEF yourself through balance and instalments. None either if you are in the flat-rate scheme, because your income pays a substitute tax (${H.src('l190', 'Law 190/2014, para. 67')}): you state this on the invoice with a set wording. Sales agents follow a different rule: withholding is worked out at the first IRPEF band rate, ${H.pct(primoScaglione, 0)}, on ${H.pct(v.ritenuta.provvigioniBase, 0)} of commissions. For a non-resident professional the rate rises to ${H.pct(v.ritenuta.nonResidenti, 0)} and is a final tax, unless a double tax treaty says otherwise. With a public body, finally, withholding rules out ${H.a('split-payment', 'split payment')}.</p>
<h2>How you get it back</h2>
<p>In your income tax return you add up all the withholding suffered in the year and subtract it from the IRPEF due. If you work almost only for businesses, withholding often exceeds the tax and you are left with a credit to claim back or offset on the F24. Next year’s instalments take it into account too: see ${H.a('tasse-partita-iva', 'VAT number taxes')}.</p>`;
    },
    faqs: (H) => {
      const { v } = ej(H);
      return [
        { q: 'Is withholding tax also charged on the INPS separate scheme surcharge?', a: `Yes. The separate scheme surcharge is part of the fee, so it goes into the base for the ${H.pct(v.ritenuta.autonomo, 0)} withholding and into the VAT base. Only VAT stays out. It is different for professionals with their own fund: the supplementary contribution charged to the client does not go into the withholding base.` },
        { q: 'Does a block of flats have to withhold tax on my invoice?', a: 'Yes. A block of flats (condominio) is a withholding agent even without a VAT number: it withholds on professionals’ fees and pays by F24 through the building manager. A private individual hiring you for themselves is different: they withhold nothing and pay you the full invoice total.' },
        { q: 'The client paid me without withholding: what should I do?', a: 'If the client is a withholding agent, the mistake is theirs and they answer for the unpaid withholding. You declare the full fee and, with no withholding to subtract, pay all the IRPEF in your return. Tell the client straight away: they often prefer to correct the payment and pay the withholding late through voluntary correction.' },
        { q: 'Under the flat-rate scheme, what do I write on the invoice instead of withholding?', a: 'A sentence saying the fee is not subject to withholding because the income is taxed under the flat-rate scheme’s substitute tax, referring to Law 190/2014. The client then knows it must pay you the full amount. You charge no VAT on the invoice and, above the threshold, add stamp duty.' },
        { q: 'When does the client send me the certificate of tax withheld?', a: 'The client sends the Certificazione Unica early in the year after the one in which it paid you, with total fees and withholding. What counts is the year of payment, not of the invoice: a fee invoiced in December and paid in January goes into the following year’s certificate and tax return.' },
      ];
    },
  },
});
