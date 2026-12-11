# Solitaire Royal Ultimate Edition 1.0.91

## Implemented
- Release markers bumped to 1.0.91.
- Added deterministic Klondike deal identifiers through `Royal.dealId(seed, draw)`.
- Rotated the service-worker cache to `solitaire-royal-v84`.
- Added and wired `tests/solitaire-royal-1.0.91-dealid-contract.js`.

## Verification limits
- A completed GitHub Actions result is not claimed until a run is observed as completed.
- No iPhone/Safari practical test was performed in this run.
- A deal identifier is an identity/caching aid, not a proof that a deal is solvable.
