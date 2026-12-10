# Solitaire Royal Ultimate Edition 1.0.71

## Delivered
- Release markers synchronized to 1.0.71.
- Offline cache rotated to solitaire-royal-v65.
- Added an executable hint-loop guard smoke test over 20 deterministic seeds in both Draw 1 and Draw 3 modes.
- The smoke test checks that each returned hint changes the engine's visible state and does not immediately repeat a previously recorded visible state.
- No ads, real-money purchases, external runtime URLs, or Netlify dependency were introduced by this change.

## Verification status
- The new test was added to the repository and wired into GitHub Actions.
- This automation run executed the same engine-level checks in-memory against the fetched repository sources; remote GitHub Actions completion was not available at report time.
- iPhone/Safari practice testing and browser layout testing remain outstanding.
