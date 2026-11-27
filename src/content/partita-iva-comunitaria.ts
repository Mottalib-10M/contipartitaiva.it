import { defineGuide } from '../lib/guide-types';
import type { Helpers } from '../lib/guide-types';

const ej = (H: Helpers) => {
  const v = H.M.J(2026);
  const k = v.termini.viesTrimestri;
  const e1 = H.M.viesEsclusione(2026, 1);
  const e4 = H.M.viesEsclusione(2026, 4);
  return { v, k, e1, e4 };
};

export default defineGuide({
  id: 'partita-iva-comunitaria',
  group: 'iva',
  order: 3,
  mini: 'vies',
  tool: 'mini',
  related: ['reverse-charge', 'aprire-partita-iva', 'fattura-elettronica', 'dichiarazione-iva'],
  sources: ['dpr633', 'tuIva'],
  it: {
    slug: 'partita-iva-comunitaria',
    nav: 'Partita IVA comunitaria',
    card: 'Come entri nel VIES e da quale trimestre rischi l’esclusione se non fai operazioni UE.',
    title: 'Partita IVA comunitaria 2026: VIES, iscrizione ed uscita',
    description: 'Partita IVA comunitaria 2026: come iscriverti al VIES per operare con imprese UE, quando scatta l’esclusione senza elenchi Intrastat e come rientrare.',
    h1: 'Partita IVA comunitaria: entrare e restare nel VIES',
    intro: 'Per vendere o comprare servizi e beni con imprese di altri Paesi UE senza IVA italiana, la tua partita IVA deve risultare nel VIES. Indica l’ultimo trimestre in cui hai presentato un elenco Intrastat: il calcolatore ti dice da quando l’Agenzia può escluderti.',
    resume: (H) => {
      const { k, e1 } = ej(H);
      return `<p>La partita IVA comunitaria non è un numero diverso: è la tua partita IVA italiana, con il prefisso IT, iscritta nell’archivio VIES (VAT Information Exchange System), la banca dati europea che permette alle imprese di verificare i fornitori e i clienti degli altri Paesi UE. L’iscrizione non è automatica: la chiedi con la dichiarazione di inizio attività o in seguito, con i servizi telematici dell’Agenzia delle Entrate, e vale da subito. Serve a chiunque compri o venda beni o servizi con imprese UE, forfettari compresi. Una volta dentro, però, devi usarla: se per ${H.num(k)} trimestri consecutivi non presenti elenchi riepilogativi delle operazioni intracomunitarie, cioè gli elenchi Intrastat, l’Agenzia presume che tu non operi più con l’estero e può escluderti dal VIES, dopo averti mandato una comunicazione. Con l’ultimo elenco nel primo trimestre del 2026, l’esclusione è possibile dal ${H.num(e1.trimestre)}° trimestre del ${e1.anno}. Per rientrare basta chiedere di nuovo l’inclusione.</p>`;
    },
    body: (H) => {
      const { k, e1, e4 } = ej(H);
      return `<h2>Partita IVA comunitaria: quando scatta l’esclusione</h2>
${H.table(['Ultimo elenco Intrastat', 'Trimestri vuoti', 'Esclusione possibile dal'], [
  ['1° trimestre 2026', H.num(k), `${H.num(e1.trimestre)}° trimestre ${e1.anno}`],
  ['4° trimestre 2026', H.num(k), `${H.num(e4.trimestre)}° trimestre ${e4.anno}`],
], 'Art. 35 c. 15-bis del D.P.R. 633/1972', ['l', 'r', 'l'])}
<p>La regola è nell’${H.src('dpr633', 'art. 35 c. 15-bis del D.P.R. 633/1972')}, che dal 2027 diventa l’art. 68 c. 9 del ${H.src('tuIva', 'testo unico IVA')}. L’esclusione non è automatica: l’Agenzia verifica i dati, ti invia una comunicazione e, se non hai elementi da opporre, ti cancella dall’archivio. Da quel momento i clienti e i fornitori UE che controllano il tuo numero lo trovano «non valido».</p>
<h2>Come ti iscrivi</h2>
<p>Se apri ora la partita IVA, barri la casella sulle operazioni intracomunitarie nel modello di inizio attività; trovi i passi nella pagina su come ${H.a('aprire-partita-iva', 'aprire la partita IVA')}. Se l’hai già, chiedi l’inclusione dal sito dell’Agenzia delle Entrate con le tue credenziali o tramite un intermediario. L’effetto è immediato: non c’è più un periodo d’attesa prima di poter operare. Puoi controllare lo stato del tuo numero e di quello dei clienti sul portale VIES della Commissione europea.</p>
<h2>Perché conta per Luca</h2>
<p>Luca fattura consulenze a imprese di altri Paesi UE. Per emettere quelle fatture senza IVA italiana, in ${H.a('reverse-charge', 'reverse charge')}, servono due verifiche: la partita IVA del cliente deve essere valida nel VIES e la sua anche. Ogni volta che fattura un servizio di questo tipo presenta l’elenco Intrastat dei servizi resi, e così il conteggio dei trimestri vuoti riparte. Se per un anno lavorasse solo per clienti italiani, l’esclusione diventerebbe possibile: prima di riprendere con l’estero dovrebbe controllare il suo stato.</p>
<h2>Gli elenchi Intrastat</h2>
<p>Gli elenchi riepilogativi riportano le cessioni di beni e i servizi resi a imprese UE, e alcuni acquisti, mese per mese o trimestre per trimestre a seconda dei volumi. Si presentano in via telematica all’Agenzia delle Dogane, anche tramite intermediario. Sono questi elenchi, non le fatture in sé, a dimostrare che usi la partita IVA comunitaria. Le operazioni con l’estero entrano poi anche nella ${H.a('dichiarazione-iva', 'dichiarazione IVA')} annuale e transitano dallo SdI come ogni ${H.a('fattura-elettronica', 'fattura elettronica')}.</p>`;
    },
    faqs: (H) => {
      const { k } = ej(H);
      return [
        { q: 'Il forfettario deve iscriversi al VIES per lavorare con clienti UE?', a: 'Sì. Anche il forfettario che rende servizi a imprese di altri Paesi UE, o compra servizi da fornitori UE, deve essere incluso nel VIES. Le sue fatture verso l’estero restano senza IVA, e per gli acquisti di servizi integra la fattura e versa l’IVA italiana. Deve inoltre presentare gli elenchi Intrastat dei servizi resi.' },
        { q: 'Escluso dal VIES per trimestri senza operazioni, come rientro?', a: 'Chiedi di nuovo l’inclusione con i servizi telematici dell’Agenzia delle Entrate o tramite il tuo intermediario. L’effetto è immediato e non paghi nulla. Conviene farlo prima di emettere la prossima fattura a un’impresa UE, perché il cliente controllerà il tuo numero e, se risulta non valido, potrebbe chiederti l’IVA italiana.' },
        { q: 'Conta come operazione per il VIES anche un acquisto di servizi da un fornitore UE?', a: `Conta se dà luogo a un elenco riepilogativo. Gli acquisti di servizi generici da fornitori UE vanno negli elenchi Intrastat degli acquisti solo per alcuni soggetti e a fini statistici, secondo regole che cambiano nel tempo: verifica il tuo obbligo. Il modo più sicuro di non arrivare a ${H.num(k)} trimestri vuoti è avere operazioni attive registrate negli elenchi.` },
        { q: 'Come controllo se la partita IVA comunitaria di un cliente è valida?', a: 'Sul portale VIES della Commissione europea inserisci il Paese e il numero del cliente: il sistema ti dice se è valido e, spesso, il nome dell’impresa. Stampa o salva il risultato con la data della verifica e conservalo con la fattura: dimostra la tua buona fede se in seguito il numero risulta cessato.' },
      ];
    },
  },
  en: {
    slug: 'italian-eu-vat-number-vies',
    nav: 'EU VAT number',
    card: 'How to join VIES and from which quarter you risk removal if you have no EU dealings.',
    title: 'Partita IVA comunitaria 2026: joining and leaving VIES',
    description: 'Partita IVA comunitaria 2026: how to join VIES to trade with EU businesses, when removal kicks in after quarters with no Intrastat lists, and how to rejoin.',
    h1: 'EU VAT number: getting into VIES and staying there (partita IVA comunitaria)',
    intro: 'A partita IVA comunitaria is what lets you trade with EU businesses: to buy or sell goods and services with businesses in other EU countries without Italian VAT, your VAT number must show in VIES. Enter the last quarter in which you filed an Intrastat list: the calculator tells you from when the Revenue Agency may remove you.',
    resume: (H) => {
      const { k, e1 } = ej(H);
      return `<p>An Italian “EU VAT number” (partita IVA comunitaria) is not a separate number: it is your Italian VAT number, with the IT prefix, entered in VIES (VAT Information Exchange System), the European database that lets businesses check suppliers and customers in other EU countries. Entry is not automatic: you ask for it in your start-of-business notice or later through the Revenue Agency’s online services, and it takes effect at once. Anyone buying or selling goods or services with EU businesses needs it, flat-rate taxpayers included. Once in, though, you must use it: if for ${H.num(k)} consecutive quarters you file no summary lists of intra-EU transactions, known as Intrastat lists, the Agency presumes you no longer trade abroad and may remove you from VIES after writing to you. With the last list in the first quarter of 2026, removal is possible from Q${H.num(e1.trimestre)} ${e1.anno}. To get back in, you simply ask for inclusion again.</p>`;
    },
    body: (H) => {
      const { k, e1, e4 } = ej(H);
      return `<h2>Partita IVA comunitaria: when removal kicks in</h2>
${H.table(['Last Intrastat list', 'Empty quarters', 'Removal possible from'], [
  ['Q1 2026', H.num(k), `Q${H.num(e1.trimestre)} ${e1.anno}`],
  ['Q4 2026', H.num(k), `Q${H.num(e4.trimestre)} ${e4.anno}`],
], 'Art. 35(15-bis) of Decree 633/1972', ['l', 'r', 'l'])}
<p>The rule is in ${H.src('dpr633', 'art. 35(15-bis) of Decree 633/1972')}, which becomes art. 68(9) of the ${H.src('tuIva', 'consolidated VAT code')} from 2027. Removal is not automatic: the Agency checks the data, writes to you and, if you have nothing to show against it, takes you off the database. From then on, EU clients and suppliers checking your number see it as “not valid”.</p>
<h2>How to join</h2>
<p>If you are opening your VAT number now, tick the box for intra-EU transactions in the start-of-business form; the steps are on the page on how to ${H.a('aprire-partita-iva', 'open a VAT number')}. If you already have one, ask for inclusion on the Revenue Agency website with your login or through an intermediary. It takes effect immediately: there is no longer a waiting period before you can trade. You can check the status of your number and your clients’ on the European Commission’s VIES portal.</p>
<h2>Why it matters for Luca</h2>
<p>Luca invoices consulting to businesses in other EU countries. To issue those invoices without Italian VAT, under the ${H.a('reverse-charge', 'reverse charge')}, two checks are needed: the client’s VAT number must be valid in VIES, and so must his. Each time he invoices such a service he files the Intrastat list of services supplied, and the count of empty quarters starts again. If he worked only for Italian clients for a year, removal would become possible: before taking on foreign work again he would need to check his status.</p>
<h2>Intrastat lists</h2>
<p>Summary lists report goods and services supplied to EU businesses, and some purchases, monthly or quarterly depending on volumes. They are filed online with the Customs Agency (Agenzia delle Dogane), directly or through an intermediary. These lists, not the invoices themselves, are what show you are using your EU VAT number. Cross-border transactions also go into the ${H.a('dichiarazione-iva', 'annual VAT return')} and pass through the SdI exchange system like any ${H.a('fattura-elettronica', 'electronic invoice')}.</p>`;
    },
    faqs: (H) => {
      const { k } = ej(H);
      return [
        { q: 'Does a flat-rate taxpayer need to join VIES to work for EU clients?', a: 'Yes. A flat-rate taxpayer supplying services to businesses in other EU countries, or buying services from EU suppliers, must be included in VIES. Its invoices abroad stay free of VAT, and on purchases of services it self-accounts and pays Italian VAT. It must also file Intrastat lists of services supplied.' },
        { q: 'Removed from VIES after quarters with no transactions: how do I get back in?', a: 'Ask for inclusion again through the Revenue Agency’s online services or your intermediary. It takes effect at once and costs nothing. Do it before your next invoice to an EU business, because the client will check your number and, if it shows as not valid, may ask you to charge Italian VAT.' },
        { q: 'Does buying services from an EU supplier count as activity for VIES?', a: `It counts if it leads to a summary list. Purchases of general services from EU suppliers go into Intrastat purchase lists only for some businesses and for statistical purposes, under rules that change over time: check your own duty. The safest way to avoid ${H.num(k)} empty quarters is to have sales recorded in the lists.` },
        { q: 'How do I check whether a client’s EU VAT number is valid?', a: 'On the European Commission’s VIES portal, enter the client’s country and number: the system tells you whether it is valid and often shows the business name. Print or save the result with the date of the check and keep it with the invoice: it shows your good faith if the number later turns out to have lapsed.' },
      ];
    },
  },
});
