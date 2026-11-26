# Rapport de construction : site n° 21, « Partita IVA » (Italie, it + en)

Date : 2026-11-26. Port 6521. Dossier : `a-publier/Mottalib-10M/contipartitaiva.it`. Préparation : `reports/niches-2026-11-25/agents/independants/prep-site-21/`, copiée dans `reports/`.

## Domaines
- Préféré : **contipartitaiva.it**.
- Autres : calcolipartitaiva.it, partitaivaconti.it.
- Les trois sont libres et n'ont pas d'historique. Rien n'a été acheté. Détail dans `DOMAINES.md`.

## Pages
- 48 pages de contenu : l'accueil et 23 pages, en italien et en anglais.
- 14 pages de service : metodo, chi-siamo, contatti, politica-editoriale, note-legali, privacy et cookie, dans les deux langues.
- 2 pages embed, la racine et la page 404.
- Total du build : 69 fichiers HTML, dont 52 pages indexables.
- Chaque page a un seul outil (MiniSim). Le personnage d'exemple unique est Luca (`params.exemple`).
- Le volume page par page n'a pas été mesuré.

## Contrôles
- `npm run build` : OK, 68 pages.
- `npx vitest run` : 154 tests verts sur 7 fichiers.
- `npm run check:statique` : sortie 0. Ce qui compte dans le détail :
  - check-code : 0 ;
  - snippets : 52/52 conformes ;
  - seo : 0 à corriger ;
  - trame : 0 sur 67 pages ;
  - unique : 0 paire trop proche ;
  - sources : 17 sources, 0 morte ;
  - simulateurs : 0 défaut ;
  - hreflang : 0 ;
  - portefeuille : 0 lien, 0 copie ;
  - motcle : 0.
- Aucun lien vers calcolalordonetto.it ni vers le reste du portefeuille, et aucun contenu « salaire net ».
- Non lancés, comme le prévoit la vague : check:navigateur, testeurs naïfs, captures, Playwright, Keyword Planner.

## Paramètres sourcés, lus en entier
- Circulaire INPS 8 du 3/2/2026 :
  - taux GS 26,07 %, 24 %, 35,03 % et 33,72 % ;
  - plafond 122 295 € ; minimum 18 808 € ;
  - répartition 1/3 travailleur, 2/3 client.
- D.Lgs. 117/2026, TU des impôts sur le revenu, applicable dès 2027 :
  - IRPEF 23 / 33 / 43 % ;
  - forfettario : 85 000 €, 15 % ou 5 %, sortie à 100 000 €, 30 000 € de salaire pour 2027 ;
  - coefficients de l'annexe D.
- D.Lgs. 10/2026, TU IVA, applicable dès 2027 :
  - taux 22 / 10 / 5 / 4 % ;
  - autoliquidation (art. 64) et split payment (art. 65) ;
  - 30 jours pour déclarer un début d'activité ; VIES : 4 trimestres ;
  - facture à 12 jours, facture différée le 15 ;
  - acompte de TVA de 88 %.
- D.Lgs. 33/2025, TU des versements, applicable dès 2026 :
  - versements le 16, reportés au jour ouvrable suivant ;
  - F24 en ligne obligatoire, compensation seulement par les services de l'Agence ;
  - plafond de compensation 2 M€ ;
  - retenue 20 % ;
  - mensualités jusqu'au 16 décembre ;
  - acomptes à 100 % de l'impôt, 50/50 pour ISA et forfettari, rien sous 51,65 €.
- Décision UE 2023/1552 : split payment autorisé jusqu'au 30/6/2026.

## Paramètres à relire
Lus en extrait, de mémoire ou pas vérifiés :
1. **Plafond de salaire du forfettario pour 2026.**
   - 2025 : 35 000 € (L. 207/2024).
   - La prorogation pour 2026 n'a pas été vérifiée. Le calculateur prend 30 000 € (valeur du TU 2027), avec un drapeau, et la page le dit.
