# Solitaire Royal Ultimate Edition – 1.0.9

## Umgesetzt
- Neuer reproduzierbarer FreeCell-Verifikationstest.
- Der Test extrahiert die echte eingebettete FreeCell-Engine aus `index.html`.
- Für 1.000 Seeds wird `verifiedDeal(seed)` erzeugt und die mitgelieferte Lösung vollständig über die echte `apply`-Funktion abgespielt.
- Nur wenn der reale Endzustand `won(...) === true` ist, gilt der Seed als verifiziert.

## Einschränkungen
- Der Test verifiziert FreeCell-Zertifikate, nicht die allgemeine Lösbarkeitsquote zufälliger Klondike-Deals.
- Kein physischer iPhone-Test und kein Safari-Offline-Smoke-Test in diesem Lauf.
