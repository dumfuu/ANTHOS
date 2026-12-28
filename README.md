# ANTHOS V1.0

A low-poly floral design studio for desktop and mobile. This is the **develop review build**. The [production site](https://dumfuu.github.io/ANTHOS/) remains on V0.1 pending approval.

- [Windows standalone HTML](standalone/ANTHOS_V1.0.html) · download the raw file and open it in a modern WebGL browser.
- [Hosting entry point](index.html) · serve over HTTPS for Safari. Use a V1.0 URL for new shared designs.
- [Illustrated handbook](docs/ANTHOS_V1.0_Handbook.pdf) · [Publisher setup](docs/PUBLISHERS.md) · [Verification](docs/VERIFICATION.md)
- [Project status](STATUS.md) · [Changelog](CHANGELOG.md) · [Development plan](docs/ANTHOS_V1.0_Planning.md)

## Create a bouquet

Pick a model in Library, select a preset or enter a HEX value, set the quantity and add it. Select a group in Bouquet to edit its placement, appearance and variation. Try Browse arrangements for six editable studio examples and the original arrangements.

Each design can contain 100 flowers and 50 foliage stems, five wrapping layers and 16 grip pieces. Save explicitly to My bouquets and export backups. Share supports portable links, .anthos files and optional GitHub publishing. A published message is public. Open Settings for V0.1 code entry. Original #b= and #gift= links open automatically.

## Build and maintain

Use Node 18 or later. Run `node build.cjs` to produce identical HTML files in dist. There are no runtime dependencies. Edit src first and rebuild before packaging. The build includes the script's CSP digest. Changing bundled script text independently invalidates the digest.

- The original catalogue, grammar, arrange, compose, paper and ornaments modules preserve the legacy path.
- register, florist, garden and fronds define the V1 botanical collection. materials and jewellery dress the grip. illumination and renderer implement WebGL.
- design, arrangement, collections and serialization define validated settings, seeds, models and portable links.
- studio, library, inspector, widgets and album implement the creator. sharing, send, gift, publishing and publisher-device handle communication and presentation.
- `publisher/bridge.mjs` is optional infrastructure for separate GitHub accounts. See the publisher guide before deployment.

The full QA command is `node tests/release.cjs --packaged` after copying dist/index.html to the repository root and dist/ANTHOS_V1.0.html to standalone. Browser tests need Playwright and Chrome or its WebKit build. See the verification report for individual checks.

When changing art, run `node tests/render.cjs --thumbnails`, rebuild and visually review the atlas. For the handbook run `node tests/sharing.cjs`, `node book/plates.cjs` and `python book/handbook.py` on Windows with ReportLab, Pillow, Georgia and Segoe UI. The illustrated legacy [code handbook](docs/ANTHOS_V0.1_Code_Handbook.pdf) and [V0.1 app](standalone/ANTHOS_V0.1.html) remain available.

## Branches

Use develop for V1 work. Preserve main for approved production and release/v0.1 as the original baseline. Public sample data lives separately in [ANTHOS-Bouquets](https://github.com/dumfuu/ANTHOS-Bouquets/tree/v1-preview).
