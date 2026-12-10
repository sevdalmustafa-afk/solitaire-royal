# Solitaire Royal Ultimate Edition 1.0.76

## Implemented
- Added `Royal.normalizeMove(move)` to canonicalize move objects before comparison.
- Updated `moveKey` to use normalized values, making legality checks resilient to missing or extraneous fields.
- Exported `normalizeMove` through the Klondike engine API.
- Rotated the offline cache to `solitaire-royal-v70`.
- Added an executable contract test for normalization and move-key stability.
- Added the test to CI.

## Verification status
- Repository writes completed.
- The new test is committed and referenced by CI.
- No iPhone/Safari/Playwright test is claimed in this run unless GitHub Actions later reports success.
- No new 10,000-deal solvability proof is claimed by this change.
- Repository remains public; no private repository was verified.
