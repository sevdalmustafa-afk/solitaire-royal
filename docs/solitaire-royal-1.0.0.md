# Solitaire Royal Ultimate Edition – 1.0.0 Tip-Search Milestone

## Implemented
- Added `tests/solitaire-royal-1.0.0-tip-search.js`.
- The test extracts the production Klondike engine from `index.html`.
- It runs the real strategic hint/search function on 1,000 deterministic deals with Draw 1 and Draw 3.
- It verifies:
  - hint search does not mutate the source state,
  - returned suggestions are legal moves,
  - the bounded search call completes without exception,
  - the test covers both draw modes.

## Verification
- Previous GitHub Actions smoke workflow run for commit `64b051c044c10075b201ad8b47f8c8cc76d55a81` completed successfully (run #7).
- This document records the newly added test; the new commit still requires its own Actions run before reporting fresh runtime counts.

## Not verified here
- physical iPhone/Safari touch behavior,
- Safari offline caching,
- pixel-level layout on a real device,
- general solvability rate of random deals,
- private-repository status (the connected repository remains public).
