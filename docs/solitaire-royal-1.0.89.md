# Solitaire Royal Ultimate Edition 1.0.89

## Implemented
- Release markers synchronized to 1.0.89 in `index.html` and `manifest.webmanifest`.
- Service-worker cache rotated to `solitaire-royal-v82`.
- Added `tests/solitaire-royal-1.0.89-determinism-foundation.js`.
- The new test covers 10,000 deterministic seeds with Draw 1 and Draw 3 (20,000 states), verifies repeated deals are byte-equivalent by canonical engine state, validates successors after enumerated legal moves, and asserts foundation piles never regress.

## Verification limits
- Remote GitHub Actions result must be checked after the push; no pass is claimed before completion.
- No iPhone/Safari practical test.
- No browser/Playwright layout test.
- Determinism and foundation monotonicity are not a full solvability proof.
- Repository remains public; private-repository creation was not verified.
