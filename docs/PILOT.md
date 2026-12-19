# Manuellt pilottest

**Fråga:** Ger Sändemans metod bättre underlag för att följa eller stryka en affärshypotes än vanlig research med samma tidsbudget?

## Gör så här

1. **Välj ett enda arbetsflöde.** Exempel: fel som stoppar XML-validering i eSett-flöden. Använd publika källor. Inga kunddata. Håll dokumenterade krav isär från hypoteser om felfrekvens, kostnad och betalningsvilja.
2. **Jämför två arbetssätt.** Kör två korta pass, exempelvis 30 minuter vardera, med metoden nedan. Ge vanlig research lika mycket tid på samma problemområde. Spara resultaten från varje arbetssätt innan du jämför. Håll dig till högst tre hypoteser i Sändeman. Noll är ett giltigt resultat.
3. **Logga varje hypotes.** Skriv en rad per fält: tänkt köpare, dagens arbetsflöde, oberoende belägg med länkar, starkaste motbevis eller lucka, nästa fråga. Källor som återger samma ursprung räknas en gång; oklart ursprung räknas inte som oberoende. Märk belägg och tolkning separat.
4. **Prata med två personer som jobbar i flödet.** Fråga: ”När stoppade en validering senast jobbet? Hur löste ni det? Vilket steg hjälpte inte dagens verktyg med?” Be om ett verkligt fall utan kunduppgifter. Stryk eller skriv ned hypotesen om det som framkommer talar emot den.

## Beslut efter testet

Jämför om något arbetssätt gav en bättre verifierbar fråga, hittade en relevant källa som det andra missade eller gjorde det lättare att stryka en svag hypotes. Två pass bevisar inte marknadsbehov eller tidig upptäckt. Om Sändeman inte tillför något, bygg ingen motor. Om metoden hjälper, automatisera bara det återkommande manuella steg som faktiskt tog tid. Ingen poängmodell, källkoppling eller dashboard ingår i piloten.

## Kör den lokala rapporten

Kopiera [exempelfilen](../test/fixtures/pilot.synthetic.json) till en egen JSON-fil under `pilot-local/` (ignoreras av Git) och byt ut de fiktiva uppgifterna. Markera `synthetic: false` först när materialet inte längre är fiktivt. Kör sedan:

```sh
node bin/sandeman.mjs pilot-local/min-pilot.json
```

- En hypotes har ett stabilt ID, tänkt köpare, dagens arbetsflöde, största lucka och nästa fråga. Noll till tre hypoteser per fil.
- En observation har en länk, exakt plats i källan (sida/avsnitt), vad den visar och rollen `supports`, `challenges` eller `context`. Återberättningar får samma `root` som originalet, oavsett publicist. Motivera tilldelningen i `rootBasis`. Ange `root: null` om ursprunget inte går att fastställa. Länkarna öppnas inte automatiskt.
- Motbelägg går först. Annars ger två angivna, skilda stödursprung **valideringssamtal**; färre ger **samla bättre belägg**. Det här är en enkel arbetsregel, inte en sannolikhet, ett kvalitetsbetyg eller ett automatiskt konstaterande att källorna är oberoende.
- Spara rapporten om du vill kunna jämföra körningarna: lägg till `> pilot-local/rapport.txt` sist i kommandot. Ingen historisk replay finns i pilotverktyget.
