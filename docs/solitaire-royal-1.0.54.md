# Solitaire Royal Ultimate Edition 1.0.54

## Implemented
- Prevented Klondike foundation cards from being emitted as legal sources for tableau moves.
- Bumped the app and manifest to 1.0.54.
- Rotated the service-worker cache to solitaire-royal-v48.
- Added a deterministic 10,000-deal regression test covering Draw 1 and Draw 3 seeds.

## Verified
The regression test is designed to fail if any foundation-to-tableau move is exposed by the Klondike engine.

## Not verified in this run
- iPhone/Safari hands-on testing.
- Browser layout testing.
- Full 10,000-deal solvability rate.
- Private repository creation; the existing repository remains public.
