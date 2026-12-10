# Solitaire Royal Ultimate Edition 1.0.82

## Umgesetzt
- Releaseflächen synchronisiert auf 1.0.82.
- Service-Worker-Cache auf v75 rotiert und in `sw.js` vereinheitlicht.
- CI korrigiert: der 10.000-Deal-Test verweist wieder auf die vorhandene 1.0.77-Testdatei; der neue Release-Vertragstest wird zusätzlich ausgeführt.
- Neuer ausführbarer Vertragstest: `tests/solitaire-royal-1.0.82-release-contract.js`.
- Der Test prüft Release-/Audit-/Cache-Synchronität zwischen `index.html`, `manifest.webmanifest`, `sw.js` und CI.

## Verifiziert
- Änderungen wurden über GitHub geschrieben und anschließend zurückgelesen.
- Der neue Test wurde in den CI-Workflow aufgenommen.

## Nicht verifiziert
- Kein abgeschlossener GitHub-Actions-Lauf dieses Meilensteins.
- Kein iPhone-/Safari-Praxistest.
- Kein echter Browser-/Playwright-Layouttest.
- Keine neue 10.000-Deal-Lösbarkeitsquote.
- Das Repository bleibt öffentlich; ein dediziertes privates Repository ist mit den verfügbaren Aktionen nicht verifiziert angelegt.
