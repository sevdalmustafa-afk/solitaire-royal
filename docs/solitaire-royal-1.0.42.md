# Solitaire Royal Ultimate Edition 1.0.42

## Implemented
- Release marker bumped to 1.0.42.
- Added a small runtime readiness panel reporting Touch, Canvas and Service Worker availability.
- Rotated service-worker cache to solitaire-royal-v36.
- Added an executable runtime test that extracts the embedded Klondike engine, validates 20,000 deterministic deals (10,000 Draw 1 + 10,000 Draw 3), and checks returned hints against the engine's legal moves.
- Added the test to CI.

## Verified in this run
- GitHub commits were created for the app, manifest, service worker, test and CI.
- The repository remains public; no authorized private-repository creation was verified.
- iPhone/Safari practice tests and browser layout tests were not performed here.
- The new test is committed and CI-referenced; a completed GitHub Actions result is not claimed until a run is observed.
