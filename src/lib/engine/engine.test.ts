import { describe, it, expect } from 'vitest';
import * as M from './index';

describe('Gestione separata (circ. INPS 8/2026)', () => {
  it('26,07 % fino al massimale, mesi in proporzione al minimale', () => {
    const r = M.contributiGS(48000, 'senzaCassa', 2026);
    expect(r.contributi).toBe(12513.6);
    expect(r.mesi).toBe(12);
    const b = M.contributiGS(9404, 'senzaCassa', 2026);
    expect(b.mesi).toBe(6);
    const t = M.contributiGS(200000, 'altraCopertura', 2026);
    expect(t.contributi).toBe(M.c2(122295 * 0.24));
    expect(t.oltreMassimale).toBe(true);
    expect(M.contributiGS(18808, 'senzaCassa', 2026).minimo).toBe(4903.25);
  });
});

describe('IRPEF per scaglioni', () => {
  it('23 / 33 / 43 %', () => {
    expect(M.irpefLorda(28000, 2026).imposta).toBe(6440);
    expect(M.irpefLorda(50000, 2026).imposta).toBe(6440 + 7260);
    expect(M.irpefLorda(60000, 2027).imposta).toBe(6440 + 7260 + 4300);
    expect(M.irpefLorda(-5, 2026).imposta).toBe(0);
  });
  it('accantonamento in ordinario', () => {
    const a = M.accantonamento(62000, 14000, 'senzaCassa', 2026);
    expect(a.reddito).toBe(48000);
    expect(a.imponibile).toBe(M.c2(48000 - 12513.6));
    expect(a.totale).toBe(M.c2(12513.6 + M.irpefLorda(48000 - 12513.6, 2026).imposta));
  });
});

describe('Fattura', () => {
  it('ordinario: rivalsa 4 %, IVA 22 %, ritenuta 20 % su compenso + rivalsa', () => {
    const f = M.fattura({ compenso: 2000, rivalsa: true, aliquotaIva: 0.22, sostituto: true, forfettario: false, anno: 2026 });
    expect(f.rivalsa).toBe(80); expect(f.imponibile).toBe(2080); expect(f.iva).toBe(457.6); expect(f.ritenuta).toBe(416);
    expect(f.bollo).toBe(0); expect(f.totale).toBe(2537.6); expect(f.netto).toBe(2121.6);
  });
  it('cliente privato: nessuna ritenuta ; forfettario: niente IVA, bollo oltre 77,47 €', () => {
    expect(M.fattura({ compenso: 500, rivalsa: false, aliquotaIva: 0.22, sostituto: false, forfettario: false, anno: 2026 }).ritenuta).toBe(0);
    const f = M.fattura({ compenso: 1000, rivalsa: true, aliquotaIva: 0.22, sostituto: true, forfettario: true, anno: 2026 });
    expect(f.iva).toBe(0); expect(f.ritenuta).toBe(0); expect(f.bollo).toBe(2); expect(f.totale).toBe(1042);
    expect(M.fattura({ compenso: 77.47, rivalsa: false, aliquotaIva: 0, sostituto: false, forfettario: true, anno: 2026 }).bollo).toBe(0);
  });
  it('split payment escluso con ritenuta', () => {
    expect(M.splitPayment({ imponibile: 1000, aliquotaIva: 0.22, clientePA: true, ritenuta: false, forfettario: false }).incasso).toBe(1000);
    expect(M.splitPayment({ imponibile: 1000, aliquotaIva: 0.22, clientePA: true, ritenuta: true, forfettario: false }).applicabile).toBe(false);
  });
});

describe('Prestazione occasionale', () => {
  it('INPS solo sulla parte oltre 5.000 €, 1/3 al lavoratore', () => {
    const r = M.occasionale({ compenso: 1500, cumuloPrima: 4200, sostituto: true, altraCopertura: false, anno: 2026 });
    expect(r.quotaSoggetta).toBe(700);
    expect(r.contributi).toBe(M.c2(700 * 0.3372));
    expect(r.ritenuta).toBe(300);
    expect(r.bollo).toBe(2);
    expect(M.occasionale({ compenso: 1000, cumuloPrima: 0, sostituto: false, altraCopertura: false, anno: 2026 }).contributi).toBe(0);
    expect(M.occasionale({ compenso: 1000, cumuloPrima: 6000, sostituto: false, altraCopertura: false, anno: 2026 }).quotaSoggetta).toBe(1000);
  });
});

