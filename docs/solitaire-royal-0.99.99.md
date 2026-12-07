# Solitaire Royal Ultimate Edition – 0.99.99

## Implemented
- Added `tests/solitaire-royal-0.99.99-engine-invariants.js`.
- The test executes the production `Royal` engine extracted from the Klondike iframe in `index.html`.
- For 10,000 deterministic deals it verifies:
  - the deal is valid;
  - every generated move produces a valid successor;
  - a source state is not mutated by move generation/application;
  - generated successors for one source are unique.

## Verification status
The file and CI update were written to GitHub in this run. A GitHub Actions execution was not independently observed in this run, so no runtime pass count is claimed here.

## Still not verified
- physical iPhone test
- Safari offline smoke test
- browser/Playwright touch test
- general solvability rate for random deals
- FreeCell/Spider implementation
