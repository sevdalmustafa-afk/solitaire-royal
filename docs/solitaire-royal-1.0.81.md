# Solitaire Royal Ultimate Edition 1.0.81

## Umgesetzt
- Releaseflächen synchronisiert auf 1.0.81.
- Service-Worker-Cache-Marker auf v74 rotiert.
- Neuer ausführbarer Hint-Loop-Guard-Test: `tests/solitaire-royal-1.0.81-hint-loop-runtime.js`.
- Der Test extrahiert die eingebettete Klondike-Engine aus `index.html`, führt deterministische Deals für Seeds 0–127 in Draw 1 und Draw 3 aus und prüft:
  - legalen Hinweiszug,
  - gültige Zuganwendung,
  - keine Wiederholung eines sichtbaren Zustands innerhalb des Hinweis-Pfads.
- CI führt Syntaxprüfung und Runtime-Ausführung des neuen Tests aus.

## Verifiziert
- Release-, Audit- und Cache-Marker wurden über GitHub zurückgelesen.
- Der Test und die Dokumentation wurden in das Repository geschrieben.

## Nicht verifiziert
- Kein abgeschlossener GitHub-Actions-Lauf dieses Meilensteins.
- Kein iPhone-/Safari-Praxistest.
- Kein echter Browser-/Playwright-Layouttest.
- Der Test beweist keine vollständige Lösbarkeitsquote für 10.000 Deals.
- Das Repository bleibt öffentlich; ein dediziertes privates Repository ist mit den verfügbaren Aktionen nicht verifiziert angelegt.
