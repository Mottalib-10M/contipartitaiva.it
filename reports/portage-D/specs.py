import re,sys
def ed(f, *pairs):
    s=open(f).read()
    for a,b in pairs:
        if s.count(a)!=1: sys.exit(f'{f}: {s.count(a)} x {a[:80]!r}')
        s=s.replace(a,b)
    open(f,'w').write(s)
KIT="} from './_kit';"
def imp(f, names):
    s=open(f).read(); i=s.index(KIT); j=s.rindex('{',0,i)
    s=s[:j+1]+s[j+1:i].rstrip()+', '+names+' '+s[i:]
    open(f,'w').write(s)
CTA="  cta: T(l, 'Vedi tutti i tuoi adempimenti', 'See all your obligations'),\n"
def ens(f, it, en, lien=None):
    l = f", lien: [T(l, '{lien[0]}', '{lien[1]}'), pagina(l, '{lien[2]}', '{lien[3]}')]" if lien else ''
    ed(f,(CTA, CTA+f"  ensuite: {{ texte: T(l, {it}, {en}){l} }},\n"))
    if lien: imp(f,'pagina')
F24=('Cosa scrivere nell’F24 →','What to write on the F24 →','modello-f24','f24-payment-form')

# acconti
ens('acconti.ts',"'Versa gli acconti con l’F24 entro le date indicate: codice 4033 per il primo, 4034 per il secondo.'","'Pay the instalments by F24 by the dates shown: code 4033 for the first, 4034 for the second.'",F24)
# apertura : date d'exemple = aujourd'hui
ens('apertura.ts',"'Compila il modello AA9/12 sul sito dell’Agenzia delle Entrate (o con un intermediario) entro questa data; se sei artigiano o commerciante, invia invece la Comunicazione unica al Registro imprese.'","'File form AA9/12 on the Revenue Agency website (or through an intermediary) by this date; craftsmen and traders send the Comunicazione unica to the Business Register instead.'",('Devo iscrivermi alla Gestione separata? →','Do I have to join the separate scheme? →','iscrizione-gestione-separata','inps-separate-scheme-registration'))
ed('apertura.ts',("inputs: [giornoFeld(l, 10, T(l, 'Giorno di inizio dell’attività', 'Day the activity starts')), meseFeld(l, EX.meseApertura),","inputs: [{ ...giornoFeld(l, 10, T(l, 'Giorno di inizio dell’attività', 'Day the activity starts')), dateExemple: { joursAvant: 0, partie: 'j' } }, { ...meseFeld(l, EX.meseApertura), dateExemple: { joursAvant: 0, partie: 'm' } },"),("annoFeld(l)],","{ ...annoFeld(l), dateExemple: { joursAvant: 0, partie: 'a' } }],"))
# ateco
ens('ateco.ts',"'Indica questo codice nel modello AA9/12 quando apri la partita IVA; nel forfettario il reddito è la parte dei ricavi data dal coefficiente.'","'Enter this code on form AA9/12 when you open your VAT number; under the flat-rate scheme, income is the share of revenue given by the coefficient.'",('Entro quando aprire la partita IVA →','Deadline to open your VAT number →','aprire-partita-iva','open-vat-number'))
# bollo
ens('bollo.ts',"'Paga il bollo di ogni trimestre con l’F24 entro la data indicata, con il codice tributo della riga.'","'Pay each quarter’s stamp duty by F24 by the date shown, with the tax code on that line.'",F24)
# chiusura
ens('chiusura.ts',"'Invia il modello AA9/12 di cessazione all’Agenzia delle Entrate entro questa data, poi le ultime dichiarazioni alle date indicate.'","'File the AA9/12 closure form with the Revenue Agency by this date, then the final returns on the dates shown.'")
ed('chiusura.ts',("inputs: [giornoFeld(l, 31, T(l, 'Giorno di cessazione', 'Day you stop')), meseFeld(l, EX.meseChiusura), annoFeld(l)],","inputs: [{ ...giornoFeld(l, 31, T(l, 'Giorno di cessazione', 'Day you stop')), dateExemple: { joursAvant: 0, partie: 'j' } }, { ...meseFeld(l, EX.meseChiusura), dateExemple: { joursAvant: 0, partie: 'm' } }, { ...annoFeld(l), dateExemple: { joursAvant: 0, partie: 'a' } }],"))
# dichIva
ens('dichIva.ts',"'Versa la prima rata con l’F24 (codice 6099, anno della dichiarazione) entro questa data e invia la dichiarazione IVA entro l’ultimo giorno indicato.'","'Pay the first instalment by F24 (code 6099, with the VAT year) by this date and file the VAT return by the last day shown.'",F24)
# differita
ens('differita.ts',"'Emetti la fattura differita con i riferimenti dei DDT entro questa data e mettine l’IVA nella liquidazione del mese delle consegne.'","'Issue the deferred invoice, quoting the delivery notes, by this date, and put its VAT in the return for the month of the deliveries.'")
ed('differita.ts',("inputs: [meseFeld(l, EX.meseOperazione, T(l, 'Mese delle consegne o dei servizi', 'Month of the deliveries or services')), annoFeld(l)],","inputs: [{ ...meseFeld(l, EX.meseOperazione, T(l, 'Mese delle consegne o dei servizi', 'Month of the deliveries or services')), dateExemple: { joursAvant: 0, partie: 'm' } }, { ...annoFeld(l), dateExemple: { joursAvant: 0, partie: 'a' } }],"))
# fatturaTermini
ens('fatturaTermini.ts',"'Invia la fattura al Sistema di Interscambio (SdI) entro questa data, con la data dell’operazione indicata.'","'Send the invoice through the exchange system (SdI) by this date, dated with the transaction date shown.'")
ed('fatturaTermini.ts',("    giornoFeld(l, EX.dataOperazione, T(l, 'Giorno dell’operazione (consegna o pagamento del servizio)', 'Day of the transaction (delivery or payment for the service)')),\n    meseFeld(l, EX.meseOperazione),","    { ...giornoFeld(l, EX.dataOperazione, T(l, 'Giorno dell’operazione (consegna o pagamento del servizio)', 'Day of the transaction (delivery or payment for the service)')), dateExemple: { joursAvant: 0, partie: 'j' } },\n    { ...meseFeld(l, EX.meseOperazione), dateExemple: { joursAvant: 0, partie: 'm' } },"),("    annoFeld(l),\n  ],","    { ...annoFeld(l), dateExemple: { joursAvant: 0, partie: 'a' } },\n  ],"))
# f24
ens('f24.ts',"'Compila la sezione Erario con questo codice e l’anno indicato, poi paga l’F24 entro la scadenza.'","'Fill in the Erario section with this code and the year shown, then pay the F24 by the due date.'",('Come posso pagare il mio F24 →','How I can pay my F24 →','pagare-f24-online','pay-f24-online'))
# f24online / f24sempl / ricevuta / reverse / partitaIva / iscrizione / dipendente : verdicts -> reponse
ed('f24online.ts',
 ("if (v.comp) return { verdict: true, head: [T(l, 'Canale ammesso', 'Allowed channel'), T(l, 'Solo servizi dell’Agenzia', 'Agency services only')], rows: [[T(l, 'Come', 'How'), T(l, 'F24 web, Fisconline/Entratel o un intermediario abilitato', 'F24 web, Fisconline/Entratel or an authorised intermediary')], [T(l, 'Home banking', 'Online banking'), T(l, 'No, con compensazioni (dal 1° luglio 2024)', 'No, with offsets (since 1 July 2024)')]] };",
  "if (v.comp) return { verdict: true, reponse: T(l, 'Solo con i servizi dell’Agenzia', 'Only through Agency services'), head: [T(l, 'Come', 'How'), T(l, 'F24 web, Fisconline/Entratel o un intermediario abilitato', 'F24 web, Fisconline/Entratel or an authorised intermediary')], rows: [[T(l, 'Home banking', 'Online banking'), T(l, 'No, con compensazioni (dal 1° luglio 2024)', 'No, with offsets (since 1 July 2024)')]] };"),
 ("if (v.piva) return { verdict: true, head: [T(l, 'Canale ammesso', 'Allowed channel'), T(l, 'Telematico', 'Online')], rows: [[T(l, 'Come', 'How'), T(l, 'Home banking, F24 web, Fisconline o intermediario', 'Online banking, F24 web, Fisconline or an intermediary')], [T(l, 'Carta', 'Paper'), T(l, 'No, con partita IVA', 'No, with a VAT number')]] };",
  "if (v.piva) return { verdict: true, reponse: T(l, 'Solo online', 'Online only'), head: [T(l, 'Come', 'How'), T(l, 'Home banking, F24 web, Fisconline o intermediario', 'Online banking, F24 web, Fisconline or an intermediary')], rows: [[T(l, 'Carta', 'Paper'), T(l, 'No, con partita IVA', 'No, with a VAT number')]] };"),
 ("return { verdict: true, head: [T(l, 'Canale ammesso', 'Allowed channel'), T(l, 'Online o allo sportello', 'Online or at the counter')], rows: [[T(l, 'Come', 'How'), T(l, 'Home banking, F24 web, banca o posta', 'Online banking, F24 web, bank or post office')]] };",
  "return { verdict: true, reponse: T(l, 'Online o allo sportello', 'Online or at the counter'), head: [T(l, 'Come', 'How'), T(l, 'Home banking, F24 web, banca o posta', 'Online banking, F24 web, bank or post office')], rows: [] };"))
