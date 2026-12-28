# ANTHOS status — Phase 0

- Stable: V0.1 (empty-startup revision). Production: `main`; V1.0 work: `develop`.
- Recoverable original application baseline: `release/v0.1`, commit `6d768a54002e35b248b342c76897dd4b03d95e3a`.
- Hosting: [GitHub Pages](https://dumfuu.github.io/ANTHOS/). Existing deployment preserved.
- Canonical source: `index.html`; byte-identical Windows build: `standalone/ANTHOS_V0.1.html`.
- Documentation: `docs/ANTHOS_V1.0_Planning.md`, `docs/ANTHOS_V0.1_Code_Handbook.pdf`, `docs/archive/` (historical release documentation), root README and CHANGELOG.

## Migration and checks

Imported the supplied planning and handbook without alteration. Preserved the existing main history and index blob `17b0c30b445e505825a582ec33f1ddd993d1abf3`. Local Chromium: empty startup, manual generation, shared fragment and gift fragment/reveal passed. Existing Pages returned HTTP 200 and its delivered HTML matched the tested source; direct hosted browser interaction was blocked by the test environment. No V1.0 development, source refactoring, asset regeneration or credential commits.

## Next session

Start on `develop` and read the planning document and handbook. Inspect the current monolithic HTML before any planned modularization; preserve V0.1 IDs and sharing compatibility. Keep `main` production-ready. Do not implement publishing until its design is agreed. The separate `dumfuu/ANTHOS-Bouquets` repository is not yet created; the connected integration has no repository-creation operation. Create it separately with no credentials or private gift data when ready.
