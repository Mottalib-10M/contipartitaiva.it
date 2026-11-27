import { defineGuide } from '../lib/guide-types';
import type { Helpers } from '../lib/guide-types';

const d = (H: Helpers) => {
  const c = H.M.calendarioRedditi(2026), iva = H.M.calendarioIva(2025);
  const v = H.M.J(2026);
  return { c, iva, v, ex: H.P.exemple.valeurs };
};

export default defineGuide({
  id: 'modello-f24',
  group: 'pagamenti',
  order: 1,
  mini: 'f24',
  tool: 'mini',
  related: ['pagare-f24-online', 'f24-semplificato', 'tasse-partita-iva', 'ritenuta-d-acconto'],
  sources: ['istruzioniRedditi', 'dpr435', 'tuVersamenti'],
  it: {
    slug: 'modello-f24',
    nav: 'Modello F24',
    card: 'Quale codice tributo e quale anno scrivere, e la scadenza del versamento.',
    title: 'Modello F24 2026: codice tributo, anno e scadenza giusti',
    description: 'Modello F24 2026 per la partita IVA: codici tributo di saldo e acconti IRPEF, sostitutiva del forfettario, ritenute e IVA, anno di riferimento e scadenza.',
    h1: 'Modello F24: cosa scrivere e quando pagare',
    intro: 'Nel modello F24 ogni pagamento ha il suo codice: scegli cosa stai pagando e il calcolatore ti dà il codice tributo, l’anno di riferimento da indicare e la scadenza già spostata se cade in un giorno non lavorativo.',
    resume: (H) => {
      const { c, iva } = d(H);
      return `<p>Il modello F24 è il modulo unico con cui si versano allo Stato imposte, IVA, ritenute, contributi INPS e bollo. Ogni riga della sezione Erario chiede tre dati: il codice tributo, che dice cosa stai pagando; l’anno di riferimento, che dice a quale anno d’imposta si riferisce; l’importo. L’errore più comune è sull’anno: il saldo IRPEF si riferisce all’anno precedente, gli acconti all’anno in corso. Così il ${H.date(c.saldo)} il saldo IRPEF va con codice 4001 e anno 2025, il primo acconto con codice 4033 e anno 2026. Per il forfettario i codici della sostitutiva sono 1792 per il saldo, 1790 e 1791 per gli acconti. Il saldo IVA annuale usa il codice 6099 con l’anno a cui l’IVA si riferisce, da pagare entro il ${H.date(iva.saldo)}. Le ritenute che versi come sostituto d’imposta usano il codice 1040, con mese e anno del pagamento al professionista. I codici sono quelli delle istruzioni 2026 dell’Agenzia delle Entrate.</p>`;
    },
    body: (H) => {
      const { c, iva, v, ex } = d(H);
      return `<h2>Modello F24: i codici più usati con la partita IVA</h2>
${H.table(['Cosa paghi', 'Codice', 'Anno da scrivere', 'Scadenza 2026'], [
  ['Saldo IRPEF', '4001', '2025', H.date(c.saldo)],
  ['Primo acconto IRPEF', '4033', '2026', H.date(c.saldo)],
  ['Secondo acconto IRPEF', '4034', '2026', H.date(c.secondoAcconto)],
  ['Saldo sostitutiva forfettario', '1792', '2025', H.date(c.saldo)],
  ['Primo acconto sostitutiva', '1790', '2026', H.date(c.saldo)],
  ['Secondo acconto sostitutiva', '1791', '2026', H.date(c.secondoAcconto)],
  ['Saldo IVA annuale', '6099', '2025', H.date(iva.saldo)],
], 'Sezione Erario; codici delle istruzioni 2026 dell’Agenzia delle Entrate', ['l', 'l', 'l', 'r'])}
<h2>Le sezioni del modulo</h2>
<p>L’F24 ordinario ha più sezioni: Erario per IRPEF, sostitutiva, IVA e ritenute; INPS per i contributi, con la causale e la matricola o il codice fiscale; Regioni e IMU per addizionali e tributi locali; INAIL e altri enti per i premi assicurativi. Nella sezione INPS la causale cambia a seconda della gestione: per la Gestione separata la trovi nel cassetto previdenziale, ed è diversa per saldo e acconti. Chi ha solo tributi erariali e locali può usare la versione più corta descritta in ${H.a('f24-semplificato', 'F24 semplificato')}.</p>
<h2>Le scadenze</h2>
<p>I versamenti cadono di regola il ${v.termini.versamentoGiorno} del mese; quelli legati alla dichiarazione dei redditi seguono le date di giugno e novembre. Quando la scadenza cade di sabato, domenica o in un giorno festivo, slitta al primo giorno lavorativo successivo, come confermano le ${H.src('istruzioniRedditi', 'istruzioni dell’Agenzia')}; dal 2027 la regola è nell’art. 8 del ${H.src('tuVersamenti', 'testo unico versamenti')}. Il calcolatore applica questa regola e ti mostra la data effettiva.</p>
<h2>Le ritenute che versi tu</h2>
<p>Se la tua attività ti rende sostituto d’imposta, per esempio perché paghi un altro professionista, trattieni la ritenuta sul suo compenso e la versi con codice 1040 entro il ${v.termini.versamentoGiorno} del mese successivo al pagamento. Nel campo dell’anno di riferimento si scrivono mese e anno del pagamento, nel formato 03/2026. La ritenuta che i clienti trattengono a te, invece, la versano loro: tu la scali in dichiarazione. Il calcolo è in ${H.a('ritenuta-d-acconto', 'ritenuta d’acconto')}.</p>
<h2>Compensare un credito</h2>
<p>Nell’F24 puoi usare un credito, per esempio IVA o IRPEF dell’anno prima, per pagare un debito: si scrive nella colonna «importi a credito compensati». Il limite annuo è ${H.eur(v.compensazione.limiteAnnuo)} e, quando compensi, devi pagare con i servizi dell’Agenzia e non con l’home banking. Vedi ${H.a('pagare-f24-online', 'pagare l’F24 online')}.</p>
<h2>Esempio</h2>
<p>Luca deve ${H.eur(ex.imposta)} tra saldo IRPEF e primo acconto. Compila due righe nella sezione Erario: 4001 con anno 2025 per il saldo e 4033 con anno 2026 per l’acconto, poi una riga INPS per i contributi della Gestione separata. Se rateizza, aggiunge in ogni riga il numero della rata e il numero totale di rate, due cifre ciascuno, e versa gli interessi a parte con il codice 1668; il piano delle rate è in ${H.a('modello-redditi-pf', 'modello Redditi PF')}.</p>`;
    },
    faqs: () => [
      { q: 'Nel saldo IRPEF dell’F24 quale anno di riferimento si scrive?', a: 'L’anno d’imposta a cui si riferisce il saldo, cioè l’anno precedente: nel 2026 il saldo IRPEF si paga con anno 2025. Gli acconti invece si riferiscono all’anno in corso, quindi il primo e il secondo acconto pagati nel 2026 portano l’anno 2026.' },
      { q: 'Cosa succede se sbaglio il codice tributo nell’F24?', a: 'Il pagamento resta valido ma viene imputato al tributo sbagliato. Si corregge senza sanzioni chiedendo all’Agenzia la correzione della delega, online con il servizio CIVIS o presso un ufficio. Conviene farlo subito, prima che parta un avviso di irregolarità sul tributo rimasto scoperto.' },
      { q: 'Dove trovo la causale INPS per la Gestione separata nell’F24?', a: 'Nel cassetto previdenziale sul sito dell’INPS, o nelle istruzioni del modello Redditi. La causale cambia tra professionisti con e senza altra copertura e tra saldo e acconti, quindi non copiarla da un anno all’altro senza controllarla di nuovo ogni volta che cambia la tua situazione.' },
      { q: 'Posso pagare più tributi con un solo F24?', a: 'Sì, ed è il modo normale: nello stesso modulo puoi mettere saldo, acconti, IVA e contributi, anche di sezioni diverse. Il totale è unico e il pagamento viene ripartito dall’Agenzia sulle singole righe. L’importante è che ogni riga abbia il suo codice e il suo anno.' },
    ],
  },
  en: {
    slug: 'f24-payment-form',
    nav: 'F24 form',
    card: 'Which tax code and year to write, and the payment due date.',
    title: 'Modello F24 2026: the right tax code, year and due date',
    description: 'F24 form 2026 for Italian VAT numbers: tax codes for income tax balance and instalments, flat-rate tax, withholding and VAT, reference year and due date.',
    h1: 'F24 form: what to write and when to pay',
    intro: 'On the modello F24 every payment has its own code: choose what you are paying and the calculator gives you the tax code, the reference year to enter and the due date, moved if it falls on a non-working day.',
    resume: (H) => {
      const { c, iva } = d(H);
      return `<p>The F24 is Italy’s single form for paying taxes, VAT, withholding, INPS contributions and stamp duty to the state. Each line of the Treasury (Erario) section needs three things: the tax code (codice tributo), saying what you are paying; the reference year, saying which tax year it belongs to; and the amount. The most common mistake is the year: the income tax balance refers to the previous year, instalments to the current one. So on ${H.date(c.saldo)} the IRPEF balance goes under code 4001 with year 2025, the first instalment under code 4033 with year 2026. For the flat-rate scheme the substitute-tax codes are 1792 for the balance and 1790 and 1791 for the instalments. The annual VAT balance uses code 6099 with the year the VAT relates to, due by ${H.date(iva.saldo)}. Withholding you pay as a withholding agent uses code 1040, with the month and year you paid the professional. The codes are those in the Revenue Agency’s 2026 instructions.</p>`;
    },
    body: (H) => {
      const { c, iva, v, ex } = d(H);
      return `<h2>Modello F24: the codes most used with a VAT number</h2>
${H.table(['What you pay', 'Code', 'Year to enter', '2026 due date'], [
  ['IRPEF balance', '4001', '2025', H.date(c.saldo)],
  ['First IRPEF instalment', '4033', '2026', H.date(c.saldo)],
  ['Second IRPEF instalment', '4034', '2026', H.date(c.secondoAcconto)],
  ['Flat-rate tax balance', '1792', '2025', H.date(c.saldo)],
  ['First flat-rate instalment', '1790', '2026', H.date(c.saldo)],
  ['Second flat-rate instalment', '1791', '2026', H.date(c.secondoAcconto)],
  ['Annual VAT balance', '6099', '2025', H.date(iva.saldo)],
], 'Treasury section; codes from the Revenue Agency’s 2026 instructions', ['l', 'l', 'l', 'r'])}
<h2>The form’s sections</h2>
<p>The ordinary F24 has several sections: Erario for IRPEF, substitute tax, VAT and withholding; INPS for contributions, with a payment reason code (causale) and your registration or tax code; Regions and IMU for surcharges and local taxes; INAIL and other bodies for insurance premiums. In the INPS section the reason code depends on the scheme: for the separate scheme you find it in your INPS account, and it differs for balance and instalments. Anyone with only national and local taxes can use the shorter version described in ${H.a('f24-semplificato', 'simplified F24')}.</p>
<h2>Due dates</h2>
<p>Payments usually fall on the ${v.termini.versamentoGiorno}th of the month; those linked to the income tax return follow the June and November dates. When a deadline falls on a Saturday, Sunday or public holiday it moves to the next working day, as the ${H.src('istruzioniRedditi', 'Agency’s instructions')} confirm; from 2027 the rule is in art. 8 of the ${H.src('tuVersamenti', 'consolidated payments code')}. The calculator applies this rule and shows you the actual date.</p>
<h2>Withholding you pay yourself</h2>
<p>If your business makes you a withholding agent, for instance because you pay another professional, you withhold tax from their fee and pay it under code 1040 by the ${v.termini.versamentoGiorno}th of the month after payment. The reference-year field takes the month and year of payment, written as 03/2026. Withholding your clients deduct from you is paid by them: you deduct it in your return. The calculation is in ${H.a('ritenuta-d-acconto', 'withholding tax')}.</p>
<h2>Offsetting a credit</h2>
<p>On the F24 you can use a credit, such as last year’s VAT or IRPEF, to pay a debt: it goes in the “credits offset” column. The yearly cap is ${H.eur(v.compensazione.limiteAnnuo)} and, when offsetting, you must pay through the Agency’s services, not online banking. See ${H.a('pagare-f24-online', 'paying the F24 online')}.</p>
<h2>Example</h2>
<p>Luca owes ${H.eur(ex.imposta)} in IRPEF balance and first instalment. He fills two Treasury lines: 4001 with year 2025 for the balance and 4033 with year 2026 for the instalment, then an INPS line for his separate scheme contributions. If he pays in instalments, each line carries the instalment number and the total number of instalments, two digits each, and the interest is paid separately under code 1668; the instalment plan is in ${H.a('modello-redditi-pf', 'the Redditi PF return')}.</p>`;
    },
    faqs: () => [
      { q: 'Which reference year goes on the F24 for the IRPEF balance?', a: 'The tax year the balance belongs to, meaning the previous year: in 2026 the IRPEF balance is paid with year 2025. Instalments belong to the current year, so the first and second instalments paid in 2026 carry the year 2026.' },
      { q: 'What happens if I enter the wrong tax code on the F24?', a: 'The payment stays valid but is booked to the wrong tax. You can have it corrected with no penalty by asking the Agency to amend the payment, online through the CIVIS service or at an office. Do it promptly, before an irregularity notice is issued.' },
      { q: 'Where do I find the INPS reason code for the separate scheme?', a: 'In your INPS online account, or in the Redditi return instructions. The code differs for freelancers with and without other cover and between balance and instalments, so do not copy it from one year to the next without checking it again.' },
      { q: 'Can I pay several taxes on one F24?', a: 'Yes, that is the normal way: one form can hold the balance, instalments, VAT and contributions, even across sections. There is one total and the Agency splits the payment across the lines. What matters is that every line carries its own code and year.' },
    ],
  },
});
