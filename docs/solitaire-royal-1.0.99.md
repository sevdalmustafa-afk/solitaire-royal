# Solitaire Royal Ultimate Edition 1.0.99

## Implemented and committed
- Added a 10,000-state invariants audit covering both Draw 1 and Draw 3.
- For each deterministic deal, the audit checks:
  - initial deal validity,
  - legal move application preserves the 52-card/no-duplicate invariant,
  - generated hints are legal and non-empty,
  - hint analysis does not mutate the source game state.
- Added the audit to CI.

## Verification limits
- This validates engine invariants and hint safety; it does not prove that every tested deal is fully solvable.
- No iPhone/Safari hardware test was performed in this run.
- No browser layout test was performed in this run.
- The repository is still public; a private-repository conversion was not performed.
