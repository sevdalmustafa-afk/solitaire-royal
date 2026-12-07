# Solitaire Royal Ultimate Edition – 1.0.3

## Implemented

- Added `sw.js` with cache-first offline handling for the shell and same-origin GET requests.
- Added guarded service-worker registration to `index.html`; registration is attempted only on HTTP(S), so local `file://` previews are not falsely reported as offline-capable at runtime.
- Fixed the release audit so it decodes the Klondike iframe's `srcdoc` before checking board/canvas and touch markers.

## Verified CI history

The previous CI run for commit `78daaa0a74876e8ce023e0291b61e73cc0f8ca83` completed on 2026-12-07 with these results:

- 0.99.97 deal test: passed — 10,000 deals, 10,000 deterministic, 10,000 unique, 10,000 legal successors.
- 0.99.98 layout/touch test: passed.
- 0.99.99 invariant test: passed — 10,000 deals, 32,107 moves checked.
- 1.0.0 tip-search test: passed — 1,000 checked, 1,000 legal suggestions.
- 1.0.1 Klondike test: passed — 20,000 deals across Draw 1 and Draw 3, 52,454 legal transitions.
- 1.0.2 release audit: failed because the prior audit did not decode `srcdoc` and the page had no service-worker shell.

This 1.0.3 change addresses those two concrete failures. A new green workflow result for the latest commits is not yet verified.

## Explicit limitations

- No physical iPhone test.
- No Safari offline test.
- No visual browser/Playwright test.
- Repository privacy is not verified.
