# Solitaire Royal Ultimate Edition 1.0.67

## Umgesetzt
- Release-Marker in Shell, eingebettetem Klondike, Manifest und Service Worker synchronisiert.
- Offline-Cache auf `solitaire-royal-v61` rotiert.
- Einen fehlerhaften CI-Regressionsparser korrigiert: Das iframe-Ende wird nun korrekt als `<\/iframe>` erkannt.
- Den veralteten Offline-Test von einem festen Cache-`v2`-Erwartungswert auf einen versionierten Cache-Marker umgestellt.
- Einen versionierten Release-/CI-Reparaturvertragstest ergänzt.

## Verifiziert
- Änderungen wurden in GitHub geschrieben.
- Nachfolgender Actions-Lauf muss den reparierten CI-Pfad noch bestätigen.
- iPhone-/Safari-/Playwright-Praxistests bleiben offen.
- Ein dediziertes privates Repository konnte nicht verifiziert werden; das bestehende Repository ist öffentlich.
