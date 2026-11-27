# Synthèse du tour 02 : contipartitaiva.it (2026-11-27)

Version testée : voir `version.txt` (code identique à ceffcd7 ; les commits suivants ne touchent que `reports/`). Captures : 105 images, `captures/`, un seul passage sous le verrou Playwright (check:navigateur à 0, 0 erreur JS). Correctif D de la factory porté avant ce tour.

Consigne du brief : UN seul tour, aucune correction après. Les « non retenu à ce tour » sont des défauts reconnus, non corrigés ; ce qu'il faudrait faire est écrit sur la ligne.

## Notes

| Testeur | Clarté | Facilité | Utilité |
|---|---|---|---|
| 1. Giulia, 45 ans (cœur de cible) | 7 | 7 | 7 |
| 2. Matteo, 24 ans (pressé) | 7 | 7 | 8 |
| 3. Franco, 61 ans (senior méfiant) | 7 | 7 | 8 |
| Moyenne | 7,0 | 7,0 | 7,7 |

Tour 01 : 6,7 / 7,0 / 7,7. Aucune note sous 6, chaque moyenne ≥ 7.

## Décisions

| # | Difficulté | Testeurs | Décision |
|---|---|---|---|
| 1 | Sous l'outil Costi, le bloc citable (Clamp) garde le cas de Luca (« 1.785,34 € al mese ») à côté du résultat tapé : deux montants mensuels | 1 | non retenu à ce tour (à corriger : le bloc citable n'est pas dans `<Exemple>` ; le préfixer « Esempio: » ou le placer après le corps) |
| 2 | Les ritenute des clients sont dites « non sottratte » mais pas chiffrées : combien mettre de côté en plus ? | 1 | non retenu à ce tour (à corriger : champ « clients imprese ? » et montant net, règle déjà relue sur la page ritenuta) |
| 3 | L'accueil répond encore d'abord « quand » ; le lien « Quanto mettere da parte » est un petit lien parmi cinq | 1 | non retenu à ce tour (à corriger : bouton sous le titre) |
| 4 | « Prossima grande scadenza: 2° acconto: 30 novembre » : date sans montant, double deux-points dans le rappel | 1 | non retenu à ce tour (à corriger : « (2° acconto) » ; renvoi vers le calcul des acconti) |
| 5 | « 44,2% » lu comme une part des encaissements ; « IRPEF lorda » sans glose ; « Esempio: Sì » sans bouton coché | 1 | non retenu à ce tour (« compensi meno spese » est déjà dit ; boutons non enfoncés = choix de la factory) |
| 6 | Occasionale : le résultat suppose un committente impresa sans que le bouton soit enfoncé | 2 | non retenu : choix de la factory (boutons non enfoncés, « Esempio: Sì » dessous) ; à dire dans le résultat au prochain passage |
| 7 | Alerte « serve l'iscrizione » : qui fait la démarche, faut-il ouvrir une partita IVA ? ; prévenir le committente du dépassement | 2 | non retenu à ce tour (à corriger : étape suivante propre au dépassement, texte de la page iscrizione, déjà relu) |
| 8 | « Contributi a tuo carico (un terzo) 44,96 € » obscur sans « Dettagli » ; « Ti resta in tasca » ambigu avec la ritenuta récupérable | 2 | non retenu à ce tour (à corriger : « sui 400 € oltre 5.000 € » dans la ligne) |
| 9 | Le site se présente comme réservé aux titulaires de partita IVA ; « Ricevuta fiscale » et « Prestazione occasionale » confondus au menu ; bas du menu qui déborde | 2 | non retenu à ce tour (nom du site voulu ; débordement du menu à vérifier dans `02-menu-suite1.png`) |
| 10 | Page Gestione separata vue depuis l'occasionale : 26,07 % et 12.513,60 € alors que sa page dit 33,72 % | 2 | non retenu à ce tour (à corriger : renvoi au taux des occasionnels en tête de page) |
| 11 | Pensionné : « Mesi accreditati 8 / 12 » et « Contributo che vale 12 mesi 4.513,92 € » lus comme un montant dû | 3 | non retenu à ce tour (à relire sur la circulaire INPS 8/2026, non lisible ce jour, avant toute phrase ; l'alerte « 12 mesi di pensione » est déjà tue pour « Sì ») |
| 12 | Quand payer : « alle stesse date di saldo e acconti » sans dates ni « l'anno dopo » | 3 | non retenu à ce tour (à corriger : dates de calendarioRedditi dans l'étape suivante) |
| 13 | Quel revenu taper au forfettario | 3 | non retenu à ce tour (à corriger : aide du champ, règle de la page forfettario/ATECO) |
| 14 | Le chapeau visible dit 26,07 % avant le 24 % des retraités | 3 | non retenu à ce tour (déjà relevé au tour 01, n° 19) |
| 15 | Sigles sans glose : F24, ISCRO, massimale, cassa obbligatoria, rivalsa, adempimenti | 3 | non retenu à ce tour (gloses courtes à écrire) |
| 16 | Aucune entrée « pensionati » sur l'accueil ou le menu ; question de la pension formulée de trois façons | 3 | non retenu à ce tour (à unifier sur le libellé de Costi) |
| 17 | Carte « minimale e massimale » contre « Non esiste un contributo minimo obbligatorio » | 3 | non retenu à ce tour (à reformuler après lecture de la circulaire) |
| 18 | Accueil trop technique pour lui (régime à choisir, Reverse charge, Split payment, ATECO) | 3 | non retenu : l'accueil s'adresse aux titulaires de partita IVA ; il arrive par Google sur sa page |
