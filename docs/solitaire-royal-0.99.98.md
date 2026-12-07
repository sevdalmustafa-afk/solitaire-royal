# Solitaire Royal Ultimate Edition – 0.99.98

This milestone adds a lightweight structural/layout smoke test beside the existing 10,000-deal engine smoke test.

## Added
- `tests/solitaire-royal-0.99.98-layout-tests.js`
- The test checks the delivered `index.html` for:
  - Klondike iframe presence
  - iPhone viewport configuration
  - touch-action configuration
  - accessibility live-region markup
  - embedded board rendering surface
  - pointer/touch event handling

## Validation scope
This is a static Node.js test. It does not replace a real Safari/iPhone test and does not claim visual pixel correctness.

## Remaining blockers
- no physical iPhone test in this run
- no Safari offline smoke test in this run
- no Playwright visual regression run in this run
