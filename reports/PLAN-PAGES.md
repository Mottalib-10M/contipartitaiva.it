# Plan de pages et paramètres — Partita IVA IT (site n° 21) — 2026-11-26

Liste fermée (§2.0.2, §3, §9.3). Langues : `it` + `en` (mêmes pages, mêmes outils). Une page = une requête-cible mesurée = **une question et
un outil qu'aucune autre page ne porte**. Chiffres : jamais dans le texte, toujours `params-2026.json` / `params-2027.json` + moteur testé.

## Compte de pages

| Bloc | IT | EN | Total |
|---|---|---|---|
| Accueil + 23 pages de contenu | 24 | 24 | 48 |
| Service (metodo e fonti, chi siamo, contatti, note legali, privacy, cookie, widget) | 7 | 7 | 14 |
| Racine, 404, `/embed/` (1 outil) | — | — | ≈ 3 |
| **Total** | | | **≈ 65 / 100** |

Personnage d'exemple unique (`params.exemple`) : Luca, consulente informatico, libero professionista senza cassa (Gestione separata),
**regime ordinario**, P.IVA aperta nel 2023, reddito 2025 di 48 000 €, fattura da 2 000 € + rivalsa INPS 4 % + IVA 22 % a una società.

**Frontière (protégé, §6.5)** : calcolalordonetto.it tient le **regime forfettario** (calcolo-forfettari, guida regime-forfettario-2026) et le
**confronto dipendente / P.IVA**. Ici : aucun calcul de l'imposta sostitutiva forfettaria, aucune comparaison de net, aucun lien. Le forfettario
n'apparaît que comme statut (« sei forfettario ? ») qui change une obligation (IVA, ritenuta, bollo, split).

## Les pages (IT ; EN = même slug traduit sous `/en/`)

