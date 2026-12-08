# Solitaire Royal Ultimate Edition 1.0.21

## Implemented
- Release markers synchronized to 1.0.21.
- Outer shell buttons now declare `touch-action: manipulation` to reduce accidental double-tap zoom and improve iPhone touch response.
- Service-worker cache rotated to `solitaire-royal-v15`.
- Added a release-surface test covering touch markers, progress live-region, offline cache, manifest, and ad/payment-free surface.
- CI workflow updated to run the new test.

## Verification status
- Repository is still public; privacy was not changed.
- No physical iPhone/Safari test was performed.
- No Playwright/browser layout run was performed in this automation run.
- The new test is committed and scheduled in GitHub Actions; a green run is not claimed until GitHub reports it.
