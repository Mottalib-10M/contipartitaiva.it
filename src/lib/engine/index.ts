/**
 * Moteur du site (fonctions pures). Toutes les valeurs viennent de `data/params-2026.json` (RECETTE §4) ;
 * chaque règle cite son texte en commentaire. Tests : engine.test.ts.
 */
import raw from '../../data/params-2026.json';
export const P = raw;
export type Params = typeof raw;
export type SourceKey = keyof typeof raw.sources;
export type Anno = 2026 | 2027;
export const ANNI: Anno[] = [2026, 2027];
export type Valori = (typeof raw.anni)['2026'];
export const J = (a: Anno): Valori => raw.anni[String(a) as '2026'] as Valori;
export const annoDi = (x: number): Anno => (x === 2027 ? 2027 : 2026);
export const c2 = (x: number) => Math.round((x + Number.EPSILON) * 100) / 100;
const pos = (x: number) => (Number.isFinite(x) && x > 0 ? x : 0);

/* ---------------------------------------------------------------- dates */
const iso = (d: Date) => d.toISOString().slice(0, 10);
const D = (y: number, m: number, d: number) => new Date(Date.UTC(y, m - 1, d));
export const isoDe = (y: number, m: number, d: number) => iso(D(y, m, Math.min(d, new Date(Date.UTC(y, m, 0)).getUTCDate())));
export const addGiorni = (s: string, n: number) => { const d = new Date(s + 'T00:00:00Z'); d.setUTCDate(d.getUTCDate() + n); return iso(d); };
/** Pâques (algorithme de Meeus) : le lundi de Pâques est férié en Italie. */
function pasqua(y: number) {
  const a = y % 19, b = Math.floor(y / 100), c = y % 100, d = Math.floor(b / 4), e = b % 4, f = Math.floor((b + 8) / 25), g = Math.floor((b - f + 1) / 3);
  const h = (19 * a + b - d - g + 15) % 30, i = Math.floor(c / 4), k = c % 4, l = (32 + 2 * e + 2 * i - h - k) % 7, m = Math.floor((a + 11 * h + 22 * l) / 451);
  const mese = Math.floor((h + l - 7 * m + 114) / 31), giorno = ((h + l - 7 * m + 114) % 31) + 1;
  return iso(D(y, mese, giorno));
}
/** Fêtes nationales (L. 260/1949 art. 2, texte en vigueur au 1/1/2026 lu sur normattiva le 2026-11-26 : le 4 octobre y figure). */
export function festivi(y: number): string[] {
  const fissi = ['01-01', '01-06', '04-25', '05-01', '06-02', '08-15', '10-04', '11-01', '12-08', '12-25', '12-26'];
  return [...fissi.map((md) => `${y}-${md}`), addGiorni(pasqua(y), 1)];
}
export const lavorativo = (s: string) => { const d = new Date(s + 'T00:00:00Z').getUTCDay(); return d !== 0 && d !== 6 && !festivi(+s.slice(0, 4)).includes(s); };
/** Échéance qui tombe un samedi ou un jour férié : premier jour ouvrable suivant (TU versamenti art. 8 c. 1). */
export const proroga = (s: string) => { let x = s; while (!lavorativo(x)) x = addGiorni(x, 1); return x; };
/** Versamento mensile : il 16 ; quelli che scadono dal 1° al 20 agosto si pagano entro il 20 (istruzioni Redditi PF 2026 §7 ; TU versamenti art. 11). */
export const scadenzaMese = (y: number, m: number, anno: Anno) => { const t = J(anno).termini; return proroga(isoDe(y, m, m === 8 ? t.agostoGiorno : t.versamentoGiorno)); };

