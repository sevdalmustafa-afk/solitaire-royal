# Solitaire Royal Ultimate — 0.99.97

## Tatsächlich umgesetzt
- GitHub-Repository als persistenter Projektstand genutzt.
- Reproduzierbarer Node-Smoke-Test für die eingebettete Klondike-Engine hinzugefügt.
- Der Test extrahiert die produktive \`Royal\`-Engine direkt aus \`index.html\`.
- 10.000 deterministische Deals werden geprüft: gültige 52-Karten-Struktur, Reproduzierbarkeit, eindeutige Fingerprints und legale Folgezustände.

## Ausführung
\`node tests/solitaire-royal-0.99.97-tests.js\`

## Einschränkungen
- Kein physischer iPhone-Test.
- Kein echter Safari-Offline-Smoke-Test.
- Kein Browser-Touchtest/Playwright-Lauf.
- Keine allgemeine Lösbarkeitsquote für Zufallsdeals.
- Keine Änderungen an Spider/FreeCell in diesem Meilenstein.
