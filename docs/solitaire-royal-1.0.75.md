# Solitaire Royal Ultimate Edition 1.0.75

## Implemented
- Added canonical `moveKey` normalization for Klondike moves.
- `legal()` now compares normalized move fields instead of relying on object-property order.
- Exported `moveKey` through `Royal`.
- Rotated the offline cache marker to `solitaire-royal-v69`.
- Added a release contract test and CI step.

## Verified in this change
- Repository files were written successfully.
- The contract test is present and wired into CI.

## Not verified here
- GitHub Actions completion status.
- iPhone/Safari hands-on testing.
- Browser layout/Playwright execution.
- A full 10,000-deal solvability proof.