/* ---------------------------------------------------------------- INPS Gestione separata */
export type CategoriaGS = 'senzaCassa' | 'altraCopertura';
/** Contributi GS di un professionista : aliquota × reddito fino al massimale ; mesi accreditati in proporzione al minimale (circ. INPS 8/2026 §6). */
export function contributiGS(reddito: number, cat: CategoriaGS, anno: Anno) {
  const g = J(anno).gs;
  const aliquota = cat === 'altraCopertura' ? g.aliquotaAltraCopertura : g.aliquotaSenzaCassa;
  const base = Math.min(pos(reddito), g.massimale);
  const contributi = c2(base * aliquota);
  const mesi = Math.min(12, Math.floor((12 * base) / g.minimale + 1e-9));
  const minimo = c2(g.minimale * aliquota);
  return { aliquota, base, contributi, mesi, minimo, oltreMassimale: pos(reddito) > g.massimale, massimale: g.massimale, minimale: g.minimale, pubblicato: g.pubblicato };
}

/* ---------------------------------------------------------------- IRPEF */
/** Imposta lorda per scaglioni (art. 11 TUIR ; art. 11 TU redditi dal 2027) : prima delle detrazioni e delle addizionali. */
export function irpefLorda(imponibile: number, anno: Anno) {
  let resto = pos(imponibile), prec = 0, tot = 0;
  const righe: Array<{ fino: number | null; aliquota: number; imposta: number }> = [];
  for (const [lim, al] of J(anno).irpef.scaglioni as Array<[number | null, number]>) {
    const tetto = lim ?? Infinity;
    const q = Math.max(0, Math.min(resto, tetto - prec));
    const imp = c2(q * al);
    righe.push({ fino: lim, aliquota: al, imposta: imp });
    tot += imp; resto -= q; prec = tetto;
    if (resto <= 0) break;
  }
  return { imposta: c2(tot), righe };
}
/** Quanto accantonare in regime ordinario : GS sul reddito, poi IRPEF lorda sul reddito al netto dei contributi (deducibili, art. 10 TUIR). */
export function accantonamento(ricavi: number, spese: number, cat: CategoriaGS, anno: Anno) {
  const reddito = Math.max(0, pos(ricavi) - pos(spese));
  const gs = contributiGS(reddito, cat, anno);
  const imponibile = Math.max(0, reddito - gs.contributi);
  const irpef = irpefLorda(imponibile, anno);
  const totale = c2(gs.contributi + irpef.imposta);
  return { reddito, gs, imponibile, irpef, totale, mensile: c2(totale / 12), quota: reddito ? totale / reddito : 0 };
}

/* ---------------------------------------------------------------- fattura */
export interface FatturaIn { compenso: number; rivalsa: boolean; aliquotaIva: number; sostituto: boolean; forfettario: boolean; anno: Anno }
/**
 * Fattura di un professionista : rivalsa INPS 4 % (L. 662/1996 art. 1 c. 212) che entra nel compenso, IVA sull'insieme
 * (art. 13 DPR 633/72), ritenuta 20 % sull'insieme se il cliente è sostituto d'imposta (art. 25 DPR 600/73 ; TU versamenti
 * art. 38). Forfettario : niente IVA né ritenuta (L. 190/2014 c. 58, 67 ; TU redditi artt. 234-235), bollo 2 € oltre 77,47 €.
 */
export function fattura(f: FatturaIn) {
  const v = J(f.anno);
  const compenso = pos(f.compenso);
  const rivalsa = f.rivalsa ? c2(compenso * v.gs.rivalsa) : 0;
  const imponibile = c2(compenso + rivalsa);
  const iva = f.forfettario ? 0 : c2(imponibile * pos(f.aliquotaIva));
  const ritenuta = f.forfettario || !f.sostituto ? 0 : c2(imponibile * v.ritenuta.autonomo);
  const bollo = (f.forfettario || iva === 0) && imponibile > v.bollo.soglia ? v.bollo.importo : 0;
  const totale = c2(imponibile + iva + bollo);
  return { compenso, rivalsa, imponibile, iva, ritenuta, bollo, totale, netto: c2(totale - ritenuta) };
}

