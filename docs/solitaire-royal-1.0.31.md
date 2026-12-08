# Solitaire Royal Ultimate Edition 1.0.31

## Umgesetzt
- Release-Version auf 1.0.31 angehoben.
- Service-Worker-Cache auf v25 rotiert.
- Neuer ausführbarer Vertragstest `tests/solitaire-royal-1.0.31-10k-regression.js`.
- Der Test lädt die eingebettete Klondike-Engine aus `index.html), prüft 10.000 deterministische Deals, bis zu acht legale Nachfolger je Deal sowie die Legalität von Hinweisen für die ersten 1.000 Deals.
- CI führt den neuen Test und den Integritätstest aus.

## Verifizierung
- In diesem Änderungsdurchlauf wurden die GitHub-Dateien geschrieben.
- Ein grüner GitHub-Actions-Lauf und ein iPhone-Praxistest sind nicht als abgeschlossen bestätigt.
- Safari-Offline-Smoke-Test und Playwright-Layouttest bleiben offen.
- Das Repository bleibt öffentlich; die Privatstellung ist nicht verifiziert.
