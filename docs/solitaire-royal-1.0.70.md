# Solitaire Royal Ultimate Edition 1.0.70

## Delivered
- Release markers synchronized to 1.0.70.
- Offline cache rotated to solitaire-royal-v64.
- Added an engine-level `legal` predicate and a defensive `apply` guard: directly supplied illegal moves now leave the state unchanged.
- Added an executable contract test for the legal-move guard and move enumeration.
- No ads, real-money purchases, external runtime URLs, or Netlify dependency were introduced by this change.

## Verification status
- The new test is wired into GitHub Actions.
- This automation run did not execute the test locally; no local pass is claimed.
- iPhone/Safari practice testing remains outstanding.
