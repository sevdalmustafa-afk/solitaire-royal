# Solitaire Royal Ultimate Edition – 1.0.11

## Umgesetzt
- Versionsmarker auf **1.0.11** in äußerer Shell, eingebettetem Klondike und Manifest synchronisiert.
- Scroll-/Touch-Härtung ergänzt: äußere Seite blockiert Overscroll, das Spiel-iframe hält Scroll-Ereignisse innerhalb der Spielfläche.
- Service-Worker-Cache auf **solitaire-royal-v5** rotiert.
- Neuer statischer Vertragstest prüft Version, Touch-Surface, Live-Region, Offline-Cache und Ausschluss typischer Werbe-/Payment-Marker.

## Verifiziert
- Änderungen wurden in das öffentliche Repository geschrieben.
- Der Test wurde in die CI-Konfiguration eingetragen.
- Ein grünes CI-Ergebnis für den neuen Commit wurde in diesem Lauf nicht behauptet.

## Offen
- Kein physischer iPhone-Praxistest.
- Kein echter Safari-Offline-Smoke-Test.
- Kein visueller Browser-/Playwright-Touchtest.
- Das Repository ist weiterhin nicht als privat verifiziert.
