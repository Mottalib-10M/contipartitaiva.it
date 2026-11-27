/** Petits outils communs aux mini-simulateurs (fichier ignoré par le registre : préfixe « _ »). */
import { formatMoney, formatPercent, formatNumber, displayDate } from '../format';
import type { MiniInput } from '../mini-types';
import { P, annoDi, isoDe, type Anno } from '../engine';
/** Le personnage d'exemple unique du site (params-2026.json, trame 2026-11-26). */
export const EX = P.exemple.valeurs;
export type L = 'it' | 'en';
export const T = <A>(l: L, it: A, en: A) => (l === 'en' ? en : it);
export const eur = (x: number, l: L, d = 2) => formatMoney(x, Number.isInteger(x) && d === 2 ? 0 : d, l);
export const pct = (x: number, l: L, d = 0) => formatPercent(x, d, l);
export const num = (x: number, l: L, d = 0) => formatNumber(x, d, l);
/** « 30 giugno 2026 » / « 30 June 2026 ». */
export const data = (iso: string, l: L) => displayDate(iso, l === 'en' ? 'en-GB' : 'it-IT');
export const siNo = (l: L) => [{ value: '0', label: 'No' }, { value: '1', label: T(l, 'Sì', 'Yes') }];
export const annoFeld = (l: L, avance = true, def = 2026): MiniInput => ({ id: 'anno', label: T(l, 'Anno', 'Year'), def, options: [{ value: '2026', label: '2026' }, { value: '2027', label: '2027' }], avance });
export const annoDe = (v: Record<string, number>): Anno => annoDi(v.anno);
const MESI = { it: ['gennaio', 'febbraio', 'marzo', 'aprile', 'maggio', 'giugno', 'luglio', 'agosto', 'settembre', 'ottobre', 'novembre', 'dicembre'], en: ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'] };
export const meseNome = (m: number, l: L) => MESI[l][Math.min(12, Math.max(1, Math.round(m))) - 1];
export const meseOpzioni = (l: L) => MESI[l].map((m, i) => ({ value: String(i + 1), label: m.charAt(0).toUpperCase() + m.slice(1) }));
export const giornoFeld = (l: L, def: number, label?: string): MiniInput => ({ id: 'giorno', label: label ?? T(l, 'Giorno', 'Day'), def, max: 31 });
export const meseFeld = (l: L, def: number, label?: string): MiniInput => ({ id: 'mese', label: label ?? T(l, 'Mese', 'Month'), def, options: meseOpzioni(l) });
export const isoDa = (v: Record<string, number>) => isoDe(annoDe(v), Math.round(v.mese || 1), Math.round(v.giorno || 1));
/** Chemin d'une page du site dans la langue (lien de l'« étape suivante », sans importer le routeur côté client). */
export const pagina = (l: L, it: string, en: string) => `/${l}/${l === 'en' ? en : it}/`;
