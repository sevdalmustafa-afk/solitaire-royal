# Solitaire Royal Ultimate Edition 1.0.13

This release adds a repository-native Klondike engine contract test that executes the embedded engine from `index.html`.

## Verified scope of the test

- 10,000 deterministic Klondike deals using alternating Draw 1 / Draw 3.
- Every deal is checked with the real `Royal.valid` function.
- Up to eight legal successors per deal are applied through the real `Royal.apply` function and checked again.
- 1,000 deterministic hint searches are checked so that every returned hint is a legal move in the current state.

This is a Node-based repository test. It is not an iPhone/Safari runtime test and does not prove that every random Klondike deal is solvable.

## Still open

- physical iPhone test
- Safari offline smoke test
- browser/Playwright touch test
- private repository status not verified
