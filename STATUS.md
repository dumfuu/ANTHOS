# V1.0 · M4 rendering complete on develop

Production main and release/v0.1 unchanged. See [plan](docs/ANTHOS_V1.0_Planning.md). Run node build.cjs into dist. Root and standalone HTML still represent V0.1 pending packaging.

- Restored reproducible modular V0.1. V1 registry has 50 flowers, 22 foliage, 13 papers and 16 grip accessories. New design schema, independent seeds, placement and stem cache in design.js / arrangement.js. Legacy recipes remain on the old render path.
- materials, jewellery, illumination and renderer implement five layered wraps, adjustable accessories, emissive faces, depth-tested glows and up to four point lights. Six reference designs in collections. Atlas generated from actual meshes with tests/render.cjs --thumbnails.
- Node tests/core, flora, design and finishes (.cjs) cover regression, 314 variants, deterministic layouts, 150 stems and material combinations. Chromium plates and studio examples rendered. Physical iOS and GitHub publishing untested.

Next wire a responsive creator to designMesh, add history, save/backup, sharing, lighting and gift controls. Verify actual UI before packaging and writing handbook.