| # | Slug IT | Requête-cible (tranche, enchère) | La question de la page | L'outil (unique) | Textes |
|---|---|---|---|---|---|
| 0 | `/` | — (hub) | Quels adempimenti pour moi, et quand ? | Statut (ordinario / forfettario), clients (privés, entreprises, PA, UE) → liste des obligations avec la prochaine date | DPR 633/72 ; TU IVA ; TU versamenti |
| 1 | `partita-iva` | partita iva (10-100 k, 5,42 €) | Quelle gestion INPS et quel groupe ATECO pour mon activité ? | Activité (professionnelle, commerce, artisanat…) → gestion INPS + groupe ATECO 2007 + coefficient de l'annexe (information) + plafond 85 000 € | L. 190/2014 c. 54-89 ; TU redditi artt. 232-235, all. D |
| 2 | `gestione-separata-inps` | gestione separata inps (10-100 k, 0,83 €) | Combien de contributions INPS sur mon revenu ? | Revenu + couverture ailleurs (oui/non) → contributions (26,07 % / 24 %), plafond 122 295 €, part sous le minimale 18 808 € (mois crédités) | circ. INPS 8/2026 ; L. 335/1995 art. 2 c. 18, 26 ; L. 233/1990 art. 1 c. 3 |
| 3 | `iscrizione-gestione-separata` | iscrizione gestione separata inps (1-10 k, 3,83 €) | Dois-je m'inscrire, et à partir de combien ? | Statut (P.IVA sans cassa / occasionnel / collaborateur) + compensi de l'année → inscription obligatoire oui/non, dépassement des 5 000 € | DL 269/2003 art. 44 c. 2 ; circ. INPS 8/2026 |
| 4 | `fattura-elettronica` | fattura elettronica (10-100 k, 4,71 €) | Jusqu'à quand l'envoyer au SdI ? | Date de l'opération + type (immédiate, différée, UE) → dernier jour d'émission (12 jours / 15 du mois suivant) | DPR 633/72 art. 21 c. 4 ; TU IVA art. 72 c. 4 |
| 5 | `bollo-fattura-elettronica` | bollo fattura elettronica (1-10 k, 2,01 €) | Combien de bollo et à quelle date ? | Factures sans IVA > 77,47 € par trimestre → montant (2 €/facture), date d'échéance (report si ≤ 5 000 €), code tributo 2521-2524 | DPR 642/72 all. A tariffa art. 13 ; DM 17/6/2014 art. 6 (extrait) |
| 6 | `fattura-differita` | fattura differita (1-10 k, 0,93 €) | Jusqu'à quand puis-je facturer le mois ? | Mois des livraisons/prestations → dernier jour (15 du mois suivant), mois de l'IVA | DPR 633/72 art. 21 c. 4 lett. a ; TU IVA art. 72 c. 4 lett. a |
| 7 | `ricevuta-fiscale` | ricevuta fiscale (1-10 k, 4,02 €) | Quel document dois-je donner ? | Activité + client (privé, entreprise) + statut → fattura, documento commerciale (corrispettivi telematici) ou ricevuta occasionale | D.Lgs. 127/2015 art. 2 ; TU IVA artt. 81-84 |
| 8 | `modello-f24` | modello f24 (10-100 k, 1,62 €) | Quels codes et quelle année écrire ? | Ce que je paie (saldo/acconti IRPEF, IVA du mois/trimestre, ritenute, bollo) → code tributo, année de référence, échéance | TU versamenti artt. 3, 8 ; risoluzioni AdE (codes) |
| 9 | `f24-semplificato` | f24 semplificato (10-100 k, 1,81 €) | Ordinaire, simplifié ou Elide ? | Liste des paiements → modèle admis | TU versamenti art. 3-5 ; provv. AdE |
| 10 | `pagare-f24-online` | pagare f24 online (1-10 k, 2,27 €) | Par quel canal puis-je payer ? | P.IVA oui/non + compensation oui/non + solde zéro → canaux admis (home banking, F24 web/Entratel, papier) | TU versamenti art. 5 c. 2-3 (depuis 1/7/2024) |
| 11 | `codice-ateco` | codice ateco (10-100 k, 2,13 €) | Quel code, quelle structure, quel groupe ? | Code saisi (2 à 6 chiffres) → section, niveau, groupe de l'annexe D | ISTAT ATECO 2025 (en vigueur 1/4/2025) ; TU redditi art. 235 c. 6, all. D |
| 12 | `ritenuta-d-acconto` | ritenuta d'acconto (10-100 k, 4,01 €) | Combien le client retient-il, combien je reçois ? | Compenso + rivalsa 4 % + IVA + client sostituto oui/non → ritenuta 20 %, netto a pagare, versement le 16 du mois suivant (code 1040) | DPR 600/73 art. 25 ; TU versamenti art. 38 |
| 13 | `reverse-charge` | reverse charge (10-100 k, 2,74 €) | Mon opération est-elle en inversione contabile ? | Type d'opération + client → oui/non + mention + validité (certains cas jusqu'au 31/12/2026) | DPR 633/72 art. 17 c. 2, 5, 6 ; TU IVA art. 64 c. 5-8 |
| 14 | `split-payment` | split payment (10-100 k, 1,02 €) | Combien la PA me versera-t-elle ? | Client (PA, société contrôlée…) + compensi soumis à ritenuta + forfettario → split oui/non, montant encaissé, IVA versée par le client | DPR 633/72 art. 17-ter ; TU IVA art. 65 ; Décision (UE) 2023/1552 |
| 15 | `aprire-partita-iva` | aprire partita iva (1-10 k, 5,39 €) | Jusqu'à quand déclarer le début d'activité ? | Date de début → dernier jour AA9/12 (30 jours) + suite (INPS, CCIAA si entreprise) | DPR 633/72 art. 35 ; TU IVA art. 68 c. 1 |
| 16 | `costi-partita-iva` | costi partita iva (1-10 k, 1,40 €) | Combien mettre de côté chaque mois (régime ordinaire) ? | Recettes − dépenses → GS + IRPEF par tranches (23/33/43 %) → mise de côté mensuelle | TUIR art. 11 ; TU redditi art. 11 ; circ. INPS 8/2026 |
| 17 | `chiudere-partita-iva` | chiudere partita iva (1-10 k, 2,09 €) | Jusqu'à quand fermer, et que reste-t-il à faire ? | Date de cessation → dernier jour (30 jours) + dernières échéances (IVA annuelle, Redditi, INPS) | DPR 633/72 art. 35 c. 3 ; TU IVA art. 68 |
| 18 | `partita-iva-comunitaria` | partita iva comunitaria (1-10 k, 10,62 €) | Quand sort-on du VIES ? | Dernier trimestre avec elenco Intrastat → trimestre de l'exclusion présumée (4 trimestres) | DPR 633/72 art. 35 c. 15-bis ; TU IVA art. 68 c. 9 |
| 19 | `prestazione-occasionale` | prestazione occasionale (1-10 k, 0,43 €) | Combien je touche net sur ma ricevuta ? | Compenso + cumul de l'année + client sostituto → ritenuta 20 %, INPS sur la part > 5 000 € (1/3 à ma charge, 33,72 % ou 24 %), bollo, net | TU versamenti art. 38 ; DL 269/2003 art. 44 ; circ. INPS 8/2026 |
| 20 | `partita-iva-e-lavoro-dipendente` | partita iva e lavoro dipendente (1-10 k, 1,55 €) | Puis-je l'ouvrir en étant salarié ? | Salaire de l'an passé + emploi terminé + clients = employeur → compatibilité, et ce qui exclut du forfettario | L. 190/2014 c. 57 lett. d-bis, d-ter ; TU redditi art. 233 |
| 21 | `tasse-partita-iva` | tasse partita iva (1-10 k, 1,35 €) | Combien d'acomptes, et quand ? | Impôt de l'an passé + ISA/forfettario oui/non → 1er et 2e acompte (50/50 ou 40/60), seuils 51,65 € et 257,52 € | TU versamenti art. 72 ; L. 97/1977 ; DPR 435/2001 art. 17 (extrait) |
| 22 | `dichiarazione-iva` | dichiarazione iva (1-10 k, 7,98 €) | Quand déclarer, et payer le solde en combien de fois ? | Solde annuel → échéance 16 mars, plan de rates (intérêts 0,33 %/mois), visa au-delà de 5 000 € de crédit | DPR 322/1998 art. 8 ; TU versamenti art. 10 (extrait) |
| 23 | `modello-redditi-pf` | modello redditi pf (1-10 k, 1,56 €) | Quelles dates pour ma déclaration ? | Année → dépôt 31 octobre, solde et 1er acompte 30 juin (30 juillet + 0,40 %), 2e acompte 30 novembre, rates jusqu'à décembre | DPR 322/1998 art. 2 ; DPR 435/2001 art. 17 (extrait) ; TU versamenti art. 10 |

