# Solitaire Royal Ultimate Edition – 1.0.1

## Umgesetzt
- Neuer produktionsnaher Klondike-Smoketest: `tests/solitaire-royal-1.0.1-klondike-10k.js`
- 10.000 Seeds × Draw 1 und Draw 3.
- Prüft reale eingebettete Royal-Engine aus `index.html`.
- Prüft Deal-Gültigkeit, eindeutige Move-Listen, nicht mutierende Tipp-Suche und gültige Folgezustände für bis zu drei legale Züge pro Deal.

## Testumfang
Der Test implementiert 20.000 Deals (10.000 Seeds in zwei Draw-Modi). Ein CI-Erfolg wird nur behauptet, wenn GitHub Actions den Lauf als erfolgreich meldet.

## Nicht verifiziert
- echter iPhone-/Safari-Praxistest
- visueller Browser-/Playwright-Test
- allgemeine Lösbarkeitsquote zufälliger Deals
- private Sichtbarkeit des Repositorys
