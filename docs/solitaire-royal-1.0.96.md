# Solitaire Royal Ultimate Edition 1.0.96

## Umgesetzt

- Release-Markierungen auf 1.0.96 synchronisiert.
- Audit-Marker auf `deterministic-10k-integrity-v96` aktualisiert.
- Offline-Cache auf `solitaire-royal-v89` rotiert.
- Neuer ausführbarer Test `tests/solitaire-royal-1.0.96-deterministic-deal-audit.js` ergänzt.

## Testumfang

Der Test prüft für 5.000 Seeds jeweils Draw 1 und Draw 3 (10.000 Zustände):

- gültige Deals,
- deterministische Wiederholbarkeit,
- stabile Deal-IDs,
- eindeutige Deal-IDs über die geprüfte Stichprobe,
- legalen Suchzug, wenn vorhanden,
- Nicht-Mutation des Ausgangszustands durch die Suche.

## Grenzen

- Der Audit beweist keine vollständige Gewinnbarkeit aller 10.000 Deals.
- Kein iPhone-Praxistest und kein echter Safari-Offline-Smoke-Test.
- Kein echter Browser-/Playwright-Layouttest.
- Repository bleibt öffentlich; ein dediziertes privates Repository wurde nicht angelegt/verifiziert.
