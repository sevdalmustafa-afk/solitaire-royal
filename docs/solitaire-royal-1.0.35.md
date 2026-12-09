# Solitaire Royal Ultimate Edition 1.0.35

## Umgesetzt
- Release-Marker auf 1.0.35 synchronisiert.
- Offline-Service-Worker-Cache auf solitaire-royal-v29 rotiert.
- Neuer ausführbarer Zertifikats-Vertragstest: `tests/solitaire-royal-1.0.35-certificates.js`.
- Der Test prüft die eingebetteten, deterministischen "Geprüft lösbar"-Zertifikate auf JSON-Struktur, eindeutige Seeds und gültige Zugfelder.

## Nachweisgrenzen
- Der Test ist ein Node-/Quelltextvertragstest; er beweist nicht automatisch, dass jede Zertifikatszugfolge im Browser vollständig gewonnen wird.
- Kein iPhone-Praxistest, kein Safari-Offline-Smoke-Test und kein Playwright-Layouttest in diesem Release.
