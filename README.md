# Sändeman

Sändeman är en researchmetod för att hitta tidiga B2B-problem som är värda att undersöka. Målet är att hitta ett bättre nästa steg, inte att producera fler trendrapporter.

## Status · 2026-12-19

- **Finns idag:** en lokal [pilot-CLI](#prova-piloten) som gör manuella fynd jämförbara och pekar ut nästa steg, plus [researchhandbok](WEEKLY_RESEARCH_HANDBOOK.md), [svensk introduktion](docs/SANDEMAN_PA_SVENSKA.md) och tekniska designförslag. Den hämtar inte källor själv. Det finns inga källkopplingar, automatiska marknadsskanningar eller verifierade historiska tester.
- **Låst inriktning:** Founder Opportunity, med fokus på företagsinfrastruktur och framväxande B2B-programvara. Se [besluten](docs/DECISIONS.md).
- **Nästa steg:** Kör [pilottestet](docs/PILOT.md) på ett verkligt arbetsflöde innan vi automatiserar mer.

| Ägare | Nästa steg |
| --- | --- |
| @cjrandersson | Välj ett arbetsflöde, jämför två korta scanpass med vanlig research och validera den bästa hypotesen. |
| Codex | Ingen implementation före beslutet efter piloten. |

## Prova piloten

Node.js 22 eller senare. Inga paket, API-nycklar eller nätverksanrop.

```sh
node bin/sandeman.mjs test/fixtures/pilot.synthetic.json
node --test
```

Demon visar tre utfall: samla bättre belägg, boka ett valideringssamtal eller pröva ett motbevis. Se [indata och regler](docs/PILOT.md#kör-den-lokala-rapporten). Verktyget verifierar inte källorna åt dig.

Tidigare körresultat och underlag finns i [testmappen](test/README.md).

## Läs vidare

- [Researchhandbok](WEEKLY_RESEARCH_HANDBOOK.md): från första observation till validerad hypotes.
- [Arkitektur](docs/ARCHITECTURE.md), [datamodell](docs/DATA_MODEL.md), [signalmotor](docs/SIGNAL_ENGINE.md) och [källregister](docs/SOURCE_REGISTRY.md): design, inte levererad funktion.
