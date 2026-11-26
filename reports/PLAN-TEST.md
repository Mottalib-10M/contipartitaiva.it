# Plan de test : contipartitaiva.it (site n° 21, Partita IVA, Italie)

Écrit le 2026-11-26 après la relecture. Rien n'a été lancé dans un navigateur : ni Playwright, ni captures, ni `check:navigateur`.

## Réglages
- Dossier : `~/Documents/GitHub/a-publier/Mottalib-10M/contipartitaiva.it`
- Port : **6521**
- `--langue=it-IT` (les trois testeurs sont italiens et lisent l'italien ; les pages `/en/` ne sont pas leur parcours)
- `--site=contipartitaiva.it`
- L'accueil est `/it/` (la racine `/` redirige).

## Gestes de capture
- Champs de montant : `taper=#outil-<mini>-<champ>=<valeur>` (ex. `taper=#outil-costi-ricavi=54000`).
- Choix Oui/No et listes : ce sont des `<select>`, donc `choisir=#outil-<mini>-<champ>=<valeur>` (`0` = No, `1` = Sì).
- Seul le choix du régime, sur l'accueil, est en boutons : `cliquer=[data-boutons] button:nth-of-type(1)` (Ordinario) ou `:nth-of-type(2)` (Forfettario). Tant qu'aucun bouton n'est choisi, l'accueil affiche « Scegli il regime » à la place du résultat : c'est voulu.
- Replis à ouvrir pour les captures « -replis » : « Cambia gli altri dati », « Dettagli », « Fonti », « Leggi la spiegazione completa », les questions fréquentes.

## Commande
```
bash ~/Documents/GitHub/_trame/test-naif/check-puis-captures.sh \
  ~/Documents/GitHub/a-publier/Mottalib-10M/contipartitaiva.it 6521 \
  ~/Documents/GitHub/a-publier/Mottalib-10M/contipartitaiva.it/reports/test-naif-AAAA-MM-JJ/captures \
  --langue=it-IT --site=contipartitaiva.it \
  /it/ /it/costi-partita-iva/ /it/prestazione-occasionale/ /it/gestione-separata-inps/ /it/ritenuta-d-acconto/ /it/tasse-partita-iva/ \
  --neuf '/it/|cliquer=[data-boutons] button:nth-of-type(1)' '/it/costi-partita-iva/|taper=#outil-costi-ricavi=54000|taper=#outil-costi-spese=9000' \
  --neuf '/it/prestazione-occasionale/|taper=#outil-occasionale-compenso=800|taper=#outil-occasionale-prima=4600' \
  --neuf '/it/gestione-separata-inps/|taper=#outil-gs-reddito=14000|choisir=#outil-gs-altra=1'
```

## Un cas par persona

### 1. Cœur de cible, 45 ans : Giulia
Consulente di marketing a Bologna, partita IVA aperta da un anno, regime ordinario, Gestione separata, nessuna conoscenza fiscale. Sua domanda : « quanto devo mettere da parte ogni mese ? »
- Accueil `/it/` : clic sur « Ordinario ». Attendu : « Prossima grande scadenza » avec le saldo IVA, puis les dates de l'année.
- Page `/it/costi-partita-iva/`, téléphone neuf : compensi **54 000**, spese **9 000**.
- Attendu à l'écran : « Da mettere da parte ogni mese » **1659,18 €** ; contributi INPS 11.731,50 € ; IRPEF lorda 8178,61 € ; totale dell'anno 19.910,11 € ; parte del reddito 44,2%.

### 2. Pressé, 24 ans : Matteo
Grafico a Milano, senza partita IVA, lavori occasionali. Sua domanda : « quanto mi resta di questa ricevuta ? »
- Page `/it/prestazione-occasionale/`, téléphone neuf : compenso **800**, già incassati quest'anno **4 600** (committente impresa : laissé sur « Sì »).
- Attendu : « Ti resta in tasca » **595,04 €** ; ritenuta 160 € ; contributi INPS a suo carico 44,96 € ; marca da bollo 2 € ; alerte « Hai superato 5000 € : serve l'iscrizione alla Gestione separata ». Dans « Dettagli » : parte oltre 5000 € = 400 €, committente 89,92 €.

### 3. Senior méfiant, 61 ans : Franco
Ex impiegato, già pensionato, fa consulenze con partita IVA (Gestione separata), legge l'italiano lentamente, diffida dei siti che chiedono l'e-mail. Sua domanda : « quanto pago all'INPS se sono già in pensione ? »
- Page `/it/gestione-separata-inps/`, téléphone neuf : reddito **14 000**, « Hai già una pensione o un'altra cassa obbligatoria ? » = **Sì**.
- Attendu : « Contributi INPS dovuti per il 2026 » **3360 €** ; aliquota 24% ; mesi accreditati 8 / 12 ; alerte « Sotto 18.808 € di reddito l'anno non vale 12 mesi di pensione ».
- À dire dans sa consigne : le site ne demande ni e-mail ni inscription ; l'éditeur est nommé sous l'outil (« Sito pubblicato da Radif Partners, indipendente »).

## À dire aux testeurs
- Les captures des pages sans `--neuf` montrent l'exemple du site (Luca, consulente informatico) : c'est annoncé à l'écran par « Esempio : … Cambia le risposte per vedere il tuo risultato ».
- Les montants à quatre chiffres s'écrivent sans point (« 5000 € », format italien de la trame) et avec point à partir de cinq chiffres (« 12.513,60 € »).

## À relire soi-même avant de lancer les testeurs
- La capture de l'accueil après le clic sur « Ordinario » (le résultat doit avoir remplacé « Scegli il regime »).
- Une capture de cas (les trois montants attendus ci-dessus) : si un chiffre diffère, ne pas lancer les testeurs.
- L'en-tête à 1 024 px (5 rubriques + lien de langue « English ») et le menu mobile à 390 px : jamais vus dans un navigateur.
