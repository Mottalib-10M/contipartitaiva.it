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


---

# Relecture avant test (2026-11-26, soir)

Suivi de `BRIEF-RELECTURE.md`. Rien n'a été lancé dans un navigateur. Plan de test : `reports/PLAN-TEST.md`.

## Contrôles après relecture
- `npm run build` : OK, 68 pages.
- `npx vitest run` : 155 tests verts (1 test ajouté : valeurs relues sur la source).
- `npm run check:statique` : sortie 0 (check-code 0, snippets 52/52, seo 0, sources 20 dont 0 morte, simulateurs 0 défaut, hreflang 0, portefeuille 0 lien et 0 copie, motcle 0/48).

## Confirmé sur la source (lu le 2026-11-26)
| Point | Valeur | Source lue |
|---|---|---|
| 1. Salaire max. du forfettario 2025 et 2026 | 35 000 € | L. 207/2024 art. 1 c. 12, normattiva : « Per gli anni 2025 e 2026, il limite […] è elevato a 35.000 euro » |
| 4. Redditi PF 2026 | dépôt du 15 avril au 2 novembre 2026 ; solde 30 juin ou 30 juillet + 0,40 % ; 2e acompte 30 novembre | Agenzia, page « quando e come presentare » et instructions fasc. 1 §7 (PDF du 28/5/2026) ; DPR 322/1998 art. 2 ; DPR 435/2001 art. 17 |
| 3. Acomptes | rien sous 52 € (51,65) ; 40/60, 50/50 pour les ISA ; une seule fois si la 1re rate « non supera euro 103 » | DPR 435/2001 art. 17 c. 3 ; instructions rigo RN62 |
| 6. Bollo | 2 € au-delà de 77,47 € ; 31 mai, 30 sept., 30 nov., 28 février ; report sous 5 000 € ; codes 2521 à 2524 | Guide de l'Agenzia « L'imposta di bollo sulle fatture elettroniche », juin 2026 ; DL 124/2019 art. 17 c. 1-bis |
| 8. Codes F24 | 4001, 4033, 4034, 1792, 1790, 1791, 1668 (intérêts) ; 1040 ; 6099 | Instructions Redditi PF 2026 §7 ; fiches Agenzia « come e quando si versa » (ritenute, IVA annuale) |
| 9. Rivalsa 4 % dans la base de la retenue | oui ; contribution de caisse professionnelle exclue | Fiche Agenzia « importi su cui si applica la ritenuta » |
| 9. Retenue 20 % sur l'occasionnel | « ancorché non esercitate abitualmente » ; article en vigueur en 2026 | DPR 600/1973 art. 25, normattiva |
| 12. Codes nature | N2.1, N6.3, N6.5, N6.6, N6.7 | Guide de l'Agenzia « compilazione FE ed esterometro » v. 1.10 |
| 12. Reverse charge téléphones, tablettes | jusqu'au 31/12/2026 | DPR 633/1972 art. 17 c. 8, texte en vigueur |
| 13. Copropriété sostituto ; 12 jours ; codes 0000000 / XXXXXXX ; 90 jours | confirmés | DPR 600/1973 art. 23 ; guides de l'Agenzia ; DPR 322/1998 art. 2 c. 7 |
| IRPEF 2026 | 23 / 33 / 43 % | TUIR art. 11, texte en vigueur du 1/1 au 31/12/2026 |
| TVA annuelle | 1er février au 30 avril ; solde 16 mars ; +0,40 % par mois si reporté ; rates 0,33 %/mois | DPR 322/1998 art. 8 ; fiche Agenzia « IVA versamento annuale » |

