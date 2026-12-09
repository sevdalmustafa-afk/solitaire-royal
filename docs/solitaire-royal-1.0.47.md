# Solitaire Royal Ultimate Edition 1.0.47

## Umgesetzt
- Release-Version auf 1.0.47 synchronisiert.
- Service-Worker-Cache auf solitaire-royal-v41 rotiert.
- CI-Workflow repariert: die zuvor wörtlichen \\n-Sequenzen am Dateiende wurden in echte YAML-Zeilen umgewandelt.
- Neuer Integritäts-/Layoutvertragstest ergänzt: synchronisierte Versionen, Canvas-/Touch-Marker, iframe-Viewport und keine wörtlichen \\n-Sequenzen im Workflow.
- Der Test prüft zusätzlich, dass die Kernressourcen des Offline-Caches tatsächlich im Service Worker gelistet sind.

## Nicht bestätigt
- Kein iPhone-Praxistest.
- Kein Safari-Offline-Smoke-Test.
- Kein Playwright-/Browser-Layouttest.
- Keine vollständige Lösbarkeitsquote über alle Seeds.
- Das Repository bleibt öffentlich; ein privates dediziertes Repository konnte nicht verifiziert oder hergestellt werden.
