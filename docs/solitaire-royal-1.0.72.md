# Solitaire Royal Ultimate Edition 1.0.72

## Umgesetzt
- Release-Marker auf 1.0.72 synchronisiert.
- Deal-Audit-Marker auf deterministic-10k-integrity-v72 aktualisiert.
- Offline-Cache auf solitaire-royal-v66 rotiert.
- Neuer Test: tests/solitaire-royal-1.0.72-deterministic-contract.js
- CI führt Syntaxprüfung und Ausführung des neuen Tests aus.

## Testumfang
Der neue Node-Test prüft 128 deterministische Klondike-Deals (64 Seeds × Draw 1/Draw 3):
- reproduzierbare Deals für denselben Seed und Draw-Modus
- gültiger vollständiger Kartenbestand
- legaler erster enumerierter Zug, wenn vorhanden
- gültiger Folgezustand nach Anwendung
- legaler und nicht-no-op Hint, wenn der Suchalgorithmus einen Tipp liefert

## Grenzen
- Der Test ist kein vollständiger Lösbarkeitsbeweis für alle Deals.
- Keine iPhone-/Safari-Praxistests.
- Kein echter Browser-/Playwright-Layouttest.
- Remote-CI-Ergebnis muss nach dem Push separat abgewartet und verifiziert werden.
- Repository bleibt öffentlich; ein dediziertes privates Repository wurde nicht verifiziert.
