# Solitaire Royal Ultimate Edition – 1.0.4

## Implemented

- Repaired `tests/solitaire-royal-1.0.2-release-audit.js` after CI run #20 exposed a syntax-check failure.
- Simplified and corrected iframe `srcdoc` extraction with a valid JavaScript regular expression.
- Kept the audit checks for offline support, no ad/IAP markers, canvas/board surface, pointer/touch markers, all three modes, and persisted progress.

## Verified CI facts

- Run #20 for commit `79e8a62e49e248d571d3d890e6c81a70d7d1eff1` completed with failure at the audit syntax-check step; the earlier Klondike, layout, invariant, tip-search, and 1.0.1 20,000-deal steps completed successfully.
- Fix commit: `96e315ab6a3db38db16ba954313b7ddf02757d9f`.
- A new GitHub Actions run for the fix was created as run #21 and was queued when this record was written; no result is claimed yet.

## Explicit limitations

- Repository visibility is currently public, not private.
- No physical iPhone test.
- No Safari offline test.
- No visual browser/Playwright test.
- No new global Klondike solvability rate was measured in this run.