## Corrigé selon la source
1. **Plafond de salaire du forfettario 2026** : 35 000 € (et non 30 000 €). 2027 reste à 30 000 € (TU), sauf nouvelle prorogation. Drapeau `sogliaDipendenteDaVerificare` retiré ; page et mini réécrits ; l'année est maintenant un champ visible du mini.
2. **Split payment** : prorogé jusqu'au **30 juin 2029** par la décision d'exécution (UE) 2026/1728 du 10 juillet 2026 (lue sur EUR-Lex). Drapeau `prorogaDaVerificare` retiré, page réécrite. Les sociétés cotées sont sorties du champ (lettre d) de l'art. 17-ter c. 1-bis supprimée par le DL 84/2025) : phrase corrigée.
3. **Texte unique des versements (D.Lgs. 33/2025)** : il s'applique au **1er janvier 2027**, pas 2026 (art. 243 dans sa rédaction en vigueur sur normattiva : « a decorrere dal ((1° gennaio 2027)) »). Corrigé dans l'accueil, la page méthode, 8 pages et le libellé de la source.
4. **Intérêts des mensualités** : 4 % par an, soit **0,18 %** sur la 2e rate quand la 1re est au 30 juin (ou au 30 juillet), puis +0,33 % par mois (0,51 ; 0,84 ; 1,17 ; 1,50 ; 1,83). Le moteur appliquait 0,33 % dès la 2e rate. La rate d'août tombe le **20 août**, pas le 16 (aussi pour la retenue code 1040).
5. **Acomptes** : rate unique si la 1re rate « ne dépasse pas » 103 € (≤), et non « est inférieure à ». Arbitrage : on garde la règle de la loi (1re rate ≤ 103 €) ; les instructions disent la même chose en total (257,52 €) pour le 40/60.
6. **Bollo** : report si le montant est « inférieur à » 5 000 € (strict).
7. **Jour férié** : le 4 octobre est férié depuis 2026 (L. 260/1949 art. 2 en vigueur) : ajouté au calendrier.
8. **Retenue, base** : les frais refacturés analytiquement avec justificatifs ne sont plus un revenu depuis 2025 (TUIR art. 54 c. 2 lett. b et c. 2-bis) ; la page disait qu'ils entraient dans la base.
9. **F24 de celui qui n'a pas de partita IVA** : avec compensation, seuls les services de l'Agenzia (la FAQ autorisait encore la banque en ligne).
10. **Code ATECO 62.01** : groupe « altre attività economiche » (67 %), et non « attività professionali ».
11. **Solde TVA annuel** : 10 rates au plus (le champ plafonnait à 9) ; le code 6099 prend l'année de la TVA.

## Retiré de l'écran
- **Acompte de la Gestione separata** (« deux acomptes de 40 % ») et les montants d'acompte de Luca : règle non lue sur une source INPS ; la page renvoie au quadro RR. Paramètre `accontoQuota` supprimé.
- **Seuil ISA de 5 164 569 €** (aide du champ des acomptes) : non lu, retiré.
- **« Un particulier n'a aucune obligation envers l'INPS »** (occasionnel au-delà de 5 000 €) : non lu, remplacé par un renvoi à l'INPS.
- **« Autorisation européenne à durée limitée »** pour le reverse charge des téléphones : remplacé par « règle à durée limitée ».
- Les mentions « lu en extrait », « pas encore relu », « à vérifier » visibles à l'écran (7 pages et la page méthode).

