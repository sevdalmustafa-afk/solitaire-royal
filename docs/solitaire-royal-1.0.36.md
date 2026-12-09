# Solitaire Royal Ultimate Edition 1.0.36

## Tatsächlich umgesetzt
- Version auf 1.0.36 angehoben.
- Service-Worker-Cache auf solitaire-royal-v30 rotiert.
- Eingebettete „Geprüft lösbar“-Zertifikate bereinigt: doppelte Seeds entfernt; 11 eindeutige Seeds verbleiben.
- Neuer Vertragstest `tests/solitaire-royal-1.0.36-certificate-uniqueness.js` prüft Release-Marker, JSON-Struktur, Mindestanzahl und eindeutige Seeds.

## Grenzen
- Dieser Vertragstest prüft die Zertifikatsdatenstruktur, nicht die tatsächliche Lösung jedes Pfades im Browser.
- Kein iPhone-Praxistest, kein Safari-Offline-Smoke-Test und kein Playwright-Layouttest in diesem Meilenstein.
- Repository bleibt öffentlich; Privatstellung wurde nicht verifiziert.
