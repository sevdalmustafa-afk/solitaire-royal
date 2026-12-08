# Solitaire Royal Ultimate Edition 1.0.24

## Implemented
- Release markers advanced to 1.0.24 in the shell, embedded game title/footer, and manifest.
- Removed a duplicated `button:focus-visible` CSS declaration.
- Rotated the service-worker cache from v17 to v18.
- Added contract coverage for the embedded Klondike engine: 10,000 deterministic deals, successor validity checks, and 1,000 legal-hint checks.
- Added release/layout/offline checks for touch behavior, focus visibility, PWA metadata, cache v18, and no-ad/payment markers.

## Verification limits
- These tests are committed and wired into CI, but no iPhone Safari run is claimed here.
- No physical iPhone test, Safari offline smoke test, or Playwright visual run was performed in this automation run.
- Repository privacy was not changed; the repository remains public unless GitHub confirms otherwise.