/** Split payment (art. 17-ter DPR 633/72 ; TU IVA art. 65) : escluso se i compensi sono soggetti a ritenuta (c. 6) o in forfettario. */
export function splitPayment(o: { imponibile: number; aliquotaIva: number; clientePA: boolean; ritenuta: boolean; forfettario: boolean }) {
  const imponibile = pos(o.imponibile);
  const applicabile = o.clientePA && !o.ritenuta && !o.forfettario;
  const iva = o.forfettario ? 0 : c2(imponibile * pos(o.aliquotaIva));
  return { applicabile, imponibile, iva, incasso: applicabile ? imponibile : c2(imponibile + iva), ivaVersataDalCliente: applicabile ? iva : 0 };
}

/* ---------------------------------------------------------------- prestazione occasionale */
/**
 * Ricevuta occasionale : ritenuta 20 % sul lordo se il committente è sostituto (TU versamenti art. 38) ; oltre 5.000 € di
 * compensi nell'anno, contributi GS sull'eccedenza (DL 269/2003 art. 44 c. 2), 1/3 a carico del lavoratore (circ. INPS 8/2026).
 */
export function occasionale(o: { compenso: number; cumuloPrima: number; sostituto: boolean; altraCopertura: boolean; anno: Anno }) {
  const v = J(o.anno);
  const lordo = pos(o.compenso), prima = pos(o.cumuloPrima);
  const eccedenza = Math.max(0, prima + lordo - Math.max(prima, v.gs.sogliaOccasionale));
  const quotaSoggetta = Math.min(lordo, eccedenza);
  const aliquota = o.altraCopertura ? v.gs.aliquotaAltraCopertura : v.gs.aliquotaOccasionali;
  const contributi = c2(quotaSoggetta * aliquota);
  const quotaLavoratore = c2(contributi * v.gs.quotaLavoratore);
  const ritenuta = o.sostituto ? c2(lordo * v.ritenuta.autonomo) : 0;
  const bollo = lordo > v.bollo.soglia ? v.bollo.importo : 0;
  return { lordo, quotaSoggetta, aliquota, contributi, quotaLavoratore, quotaCommittente: c2(contributi - quotaLavoratore), ritenuta, bollo, netto: c2(lordo - ritenuta - quotaLavoratore), iscrizione: prima + lordo > v.gs.sogliaOccasionale };
}

/* ---------------------------------------------------------------- scadenze fatture e IVA */
/** Fattura immediata : entro 12 giorni dall'operazione ; differita e servizi UE (art. 7-ter) : entro il 15 del mese successivo (art. 21 c. 4 DPR 633/72 ; TU IVA art. 72 c. 4). */
export function terminiFattura(dataOperazione: string, tipo: 'immediata' | 'differita' | 'ue', anno: Anno) {
  const t = J(anno).termini;
  if (tipo === 'immediata') return { ultimoGiorno: addGiorni(dataOperazione, t.fattura) };
  const [y, m] = dataOperazione.split('-').map(Number);
  return { ultimoGiorno: m === 12 ? isoDe(y + 1, 1, t.differitaGiorno) : isoDe(y, m + 1, t.differitaGiorno) };
}
/** Bollo virtuale sulle e-fatture : 2 € per fattura senza IVA oltre 77,47 € ; scadenze trimestrali con rinvio sotto 5.000 € (DM 17/6/2014 art. 6 ; DL 124/2019 art. 17 c. 1-bis ; guida dell'Agenzia, giugno 2026). */
export function bolloTrimestri(fatture: number[], anno: number) {
  const b = J(annoDi(anno)).bollo;
  const imp = fatture.map((n) => c2(Math.max(0, Math.round(n)) * b.importo));
  const base = [isoDe(anno, 5, 31), isoDe(anno, 9, 30), isoDe(anno, 11, 30), isoDe(anno + 1, 2, new Date(Date.UTC(anno + 1, 2, 0)).getUTCDate())];
  const scad = [...base];
  // « inferiore a 5.000 euro » (DL 124/2019 art. 17 c. 1-bis) : strictement inférieur.
  if (imp[0] < b.sogliaRinvio) scad[0] = base[1];
  if (imp[0] + imp[1] < b.sogliaRinvio) { scad[0] = base[2]; scad[1] = base[2]; }
  const codici = ['2521', '2522', '2523', '2524'];
  return imp.map((importo, i) => ({ trimestre: i + 1, importo, scadenza: proroga(scad[i]), codice: codici[i] }));
}

