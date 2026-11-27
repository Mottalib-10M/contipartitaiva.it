import { gruppoAteco, sezioneAteco } from '../engine';
import { T, pct, type L, pagina } from './_kit';
import type { MiniSpec } from '../mini-types';
/** Codice ATECO : section et groupe de l'annexe D. Saisie numérique « 62.01 ». */
export default (l: L): MiniSpec => ({
  title: T(l, 'Leggi il tuo codice ATECO', 'Read your ATECO code'),
  cta: T(l, 'Vedi tutti i tuoi adempimenti', 'See all your obligations'),
  ensuite: { texte: T(l, 'Indica questo codice nel modello AA9/12 quando apri la partita IVA; nel forfettario il reddito è la parte dei ricavi data dal coefficiente.', 'Enter this code on form AA9/12 when you open your VAT number; under the flat-rate scheme, income is the share of revenue given by the coefficient.'), lien: [T(l, 'Entro quando aprire la partita IVA →', 'Deadline to open your VAT number →'), pagina(l, 'aprire-partita-iva', 'open-vat-number')] },
  exemple: (v) => T(l, `Esempio: codice ${v.codice.toFixed(2)} (produzione di software)`, `Example: code ${v.codice.toFixed(2)} (software development)`),
  inputs: [{ id: 'codice', label: T(l, 'Le prime quattro cifre del codice (es. 62.01)', 'First four digits of the code (e.g. 62.01)'), def: 62.01, decimals: 2, max: 99.99 }],
  run: (v) => {
    const s = v.codice.toFixed(2);
    const g = gruppoAteco(s);
    if (!g) return { vide: true, head: [T(l, 'Codice', 'Code'), '—'], rows: [], alert: T(l, 'Questa divisione non esiste: controlla le prime due cifre.', 'This division does not exist: check the first two digits.') };
    const sez = sezioneAteco(g.divisione);
    if (g.ambiguo || !g.gruppo) return { head: [T(l, 'Sezione', 'Section'), sez ?? '—'], rows: [], alert: T(l, 'Servono anche le cifre dopo il punto per sapere il gruppo.', 'The digits after the point are needed to know the group.') };
    return {
      head: [T(l, 'Coefficiente di redditività (forfettario)', 'Profitability coefficient (flat-rate scheme)'), pct(g.gruppo.coeff, l)],
      rows: [[T(l, 'Settore', 'Sector'), l === 'en' ? g.gruppo.en : g.gruppo.it], [T(l, 'Sezione ATECO 2007', 'ATECO 2007 section'), sez ?? '—'], [T(l, 'Gruppo nella tabella di legge', 'Group in the statutory table'), `${g.gruppo.gruppo}`]],
      note: T(l, 'È la parte dei ricavi che conta come reddito nel forfettario. Si legge ancora sui codici ATECO 2007.', 'It is the share of revenue that counts as income under the flat-rate scheme. It is still read on ATECO 2007 codes.'),
      sources: T(l, 'TU imposte sui redditi, art. 235 c. 6 e allegato D; L. 190/2014, allegato 4.', 'Consolidated income tax code, art. 235(6) and annex D; Law 190/2014, annex 4.'),
    };
  },
});
