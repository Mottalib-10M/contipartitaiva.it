# Test naïf — Franco, 61 ans, pensionato avec partita IVA (14 000 € de consulenze)

Les 103 captures ont été ouvertes dans l'ordre, plus parcours.txt ; rien d'autre n'a été lu.

**Verdict :** Franco obtient sa réponse (« 3.360 € », « 24,00% ») en moins d'une minute sur la page Gestione separata. Mais le reste de l'encadré lui parle de mois de pension qui lui manquent, à lui qui est déjà retraité, et ne lui dit pas quand payer.

## 1. Concept

**Après 5 secondes (accueil, `01-accueil-1.png`).** Il lit « Partita IVA: i tuoi adempimenti e le date del 2026 » et pense à un calendrier des échéances. Ce n'est pas ce que Google lui promettait (« calcolo dei contributi 2026 »). Le mot « adempimenti » fait administration. La première question, « In che regime sei? » avec « Ordinario » / « Forfettario », le bloque : il n'est pas sûr, et il n'y a pas de « non lo so ».

**Après 5 secondes (page Gestione separata, `11-…-1.png`).** C'est limpide : « Gestione separata INPS: quanto paghi nel 2026 », puis « Contributi INPS dovuti per il 2026: 3.360 € ↓ ».

**Après 2 minutes.** Il comprend que c'est un ensemble de petits calculateurs gratuits pour qui a une partita IVA (cotisations, net d'une facture, acomptes, dates). On ne lui demande ni e-mail ni inscription.

- **Pour qui :** les professionnels avec partita IVA « senza cassa ». Lui se reconnaît dans « consulenti », mais ce mot n'apparaît qu'en bas du résultat.
- **Bénéfice concret :** un chiffre en euros tout de suite, avec le taux appliqué.

## 2. « Tout le monde peut-il comprendre ? »

Non, pas tout le monde. Un pensionato attentif trouve son chiffre, mais ça décroche à cinq endroits :

