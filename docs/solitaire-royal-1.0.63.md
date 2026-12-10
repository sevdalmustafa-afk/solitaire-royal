# Solitaire Royal Ultimate Edition 1.0.63

## Implemented
- Release markers synchronized to 1.0.63 in the shell, embedded game title, manifest, and audit marker.
- Service-worker cache rotated to solitaire-royal-v57.
- Added an executable offline/release contract test covering:
  - release marker synchronization
  - audit marker
  - service-worker cache/version
  - SKIP_WAITING update handshake
  - navigation fallback to index.html
  - no external URLs in the offline shell
  - touch and canvas contracts

## Test status
The test is wired into GitHub Actions. A passing result is only claimed after the remote workflow reports success. No iPhone/Safari practical test is implied by this contract.
