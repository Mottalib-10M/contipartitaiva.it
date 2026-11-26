# Synthèse du tour 01 : contipartitaiva.it (2026-11-26)

Version testée : b6a4fe4 (voir `version.txt`). Captures : 103 images, `captures/`, passage unique sous le verrou Playwright (check:navigateur à 0).

Consigne de l'éditeur pour ce lot : UN SEUL tour, aucune correction après le tour. Les décisions « non retenu à ce tour » ci-dessous sont donc des défauts reconnus mais non corrigés ; ce qu'il faudrait faire est écrit sur la ligne. Les « non retenu » simples sont des refus motivés.

## Notes

| Testeur | Clarté | Facilité | Utilité |
|---|---|---|---|
| 1. Giulia, 45 ans (cœur de cible) | 6 | 6 | 7 |
| 2. Matteo, 24 ans (pressé) | 7 | 8 | 8 |
| 3. Franco, 61 ans (senior méfiant) | 7 | 7 | 8 |
| Moyenne | 6,7 | 7,0 | 7,7 |

Aucune note sous 6. Clarté à 6,7 : sous le seuil de 7. **Non validé.**

## Décisions

| # | Difficulté | Testeurs | Décision |
|---|---|---|---|
| 1 | L'accueil vend des dates (« adempimenti e le date »), pas des montants ; aucune entrée « quanto mettere da parte » ; « Costi della partita IVA » rangé sous « Contributi » | 1, 3 | non retenu à ce tour (à corriger : lien « Quanto mettere da parte ogni mese » en premier dans « Un caso preciso? », entrée de menu renommée) |
| 2 | « Prossima grande scadenza 16 marzo 2026 » affichée le 26 novembre 2026 : échéance passée présentée comme la prochaine | 1, 2, 3 | non retenu à ce tour (à corriger : première date à venir, ou libellé « Prima scadenza dell'anno ») |
| 3 | Après le choix « Ordinario », l'accueil affiche encore « Risposte di esempio » et deux réponses préremplies (« Liquidi l'IVA ogni tre mesi? ») | 1, 3 | non retenu à ce tour (à corriger : les deux listes préremplies sont bien un exemple, mais la mention doit dire lesquelles) |
| 4 | Page Costi : l'IVA encaissée n'est pas dans le chiffre et l'avertissement est dans le texte replié | 1 | non retenu à ce tour (à corriger : une ligne visible sous le montant) |
| 5 | Page Costi : la ritenuta déjà retenue par les clients n'est pas prise en compte ni mentionnée | 1 | non retenu à ce tour (à corriger : une ligne sous le résultat ; un champ de plus demanderait une source relue) |
| 6 | « Parte del reddito 44,2% » sans dire de quel revenu ; « è una cifra prudente » contredit par le texte (les addizionali l'augmentent) | 1, 2, 3 | non retenu à ce tour (à corriger : libellé de la ligne et note) |
| 7 | Le texte replié garde le cas de Luca (62.000 €, 48.000 €) sous le résultat du lecteur | 1, 2, 3 | non retenu : texte statique annoncé comme exemple (« il caso di Luca », « il caso del nostro esempio ») ; le recalculer avec la saisie n'est pas prévu par la trame |
| 8 | Occasionale : le bollo de 2 € est listé avec les retenues mais pas déduit du net (595,04 €) | 2 | non retenu à ce tour (à corriger : sortir le bollo des lignes de retenue et dire qui le paie) |
| 9 | Occasionale : alerte « Hai superato 5.000 € » au passé et sans suite (aucun lien vers l'inscription) | 2 | non retenu à ce tour (à corriger : « Con questa ricevuta superi… » et lien vers « Iscrizione Gestione separata ») |
| 10 | Occasionale : on ne dit pas que la ritenuta est un acompte récupéré dans la déclaration | 2 | non retenu à ce tour (à corriger : une ligne sous le résultat, la phrase existe sur la page ritenuta) |
| 11 | « (1/3) » lu comme une pagination | 2 | non retenu à ce tour (à corriger : « la tua parte (un terzo) ») |
| 12 | Le lien « Vedi tutti i tuoi adempimenti e le date → » sous le résultat renvoie celui qui n'a pas de partita IVA vers l'outil des régimes | 2, 3 | non retenu à ce tour (à corriger sur la page occasionale : lien vers l'inscription ou le contenu de la ricevuta) |
| 13 | Le nom du site et l'accueil excluent celui qui n'a pas de partita IVA ; « Lavoro occasionale » et « Prestazione occasionale » pour la même page | 2 | non retenu : le site s'adresse aux titulaires de partita IVA, l'occasionnel arrive par Google sur sa page ; le double nom est à unifier au prochain passage |
| 14 | « Dettagli » et « Fonti » ne ressemblent pas à des boutons (bandes blanches sans flèche) | 2, 3 | non retenu : défaut de la factory (MiniSim, `summary` sans marqueur), noté dans le rapport, pas corrigé dans le site à ce tour |
| 15 | Gestione separata : alerte « non vale 12 mesi di pensione » et « 8 / 12 » affichées à celui qui est déjà pensionné | 3 | non retenu à ce tour (à corriger : pas d'alerte quand la réponse est « Sì » ; le fond est à relire sur la circulaire INPS avant de changer la phrase) |
| 16 | Gestione separata : « Contributo che vale 12 mesi 4.513,92 € » pris pour le montant dû | 3 | non retenu à ce tour (à corriger : dire que ce versement n'est pas obligatoire, après relecture de la source) |
| 17 | Question « Hai già una pensione o un'altra cassa obbligatoria? » : jargon, « No » par défaut, rangée dans les replis sur la page Costi | 1, 3 | non retenu à ce tour (à corriger : libellé « Prendi già una pensione, o hai anche un lavoro da dipendente? ») |
| 18 | Gestione separata : quand et comment payer n'est que dans « Dettagli » | 3 | non retenu à ce tour (à corriger : remonter la ligne sous le chiffre) |
| 19 | Gestione separata : le texte dit 26,07 % après un résultat à 24 % | 3 | non retenu à ce tour (à corriger : la phrase du 24 % dans la partie visible du chapeau) |
| 20 | Jargon et sigles sans glose : « rivalsa INPS 4% », « Imponibile », « rigo differenza », « ISA », « Reverse charge », « Split payment », « committente », « massimale » | 1, 2, 3 | non retenu à ce tour (à corriger : gloses courtes ; « Reverse charge » et « Split payment » sont les termes de recherche, ils restent) |
| 21 | Bloc « Cambia gli altri dati (facoltativi, compilati con valori di esempio) » long pour un seul champ ; « ?: » dans « Cosa abbiamo ipotizzato » | 1, 2, 3 | non retenu : libellé et ponctuation de la factory (`libelles-trame.ts`, MiniSim), notés dans le rapport |
| 22 | Fil d'Ariane « Acconti delle tasse » et titre « Tasse della partita IVA: quanto versi di acconto » | 1, 2, 3 | non retenu à ce tour (à corriger : un seul nom) |
| 23 | La carte « I tuoi adempimenti » des pages liées n'a pas de description | 1, 2, 3 | non retenu à ce tour (à corriger : une phrase) |
| 24 | Les valeurs d'exemple dans les champs ressemblent à une saisie ; la mention d'exemple est sous les champs | 2 | non retenu : placement de la mention fixé par la factory (avec le résultat) |
| 25 | La mention de mémoire « La tua scelta resta solo su questo dispositivo… Dimentica » n'apparaît que sur une page ; « le altre pagine la usano » cryptique | 1, 2, 3 | non retenu : elle n'apparaît que là où un choix est retenu (voulu) ; libellé de la factory (correctif C), noté dans le rapport |
| 26 | Ritenuta : le virement (2.121,60 €) dépasse le compenso (2.000 €) sans phrase qui dise pourquoi ; pas de renvoi en haut vers l'occasionale | 1, 2 | non retenu à ce tour (à corriger : une phrase et un renvoi) |