describe('Scadenze', () => {
  it('fattura immediata 12 giorni, differita il 15 del mese dopo', () => {
    expect(M.terminiFattura('2026-03-20', 'immediata', 2026).ultimoGiorno).toBe('2026-04-01');
    expect(M.terminiFattura('2026-03-31', 'differita', 2026).ultimoGiorno).toBe('2026-04-15');
    expect(M.terminiFattura('2026-12-10', 'ue', 2026).ultimoGiorno).toBe('2027-01-15');
  });
  it('festivi e proroga', () => {
    expect(M.festivi(2026)).toContain('2026-04-06'); // lunedì dell'Angelo 2026
    expect(M.proroga('2026-05-31')).toBe('2026-06-01');
    expect(M.proroga('2027-10-31')).toBe('2027-11-02');
  });
  it('bollo: rinvio sotto 5.000 €', () => {
    const b = M.bolloTrimestri([6, 6, 6, 6], 2026);
    expect(b[0].importo).toBe(12);
    expect(b[0].scadenza).toBe('2026-11-30');
    expect(b[2].codice).toBe('2523');
    expect(b[3].scadenza).toBe('2027-03-01'); // 28 febbraio 2027 è domenica
    const g = M.bolloTrimestri([3000, 0, 0, 0], 2026);
    expect(g[0].scadenza).toBe('2026-06-01');
  });
  it('acconti', () => {
    const a = M.acconti(11200, false, 2026);
    expect(a.primo).toBe(4480); expect(a.secondo).toBe(6720);
    expect(M.acconti(11200, true, 2026).primo).toBe(5600);
    expect(M.acconti(50, false, 2026).dovuto).toBe(false);
    const u = M.acconti(200, false, 2026); expect(u.unica).toBe(true); expect(u.secondo).toBe(200);
    expect(M.calendarioRedditi(2027).invio).toBe('2027-11-02');
  });
  it('piano rateale entro dicembre', () => {
    const p = M.piano(1200, 7, '2026-06-30', 2026);
    expect(p).toHaveLength(7);
    expect(p[1].data).toBe('2026-07-16');
    expect(p[6].data).toBe('2026-12-16');
    expect(M.piano(1200, 12, '2026-06-30', 2026)).toHaveLength(7);
    // Relecture 2026-11-26, istruzioni Redditi PF 2026 §7 : 0,18 % ; 0,51 ; 0,84 ; 1,17 ; 1,50 ; 1,83, rata di agosto il 20.
    expect(p.map((x) => +(x.tasso * 100).toFixed(2))).toEqual([0, 0.18, 0.51, 0.84, 1.17, 1.5, 1.83]);
    expect(p[2].data).toBe('2026-08-20');
    // Saldo IVA dal 16 marzo : 0,33 % al mese, 10 rate al massimo (scheda dell'Agenzia « come e quando si versa »).
    const iva = M.piano(1000, 12, '2027-03-16', 2027);
    expect(iva).toHaveLength(10); expect(+(iva[1].tasso * 100).toFixed(2)).toBe(0.33); expect(+(iva[2].tasso * 100).toFixed(2)).toBe(0.66);
  });
  it('relecture 2026-11-26 : soglie e festività lette sulla fonte', () => {
    expect(M.lavorativo('2027-10-04')).toBe(false); // San Francesco, festa nazionale dal 2026 (L. 260/1949 art. 2)
    expect(M.acconti(257, false, 2026).unica).toBe(true); // 40 % = 102,80 : non supera 103
    expect(M.acconti(258, false, 2026).unica).toBe(false);
    expect(M.bolloTrimestri([2500, 0, 0, 0], 2026)[0].scadenza).toBe('2026-06-01'); // 5.000 € non è « inferiore a 5.000 »
    expect(M.J(2026).forfettario.sogliaDipendente).toBe(35000); // L. 207/2024 art. 1 c. 12 : anni 2025 e 2026
    expect(M.J(2027).forfettario.sogliaDipendente).toBe(30000);
    expect(M.J(2026).splitPayment.autorizzatoFino).toBe('2029-06-30'); // decisione (UE) 2026/1728
  });
  it('30 giorni, VIES', () => {
    expect(M.termine30('2026-01-10', 2026)).toBe('2026-02-09');
    expect(M.viesEsclusione(2026, 1)).toMatchObject({ anno: 2027, trimestre: 2 });
  });
  it('calendario IVA', () => {
    const c = M.calendarioIva(2026);
    expect(c.saldo).toBe('2027-03-16'); expect(c.invioEntro).toBe('2027-04-30'); expect(c.acconto).toBe('2026-12-28');
  });
});

describe('ATECO', () => {
  it('gruppi dell\'allegato D', () => {
    expect(M.gruppoAteco('62.01')?.gruppo?.coeff).toBe(0.67);
    expect(M.gruppoAteco('69.20')?.gruppo?.coeff).toBe(0.78);
    expect(M.gruppoAteco('47.81')?.gruppo?.coeff).toBe(0.40);
    expect(M.gruppoAteco('47.85')?.gruppo?.coeff).toBe(0.54);
    expect(M.gruppoAteco('46.18')?.gruppo?.coeff).toBe(0.62);
    expect(M.gruppoAteco('43')?.gruppo?.coeff).toBe(0.86);
    expect(M.gruppoAteco('47')?.ambiguo).toBe(true);
    expect(M.gruppoAteco('00')).toBe(null);
    expect(M.sezioneAteco(62)).toBe('J');
  });
  it('accesso al forfettario (statut seulement)', () => {
    expect(M.accessoForfettario({ ricavi: 90000, dipendente: 0, rapportoCessato: false, clienteExDatore: false, anno: 2026 }).cause).toEqual(['ricavi']);
    expect(M.accessoForfettario({ ricavi: 40000, dipendente: 40000, rapportoCessato: true, clienteExDatore: false, anno: 2026 }).ammesso).toBe(true);
  });
});