- **Le résultat parle de sa pension future.** « Sotto 18.808 € di reddito l'anno non vale 12 mesi di pensione. » et « Mesi accreditati per la pensione 8 / 12 ». Il a répondu « Sì », il est déjà en pension. Il lit ça comme une alerte : « mi tolgono 4 mesi ? devo pagare di più ? ».
- **Un deuxième montant lui fait peur.** Dans « Dettagli » : « Contributo che vale 12 mesi 4.513,92 € ». Il peut croire que c'est ce qu'il doit vraiment payer.
- **La question clé est mal tournée pour lui.** « Hai già una pensione o un'altra cassa obbligatoria (es. sei anche dipendente)? » : l'exemple cite le salarié, pas le retraité, et « cassa obbligatoria » est du jargon. Elle est sur « No » par défaut ; s'il ne la change pas, il obtient un chiffre faux sans le savoir.
- **Le texte sous le résultat le contredit.** Il vient de voir 24 % et lit « paga il 26,07% del reddito ». La phrase qui le concerne (« Chi è già pensionato o iscritto a un'altra gestione obbligatoria paga il 24%. ») est cachée derrière « Leggi il resto di questa risposta ».
- **Les sigles et l'anglais.** « ISA », « SdI », « TUIR », « ATECO », « co.co.co. », « DIS-COLL », « massimale », « rivalsa », « Reverse charge », « Split payment ». Seuls ISCRO et ISA sont expliqués à l'écran.

## 3. Parcours écran par écran

**`01-accueil-1` à `-suite5`**
- Compris : le lien « Contributi INPS » dans « Un caso preciso? », et plus bas le bloc « Contributi — INPS, Gestione separata, lavoro occasionale ».
- Coince : ce lien est petit, noyé parmi quatre. Le gros de l'écran lui demande son régime, et le cadre vide « Scegli il regime / Scegli per vedere il risultato. » ne lui dit rien.
- Rassure : « Sito pubblicato da Radif Partners, indipendente: non siamo commercialisti né l'Agenzia delle Entrate, nessuna commissione. » Mais il ne sait pas qui est Radif Partners, et « nessuna commissione » reste obscur pour lui (commission sur quoi ?).

**`01-accueil-replis-*`**
- Le texte déplié est un pavé de dates et de termes (« Sistema di Interscambio », « liquida l'IVA »). Il ne le lit pas.
- « Cambia gli altri dati (facoltativi, compilati con valori di esempio) » n'ouvre que « Anno » : beaucoup de mots pour un seul champ.

**`02-menu-1`, `-suite1`**
- Menu clair, rangé par thèmes avec sous-titres. « Contributi › Gestione separata INPS » est en premier : il trouve.
- Coince : « Reverse charge », « Split payment », « Codice ATECO », « Modello Redditi PF ». Il les ignore.

**`03-it-costi-partita-iva-*` (exemple de Luca)**
- Compris : « Esempio: 62.000 € incassati, 14.000 € di spese, regime ordinario. Cambia le risposte per vedere il tuo risultato. » L'exemple est bien annoncé.
- Coince : « Parte del reddito 44,6% » l'effraie. « IRPEF lorda » et « Prima di detrazioni e addizionali regionali e comunali: è una cifra prudente. » sont flous.
- Risque : la question sur la pension est rangée dans « Cosa abbiamo ipotizzato: … No ». Il ne penserait pas à l'ouvrir.

**`04-it-prestazione-occasionale-*`**
- « Hai fatto un lavoro senza partita IVA » : il comprend que ce n'est pas pour lui et repart. C'est bien.
- « Ti resta in tasca » est très clair.

**`05-it-gestione-separata-inps-*` (exemple)**
- Compris : un champ, une question, un grand chiffre. « Il reddito che dichiari, non il fatturato. » l'aide.
- Coince : il hésite sur « Reddito della partita IVA (compensi meno spese) » (ses 14 000 €, c'est ce qu'il a facturé ou ce qui reste ?).
- Risque de rater : « Dettagli » et « Fonti » ressemblent à des étiquettes, pas à des boutons. Or « Come si paga » est dedans.
- Détail : la carte « I tuoi adempimenti » (`-suite4`) n'a pas de description, contrairement aux autres.

**`06-it-ritenuta-d-acconto-*`**
- Compris : « Ti viene bonificato 2.121,60 € » et « La ritenuta non è persa: la scali dalle tue tasse dell'anno. »
- Coince : « Addebiti la rivalsa INPS 4% (Gestione separata)? » (il ne sait pas ce que c'est), « Imponibile (compenso + rivalsa) », « sostituto d'imposta ».

**`07-it-tasse-partita-iva-*`**
- Il décroche : « Imposta dell'anno scorso (rigo «differenza» della dichiarazione) », « Sei in forfettario o soggetto agli ISA? », « metodo previsionale ». C'est l'affaire de son commercialista.
- Incohérence : le fil d'Ariane dit « Home / Acconti delle tasse », le titre dit « Tasse della partita IVA: quanto versi di acconto ».

**`08-it-1--*` (cas d'un autre, régime Ordinario)**
- Incohérence de date : « Prossima grande scadenza 16 marzo 2026 » alors que la page affiche « Aggiornato il 26 novembre 2026 ». Une « prochaine » échéance passée depuis huit mois casse la confiance.
- Incohérence de libellé : après le choix « Ordinario », l'encadré dit encore « Risposte di esempio. Cambia le risposte per vedere il tuo risultato. » Il ne sait plus si c'est son résultat.

**`09-…-54000-9000-*`, `10-…-800-4600-*` (cas d'autres)**
- Bon point : le résultat est repris tout en haut (« Da mettre da parte ogni mese: 1.659,18 € ↓ », « Ti resta in tasca: 595,04 € ↓ »), et la mention « Esempio » disparaît dès qu'on tape.
- Le texte déplié continue pourtant de parler de Luca et de ses 62.000 €.

**`11-…-14000-1-*` (SON cas)**
- Compris : « Contributi INPS dovuti per il 2026: 3.360 € », « Aliquota applicata 24,00% », « Reddito su cui si calcola 14.000 € ». C'est sa réponse.
- Rassure : « La tua scelta resta solo su questo dispositivo e non viene mai inviata: le altre pagine la usano. Dimentica ». La fin (« le altre pagine la usano ») est un peu cryptique.
- Coince : l'alerte orange sur les 12 mois, « 8 / 12 », et « 4.513,92 € » (voir §2).
- Manque : il ne sait pas quand ni en combien de fois il paie. C'est seulement dans « Dettagli » (« Con l'F24, alle stesse date di saldo e acconti delle tasse. ») et dans le texte déplié (« saldo e primo acconto a giugno, secondo acconto a novembre »).
- Le texte déplié parle encore de « 48.000 €, il caso del nostro esempio », pas de ses 14.000 €.

## 4. Fonctions

| Fonction | Trouvée | Comprise | Utile pour lui | Évidence |
|---|---|---|---|---|
| Calcul Gestione separata (champ + résultat) | oui | oui | oui, c'est sa question | 4,5/5 |
| Question « Hai già una pensione… » | oui, sous le champ | à moitié | décisive | 3/5 |
| Rappel du résultat en haut (« … ↓ ») | oui | oui | oui | 5/5 |
| Alerte « 12 mesi di pensione » / « 8 / 12 » | oui | non, dans son cas | l'inquiète | 2/5 |
| « Dettagli » / « Fonti » dans le résultat | probablement ratés | références de loi illisibles pour lui | « Come si paga » oui | 2/5 |
| « Leggi il resto di questa risposta » | oui | oui | moyen, contient le 24 % | 3,5/5 |
| « Cambia gli altri dati (facoltativi…) » / « Cosa abbiamo ipotizzato » | oui | libellé long, idée correcte | faible | 3/5 |
| Accueil : choix du régime et dates | oui | bloque sur « regime » | pas sa question | 2,5/5 |
| Menu ☰ | oui | oui, sauf termes anglais | oui | 4/5 |
| « Domande frequenti » | oui | oui | aucune question « sono pensionato » | 3/5 |
| « Pagine e calcolatori collegati » | oui | oui | moyen | 4/5 |
| Mémoire locale + « Dimentica » | oui | à peu près | le rassure | 3,5/5 |
| Bouton « English » | oui | oui | non | 5/5 |
| Pied « Chi siamo, note legali e tutte le pagine » | oui | oui | faible | 4/5 |

## 5. Enchaînement et navigation

- **Depuis Google**, s'il atterrit sur la page Gestione separata : parcours direct, un écran, une saisie, un choix.
- **Depuis l'accueil** : deux chemins existent (lien « Contributi INPS », bloc « Contributi »), mais l'écran pousse d'abord vers le choix de régime, qui n'est pas son sujet.
- **Retour** : « Home / … » en haut de chaque page, menu constant, pages toutes bâties pareil (calcul, réponse courte, guide, questions, pages liées). Il s'y habitue vite.
- **Lien répété** « Vedi tutti i tuoi adempimenti e le date → » : il le ramène à l'accueil, donc à la question du régime.
- **Pages longues** : après le résultat, il n'a aucune raison de descendre ; ce qui le concerne plus bas est replié.

## 6. Difficultés classées

1. **`11-…-suite1` — alerte pension hors sujet pour un retraité.**
   Vécu : « Sotto 18.808 € di reddito l'anno non vale 12 mesi di pensione. » + « 8 / 12 » → il croit à un problème ou à un supplément à payer.
   Reco : quand la réponse est « Sì », remplacer l'alerte. Texte proposé (fond à valider) : « Paghi il 24% perché hai già una pensione. Non devi versare altro: i 3.360 € sono tutto. » Passer « Mesi accreditati » dans « Dettagli ».

2. **`11-…-replis-suite1` — « Contributo che vale 12 mesi 4.513,92 € ».**
   Vécu : second montant, plus gros, sans explication.
   Reco : « Per far valere l'anno intero servirebbero 4.513,92 € di contributi: non è obbligatorio versarli. »

3. **`11-…-1` — question pension mal tournée, « No » par défaut.**
   Vécu : il ne se reconnaît pas tout de suite ; risque de chiffre faux.
   Reco : deux boutons comme sur l'accueil, sans valeur pré-choisie. Texte : « Prendi già una pensione, o hai anche un lavoro da dipendente? » — « Sì » / « No ».

4. **`11-…-suite1` — quand et comment payer n'est pas dit.**
   Vécu : il a le montant, pas la suite.
   Reco : sortir la ligne de « Dettagli », sous le chiffre : « Si paga con il modello F24: una parte a giugno e una a novembre, insieme alle tasse. »

5. **`11-…-suite2` — le texte dit 26,07 % après un résultat à 24 %.**
   Vécu : doute sur le calcul.
   Reco : commencer le paragraphe par le cas choisi : « Sei già pensionato: sulla Gestione separata paghi il 24% del reddito. Chi non ha altra copertura paga il 26,07%. » Remplacer l'exemple à 48.000 € par son montant.

6. **`01-accueil-1` — l'accueil ne dit pas « calculs », et bloque sur le régime.**
   Vécu : il cherche « quanto pago », il voit « adempimenti » et une question à laquelle il ne sait pas répondre.
   Reco : titre « Partita IVA: quanto paghi e quando, nel 2026 ». Ajouter un choix « Non lo so ». Rendre les quatre « casi precisi » plus gros (boutons).

7. **`08-it-1--suite1` — « Prossima grande scadenza 16 marzo 2026 » fin novembre.**
   Vécu : le site semble périmé.
   Reco : afficher la première date à venir, ou titrer « Prima scadenza dell'anno ». Supprimer « Risposte di esempio » dès qu'un régime est choisi.

8. **Menu, `06`, `07` — jargon et anglais.**
   Vécu : il saute des blocs entiers.
   Reco : ajouter une glose courte. « Reverse charge (l'IVA la versa il cliente) », « Split payment (fatture alla pubblica amministrazione) », « rivalsa INPS 4% (il 4% che puoi aggiungere in fattura) », « SdI » → « Sistema di Interscambio », « massimale » → « tetto massimo di reddito ».

## 7. À garder

- Le grand chiffre vert et sa reprise en haut de l'outil dès qu'on tape.
- Un seul champ et une seule question sur la page Gestione separata.
- « Il reddito che dichiari, non il fatturato. »
- La mention « Esempio: … Cambia le risposte per vedere il tuo risultato. », qui disparaît à la saisie.
- Aucun e-mail demandé, aucune inscription, et « non viene mai inviata ».
- « non siamo commercialisti né l'Agenzia delle Entrate » et « Valori del 2026, valori verificati il 26 novembre 2026 ».
- Les libellés parlés : « Ti resta in tasca », « Ti viene bonificato », « quanto mettere da parte », « La ritenuta non è persa ».
- Le menu par thèmes avec sous-titres, et « Tocca una domanda per vedere la risposta. »
- Les explications en ligne d'ISCRO et d'ISA : à faire pour les autres sigles.

## 8. Notes

Clarté : 7/10
Facilité : 7/10
Utilité : 8/10

- **Clarté 7** : la page Gestione separata dit tout de suite ce qu'elle fait ; l'accueil ne le dit qu'après lecture.
- **Facilité 7** : résultat en moins d'une minute, avec deux hésitations (« reddito », question pension).
- **Utilité 8** : sa réponse exacte est là (3.360 €, 24 %), mais abîmée par l'alerte sur les mois et l'absence du « quand payer ».

**Non vérifié :**
- L'exactitude du fond (taux de 24 %, seuil de 18.808 €) et mes textes de remplacement, à faire valider côté fiscal.
- Les pages coupées après 6 écrans : je n'ai pas vu la suite des guides.
- Dans les captures « -replis », les listes déroulantes montrent leurs options superposées (« No / Sì », « 2026 / 2027 ») ; je l'ai pris pour un effet du dispositif et ne l'ai pas compté.
