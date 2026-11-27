import { route, type Locale } from './routes';
import { PAGES, pageById } from '../lib/guides';
export interface NavLink { href: string; label: string } export interface NavCategory { label: string; links: NavLink[] }
const CORE: Record<Locale, Record<string, string>> = {
  it: { home: 'I tuoi adempimenti', method: 'Metodo e fonti', about: 'Chi siamo', widget: 'Inserisci il calcolatore', contact: 'Contatti', editorial: 'Politica editoriale', privacy: 'Privacy', terms: 'Note legali', cookies: 'Cookie' },
  en: { home: 'Your obligations', method: 'Method and sources', about: 'About', widget: 'Embed the calculator', contact: 'Contact', editorial: 'Editorial policy', privacy: 'Privacy', terms: 'Legal notice', cookies: 'Cookies' },
};
export const label = (id: string, lang: Locale) => CORE[lang][id] ?? pageById(id)?.[lang].nav ?? id;
const link = (id: string, lang: Locale): NavLink => ({ href: route(id, lang), label: label(id, lang) });
// Trame 2026-11-25 (§17.9) : menu par situation, ≤ 7 rubriques, ≤ 7 liens, une ligne `sub` ; libellés courts (en-tête à 1 024 px).
const SITUAZIONI: Array<{ it: [string, string]; en: [string, string]; ids: string[] }> = [
  { it: ['Contributi', 'INPS, Gestione separata, lavoro occasionale'], en: ['Contributions', 'INPS separate scheme, occasional work'], ids: ['gestione-separata-inps', 'iscrizione-gestione-separata', 'prestazione-occasionale'] },
  { it: ['Fatture', 'Cosa scrivere, entro quando, ritenuta e bollo'], en: ['Invoices', 'What to write, by when, withholding and stamp duty'], ids: ['fattura-elettronica', 'fattura-differita', 'bollo-fattura-elettronica', 'ritenuta-d-acconto', 'ricevuta-fiscale'] },
  { it: ['IVA', 'Reverse charge, split payment, estero, dichiarazione'], en: ['VAT', 'Reverse charge, split payment, EU, annual return'], ids: ['reverse-charge', 'split-payment', 'partita-iva-comunitaria', 'dichiarazione-iva'] },
  { it: ['Tasse', 'Quanto mettere da parte, F24, acconti e scadenze'], en: ['Taxes', 'How much to set aside, F24, instalments, deadlines'], ids: ['costi-partita-iva', 'modello-f24', 'f24-semplificato', 'pagare-f24-online', 'tasse-partita-iva', 'modello-redditi-pf'] },
  { it: ['Apri o chiudi', 'Apertura, codice ATECO, chiusura'], en: ['Open or close', 'Opening, ATECO code, closing'], ids: ['partita-iva', 'aprire-partita-iva', 'codice-ateco', 'partita-iva-e-lavoro-dipendente', 'chiudere-partita-iva'] },
];
export const navCategories = (lang: Locale): Array<NavCategory & { sub: string }> => SITUAZIONI.map((s) => ({ label: s[lang][0], sub: s[lang][1], links: s.ids.filter((id) => pageById(id)).map((id) => link(id, lang)) })).filter((c) => c.links.length);
// Toutes les pages du contenu sont dans le menu (test du site).
export const pagesHorsMenu = () => PAGES.filter((p) => !SITUAZIONI.some((s) => s.ids.includes(p.id))).map((p) => p.id);
export const navDirect = (_lang: Locale): NavLink[] => [];
export const footerColumns = (lang: Locale): NavCategory[] => [...navCategories(lang), { label: lang === 'it' ? 'Il sito' : 'Site', links: ['home', 'method', 'about', 'contact', 'editorial', 'widget', 'terms', 'privacy', 'cookies'].map((i) => link(i, lang)) }];
export const popularLinks = (_lang: Locale): NavLink[] => [];
