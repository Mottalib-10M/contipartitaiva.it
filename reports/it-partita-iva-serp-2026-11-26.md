# SERP — Partita IVA (Italie) — 2026-11-26

**Méthode.** Pas de Chrome pour cette préparation : relevé par recherche web (moteur de l'outil, **non géolocalisé en Italie**),
trois requêtes : « gestione separata inps 2026 calcolo contributi », « ritenuta d'acconto calcolo 2026 prestazione occasionale »,
« bollo fattura elettronica 2 euro scadenze 2026 ». Le budget de recherche web de la session était épuisé après ces trois requêtes
(limite partagée entre agents) : les autres têtes (partita iva, fattura elettronica, modello f24, codice ateco, split payment,
reverse charge) reprennent le relevé de l'agent d'étude du 2026-11-25 (`../IDEES.md` §2, `../RAPPORT.md`).
Pas de capture : **à refaire dans Chrome, géolocalisé en Italie (google.it), avant la mise en ligne** (§2.1).

**Volume (§2.0).** ≈ 329 000 recherches par mois (328 877, `check-volumes.py`, bornes basses 104 000), 23 requêtes-cibles,
KP objetech 2026-11-25 (zone Italie, Italian), liste fermée `it-partita-iva-volumes-2026-11-25.csv`. 9 têtes à 10 k – 100 k,
14 pages à 1 k – 10 k. Enchères : partita iva comunitaria 10,62 €, dichiarazione iva 7,98 €, partita iva 5,42 €, aprire partita iva 5,39 €,
fattura elettronica 4,71 €, ricevuta fiscale 4,02 €, ritenuta d'acconto 4,01 € ; médiane 2,09 €.

## Top 10 consolidé (toutes requêtes)

| # | Site | Classe | Ce qu'on y voit |
|---|---|---|---|
| 1 | inps.it, agenziaentrate.gov.it, assolombarda.it | BLOQUÉ | Circulaire INPS n. 8/2026, pages de l'Agence, fiches d'association patronale : textes, aucun calcul par cas. |
| 2 | fiscozen.it, fattureincloud.it, partitaiva.it | DÉFENDU, leads | Éditeurs de logiciel / commercialista en ligne : guides avec bouton d'inscription (« Apri Partita Iva »), pas de calcul (partitaiva.it/gestione-separata-inps-2026 : chiffres justes, aucun calcul). |
| 3 | money.it, quifinanza.it, pmi.it, ipsoa.it, edotto.com, orizzontescuola.it, pensionioggi.it | BLOQUÉ / média | Presse économique : articles ; money.it donne 26,03 % pour les assurés ailleurs (contradiction avec 24 % ailleurs, cf. §2.4). |
| 4 | informazionefiscale.it, fiscomania.com, fiscoetasse.com, ilcommercialistaonline.it | PRENABLE | Sites éditoriaux indépendants : articles « 2026 » sans simulateur (fiscomania a une page « calcolo contributi inps » texte). |
| 5 | tuttocalcolato.it/calcolo/ritenuta-acconto | CLONE | Petit site de calculateurs génériques : un outil ritenuta (20 %), sans rivalsa INPS 4 %, sans bollo, sans seuil des 5 000 €. |
| 6 | avvocatoandreani.it (calcolo ricevuta prestazione occasionale) | CLONE | Calculateur de reçu d'avocat-éditeur, interface ancienne, sans part INPS au-delà de 5 000 €. |
| 7 | altroconsumo.it | DÉFENDU | Association de consommateurs : article. |
| 8 | milanofree.it, varesenews.it, centrofiscale.com, investireoggi.it, tot.money | PRENABLE | Presse locale et blogs : texte, chiffres recopiés. |

**Décompte.**
- CLONE : 2 (tuttocalcolato.it ritenuta, avvocatoandreani.it ricevuta occasionale), tous deux sur une seule page et sans les cas
  qui changent le montant (rivalsa 4 %, bollo, seuil INPS de 5 000 €). Aucun site ne calcule les contributi INPS par gestione avec
  minimale/massimale 2026, le bollo virtuel trimestriel à payer, la date limite d'une fattura differita ou le split payment d'une facture.
- Des indépendants (informazionefiscale, fiscomania, fiscoetasse, tuttocalcolato, avvocatoandreani) et la presse locale sont classés :
  le SERP **n'est pas imprenable**.

**Décision (§2.1) : GO.** Volume > 300 000, ≤ 3 CLONE, nombreux PRENABLE.

**Ce qu'on fera de mieux que chaque clone.**
- tuttocalcolato.it (ritenuta) : facture complète (imponibile, rivalsa INPS 4 % sur laquelle la ritenuta s'applique ou non, IVA, bollo 2 €,
  netto a pagare) et cas « client privé = pas de ritenuta », avec la source de chaque taux.
- avvocatoandreani.it (ricevuta occasionale) : cumul annuel des compensi, part INPS au-delà de 5 000 € (1/3 à la charge du travailleur),
  bollo au-delà de 77,47 €, en italien et en anglais, mobile propre.

**Réserves dites franchement.**
- AI Overview probable sur les têtes définitionnelles (« partita iva », « reverse charge », « split payment ») : les clics viendront
  des requêtes de calcul (« calcolo », « quanto », « scadenza »).
- « fattura elettronica » = forte intention logiciel (aruba, fatture in cloud) ; « modello f24 » et « codice ateco » = part de
  téléchargement et de navigation (Agenzia, ISTAT).
- YMYL fiscal : relecture niveau fiscaliste de chaque paramètre (`PLAN-PAGES.md`).
- Frontière portefeuille : calcolalordonetto.it (protégé) tient le regime forfettario et le confronto dipendente / P.IVA : aucune page
  forfettario ici, aucun lien entre les deux sites (§6.5).

## Défauts constatés (§2.4)

1. **Leads sans résultat.** partitaiva.it, fiscozen.it, fattureincloud.it : les chiffres 2026 sont là, le calcul renvoie à l'inscription.
2. **Contradictoire.** Gestione separata 2026 « assurés ailleurs / pensionnés » : 24 % (plusieurs sources) contre 26,03 % (money.it) ;
   date du bollo du 1er trimestre 2026 : 31 mai contre 1er juin (le 31 mai 2026 est un dimanche).
3. **Texte sans simulateur.** gestione separata, iscrizione, split payment, reverse charge, fattura differita, partita iva comunitaria,
   chiudere partita iva : articles uniquement.
4. **Le droit n'est pas transformé en montant ou en date.** Personne ne rend « vous devez X € de bollo au 30 novembre » ni « votre
   fattura differita doit partir au plus tard le … ».
