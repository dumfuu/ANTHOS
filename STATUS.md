# ANTHOS · V1.0 ready for review on develop

The full V1.0 build is committed on develop. Main remains the [V0.1 production site](https://dumfuu.github.io/ANTHOS/). release/v0.1 points to the original empty-startup revision. Do not promote until approved.

## Implemented

- Modular legacy and studio generation, 50 flowers, 22 foliage, 13 wrapping materials and 16 accessories. Up to 100 flowers plus 50 foliage. Deterministic group controls, history, independent wrap settings and shuffle, five layers, luminous foliage, local lantern lights and custom gifts.
- Responsive library, album with backups, compressed self-contained designs, V0.1 links and optional public data publishing. Multiple publishers can use separate GitHub App authorizations. The owner can also configure a dedicated fine-grained token. Optional encrypted browser persistence.
- src is canonical. node build.cjs creates the two identical HTML files. The packaged root index and standalone/ANTHOS_V1.0.html are ready for review. See [handbook](docs/ANTHOS_V1.0_Handbook.pdf), [plan](docs/ANTHOS_V1.0_Planning.md), [publisher setup](docs/PUBLISHERS.md) and [verification](docs/VERIFICATION.md).

## Verification and next steps

The packaged Chrome 159 and WebKit 26 suites passed on Windows, including 150 stems. Anonymous WebKit retrieval of the [sample](https://github.com/dumfuu/ANTHOS-Bouquets/tree/v1-preview) succeeded. Authenticated writes and multiple identities were tested with simulated endpoints. No production deployment, physical iOS test or real account sign-in has been performed.

1. Review locally or serve index.html on a separate trusted HTTPS preview. Test real Safari performance, small landscape layouts and large arrangements. Soft placement and extreme paper settings can still overlap.
2. Configure a scoped owner token or follow the GitHub App and bridge guide for two accounts. Test both on the separate data repo. No credential or hosted relay is supplied in the repo.
3. After approval, promote the reviewed build and verify hosted V0.1 and V1 links. Keep release/v0.1 intact.
