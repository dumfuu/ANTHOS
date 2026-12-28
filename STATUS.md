# V1.0 · develop · M2 botany

Production V0.1 and release/v0.1 frozen. See [plan](docs/ANTHOS_V1.0_Planning.md). Build with Node 18+ and `node build.cjs` into dist. Root HTML remains the old release until final packaging.

M1 reproduced the original production blob. M2 adds plants, study(), botanical() and frond() in register, florist, garden and fronds. 50 flowers, 22 foliage including six fantasy assets. Original V0.1 render path is separate. Run tests/core.cjs and tests/flora.cjs with Node. The Chromium contact sheet (tests/plates.cjs, Playwright and Chrome) rendered without GL errors. Emissive faces reserved for the lighting pass.

Next wire deterministic arrangement and state, materials and lights, then visual creator, album, gifts, publishing, verification and release. No physical iOS test yet.

## M3 - deterministic design engine
Versioned schema, legacy migration, six placement modes, global and group options and bounded stem cache are in design.js and arrangement.js. Node tests/design.cjs passed, including independent shuffle, byte-identical reconstruction and 100 hydrangeas + 50 ferns (44.8 MB of vertices, 217 ms CPU on test machine). Next implement dress(), shader lighting and editor controls. Application still shows legacy UI.
