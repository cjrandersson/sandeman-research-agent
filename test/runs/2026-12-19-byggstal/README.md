# Stresstest: återbrukat byggstål

Syfte: pröva samma lokala beslutsstöd på ett område långt från eSett. Det här är inte ett råd om val av byggmaterial eller en validerad affärsmöjlighet.

## Kör om

Kör från rotmappen:

```sh
node bin/sandeman.mjs test/runs/2026-12-19-byggstal/input.json
```

[Indata](input.json) noterades manuellt från publika källor. [Rapport](result.txt) och [kontrollresultat](checks.txt) genererades med koden på `f112e57`.

## Utfall

- Fyra stödtexter beskriver två genomförda projekt, inte fyra. En inventering av ett tredje projekt räknas inte som inbyggnad.
- En myndighets vägledning och två projektfall visar att dokumentation förekommer, inte att kundproblemet är återkommande eller att någon skulle betala.
- Ett dokumenterat exempel på kvalitetssäkring motsäger påståendet att exempel helt saknas.

## Kontroller och upptäckt lucka

Vi vände ordningen på en hypotes underlag och verifierade att beslut och antal stödursprung inte ändrades. Med samma indata blev rapporten identisk. När ett av två projekt togs bort föll rekommendationen tillbaka till att samla belägg. Injicerat testmotbelägg fick företräde. En identisk länk med ny spårningsparameter och ett annat ursprungs-ID avvisades. De manipulerade varianterna var bara testdata; de ingår inte i den publika rapportens underlag.

Däremot kunde två olika URL:er om samma projekt felaktigt ge ett intervjuutfall när vi gav dem skilda ursprungs-ID:n. **Verktyget kontrollerar format och räknar angivna ursprung, men granskar inte själv om de faktiskt är oberoende.** Nästa utvecklingssteg bör vara ett granskningssteg före beslut vid oklar gruppering. Ingen motorkod ändrades i denna körning.
