/** Configuration centrale du site (générée par new-site.py). */
export const SITE_URL = "https://contipartitaiva.it";
export const SITE_NAMES: Record<string, string> = {"it": "Conti Partita IVA", "en": "Conti Partita IVA"};
// Partie du nom affichée en couleur dans l'en-tête (RECETTE §10.3), « » pour aucune.
export const BRAND_ACCENT = "";
export const LANG_TAGS: Record<string, string> = {"it": "it-IT", "en": "en-IT"};
export const OG_LOCALES: Record<string, string> = {"it": "it_IT", "en": "en_GB"};
export const LOCALE_TAG = 'it-IT';
export const CURRENCY = 'EUR';
export const YEAR = 2026;
/** Année de création du site — signal d'ancienneté (RECETTE §8.0). */
export const SITE_FOUNDED = '2026-11-26';
/** Date du dernier changement, tirée de git par scripts/date-maj.mjs (prebuild, MASTERFACTORY IV.8.2). */
export { date as LAST_UPDATED } from './date-maj.json';
export const AUTHOR_NAME = 'Radif Partners';
export const AUTHOR_ROLE: Record<string, string> = {"it": "Editore di simulatori indipendenti per chi ha la partita IVA in Italia: contributi Gestione separata INPS, ritenuta d'acconto, fattura elettronica e bollo, F24, reverse charge, split payment, acconti e scadenze", "en": "Publisher of independent calculators for the self-employed with an Italian VAT number: INPS separate scheme contributions, withholding tax, e-invoices and stamp duty, F24 payments, reverse charge, split payment, tax instalments and deadlines"};
export const AUTHOR_DESC: Record<string, string> = {"it": "Radif Partners legge per ogni simulatore la fonte ufficiale: il decreto IVA (d.P.R. 633/1972), il decreto sull'accertamento (d.P.R. 600/1973), la legge 190 del 2014, i nuovi testi unici dell'IVA, delle imposte sui redditi e dei versamenti pubblicati in Gazzetta Ufficiale, le circolari INPS dell'anno. Da queste regole il browser calcola i tuoi contributi, il netto di una fattura, le scadenze al giorno e i codici da scrivere nell'F24. Non esaminiamo il singolo caso, non siamo uno studio di commercialisti e non ti indirizziamo a nessuno.", "en": "Radif Partners reads the official source behind every calculator: the Italian VAT decree (Presidential Decree 633/1972), the assessment decree (600/1973), Law 190/2014, the new consolidated codes on VAT, income tax and payments published in the Gazzetta Ufficiale, and the year's INPS circulars. From those rules your browser works out your contributions, the net of an invoice, your deadlines to the day and the codes to write on the F24. We do not review individual cases, we are not an accountancy firm and we refer you to no one."};
/** Sujets sur lesquels l'editeur est competent (schema.org knowsAbout). Ce sont les
 *  themes reellement traites par le site, pas une liste de mots-cles : un sujet
 *  declare ici sans page qui le couvre est une declaration fausse. */
export const KNOWS_ABOUT: Record<string, string[]> = {"it": ["Gestione separata INPS: aliquote, minimale e massimale", "Ritenuta d'acconto sui compensi di lavoro autonomo", "Fattura elettronica, fattura differita e imposta di bollo", "Modello F24, codici tributo e compensazioni", "Reverse charge e split payment", "Apertura, chiusura e partita IVA comunitaria (VIES)", "Acconti e saldo dell'IRPEF", "Prestazione occasionale"], "en": ["INPS separate scheme: rates, minimum and ceiling", "Withholding tax on self-employed fees in Italy", "Italian e-invoicing, deferred invoices and stamp duty", "F24 payment form, tax codes and offsets", "Reverse charge and split payment in Italy", "Opening and closing an Italian VAT number, VIES", "Italian income tax instalments", "Occasional self-employed work in Italy"]};
export const CONTACT_EMAIL = "contatti@contipartitaiva.it";
export const THEME_COLOR = '#0B5D3B';
export const LOGO_SYMBOL = 'CP';
export const BING_VERIFY_CODE = '';
export const GOOGLE_VERIFY_CODE = '';
/** Régime : 'none' pour tous les sites (RECETTE §15.6, décision de l'éditeur du 2026-10-06) :
 *  aucun bandeau ; Clarity chargé en mode sans cookie (consentv2 denied) ; GA4 avec cookies si GA4_ID.
 *  'opt-in' / 'notice' ne servent plus qu'aux sites anciens qui les portent encore. */
