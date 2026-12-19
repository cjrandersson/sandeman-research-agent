# Test och körresultat

- [Automatiska tester](pilot.test.mjs): kör `node --test` från repots rot.
- [Syntetisk demo](fixtures/pilot.synthetic.json): kör `node bin/sandeman.mjs test/fixtures/pilot.synthetic.json`.
- [eSett-piloten 19 december 2026](runs/2026-12-19-esett/): [indata](runs/2026-12-19-esett/input.json) och [faktiskt körresultat](runs/2026-12-19-esett/result.txt). Kör om med `node bin/sandeman.mjs test/runs/2026-12-19-esett/input.json`.

- [Stresstest: återbrukat byggstål](runs/2026-12-19-byggstal/README.md): publika projektfall, överlappande källor och kontrollerade ändringar av indata.

eSett-körningen bygger på publika dokument och manuellt noterade observationer. Den är varken ett test mot eSetts system eller en validering av efterfrågan. Inga kunddata ingår. Lägg framtida dokumenterade körningar under `runs/ÅÅÅÅ-MM-DD-ämne/` med indata, resultat och vid behov en kort beskrivning av vad som verifierades. Privata arbetsfiler hör hemma under `pilot-local/`, som är ignorerad av Git.