2. **Split payment après le 30/6/2026** : la prorogation UE n'a pas été vérifiée. La page le signale.
3. **Seuils d'acomptes**, lus en extrait :
   - 40/60 et 103 € (L. 97/1977, DPR 435/2001 art. 17).
   - Les instructions donnent 257,52 € en total, ce qui fait jusqu'à 128,76 € de 1re rate en 50/50. Le calculateur prend « 1re rate < 103 € » : à arbitrer.
4. **Dates du modèle Redditi PF**, lues en extrait : 30/6, +30 jours à 0,40 %, 31/10, 30/11.
5. **Intérêts des mensualités** : 0,33 %/mois (DM 21/5/2009), pas lu.
6. **Bollo** (DPR 642/72 art. 13, DM 17/6/2014), lu en extrait : 2 €, seuil 77,47 €, échéances et report sous 5 000 €.
7. **Plafonds de la TVA trimestrielle** (500 k / 800 k) : pas lus, ni cités ni calculés.
8. **Codes tributo et causali INPS** (4001, 4033, 4034, 1790/1791/1792, 1040, 6099) : de mémoire. Note `shortcut:` dans `src/lib/minis/f24.ts`.
9. **Rivalsa de 4 %** (L. 662/1996 c. 212) et **retenue sur le brut de l'occasionnel** : à relire.
10. **Artisans et commerçants 2026, droit annuel de la CCIAA** : pas lus. Aucun montant n'est publié, seulement nommé.
11. **Jours fériés** : le 4 octobre n'est pas compté. Lundi de Pâques compté.
12. **Codes nature de l'autoliquidation** (N6.3, N6.5, N6.6, N6.7, N2.1) : de mémoire.
13. **Règles de pratique énoncées dans les pages** sans paramètre :
    - durée de rejet SdI, codes destinataire 0000000 / XXXXXXX ;
    - copropriété sostituto ;
    - contributo integrativo hors base de la retenue ;
    - visto di conformità ;
    - transmission à 90 jours.
14. **Flat tax incrementale** : pas calculée (prorogation non vérifiée).

## Ce qui reste
- Relire les points 1 à 14 sur la source officielle et lever les drapeaux de `params-2026.json` (`sogliaDipendenteDaVerificare`, `splitPayment.prorogaDaVerificare`).
- Pages SERP : la recherche web était épuisée après 3 requêtes. À refaire dans un Chrome géolocalisé en Italie.
- Encore à lancer : check:navigateur, captures, testeurs naïfs, volumes page par page.
- Domaine (à acheter dans le lot des 15), DNS, déploiement.
- `public/` contient des fichiers de vérification copiés de la trame (BingSiteAuth.xml, google…html, clé IndexNow) et un `CNAME`. Contrôler qu'ils valent bien pour ce domaine avant la mise en ligne.

## Défauts de factory rencontrés
- `_trame/_template` est squelettique : pas de `routes.ts` ni de structure de contenu par page. Il a fallu repartir de modelosautonomo.com (pages, i18n, composants), puis retirer à la main tout ce qui était espagnol : charte rouge-jaune dans BaseLayout et global.css, nom « Modelos Autónomo » en dur dans `BaseLayout.astro` l. 125.
- `scripts/gen-service-pages.py` : chemin en dur `/Users/mottalib/Documents/simulateurs-2026/ca-ei-calculator`, et pas d'italien.
- `scripts/gen-legal-pages.py` : pas d'italien. Les pages légales italiennes sont écrites à la main.
- `ContentPage.astro` importait `../lib/engine/params`, chemin propre à modelosautonomo, d'où un build cassé.
- Les libellés italiens de la trame (`libelles-trame.ts`) sont au « Lei », le site est au « tu ». La ligne 63 a été passée au « tu ».
- `check-seo.py` et `check-motcle.py` reconnaissent `/metodo/` comme page de service, mais pas `/metodo-e-fonti/` : le slug a été changé en `metodo`.
- `typo-nbsp` exige « 22% » en italien (format Intl), alors que les libellés écrits à la main avaient « 22 % ».
- L'icône est le drapeau plein cadre avec « CP » (`public/favicon.svg`), copiée dans `_trame/icones-propres/contipartitaiva.it.svg`. La ligne du site est présente dans `icones-drapeau.txt` (l. 335).
