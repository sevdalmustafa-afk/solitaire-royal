# Solitaire Royal Ultimate Edition 1.0.16

This release synchronizes the visible and machine-readable version markers, rotates the service-worker cache to `solitaire-royal-v10`, and adds a static release-surface contract test.

The test checks:
- HTML and manifest version markers
- service-worker cache name and core precache entries
- absence of common advertising/payment markers in the shell

Not verified in this release:
- physical iPhone Safari testing
- visual browser/touch testing
- real offline smoke testing
- repository privacy