/* ---------------------------------------------------------------- acconti e Redditi PF */
/** Acconti IRPEF / sostitutiva : 100 % dell'imposta dell'anno prima (TU versamenti art. 72 c. 1) ; ISA e forfettari 50/50 (c. 4), altri 40/60 ; nulla fino a 51,65 € ; unica rata a novembre se la prima « non supera euro 103 » (DPR 435/2001 art. 17 c. 3).
 *  Le istruzioni Redditi PF 2026 danno la stessa regola in totale (unica soluzione sotto 257,52 €, il cui 40 % è 103 €) ; per chi versa 50/50 si tiene la lettera della legge, più prudente. */
export function acconti(imposta: number, isa: boolean, annoVersamento: Anno) {
  const a = J(annoVersamento).acconti;
  const tot = c2(pos(imposta) * a.quota);
  const giugno = proroga(isoDe(annoVersamento, 6, 30)), novembre = proroga(isoDe(annoVersamento, 11, 30));
  if (tot <= a.sogliaNessuno) return { dovuto: false, primo: 0, secondo: 0, giugno, novembre, unica: false, totale: 0 };
  const [q1] = isa ? a.isa : a.altri;
  let primo = c2(tot * q1);
  const unica = primo <= a.sogliaPrimaRata;
  if (unica) primo = 0;
  return { dovuto: true, primo, secondo: c2(tot - primo), giugno, novembre, unica, totale: tot };
}
/** Calendario della dichiarazione dei redditi nell'anno `anno` (redditi dell'anno precedente). */
export function calendarioRedditi(anno: Anno) {
  const a = J(anno).acconti;
  const giugno = proroga(isoDe(anno, 6, 30));
  return { saldo: giugno, saldoMaggiorato: proroga(addGiorni(isoDe(anno, 6, 30), 30)), maggiorazione: a.maggiorazioneDifferimento, invio: proroga(isoDe(anno, 10, 31)), secondoAcconto: proroga(isoDe(anno, 11, 30)) };
}
/** Rate mensili di pari importo (TU versamenti art. 10) : il 16 di ogni mese (20 agosto), ultima entro il 16 dicembre.
 *  Interessi al 4 % annuo, metodo commerciale (DM 21/5/2009 art. 5 ; istruzioni Redditi PF 2026 §7) : la seconda rata in proporzione
 *  ai giorni dalla prima (0,18 % dal 30 giugno o dal 30 luglio, 0,33 % dal 16 marzo), poi 0,33 % in più per ogni mese. */
export function piano(importo: number, rate: number, primaScadenza: string, anno: Anno) {
  const a = J(anno).acconti;
  const [y, m] = primaScadenza.split('-').map(Number);
  const maxRate = 12 - m + 1;
  const n = Math.max(1, Math.min(Math.round(rate), maxRate));
  const quota = c2(pos(importo) / n);
  const giorni = ((J(anno).termini.versamentoGiorno - Math.min(30, Number(primaScadenza.slice(8)))) % 30 + 30) % 30 || 30;
  const primoTasso = Math.round((a.interesseAnnuo * giorni / 360) * 10000) / 10000;
  return Array.from({ length: n }, (_, i) => {
    const data = i === 0 ? primaScadenza : scadenzaMese(y, m + i, anno);
    const tasso = i === 0 ? 0 : primoTasso + a.interesseRateMensile * (i - 1);
    const interessi = c2(quota * tasso);
    return { n: i + 1, data, quota, tasso, interessi, totale: c2(quota + interessi) };
  });
}
/** Dichiarazione IVA annuale (anno d'imposta `anno`) : invio dal 1° febbraio al 30 aprile dell'anno dopo, saldo il 16 marzo (DPR 322/98 art. 8). */
export function calendarioIva(anno: number) {
  return { invioDal: isoDe(anno + 1, 2, 1), invioEntro: proroga(isoDe(anno + 1, 4, 30)), saldo: proroga(isoDe(anno + 1, 3, 16)), acconto: proroga(isoDe(anno, 12, 27)) };
}

