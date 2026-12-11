# Solitaire Royal Ultimate Edition 1.0.95

## Umgesetzt
- Release auf 1.0.95 synchronisiert.
- Offline-Cache auf `solitaire-royal-v88` rotiert.
- Neuer Test `tests/solitaire-royal-1.0.95-search-stability.js`.
- Der Test ist für 10.000 deterministische Klondike-Zustände ausgelegt: 5.000 Seeds × Draw 1/Draw 3.
- Geprüft werden gültige Deals, legale Hinweiszüge, legale Pfadschritte, Schleifenfreiheit innerhalb des Hinweis-Pfads und Nicht-Mutation des Ausgangszustands.
- CI führt Syntaxprüfung und Testausführung aus.

## Grenzen
- Dieser Meilenstein beweist keine vollständige Gewinnbarkeit aller 10.000 Deals.
- Kein iPhone-Praxistest und kein Safari-Offline-Smoke-Test auf echter Hardware.
- Kein echter Browser-/Playwright-Layouttest in diesem Lauf.
- Das Repository ist weiterhin öffentlich; ein dediziertes privates Repository wurde nicht verifiziert angelegt.
- Ein bestandenes Remote-CI-Ergebnis wird erst nach Abschluss des GitHub-Actions-Laufs behauptet.

## Artefakt
- Commit: `fd70f056cd7265e599994fd386c0ed89f1acd5a3`
