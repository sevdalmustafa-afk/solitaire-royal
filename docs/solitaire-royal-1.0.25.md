# Solitaire Royal Ultimate Edition 1.0.25

## Implemented
- Release markers advanced to 1.0.25 in the shell, embedded game title/footer, and manifest.
- Rotated the service-worker cache from v18 to v19.
- Added a deterministic hint-path regression test that replays returned search paths and rejects illegal moves or repeated visible states.
- Added a 1.0.25 layout/offline surface test.
- CI is wired to the updated release tests.

## Verification limits
- Files are committed and wired into CI.
- This automation run does not claim a green GitHub Actions result unless a completed run is observed.
- No physical iPhone test, Safari offline smoke test, or Playwright visual run was performed here.
- Repository privacy was not changed; the repository remains public unless GitHub confirms otherwise.