/* ---------------------------------------------------------------- apertura, chiusura, VIES */
export const termine30 = (data: string, anno: Anno) => proroga(addGiorni(data, J(anno).termini.inizioAttivita));
/** VIES : esclusione presunta dopo 4 trimestri consecutivi senza elenchi riepilogativi (art. 35 c. 15-bis DPR 633/72 ; TU IVA art. 68 c. 9). */
export function viesEsclusione(anno: number, trimestre: number) {
  const k = J(annoDi(anno)).termini.viesTrimestri;
  const idx = anno * 4 + (trimestre - 1) + k + 1;
  return { anno: Math.floor(idx / 4), trimestre: (idx % 4) + 1, trimestriVuoti: k };
}

/* ---------------------------------------------------------------- ATECO e coefficienti */
/** Gruppo dell'allegato D (codici ATECO 2007, art. 235 c. 6 TU redditi) per un codice « 62.01 » o « 47.81 ».
 *  `ambiguo` : divisione 46 o 47 senza le cifre che decidono il gruppo. */
export function gruppoAteco(codice: string) {
  const m = codice.trim().replace(',', '.').match(/^(\d{2})(?:\.(\d{1,2}))?/);
  if (!m) return null;
  const div = Number(m[1]);
  if (!sezioneAteco(div)) return null;
  if (((div === 46 || div === 47) && !m[2]) || (div === 47 && m[2] === '8')) return { gruppo: null, ambiguo: true, divisione: div };
  const x = div + Number(((m[2] ?? '') + '00').slice(0, 2)) / 100;
  const n = (s: string) => { const [a, b = ''] = s.split('.'); return Number(a) + Number((b + '00').slice(0, 2)) / 100; };
  const g = P.coefficienti.find((g) => g.da.some(([da, a]) => x >= n(da) - 1e-9 && x <= n(a) + 1e-9)) ?? P.coefficienti[P.coefficienti.length - 1];
  return { gruppo: g, ambiguo: false, divisione: div };
}
/** Sezione ATECO 2007 (NACE Rev. 2) di una divisione a due cifre. */
export function sezioneAteco(div: number) {
  const T: Array<[number, number, string]> = [[1, 3, 'A'], [5, 9, 'B'], [10, 33, 'C'], [35, 35, 'D'], [36, 39, 'E'], [41, 43, 'F'], [45, 47, 'G'], [49, 53, 'H'], [55, 56, 'I'], [58, 63, 'J'], [64, 66, 'K'], [68, 68, 'L'], [69, 75, 'M'], [77, 82, 'N'], [84, 84, 'O'], [85, 85, 'P'], [86, 88, 'Q'], [90, 93, 'R'], [94, 96, 'S'], [97, 98, 'T'], [99, 99, 'U']];
  return T.find(([a, b]) => div >= a && div <= b)?.[2] ?? null;
}

/* ---------------------------------------------------------------- forfettario : accesso (statut seulement, pas de calcul d'impôt) */
export function accessoForfettario(o: { ricavi: number; dipendente: number; rapportoCessato: boolean; clienteExDatore: boolean; anno: Anno }) {
  const f = J(o.anno).forfettario;
  const cause: string[] = [];
  if (pos(o.ricavi) > f.sogliaRicavi) cause.push('ricavi');
  if (!o.rapportoCessato && pos(o.dipendente) > f.sogliaDipendente) cause.push('dipendente');
  if (o.clienteExDatore) cause.push('exDatore');
  return { ammesso: cause.length === 0, cause, soglia: f.sogliaRicavi, sogliaDipendente: f.sogliaDipendente };
}
