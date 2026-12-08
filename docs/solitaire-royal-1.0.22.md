# Solitaire Royal Ultimate Edition – 1.0.22

## Implemented
- Synchronized release markers to 1.0.22.
- Rotated the service-worker cache to solitaire-royal-v16.
- Repaired CI drift: removed the missing 1.0.20 layout test reference and replaced it with a committed 1.0.22 layout/release test.
- Added static checks for touch handling, focus visibility, progress announcements, standalone PWA metadata, offline precache, and absence of common ad/payment markers.

## Verification
- Changes were written to the public repository.
- This run verified file existence and content after write through the GitHub connector.
- GitHub Actions execution and physical iPhone/Safari testing were not performed in this run.
- Repository privacy remains unverified; the repository was not switched to private.
