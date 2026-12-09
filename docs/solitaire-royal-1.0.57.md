# Solitaire Royal Ultimate Edition 1.0.57

## Implemented
- Synchronized release markers to 1.0.57.
- Rotated service-worker cache to solitaire-royal-v51.
- Strengthened Klondike hint scoring with:
  - foundation progress weighting retained;
  - a small bonus for exposing the last face-down card in a tableau;
  - deeper/wider deterministic search budget (depth 6, width 56).
- Added an explicit engine contract marker for regression tests.

## Verified in this run
- Repository writes returned commit SHAs for index.html, manifest.webmanifest, sw.js, this test, and CI/documentation updates.

## Not verified here
- iPhone/Safari hands-on testing.
- Browser layout/visual regression.
- Full 10,000-deal solvability rate.
- Private repository status remains unresolved; the repository is public.
