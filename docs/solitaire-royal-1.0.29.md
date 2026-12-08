# Solitaire Royal Ultimate Edition 1.0.29

## Umgesetzt
- Release-Marker auf 1.0.29 angehoben.
- Service-Worker-Cache auf v23 rotiert.
- Neuer ausführbarer Klondike-10.000-Deal-Vertragstest:
  - lädt die eingebettete echte Klondike-Engine aus index.html,
  - prüft 10.000 deterministische Deals,
  - prüft bis zu 8 legale Nachfolger je Deal,
  - prüft bis zu 1.000 strategische Hinweise auf Legalität.
- CI um den neuen Test ergänzt.

## Noch nicht durchgeführt
- kein iPhone-Praxistest
- kein Safari-Offline-Smoke-Test
- kein Playwright-/Browserlauf
