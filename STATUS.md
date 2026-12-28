# V1.0 · M5 creator on develop

Production main and release/v0.1 unchanged. See [plan](docs/ANTHOS_V1.0_Planning.md). Run node build.cjs into dist. Root and standalone HTML still V0.1 pending final packaging.

- Restored modular V0.1. V1 adds 50 flowers, 22 foliage, 13 papers and 16 accessories. Design schema, independent seeds, six placement modes, cache, layered paper, lanterns, emissive materials and four local lights. Source in src, with separate legacy parser and renderer path.
- The new studio, library, inspector and widgets drive generation and history. Six rendered examples, two mobile drawers and settings-only V0.1 entry. Use tests/render.cjs --thumbnails to regenerate the offline atlas after model edits.
- Node tests/core, flora, design and finishes (.cjs) passed. Chromium tests/ui.cjs verified HEX, groups, undo, wrapping, lighting and mobile layouts. Fixed compressed library rows after screenshot review. Physical iOS untested.

Next implement albumPanel/savePanel, sharePanel, retrieve and enhanced gift preview. Those buttons are pending. Data repository dumfuu/ANTHOS-Bouquets returned 404. Integrate backups, validate untrusted content, test full flow and package both releases plus handbook.

## M6 - offline persistence
Implemented album.js and serialization.js, both save variants, favourites, individual and complete .anthos import/export, bounded portable compression. Chromium tests/album.cjs and Node tests/codec.cjs passed including Unicode and 150 groups. Album and Save now work. Next wire sharePanel/gifts and Contents API, retest and package.
