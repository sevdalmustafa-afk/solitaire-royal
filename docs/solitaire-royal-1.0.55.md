# Solitaire Royal Ultimate Edition 1.0.55

## Implemented
- Fixed the Klondike move generator so Foundation piles are not emitted as move sources.
- Synchronized visible release markers and document titles to 1.0.55.
- Rotated the service-worker cache to solitaire-royal-v49.
- Added a deterministic 10,000-seed mixed Draw-1/Draw-3 regression test.

## Verification
The regression test checks 10,000 generated deals for valid card states, absence of Foundation-source moves, and legality of returned hints.

## Limitations
No iPhone Safari hands-on test, no browser layout test, and no claim that all 10,000 deals are solvable. Repository remains public; private-repository authorization was not verified.
