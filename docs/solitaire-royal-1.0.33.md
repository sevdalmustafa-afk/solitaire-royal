# Solitaire Royal Ultimate Edition 1.0.33

## Implemented
- Release markers updated to 1.0.33.
- Offline cache rotated to solitaire-royal-v27.
- Added deterministic deal reproducibility regression test covering 1,000 seeds.
- The test loads the real embedded Klondike engine from index.html and asserts identical state for repeated deals with the same seed.

## Verification limits
- GitHub Actions result must be checked after push.
- No physical iPhone test, Safari offline smoke test, or Playwright layout run was performed in this change.
- Repository remains public; private-repository creation was not authorized/verified.
