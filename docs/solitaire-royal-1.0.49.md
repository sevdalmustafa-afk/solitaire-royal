# Solitaire Royal Ultimate Edition 1.0.49

## Implemented
- Release markers updated to 1.0.49.
- Service-worker cache rotated to solitaire-royal-v43.
- Strategic hint ranking changed:
  - stock draws receive a small penalty (-0.5)
  - reveal moves receive a positive bonus (+2)
  - path length remains penalized
- Added `tests/solitaire-royal-1.0.49-strategy.js`.
- CI runs syntax check and the strategy contract test.

## Test scope
The new test executes 10,000 deterministic checks for:
- release/cache synchronization;
- the intended hint-priority ordering;
- duplicate-key rejection in a deterministic cycle-avoidance loop.

This is not a full browser, iPhone, or complete Klondike solvability proof. Those remain unverified in this run.