## Défauts trouvés à la lecture du HTML, corrigés
- 11 chapeaux avec deux deux-points (« Tasse partita IVA: inserisci …: il calcolatore … ») : une seule phrase.
- Mini ATECO : le grand chiffre était « Gruppo dell'allegato 9 » ; c'est maintenant le coefficient (67 %).
- « 1 rate, ultima il … » : « In un'unica soluzione ».
- Exemple du mini F24 : « saldo irpef » en minuscules.
- Sigles sans explication : SdI, DDT, PA, DIS-COLL, ISCRO, Erario.
- Lien de langue : `LANG_NAME` contenait encore `es: 'Español'` (le lien vers l'italien affichait « it »).
- 9 montants ou taux écrits en dur dans les minis passés aux paramètres.
- Phrase « stipendio netto » de l'accueil retirée (aucun contenu salaire net sur le site).

## Charte et fichiers de `public/`
- La charte est déjà italienne (§10.5) : en-tête et héros verts `#0B5D3B`, filet et bord de carte rouges `#CE2B37`, pied sombre. Aucun reste rouge-jaune ni « Modelos Autónomo » dans `src/` ou `dist/`. Seul reste : `LANG_NAME` (corrigé).
- `public/CNAME` contient bien `contipartitaiva.it` : gardé (lu par `check-sources`, `check-regles`, `check-deploiement`).
- `BingSiteAuth.xml` et `google974422056b789dc0.html` sont identiques à ceux de modelosautonomo.com : ce sont les fichiers du compte du portefeuille, exigés tels quels par `scripts/check-deploiement.sh` (l. 62). **Gardés, non retirés** : à décider par l'éditeur.
- La clé IndexNow `a3ca…` est propre à ce site (égale à `INDEXNOW_KEY`).

## Reste à relire par un humain
- **Circulaire INPS 8/2026** : taux, minimal 18 808 €, plafond 122 295 €. La page d'actualité INPS confirme le numéro et la date, pas les chiffres. Les taux 26,07 % et 24 % sont confirmés pour 2025 par les instructions Redditi.
- **D.Lgs. 117/2026 et 10/2026** (textes uniques 2027) : non relus ici.
- **Acomptes des contribuables ISA entre 207 et 257 € d'impôt** : le site suit la loi (deux rates), les instructions donnent 257,52 € sans distinguer.
- **Frais refacturés et retenue** : la fiche de l'Agenzia en ligne dit encore qu'ils entrent dans la base ; le site suit le TUIR en vigueur.
- **Prorogation du reverse charge** (téléphones, tablettes) après le 31/12/2026 : à revoir en janvier 2027.
- **Loi de finances 2027** : plafond de salaire du forfettario 2027.
- Règles énoncées sans paramètre et non relues : délai de renvoi après un rejet SdI, visto di conformità, part-time du salarié public, cours particuliers des enseignants.
- Montants à quatre chiffres affichés « 5000 € » (format `it-IT` de la trame) : à juger sur les captures.
- Jamais vu dans un navigateur : en-tête à 1 024 px, menu mobile, contrastes.


---

# Phase de test (2026-11-26, nuit) : tour 01, NON VALIDÉ

Suivi de `BRIEF-TEST.md`, puis consigne de l'éditeur : un seul tour, aucune correction après.

## Avant le tour (commit b6a4fe4)
- Correctif C de la factory porté par fusion trois voies (base : commit 27e6d4e de `banc-C/_trame`, qui s'est révélé égal aux fichiers du site pour 7 fichiers sur 11). Conflits résolus à la main dans `libelles-trame.ts` (ligne `it` gardée au « tu », `memoire` et `fond` repris), `mini-specs.ts` (`KINDS` sur `MINIS`), `MiniSim.tsx`, `kit.tsx` (prop `rappel` du site gardée).
- `typescript` et `tsc --noEmit` dans `check:statique`. tsc a trouvé une faute : `astro.config.mjs` l. 17, `lastmod` en `Date` (passé en chaîne ISO, sitemap inchangé).
- Test 26c (chaque champ part de `params.exemple`) : `mese` scindé en `meseOperazione`, `meseApertura`, `meseChiusura` ; le champ de la ricevuta occasionale s'appelle `ricevuta` (et non `compenso`, qui est la facture de Luca). Aucune valeur affichée n'a changé.
- Montants groupés dès quatre chiffres (`useGrouping: 'always'` dans `src/lib/format.ts`) : « 5.000 € », « 3.360 € ». Aucune année touchée.
- Mini split payment : la mention à écrire en facture est « scissione dei pagamenti » (l'article reste dans les sources ; `check-simulateurs` refusait « art. 17-ter » dans le résultat).
- build, tsc, vitest (164 tests), `check:statique` : 0.

## Navigateur (premier passage, sortie 0)
check-layout 52 pages × 4 largeurs : 0 ; url-propre 0 ; premier-écran 0 sur 48 ; nombres 0 ; contraste 0 ; saisie 0. 103 captures, 0 erreur JS. Les trois cas tapés donnent les chiffres du plan de test (1.659,18 € ; 595,04 € ; 3.360 €).

## Tour 01 (`reports/test-naif-2026-11-26-tour01`)
| Testeur | Clarté | Facilité | Utilité |
|---|---|---|---|
| Giulia, 45 ans | 6 | 6 | 7 |
| Matteo, 24 ans | 7 | 8 | 8 |
| Franco, 61 ans | 7 | 7 | 8 |
| Moyenne | 6,7 | 7,0 | 7,7 |

`check-test-naif.py` : 1 défaut (moyenne Clarté 6,7 sous 7). 26 lignes de difficulté dans `synthese.md`, chacune avec sa décision ; rien n'a été corrigé après le tour (consigne).

## À faire au prochain passage (dans l'ordre)
1. Accueil : dire « combien et quand », et donner une entrée « Quanto mettere da parte ogni mese ».
2. Accueil : « Prossima grande scadenza » affiche la première échéance de l'année, même passée (16 mars 2026 vu le 26 novembre).
3. Résultats incomplets à l'endroit où on lit : IVA et ritenuta absentes de « Costi » ; bollo listé mais non déduit et alerte des 5.000 € sans suite sur « Prestazione occasionale » ; alerte « 12 mesi di pensione » montrée à un pensionné sur « Gestione separata ».


---

# Portage du correctif D (2026-11-27) et tour 02

Brief : `reports/trame-2026-11-27/BRIEF-PORTAGE-D.md`. Fichiers de travail : `reports/portage-D/` (bases de fusion, scripts d'édition des specs, journaux).

## Fusion (commit 2dcaddd)
- Égaux à la base, remplacés par la trame : mini-etat, mini-types, MiniSimAutonome, trame-2026-11-25.test, et 10 scripts (check-url-propre, contraste, saisie, layout, sources, simulateurs, regles, typo-nbsp, gen-legal-pages, check-motcle). Nouveaux : Exemple.astro, trame-2026-11-27.test, onglet-neuf, check-charte, check-reste-autre-site ; `check:statique` les appelle (+ relever-statique).
- `git merge-file` avec conflits résolus à la main : libelles-trame (ligne `it` de la trame repassée au « tu »), format (trame), NumberField (trame + prop `placeholder` du site), mini-specs (cache `DEJA` sur `MINIS` et langue it/en), MiniSim (trame + prop `cta` du site, gris `navy-700` du site). kit.tsx sans conflit.
- check-motcle porté : 23 chapeaux « Terme : … » réécrits en phrase ; le H2 « Ritenuta d'acconto: la fattura di Luca » reste un H2.

## Specs (24)
- `ensuite` sur chaque spec (ou `out.ensuite` par réponse : reverse, iscrizione, ricevuta), textes repris de faits déjà relus sur le site (dates, codes F24, AA9/12, SdI 12 jours, Comunicazione unica, F24 web) ; liens internes par `pagina()` (_kit).
- `reponse` sur les 7 outils à verdict (dipendente, f24online, f24sempl, iscrizione, partitaIva, reverse, ricevuta), le seuil ou la règle en ligne secondaire.
- `decisif` : dipendente.pubblico, costi.altra, occasionale.altra, split.forf. `dateExemple` (aujourd'hui) : apertura, chiusura, fatturaTermini, differita (jour, mois, année).
- Exemples de Luca : les sections du corps dont le H2 nomme Luca ou « Esempio » sont rendues dans `<Exemple>` (src/lib/sezioni-esempio.ts, testé), accueil compris.

## Reproches du tour 01 traités
- Accueil : titre et H1 « quanto mettere da parte e quando pagare », 1er lien « Quanto mettere da parte ogni mese », étape suivante de l'outil vers cette page ; la page Costi s'appelle « Quanto mettere da parte » au menu, rangée en tête d'une rubrique « Tasse » (ex-« Pagamenti »).
- « Prossima grande scadenza » : première date à venir depuis aujourd'hui (heure de Rome, calcul côté client seulement, le résultat est vide tant que le régime n'est pas choisi), sinon l'année suivante.
- Costi : lignes visibles « IVA che incassi dai clienti : non compresa » et « Ritenute già trattenute : non sottratte, le scali in dichiarazione » ; « Parte del reddito (compensi meno spese) » ; note sans « cifra prudente ».
- Occasionale : bollo sorti des retenues. **Pas déduit d'office du net** : la page (DPR 642/72, relu le 26/11) dit qu'il est « di solito addebitato al committente » et que les deux en répondent ; la ligne dit donc « di solito la paga il committente — se la paghi tu, ti restano X ». Détail « a carico di chi riceve » (ambigu) aligné sur la page. Alerte « Con questa ricevuta superi 5.000 € », lien vers l'iscrizione, note « la ritenuta è un anticipo… », « (un terzo) ».
- Gestione separata : l'alerte « non vale 12 mesi di pensione » n'est plus montrée quand « Sì » (pensionné). La circulaire INPS 8/2026 n'a pas pu être relue (page de la circulaire sans texte, PDF sans lien lisible) : aucune phrase nouvelle, seule l'alerte est tue ; la ligne « Mesi accreditati » reste, à relire sur la circulaire.
- Ritenuta : la note dit pourquoi le virement dépasse le compenso.

## Contrôles
build, tsc, vitest (191), `check:statique` : 0 (motcle 0/48, charte 0, reste-autre-site 0).

## Navigateur (passage unique sous le verrou, sortie 0)
check:navigateur 0 défaut (layout, url-propre, premier-écran 0/48, nombres, contraste 0/52, saisie 0/20) ; 105 captures, 0 erreur JS. Vu à l'écran : accueil après « Ordinario » → « Prossima grande scadenza: 2° acconto 30 novembre 2026 » ; Costi 54 000 / 9 000 → 1.659,18 €, lignes IVA et ritenute, champ pension sorti du repli (`decisif`) ; occasionale 800 / 4 600 → 595,04 €, alerte « Con questa ricevuta superi 5.000 € », ligne bollo « se la paghi tu, ti restano 593,04 € » ; GS 14 000 + Sì → 3.360 €, 24 %, sans alerte « 12 mesi », « Passo successivo » encadré. Défaut vu, non corrigé : rappel du haut « Prossima grande scadenza: 2° acconto: 30 novembre » (double deux-points).

## Tour 02 (`reports/test-naif-2026-11-27-tour02`) : VALIDÉ
| Testeur | Clarté | Facilité | Utilité |
|---|---|---|---|
| Giulia, 45 ans | 7 | 7 | 7 |
| Matteo, 24 ans | 7 | 7 | 8 |
| Franco, 61 ans | 7 | 7 | 8 |
| Moyenne | 7,0 (6,7) | 7,0 (7,0) | 7,7 (7,7) |

`check-test-naif.py` : 0 défaut. 18 lignes dans `synthese.md`, aucune correction après le tour (consigne).

## Défauts de factory notés
- `Exemple.astro` ne couvre que les textes que la page enveloppe : le bloc citable (Clamp) sous l'outil garde l'exemple chiffré et n'est pas replié (testeur 1).
- Boutons Oui/Non non enfoncés avec une valeur d'exemple : le résultat suppose « Sì » sans que rien ne soit coché (testeurs 1, 2).
- `head[0]` d'un résultat qui finit par un libellé « X: Y » donne « X: Y: date » dans la ligne de rappel (MiniSim, `libelleDp`).
- `check-motcle.py` porté : 23 chapeaux à réécrire sur ce site (attendu, ETAT-D2).
