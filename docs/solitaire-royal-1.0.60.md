# Solitaire Royal Ultimate Edition 1.0.60

## Umgesetzt
- Release-Marker in `index.html` und `manifest.webmanifest` auf 1.0.60 synchronisiert.
- Offline-Cache auf `solitaire-royal-v54` rotiert.
- Neuer Offline-Shell-Vertragstest: `tests/solitaire-royal-1.0.60-offline-shell.js`.
- Der Test prüft Release-Synchronisierung, Service-Worker-Navigation-Fallback, Claim-Verhalten, Touch-/Canvas-Oberfläche und externe URL-Hygiene.

## Testausführung
Der Test ist in der CI eingetragen und wird dort mit `node --check` und `node` ausgeführt.

## Grenzen
- Kein iPhone-Praxistest.
- Kein Safari-Offline-Smoke-Test.
- Kein Playwright-/Browser-Layouttest.
- Keine neue 10.000-Deal-Lösbarkeitsquote in diesem Meilenstein.
- Das Repository bleibt öffentlich; ein dediziertes privates Repository ist nicht verifiziert.
