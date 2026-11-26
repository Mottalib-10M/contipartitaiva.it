import type { Locale } from './routes';
const it = {
  updatedOn: 'Aggiornato il', editorialPolicy: 'Politica editoriale', contactLabel: 'Contatti', reviewedBy: 'Verificato da',
  skipToContent: 'Vai al contenuto', mainNav: 'Navigazione principale', breadcrumbLabel: 'Percorso', breadcrumbHome: 'Home', menuOpen: 'Apri il menu',
  faqTitle: 'Domande frequenti', relatedCalculators: 'Pagine e calcolatori collegati', sourcesTitle: 'Fonti', writtenBy: 'Scritto da',
  asOf: 'Valori del', lastUpdated: 'valori verificati il', footerValidated: 'Fonti: Gazzetta Ufficiale e normattiva.it (d.P.R. 633/1972, d.P.R. 600/1973, legge 190/2014, testi unici IVA, imposte sui redditi e versamenti), circolari INPS e provvedimenti dell’Agenzia delle Entrate, citati in ogni pagina', footerBrowser: 'Senza registrazione · niente email né telefono · risultato immediato · gratis',
  footerDisclaimer: 'Sito indipendente pubblicato da Radif Partners. Non siamo l’Agenzia delle Entrate, l’INPS né uno studio di commercialisti: non inviamo dichiarazioni, non esaminiamo casi singoli, non vendiamo nulla e non prendiamo commissioni. I calcolatori applicano le regole pubblicate per il 2026 e il 2027; fa fede ciò che invii all’Agenzia e all’INPS. I risultati sono stime e non sono consulenza fiscale.', footerPopular: '', notFound: 'Questa pagina non esiste.',
  readMore: 'Continua a leggere',
};
const en: typeof it = {
  updatedOn: 'Updated on', editorialPolicy: 'Editorial policy', contactLabel: 'Contact', reviewedBy: 'Checked by',
  skipToContent: 'Skip to content', mainNav: 'Main navigation', breadcrumbLabel: 'Breadcrumb', breadcrumbHome: 'Home', menuOpen: 'Open menu',
  faqTitle: 'Frequently asked questions', relatedCalculators: 'Related pages and calculators', sourcesTitle: 'Sources', writtenBy: 'Written by',
  asOf: 'Figures for', lastUpdated: 'figures checked on', footerValidated: 'Sources: the Italian Official Gazette and normattiva.it (VAT Decree 633/1972, Decree 600/1973, Law 190/2014, the consolidated codes on VAT, income tax and payments), INPS circulars and Revenue Agency rulings, cited on every page', footerBrowser: 'No account · no email or phone number · instant result · free',
  footerDisclaimer: 'Independent site published by Radif Partners. We are not the Italian Revenue Agency, INPS or an accountancy firm: we file no returns, review no individual cases, sell nothing and take no commission. The calculators apply the rules published for 2026 and 2027; what counts is what you file with the Agency and INPS. Results are estimates, not tax advice.', footerPopular: '', notFound: 'This page does not exist.',
  readMore: 'Read more',
};
export function t(lang: Locale) { return lang === 'en' ? en : it; }
