import { defineGuide } from '../lib/guide-types';

export default defineGuide({
  id: 'f24-semplificato',
  group: 'pagamenti',
  order: 2,
  mini: 'f24sempl',
  tool: 'mini',
  related: ['modello-f24', 'pagare-f24-online', 'gestione-separata-inps'],
  sources: ['tuVersamenti'],
  it: {
    slug: 'f24-semplificato',
    nav: 'F24 semplificato',
    card: 'Ordinario, semplificato o Elide: quale modulo usare per il tuo pagamento.',
    title: 'F24 semplificato 2026: quando usarlo e quando non basta',
    description: 'F24 semplificato, ordinario o Elide nel 2026: quale modello usare con la partita IVA per tasse, IVA, contributi INPS e registro degli affitti, e come compilare.',
    h1: 'F24 semplificato, ordinario o Elide: quale scegliere',
    intro: 'Rispondi a due domande su cosa devi pagare: il calcolatore ti dice quale versione dell’F24 puoi usare.',
    resume: () => `<p>Esistono tre versioni del modello F24, e servono a cose diverse. L’F24 ordinario è il modulo completo: ha le sezioni Erario, INPS, Regioni, IMU e tributi locali, INAIL e altri enti previdenziali. L’F24 semplificato ha una sola sezione «Motivo del pagamento» in cui si scrivono, riga per riga, tributi erariali, regionali e locali indicando la sezione di destinazione: è più corto e più facile, ma non ha spazio per i contributi INPS né per i premi INAIL. L’F24 Elide (elementi identificativi) serve per i tributi legati a un atto o a un contratto, come l’imposta di registro di un affitto, perché chiede anche il codice dell’atto. Chi ha la partita IVA e deve pagare i contributi alla Gestione separata, o la gestione artigiani e commercianti, usa quindi l’F24 ordinario; chi paga solo IRPEF, IVA, addizionali o IMU può scegliere il semplificato. In ogni caso, con la partita IVA si paga online.</p>`,
    body: (H) => `<h2>Le differenze in pratica</h2>
${H.table(['Modello', 'Cosa contiene', 'Quando usarlo'], [
  ['F24 ordinario', 'Erario, INPS, Regioni, IMU e tributi locali, INAIL, altri enti', 'Quando ci sono contributi INPS o premi INAIL'],
  ['F24 semplificato', 'Una sezione unica per Erario, Regioni ed enti locali', 'Solo tributi, senza contributi'],
  ['F24 Elide', 'Tributi con estremi di un atto o contratto', 'Registro di un contratto di locazione, alcune tasse su atti'],
], undefined, ['l', 'l', 'l'])}
<h2>Perché il semplificato non basta quasi mai a chi ha la partita IVA</h2>
<p>A giugno e a novembre il lavoratore autonomo paga insieme imposte e contributi. Il professionista iscritto alla ${H.a('gestione-separata-inps', 'Gestione separata')} versa i contributi nella sezione INPS, con la causale della sua gestione; artigiani e commercianti fanno lo stesso con le loro rate fisse. Siccome nel semplificato quella sezione non c’è, il modulo completo resta la scelta normale per le scadenze dei redditi. Il semplificato torna utile per versamenti isolati: l’IVA del mese o del trimestre, l’acconto IVA di dicembre, l’IMU di un immobile, il bollo sulle fatture elettroniche.</p>
<h2>Come si compila il semplificato</h2>
<p>Ogni riga ha cinque campi principali: la sezione (ER per Erario, RG per Regioni, EL per enti locali), il codice tributo, il codice ente se serve, l’anno di riferimento e l’importo. La logica è la stessa del modello ordinario: il saldo si riferisce all’anno precedente, gli acconti all’anno in corso. Se ti serve il codice giusto per una voce, il calcolatore di ${H.a('modello-f24', 'modello F24')} lo indica.</p>
<h2>Il canale di pagamento</h2>
<p>Quale che sia il modello, chi ha la partita IVA deve pagare con modalità telematiche; dal 2027 la regola è nell’art. 5 del ${H.src('tuVersamenti', 'testo unico versamenti')}. Se nel modulo usi un credito in compensazione, devi passare dai servizi dell’Agenzia. Le regole sono in ${H.a('pagare-f24-online', 'pagare l’F24 online')}.</p>
<h2>Errori frequenti</h2>
<p>Il più comune è compilare il semplificato e accorgersi alla fine che mancano i contributi: a quel punto serve un secondo F24, ordinario, per la parte INPS. Un altro è usare l’Elide per tributi che non lo richiedono; il pagamento in genere va a buon fine, ma le righe senza estremi dell’atto possono essere scartate. Se hai sbagliato modulo o sezione, la correzione si chiede all’Agenzia senza sanzioni, purché l’importo sia stato versato per intero e nei termini.</p>`,
    faqs: () => [
      { q: 'Posso versare i contributi della Gestione separata con l’F24 semplificato?', a: 'No. Il semplificato non ha la sezione INPS, quindi i contributi della Gestione separata e quelli di artigiani e commercianti vanno sempre nell’F24 ordinario. Puoi però mettere nello stesso F24 ordinario anche imposte e IVA, con un solo pagamento e una sola ricevuta.' },
      { q: 'Per pagare l’IVA trimestrale basta il modello semplificato?', a: 'Sì, se in quella data paghi solo IVA o altri tributi erariali e locali. Il semplificato accetta la sezione Erario con il codice dell’IVA del trimestre e l’anno. Se nello stesso giorno devi versare anche contributi INPS, passa al modello ordinario e metti tutto insieme.' },
      { q: 'Quando serve davvero l’F24 Elide a un professionista?', a: 'Soprattutto se affitti un immobile o hai un contratto di locazione da registrare: l’imposta di registro e le proroghe si pagano con l’Elide, che chiede il codice identificativo del contratto. Per imposte, IVA e contributi della tua attività professionale non serve mai.' },
      { q: 'Il semplificato costa meno o ha scadenze diverse dall’ordinario?', a: 'No, il costo è zero in entrambi i casi e le scadenze dipendono dal tributo, non dal modulo. Cambia solo la forma: una sezione unica con l’indicazione della destinazione per riga, invece di sezioni separate. Le regole sul pagamento online valgono allo stesso modo.' },
    ],
  },
  en: {
    slug: 'simplified-f24-form',
    nav: 'Simplified F24',
    card: 'Ordinary, simplified or Elide: which form to use for your payment.',
    title: 'F24 semplificato 2026: when to use it, when it is not enough',
    description: 'Simplified, ordinary or Elide F24 in 2026: which Italian payment form to use with a VAT number for taxes, VAT, INPS contributions and lease registration tax.',
    h1: 'Simplified, ordinary or Elide F24: which to choose',
    intro: 'Answer two questions about what you need to pay: the calculator tells you which version of the F24 you can use.',
    resume: () => `<p>There are three versions of Italy’s F24 payment form, and they do different jobs. The ordinary F24 is the full form: it has sections for the Treasury (Erario), INPS, Regions, IMU and local taxes, INAIL and other pension bodies. The simplified F24 (F24 semplificato) has a single “reason for payment” section in which you write national, regional and local taxes line by line, stating the destination section: it is shorter and easier, but has no room for INPS contributions or INAIL premiums. The F24 Elide (identifying elements) is for taxes tied to a deed or contract, such as registration tax on a lease, because it also asks for the contract’s code. A VAT-number holder who must pay separate scheme contributions, or the craftsmen and traders schemes, therefore uses the ordinary F24; someone paying only income tax, VAT, surcharges or IMU property tax may use the simplified one. Either way, with a VAT number you pay online.</p>`,
    body: (H) => `<h2>F24 semplificato: the differences in practice</h2>
${H.table(['Form', 'What it holds', 'When to use it'], [
  ['Ordinary F24', 'Treasury, INPS, Regions, IMU and local taxes, INAIL, other bodies', 'Whenever INPS contributions or INAIL premiums are due'],
  ['Simplified F24', 'One section for Treasury, Regions and local bodies', 'Taxes only, no contributions'],
  ['F24 Elide', 'Taxes with the details of a deed or contract', 'Lease registration tax, some taxes on deeds'],
], undefined, ['l', 'l', 'l'])}
<h2>Why the simplified form rarely suits a VAT-number holder</h2>
<p>In June and November self-employed people pay taxes and contributions together. A freelancer in the ${H.a('gestione-separata-inps', 'separate scheme')} pays contributions in the INPS section, with their scheme’s reason code; craftsmen and traders do the same with their fixed instalments. As the simplified form has no such section, the full form remains the normal choice for income tax deadlines. The simplified one is handy for one-off payments: monthly or quarterly VAT, the December VAT advance, IMU on a property, stamp duty on e-invoices.</p>
<h2>How to fill in the simplified form</h2>
<p>Each line has five main fields: the section (ER for Treasury, RG for Regions, EL for local bodies), the tax code, the body’s code where needed, the reference year and the amount. The logic matches the ordinary form: the balance belongs to the previous year, instalments to the current one. If you need the right code for an item, the ${H.a('modello-f24', 'F24 form')} calculator gives it.</p>
<h2>How you pay</h2>
<p>Whatever the form, VAT-number holders must pay online; from 2027 the rule is in art. 5 of the ${H.src('tuVersamenti', 'consolidated payments code')}. If you offset a credit on the form, you must go through the Agency’s services. The rules are in ${H.a('pagare-f24-online', 'paying the F24 online')}.</p>
<h2>Common mistakes</h2>
<p>The most common is filling in the simplified form and realising at the end that contributions are missing: you then need a second, ordinary F24 for the INPS part. Another is using the Elide form for taxes that do not need it; payment usually goes through, but lines without the deed’s details can be rejected. If you used the wrong form or section, you can ask the Agency to correct it without penalty, as long as the full amount was paid on time.</p>`,
    faqs: () => [
      { q: 'Can separate scheme contributions go on the simplified F24?', a: 'No. The simplified form has no INPS section, so separate scheme contributions and those of craftsmen and traders always go on the ordinary F24. You can, however, put taxes and VAT on that same ordinary form and make a single payment.' },
      { q: 'Is the simplified form enough for quarterly VAT?', a: 'Yes, if on that date you pay only VAT or other national and local taxes. The simplified form accepts the Treasury section with the quarter’s VAT code and year. If INPS contributions are due the same day, switch to the ordinary form and put everything together.' },
      { q: 'When does a freelancer actually need the F24 Elide?', a: 'Mainly when renting out a property or registering a lease: registration tax and renewals are paid with the Elide form, which asks for the contract’s identifying code. For the business’s own taxes, VAT and contributions you do not need it.' },
      { q: 'Does the simplified form cost less or have other deadlines?', a: 'No, both are free and deadlines depend on the tax, not the form. Only the layout changes: a single section with the destination stated on each line, instead of separate sections. The online-payment rules apply in exactly the same way.' },
    ],
  },
});
