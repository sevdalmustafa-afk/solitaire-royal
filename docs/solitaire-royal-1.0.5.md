# Solitaire Royal Ultimate Edition – Version 1.0.5

## Umgesetzt
- Service Worker auf Cache-Version `v2` aktualisiert.
- Alte Cache-Versionen werden beim `activate`-Ereignis gelöscht.
- Navigationsanfragen erhalten bei Netzwerkausfall einen Fallback auf `index.html`.
- Nicht erfolgreiche oder opaque Antworten werden nicht in den Cache geschrieben.
- Neuer statischer Offline-Audit: `tests/solitaire-royal-1.0.5-offline.js`.

## Testumfang
Der neue Audit prüft die tatsächliche Service-Worker-Datei und die Registrierung in `index.html`. Er ist ein statischer Node-Test; kein Safari- oder iPhone-Praxistest.

## Offen
- kein physischer iPhone-Test
- kein echter Safari-Offline-Smoke-Test
- keine Playwright-/visuelle Layoutausführung
- Repository ist öffentlich; Privatstellung nicht verifiziert