export const CONSENT_MODE: 'opt-in' | 'notice' | 'none' = 'none';
/** Propriété Google Analytics 4 (décision de l'éditeur du 2026-10-17, RECETTE §15.6) : GA4 normal,
 *  avec cookies _ga / _ga_<ID> (390 jours), sans bandeau, publicité refusée. Créée par
 *  `seo-platform/scripts/create-ga4.ts accounts/372759688` (RECETTE §15.3, étape 15), puis
 *  pages légales régénérées : `python3 scripts/gen-legal-pages.py .`. Vide = pas de GA4. */
export const GA4_ID = 'G-HFM9CTBDKD';
/** Projet Microsoft Clarity (compte amradif), chargé sans cookie. Vide = aucune mesure. */
export const CLARITY_ID = 'zkwwv7dktn';
export const INDEXNOW_KEY = 'a3ca312a8db52cf8bb9f42579c114426';

/* ------------------------------------------------------------------------- *
 * IDENTITÉ LÉGALE — À COMPLÉTER AVANT LA MISE EN LIGNE
 * Ces champs alimentent la mention légale du pays, la politique de confidentialité,
 * la page contact et le schema Organization. Un champ vide s'affiche en jaune
 * sur le site. Contrôle : `npm run check:legal`.
 * ------------------------------------------------------------------------- */
export interface LegalHosting { name: string; address: string; phone: string; url: string }
export interface LegalIdentity {
  entityName: string; legalForm: string; street: string; postalCode: string; city: string;
  country: string; phone: string; registerLabel: string; registerNumber: string;
  vatLabel: string; vatNumber: string; jurisdiction: string;
  supervisoryAuthority: string; supervisoryAuthorityUrl: string; hosting: LegalHosting;
}
export const LEGAL: LegalIdentity = {
  entityName: "Radif Partners",  // raison sociale (portefeuille : Radif Partners)
  legalForm: '',             // ex. entreprise individuelle, SASU, GmbH, eenmanszaak
  street: "49 rue du Ressort",
  postalCode: "63000",
  city: "Clermont-Ferrand",
  country: "Francia / France",
  phone: '',                 // ligne de contact publiée
  registerLabel: "SIREN",
  registerNumber: '',
  vatLabel: "VAT",
  vatNumber: '',             // laisser vide si non assujetti
  jurisdiction: "France",
  supervisoryAuthority: "Commission nationale de l'informatique et des libertés (CNIL)",
  supervisoryAuthorityUrl: "https://www.cnil.fr",
  hosting: { name: 'GitHub, Inc. (GitHub Pages)', address: '88 Colin P Kelly Jr Street, San Francisco, CA 94107, United States', phone: '', url: 'https://pages.github.com' },
};

/** Champs sans lesquels le site ne doit pas être mis en ligne. */
export const LEGAL_REQUIRED: Array<keyof LegalIdentity> = ['entityName', 'street', 'postalCode', 'city']; // legalForm vide à dessein, convention du portefeuille (2026-11-13)

/** Profils publics de l'auteur (schema.org sameAs). Laisser vide si aucun. */
export const AUTHOR_SAME_AS: string[] = [];

/** Rythme de revue éditoriale annoncé sur le site, en mois. */
export const REVIEW_CYCLE_MONTHS = 12;
