# Solitaire Royal Ultimate Edition 1.0.14

## Schwerpunkt

Diese Version ergänzt einen ausführbaren FreeCell-Zertifikatstest direkt gegen die eingebettete Engine in `index.html`.

## Testumfang

- Der Test extrahiert die eingebettete FreeCell-API aus der echten Anwendung.
- Für 1.000 deterministische Seeds wird `verifiedDeal(seed)` erzeugt.
- Der vollständige Zertifikatspfad wird mit der echten `apply(...)`-Funktion abgespielt.
- Der Endzustand wird mit der echten `won(...)`-Funktion geprüft.
- Ein grünes Ergebnis darf nur nach tatsächlicher lokaler oder CI-Ausführung behauptet werden.

## Einschränkungen

- Kein physischer iPhone-Test.
- Kein Safari-Offline-Smoke-Test.
- Keine Browser-/Playwright-Layoutausführung.
