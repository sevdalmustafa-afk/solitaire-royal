# Solitaire Royal Ultimate Edition 1.0.83

## Implemented
- Synchronized release marker, title, manifest version, and audit marker to 1.0.83.
- Rotated service-worker cache to solitaire-royal-v76.
- Added executable release contract test and CI invocation.
- Removed the stale 1.0.77 check from CI in favor of the existing 1.0.79 runtime test path.

## Not verified in this run
- No iPhone/Safari practical test.
- No Playwright/browser layout run.
- No fresh 10,000-deal solvability proof; the existing runtime audit remains an integrity/legal-transition audit.
- Repository remains public; a private dedicated repository was not created or verified.