## Paramètres sourcés (lus le 2026-11-26)

Abréviations : **TU redditi** = D.Lgs. 19 giugno 2026, n. 117 (GU n. 152 del 3/7/2026, SO 26), **s'applique au 1/1/2027** (art. 377) ;
**TU IVA** = D.Lgs. 19 gennaio 2026, n. 10 (GU n. 24 del 30/1/2026, SO 4), **s'applique au 1/1/2027** ; **TU versamenti** = D.Lgs. 24 marzo 2025,
n. 33 (GU n. 71 del 26/3/2025, SO 8), **s'applique depuis le 1/1/2026** (art. de décorrence). Pour 2026 on cite les textes d'origine
(DPR 633/72, DPR 600/73, L. 190/2014) ; pour 2027 les testi unici, qui les reprennent. Les trois PDF de la Gazzetta ont été lus en entier
sur les articles cités (`gazzettaufficiale.it/eli/gu/…/pdf`).

| Paramètre | 2026 | 2027 | Source (URL) | Lecture |
|---|---|---|---|---|
| GS aliquota professionisti senza altra cassa | 26,07 % (25 + 0,50 + 0,22 + 0,35 ISCRO) | circulaire 2027 pas parue (fév. 2027) | circ. INPS 3/2/2026 n. 8, tableau §1 (copie PDF), annonce inps.it/…/news.2026.02.gestione-separata-le-aliquote-contributive-per-il-2026 | entier (PDF) |
| GS pensionati / altra copertura | 24 % | idem | circ. 8/2026 §1.1 (L. 247/2007 art. 1 c. 79) | entier |
| GS collaboratori / occasionali autonomi (code 09) | 35,03 % avec DIS-COLL ; 33,72 % sans (occasionnels : 33,72 %) | idem | circ. 8/2026 tableau | entier |
| GS massimale | 122 295 € | idem | circ. 8/2026 §6.1 | entier |
| GS minimale (crédit 12 mois) | 18 808 € | idem | circ. 8/2026 §6.2 | entier |
| GS répartition collaboratori | 1/3 lavoratore, 2/3 committente | idem | circ. 8/2026 §5 | entier |
| Occasionnels : seuil d'inscription GS | compensi > 5 000 €/an | idem | DL 269/2003 art. 44 c. 2 ; circ. 8/2026 | entier (circ.) |
| Contributs GS : échéances | saldo et acconti aux dates de l'impôt sur le revenu | idem | TU versamenti art. 8 c. 4 | entier |
| Forfettario : plafond d'accès | ricavi/compensi ≤ 85 000 € l'année précédente | 85 000 € | L. 190/2014 c. 54 ; TU redditi art. 232 c. 1 a | entier (TU) ; L. 190/2014 : commi abrogés au 1/1/2027 (normattiva) |
| Forfettario : sortie immédiate | > 100 000 € dans l'année, IVA dès l'opération qui dépasse | idem | c. 71 ; TU redditi art. 238 c. 1 | entier (TU) |
| Forfettario : aliquota | 15 % ; 5 % l'année de début et les 4 suivantes (conditions a-c) | idem | c. 64-65 ; TU redditi art. 235 c. 1-2 | entier (TU) |
| Forfettario : salaire de l'an passé | exclu si > 30 000 € (sauf emploi cessé) | 30 000 € | TU redditi art. 233 c. 1 f | entier (TU). **À relire pour 2026** : relèvement à 35 000 € pour 2025 (L. 207/2024) et sa prorogation éventuelle en 2026 non vérifiés (recherche web épuisée) |
| Forfettario : pas de ritenuta, pas d'IVA en rivalsa | oui | oui | TU redditi art. 234 c. 1-2, art. 235 c. 4 | entier |
| Coefficienti di redditività (ATECO 2007) | 40 % (10-11 ; 45, 46.2-46.9, 47.1-47.7, 47.9 ; 47.81 ; 55-56) ; 54 % (47.82-47.89) ; 86 % (41-43, 68) ; 62 % (46.1) ; 78 % (64-66, 69-75, 85, 86-88) ; 67 % (autres) | idem, ATECO 2007 jusqu'aux nouveaux coefficients ATECO 2025 | TU redditi all. D, art. 235 c. 6 | entier |
| Flat tax incrementale | non applicable (prévue pour la seule année 2023, L. 197/2022 c. 55-57) | absente du TU redditi | TU redditi (aucun article) | **à relire** : prorogation 2024-2026 non vérifiée en ligne ; aucune page ne la calcule |
| IRPEF : tranches | 23 % ≤ 28 000 ; 33 % 28 000-50 000 ; 43 % > 50 000 | idem | TUIR art. 11 (vigente) reproduit à l'art. 11 du TU redditi | entier (TU) ; 33 % = legge di bilancio 2026 |
| Aliquote IVA | 22 % ; 4, 5, 10 % (tabella A) | idem | DPR 633/72 art. 16 ; TU IVA art. 34 | entier (TU) |
| Fattura : délai | 12 jours après l'opération ; différée : 15 du mois suivant ; services UE art. 7-ter : 15 du mois suivant | idem | DPR 633/72 art. 21 c. 4 ; TU IVA art. 72 c. 4 | entier (TU) |
| Reverse charge interne | art. 17 c. 5-6 : or, sous-traitance BTP, cessions de bâtiments sur option, nettoyage/démolition/installation/achèvement, logistique (sous autorisation UE), téléphones, consoles/tablettes/laptops, quotas CO2, gaz/électricité aux revendeurs | lettres e) à i) **jusqu'au 31/12/2026** seulement | TU IVA art. 64 c. 5-8 | entier (TU) |
| Split payment | PA (L. 196/2009), EPE, sociétés contrôlées ; exclu si compensi soumis à ritenuta | idem | DPR 633/72 art. 17-ter ; TU IVA art. 65 c. 1-6 | entier (TU) |
| Split payment : autorisation UE | jusqu'au 30/6/2026 | **à vérifier** (prorogation non lue) | Décision d'exécution (UE) 2023/1552, art. 1 § 3 (eur-lex) | entier ; la suite au-delà du 30/6/2026 reste à lire |
| Ritenuta lavoro autonomo | 20 % (non-résidents : 30 % à titre d'impôt) | idem | DPR 600/73 art. 25 ; TU versamenti art. 38 c. 1-2 | entier (TU) |
| Ritenuta provvigioni (agents) | taux de la 1re tranche IRPEF (23 %) sur 50 % des provisions | idem | TU versamenti art. 39 c. 1-2 | entier |
| Versements : jour | le 16 du mois ; samedi ou férié → 1er jour ouvrable suivant | idem | TU versamenti art. 8 c. 1 | entier |
| F24 : canal | P.IVA : paiement télématique obligatoire ; avec compensation : services de l'Agenzia seulement (depuis 1/7/2024) | idem | TU versamenti art. 5 c. 2-3 | entier |
| Compensation : plafond annuel | 2 000 000 € | idem | TU versamenti art. 3 c. 10 | entier |
| Rates du solde et des acomptes | mensualités égales, le 16 de chaque mois, au plus tard le 16 décembre ; pas d'acompte IVA de décembre | idem | TU versamenti art. 10 | entier |
| Acomptes IRPEF | 100 % de l'impôt de l'an passé ; ISA et forfettari : 2 × 50 % ; pas d'acompte ≤ 51,65 € | idem | TU versamenti art. 72 c. 1, 2, 4 | entier |
| Acomptes : autres contribuables | 40 % / 60 % ; acompte unique en novembre si 1re rate < 103 € (257,52 € au total) | idem | L. 97/1977 ; DPR 435/2001 art. 17 | **extrait** (de mémoire de fiscaliste, à relire sur normattiva) |
| Dates Redditi PF | solde + 1er acompte 30 juin (ou 30 juillet + 0,40 %) ; 2e acompte 30 novembre ; dépôt télématique 31 octobre | idem | DPR 435/2001 art. 17 ; DPR 322/1998 art. 2 | **extrait**, à relire |
| Acompte IVA | 27 décembre, 88 % (méthode historique) | idem | L. 405/1990 art. 6 ; TU IVA art. 111 | entier (TU) |
| IVA trimestrielle | seuils = ceux de la comptabilité simplifiée (art. 18 DPR 600/73) ; majoration 1 % | idem | L. 183/2011 art. 14 c. 11 ; TU IVA art. 110 | entier (renvoi) ; montants 500 000 € / 800 000 € **à relire** |
| Bollo | 2 € par facture sans IVA > 77,47 € | idem | DPR 642/72 tariffa art. 13 | **extrait** (à relire sur normattiva) |
| Bollo e-fatture : échéances | T1 31 mai (avec T2 si ≤ 5 000 €), T2 30 septembre (30 novembre si T1+T2 ≤ 5 000 €), T3 30 novembre, T4 28 février ; codes 2521-2524 | idem | DM 17/6/2014 art. 6 c. 2 modifié | **extrait** (recherche, presse) ; à relire sur finanze.gov.it |
| Début / fin d'activité | déclaration dans les 30 jours (AA9/12 personnes physiques) | idem | DPR 633/72 art. 35 ; TU IVA art. 68 c. 1 | entier (TU) |
| VIES | inclusion à l'option ; exclusion présumée après 4 trimestres consécutifs sans elenco riepilogativo | idem | DPR 633/72 art. 35 c. 15-bis ; TU IVA art. 68 c. 9 | entier (TU) |
| Gestione artigiani e commercianti | minimale, contribution fixe, taux 2026 | — | circulaire INPS 2026 | **non lu** (recherche web épuisée) : aucun montant publié sur le site tant que non lu ; la gestion est seulement nommée |
| Diritto annuale CCIAA | — | — | — | **non lu** : pas de montant sur le site |

## Ce qui n'est pas fait ici
- Aucune page forfettario ni comparaison salarié / P.IVA (protégé). Aucune page artisans / commerçants chiffrée (paramètres non lus).
- Volumes page par page : non mesurés (pas de Keyword Planner dans cette vague).
