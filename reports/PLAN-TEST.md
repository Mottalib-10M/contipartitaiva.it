# Plan de test : contipartitaiva.it (site n° 21, Partita IVA, Italie)

Écrit le 2026-11-26 après la relecture. Rien n'a été lancé dans un navigateur : ni Playwright, ni captures, ni `check:navigateur`.

## Réglages
- Dossier : `~/Documents/GitHub/a-publier/Mottalib-10M/contipartitaiva.it`
- Port : **6521**
- `--langue=it-IT` (les trois testeurs sont italiens et lisent l'italien ; les pages `/en/` ne sont pas leur parcours)
- `--site=contipartitaiva.it`
- L'accueil est `/it/` (la racine `/` redirige).

## Gestes de capture (mis à jour le 2026-11-27, correctif D)
- Champs de montant : `taper=#outil-<mini>-<champ>=<valeur>` (ex. `taper=#outil-costi-ricavi=54000`).
- Choix Oui/No et listes de 5 options au plus : ce sont maintenant des BOUTONS `[data-boutons] [data-choix="<valeur>"]` (`0` = No, `1` = Sì), plus des `<select>`. Ex. `cliquer=[data-choix="1"]` sur la page Gestione separata (un seul groupe de boutons visible).
- Accueil : le régime est en boutons (`[data-choix="1"]` = Ordinario, `"2"` = Forfettario). Tant qu'aucun n'est choisi, « Scegli il regime » remplace le résultat.
- Replis à ouvrir : « Cambia gli altri dati del calcolo », « Dettagli », « Fonti », « Esempio » (exemple de Luca, replié dès la 1re saisie), les questions fréquentes.

## Commande (tour 02)
```
bash ~/Documents/GitHub/_trame/test-naif/check-puis-captures.sh \
  ~/Documents/GitHub/a-publier/Mottalib-10M/contipartitaiva.it auto \
  ~/Documents/GitHub/a-publier/Mottalib-10M/contipartitaiva.it/reports/test-naif-2026-11-27-tour02/captures \
  --langue=it-IT --site=contipartitaiva.it \
  /it/ /it/costi-partita-iva/ /it/prestazione-occasionale/ /it/gestione-separata-inps/ /it/ritenuta-d-acconto/ /it/tasse-partita-iva/ \
  --neuf '/it/|cliquer=[data-choix="1"]' '/it/costi-partita-iva/|taper=#outil-costi-ricavi=54000|taper=#outil-costi-spese=9000' \
  --neuf '/it/prestazione-occasionale/|taper=#outil-occasionale-ricevuta=800|taper=#outil-occasionale-prima=4600' \
  --neuf '/it/gestione-separata-inps/|taper=#outil-gs-reddito=14000|cliquer=[data-choix="1"]'
```

## Un cas par persona

### 1. Cœur de cible, 45 ans : Giulia
Consulente di marketing a Bologna, partita IVA aperta da un anno, regime ordinario, Gestione separata, nessuna conoscenza fiscale. Sua domanda : « quanto devo mettere da parte ogni mese ? »
- Accueil `/it/` : clic sur « Ordinario ». Attendu (le 27/11/2026) : « Prossima grande scadenza: 2° acconto » **30 novembre 2026** (calculée depuis aujourd'hui), les dates de l'année, l'étape suivante « Quanto mettere da parte ogni mese → ».
- Page `/it/costi-partita-iva/`, téléphone neuf : compensi **54 000**, spese **9 000**.
- Attendu à l'écran : « Da mettere da parte ogni mese » **1659,18 €** ; contributi INPS 11.731,50 € ; IRPEF lorda 8178,61 € ; totale dell'anno 19.910,11 € ; parte del reddito (compensi meno spese) 44,2% ; lignes « IVA che incassi » et « Ritenute già trattenute » ; étape suivante vers les acconti ; l'exemple « Il conto di Luca » replié.

### 2. Pressé, 24 ans : Matteo
Grafico a Milano, senza partita IVA, lavori occasionali. Sua domanda : « quanto mi resta di questa ricevuta ? »
- Page `/it/prestazione-occasionale/`, téléphone neuf : compenso **800**, già incassati quest'anno **4 600** (committente impresa : laissé sur « Sì »).
- Attendu : « Ti resta in tasca » **595,04 €** ; ritenuta 160 € ; contributi INPS a suo carico 44,96 € ; ligne « Marca da bollo da 2 €: di solito la paga il committente — se la paghi tu, ti restano 593,04 € » ; alerte « Con questa ricevuta superi 5.000 € nell'anno » ; lien « Devo iscrivermi alla Gestione separata? → ». Dans « Dettagli » : parte oltre 5000 € = 400 €, committente 89,92 €.

### 3. Senior méfiant, 61 ans : Franco
Ex impiegato, già pensionato, fa consulenze con partita IVA (Gestione separata), legge l'italiano lentamente, diffida dei siti che chiedono l'e-mail. Sua domanda : « quanto pago all'INPS se sono già in pensione ? »
- Page `/it/gestione-separata-inps/`, téléphone neuf : reddito **14 000**, « Hai già una pensione o un'altra cassa obbligatoria ? » = **Sì**.
- Attendu : « Contributi INPS dovuti per il 2026 » **3360 €** ; aliquota 24% ; mesi accreditati 8 / 12 ; plus d'alerte « 12 mesi di pensione » pour un pensionné (Sì) ; étape suivante « Versa i contributi con l'F24 ».
- À dire dans sa consigne : le site ne demande ni e-mail ni inscription ; l'éditeur est nommé sous l'outil (« Sito pubblicato da Radif Partners, indipendente »).

## À dire aux testeurs
- Les captures des pages sans `--neuf` montrent l'exemple du site (Luca, consulente informatico) : c'est annoncé à l'écran par « Esempio : … Cambia le risposte per vedere il tuo risultato ».
- Les montants à quatre chiffres s'écrivent sans point (« 5000 € », format italien de la trame) et avec point à partir de cinq chiffres (« 12.513,60 € »).

## À relire soi-même avant de lancer les testeurs
- La capture de l'accueil après le clic sur « Ordinario » (le résultat doit avoir remplacé « Scegli il regime »).
- Une capture de cas (les trois montants attendus ci-dessus) : si un chiffre diffère, ne pas lancer les testeurs.
- L'en-tête à 1 024 px (5 rubriques + lien de langue « English ») et le menu mobile à 390 px : jamais vus dans un navigateur.
