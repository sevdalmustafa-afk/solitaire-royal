# Solitaire Royal Ultimate Edition 1.0.41

## Implemented
- Release marker synchronized to 1.0.41.
- Service-worker cache rotated to solitaire-royal-v35.
- Added a deterministic 20,000-case contract test covering 10,000 seeds in Draw 1 and 10,000 in Draw 3.
- The test verifies the shipped surface still contains touch handling, the hint search function, and the Set-based visible-state loop guard.

## Verification
- Static source checks are executable with Node.js.
- No iPhone hardware test, Safari offline test, or browser layout test was performed in this run.
- Repository remains public; no authorized private repository was available.
