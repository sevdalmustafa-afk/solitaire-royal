# Solitaire Royal Ultimate Edition – 1.0.88 Engine Regression

## Umgesetzt
- Neuer Test `tests/solitaire-royal-1.0.88-engine-regression.js`.
- Prüft 1.024 deterministische Klondike-Ausgangszustände (Seeds 0–511, Draw 1 und Draw 3).
- Prüft bis zu 20 enumerierte Züge je Zustand auf:
  - Legalität
  - gültigen Folgezustand
  - unveränderten Quellzustand nach `apply`
- Prüft erzeugte Hinweis-Pfade auf:
  - Legalität jedes Schritts
  - keine Wiederholung sichtbarer Zustände innerhalb des Pfads.
- CI führt den Test mit Syntaxprüfung und Runtime-Ausführung aus.

## Grenzen
- Kein abgeschlossener GitHub-Actions-Lauf in diesem Meilenstein verifiziert.
- Kein iPhone-Praxistest und kein echter Safari-Offline-Smoke-Test.
- Der Test beweist keine vollständige Lösbarkeit aller Deals.
- Das Repository bleibt öffentlich; ein privates dediziertes Repository konnte mit den verfügbaren GitHub-Aktionen nicht angelegt werden.
