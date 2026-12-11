# Solitaire Royal Ultimate Edition 1.0.90

## Implemented
- Release markers synchronized to 1.0.90.
- Service-worker cache rotated to solitaire-royal-v83.
- CI YAML repaired to use real newlines and current release contract test.
- Added executable release contract test for version, audit marker, offline cache, CI wiring, and Netlify independence.

## Verification
- Files were written through the GitHub connector and read back afterward.
- Remote Actions status must be checked after GitHub starts the run.

## Limits
- No iPhone/Safari device test performed.
- No Playwright/browser layout run performed.
- 10,000-deal checks validate deterministic legal state transitions, not complete win solvability.
- Repository remains public; private-repository creation was not verified.
