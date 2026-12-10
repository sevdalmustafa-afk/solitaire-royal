# Solitaire Royal Ultimate Edition 1.0.65

- Klondike move generation no longer enumerates Foundation piles as move sources.
- This removes illegal Foundation-to-Tableau moves from the generated legal move set.
- Release markers synchronized to 1.0.65.
- Service-worker cache rotated to v59.
- Added executable contract test `tests/solitaire-royal-1.0.65-klondike-destination-only.js`.
- Test scope: release synchronization, cache synchronization, audit marker, and Foundation-source exclusion.
- No iPhone/Safari practical test or browser layout test was performed in this run.
- Repository remains public; a private dedicated repository was not verified.
