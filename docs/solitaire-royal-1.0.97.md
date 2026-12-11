# Solitaire Royal Ultimate Edition 1.0.97

## Implemented
- Release markers synchronized to 1.0.97.
- Offline cache rotated to solitaire-royal-v90.
- Added a release contract test covering version synchronization, audit marker, touch target, canvas presence, service-worker core assets, Netlify independence, and CI wiring.
- CI now runs the 1.0.97 contract test.

## Verification limits
- Files were written to GitHub; this automation run does not claim a local Node execution unless a completed workflow result is observed.
- No iPhone/Safari hardware test.
- No Playwright/browser layout test.
- The 10,000-state audit remains an integrity/determinism audit, not a proof that all 10,000 deals are fully solvable.
- Repository privacy remains public and is not changed by this milestone.
