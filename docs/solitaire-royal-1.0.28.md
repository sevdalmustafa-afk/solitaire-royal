# Solitaire Royal Ultimate Edition 1.0.28

## Implemented
- Release markers synchronized to 1.0.28.
- Removed the duplicate outer-shell `button:focus-visible` rule.
- Rotated the service-worker cache to `solitaire-royal-v22`.
- Added a CI integrity test verifying release markers, unique focus styling, touch/ARIA markers, offline navigation fallback, and that every test path referenced by CI exists.

## Verification limits
- No physical iPhone test.
- No Safari offline smoke test.
- No Playwright/browser visual run.
- GitHub Actions must still be checked after push; this change does not claim a green run by itself.
