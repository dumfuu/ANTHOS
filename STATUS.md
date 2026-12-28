# ANTHOS · V1.0 production release

`main` serves [ANTHOS V1.0](https://dumfuu.github.io/ANTHOS/) from the approved `develop` build `9e2639b`. Continue development on `develop`. Preserve `release/v0.1` at `6d768a5`.

## Implemented

- Modular legacy and studio generation, 50 flowers, 22 foliage, 13 wrapping materials and 16 accessories. Up to 100 flowers plus 50 foliage. Deterministic group controls, history, independent wrap settings and shuffle, five layers, luminous foliage, local lantern lights and custom gifts.
- Responsive library, album with backups, compressed self-contained designs, V0.1 links and optional public data publishing. Multiple publishers can use separate GitHub App authorizations. The owner can also configure a dedicated fine-grained token. Optional encrypted browser persistence.
- src is canonical. node build.cjs creates the two identical HTML files. The packaged root index and standalone/ANTHOS_V1.0.html are the release artifacts. See [handbook](docs/ANTHOS_V1.0_Handbook.pdf), [plan](docs/ANTHOS_V1.0_Planning.md), [publisher setup](docs/PUBLISHERS.md) and [verification](docs/VERIFICATION.md).

## Verification and next steps

The packaged Chrome 159 and WebKit 26 suites passed on Windows, including 150 stems. Anonymous WebKit retrieval of the [sample](https://github.com/dumfuu/ANTHOS-Bouquets/tree/v1-preview) succeeded. Authenticated writes and multiple identities were tested with simulated endpoints. No physical iOS test or real account sign-in has been performed.

1. Test real Safari performance, small landscape layouts and large arrangements. Soft placement and extreme paper settings can still overlap.
2. Configure a scoped owner token or follow the GitHub App and bridge guide for two accounts. Test both on the separate data repo. No credential or hosted relay is supplied in the repo.
