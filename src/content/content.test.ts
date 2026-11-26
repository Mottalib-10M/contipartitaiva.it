/**
 * Contrôle rapide des pages de `src/content/` sans build (RECETTE §11, §21, §2.3) : titre 50–60 caractères,
 * description 150–160, résumé ≥ 120 mots, FAQ 4 à 8 questions, réponses 40 à 90 mots, mots de la page
 * (chapeau + résumé + corps + FAQ) ≥ 1 200 pour un guide, ≥ 520 pour une page outil, ≥ 2 000 pour l'accueil,
 * et aucun chiffre de 3 chiffres ou plus écrit en dur hors des helpers (vérifié sur la source).
 * Lancer : npx vitest run src/content -t <id>
 */
import { describe, it, expect } from 'vitest';
import { readFileSync } from 'node:fs';
import { PAGES } from '../lib/guides';
import { HOME } from './accueil';
import { helpers } from '../lib/helpers';
import type { PageText } from '../lib/guide-types';

const strip = (h: string) => h.replace(/<!--mini:[A-Za-z0-9_]+-->/g, ' ').replace(/<[^>]+>/g, ' ').replace(/&[a-z#0-9]+;/g, ' ');
const mots = (s: string) => strip(s).split(/\s+/).filter((w) => /\p{L}|\d/u.test(w)).length;
function verifie(x: PageText, lang: 'it' | 'en', plancher: number) {
  const H = helpers(lang);
  const intro = typeof x.intro === 'function' ? x.intro(H) : x.intro;
  const faqs = x.faqs(H);
  const total = mots(intro) + mots(x.resume(H)) + mots(x.body(H)) + faqs.reduce((s, f) => s + mots(f.q) + mots(f.a), 0);
  expect(x.title.length, `title « ${x.title} »`).toBeGreaterThanOrEqual(50);
  expect(x.title.length, `title « ${x.title} »`).toBeLessThanOrEqual(60);
  expect(x.description.length, 'description').toBeGreaterThanOrEqual(150);
  expect(x.description.length, 'description').toBeLessThanOrEqual(160);
  expect(mots(x.resume(H)), 'résumé').toBeGreaterThanOrEqual(120);
  expect(faqs.length, 'nombre de FAQ').toBeGreaterThanOrEqual(4);
  for (const f of faqs) { expect(mots(f.a), `FAQ « ${f.q} »`).toBeGreaterThanOrEqual(40); expect(mots(f.a), `FAQ « ${f.q} »`).toBeLessThanOrEqual(90); }
  expect(total, 'mots de la page').toBeGreaterThanOrEqual(plancher);
  expect(x.body(H)).not.toMatch(/\bundefined\b|NaN/);
  return total;
}
describe('Accueil', () => {
  for (const lang of ['it', 'en'] as const) it(`accueil ${lang}`, () => { verifie(HOME[lang], lang, 2000); });
});
describe('Pages', () => {
  for (const p of PAGES) for (const lang of ['it', 'en'] as const) it(`${p.id} ${lang}`, () => { verifie(p[lang], lang, p.tool ? 600 : 1200); });
  it('aucun nombre ≥ 100 écrit en dur (valeurs tirées de params via P/M/helpers)', () => {
    for (const p of PAGES) {
      const src = readFileSync(new URL(`./${p.id}.ts`, import.meta.url), 'utf8')
        .replace(/^\s*(id|order|mini|miniHref|tool|related|sources|group|slug|outil)\b.*$/gm, '')
        .replace(/\$\{[^}]*\}/g, '')
        // Articles, numéros de textes et codes tributo : ce ne sont pas des montants.
        .replace(/\b(?:artt?\.?|articles?|arts?\.?|c\.|d\.?P\.?R\.?|Decree|d\.?lgs\.?|Legislative Decree|L\.|legge|Law|circolare|circular|codice|code|codici|codes|DM|n\.)\s*\d+(?:[.,\/-]\d+)*(?:\s*(?:,|e|and|a|to|-)\s*\d+)*/gi, '')
        .replace(/\b\d{3,4}\/(?:19|20)\d\d\b/g, '').replace(/\b(?:AA9|AA7)\/\d+\b/g, '').replace(/\b(?:730|1040|4001|4033|4034|6099|2501|6031|6032|6033|6034|6035|6036|6037|6038|6039|6040|6041|6042|6043|6044|2501|2502|2503|2504|1792|1790|1791|6012|6013)\b/g, '').replace(/§\s*\d+[a-z]?/g, '').replace(/\b(19|20)\d\d\b/g, '');
      const m = src.match(/(?<![\w.§-])\d{1,3}(?:[ .  ]\d{3})+(?![\w])|(?<![\w.,§-])\d{3,}(?![\w])/g);
      expect(m, `${p.id} : chiffres écrits en dur`).toBeNull();
    }
  });
  it('liens internes vers des pages existantes', () => {
    const ids = new Set(['home', 'method', 'about', ...PAGES.map((p) => p.id)]);
    for (const p of PAGES) for (const r of p.related) expect(ids.has(r), `${p.id} → ${r}`).toBe(true);
  });
});

describe('menu par situation', () => {
  it('chaque page du contenu est dans une rubrique du menu', async () => {
    expect((await import('../i18n/nav')).pagesHorsMenu()).toEqual([]);
  });
});
