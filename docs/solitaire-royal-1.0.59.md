# Solitaire Royal Ultimate Edition 1.0.59

## Implemented
- Synchronized outer and embedded Klondike release markers to 1.0.59.
- Rotated the offline cache to solitaire-royal-v53.
- Added a deterministic 10,000-deal engine invariant audit.
- The audit checks valid initial states, excludes foundation-to-tableau source moves, and validates every enumerated successor.

## Verification status
- Repository writes are versioned on main.
- The new test is wired into CI.
- Local execution result for this release is reported only if actually run.
- iPhone/Safari/Playwright tests remain pending.
- The repository remains public; private-repository authorization was not verified.
