# ANTHOS

A self-contained WebGL 3D bouquet studio. **Stable version: V0.1.** Phase 0 is infrastructure migration only.

- [Open the hosted studio](https://dumfuu.github.io/ANTHOS/)
- [Standalone Windows HTML](standalone/ANTHOS_V0.1.html): download and open in a WebGL-capable browser.
- [V1.0 planning](docs/ANTHOS_V1.0_Planning.md)
- [V0.1 code handbook](docs/ANTHOS_V0.1_Code_Handbook.pdf)
- [Development status](STATUS.md) · [Changelog](CHANGELOG.md)

Normal startup is intentionally empty. Generate from an entered code (e.g. `1-AC1`); existing `#b=` and `#gift=` Links retain their encoded bouquet recipes.

`index.html` is the canonical production source, and contains the styles, catalogue, geometry, rendering and interface; no build or external assets are required. The standalone copy is identical. Develop on `develop`, keep `main` stable, and synchronize the two HTML files whenever releasing updates. See [original technical notes](docs/archive/V0.1-original-README.md) for historical architecture; the earlier modular archive described there is not the current source baseline.