ens('f24online.ts',"'Prepara l’F24 con i codici giusti e pagalo dal canale indicato entro la scadenza.'","'Prepare the F24 with the right codes and pay it through the channel shown by the due date.'",F24)
ed('f24sempl.ts',
 ("return { verdict: true, head: [T(l, 'Modello', 'Form'), 'F24 Elide'], rows: [[T(l, 'Per cosa', 'For what'), T(l, 'Registro dei contratti di locazione e tributi con elementi identificativi', 'Lease registration tax and payments with identifying data')]] };",
  "return { verdict: true, reponse: T(l, 'Usa l’F24 Elide', 'Use the F24 Elide'), head: [T(l, 'Per cosa', 'For what'), T(l, 'Registro dei contratti di locazione e tributi con elementi identificativi', 'Lease registration tax and payments with identifying data')], rows: [] };"),
 ("return { verdict: true, head: [T(l, 'Modello', 'Form'), T(l, 'F24 ordinario', 'Ordinary F24')], rows: [[T(l, 'Perché', 'Why'), T(l, 'Ha le sezioni INPS e INAIL; il semplificato no', 'It has INPS and INAIL sections; the simplified one does not')]] };",
  "return { verdict: true, reponse: T(l, 'Usa l’F24 ordinario', 'Use the ordinary F24'), head: [T(l, 'Perché', 'Why'), T(l, 'Ha le sezioni INPS e INAIL; il semplificato no', 'It has INPS and INAIL sections; the simplified one does not')], rows: [] };"),
 ("return { verdict: true, head: [T(l, 'Modello', 'Form'), T(l, 'F24 semplificato o ordinario', 'Simplified or ordinary F24')], rows: [[T(l, 'Semplificato', 'Simplified'), T(l, 'Erario, regioni, IMU e tributi locali in un’unica sezione', 'Treasury, regional, IMU and local taxes in one section')]] };",
  "return { verdict: true, reponse: T(l, 'Semplificato o ordinario: vanno bene tutti e due', 'Simplified or ordinary: either will do'), head: [T(l, 'Semplificato', 'Simplified'), T(l, 'Erario, regioni, IMU e tributi locali in un’unica sezione', 'Treasury, regional, IMU and local taxes in one section')], rows: [] };"))
ens('f24sempl.ts',"'Compila il modello indicato e pagalo entro la scadenza: con la partita IVA il pagamento è solo online.'","'Fill in the form shown and pay it by the due date: with a VAT number, payment is online only.'",('Come posso pagare il mio F24 →','How I can pay my F24 →','pagare-f24-online','pay-f24-online'))
