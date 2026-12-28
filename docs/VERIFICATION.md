# V1.0 verification · review build

The Windows and hosting artifacts match the source build byte for byte. SHA-256 for both is `6734d3fc36854aa2dbb9db175d2ac5b080f151ec26c2ea86477fa13935dd70a3`.

| Check | Result |
| --- | --- |
| Original application | Reconstructed the modular build from the original project and GitHub startup logic before V1 changes. It matched the V0.1 Git blob. The original standalone and handbook remain intact. |
| Node regression | 470 valid V0.1 cases, 30 rejection cases, all 314 V1 botanical colour variants, 13 materials and 16 trims passed. |
| Reproduction | Repeated serialized designs produced identical vertex bytes in the test runtime. Shuffling one group left other group placements unchanged. A 150-group Unicode-capable codec round trip and invalid-input checks passed. |
| Browser suites | Windows Chrome 159 and Playwright WebKit 26 passed the packaged suite. UI actions covered empty startup, asset search and filtering, favourite, HEX, group placement, reset, quantity, duplicate, undo, redo, light, paper, accessories and full screen. |
| Stress | Local HTTP with 100 hydrangea and 50 asparagus fern stems, five papers and five accessories. Both engines completed shuffle, undo and pixelation checks with no WebGL errors. The botanical mesh alone has approximately 44.8 MB of vertex data. This is not a device frame-rate guarantee. |
| Lighting | With bloom disabled, removing the point light changed over 5,500 rendered pixels on each browser. |
| Layout | Checked 320×568, 375×667, 390×844, 430×932, 844×390, 1024×768 and desktop sizes. Inspected generated images of individual assets, arrangements, drawers and gift screens. |
| Album | Save, reload, favourites, import, export, full backup, update, duplicate and delete passed. |
| Links and gifts | V0.1 codes and #b= / #gift= links passed. Studio and gift fragments, tap reveal, custom atmosphere, independent lighting, note escaping and round trips passed. |
| Live data | A synthetic gift was committed to ANTHOS-Bouquets/v1-preview via the GitHub integration. Anonymous retrieval matched the generated data. WebKit fetched and revealed the real fixture. Direct external access in test Chrome failed with ERR_NETWORK_ACCESS_DENIED. Replaying the real response passed. |
| Simulated writes | Mock GitHub responses covered creation, same-URL update, removal, read without auth, denied write and credential exclusion. No real publisher token was requested or used. |
| Multi-user simulation | Two isolated browser profiles per engine used random test credentials against simulated GitHub endpoints. Encrypted restore, separate writes, device-code sign-in, refresh, rejected replacement, successful replacement, disconnect and per-profile isolation passed. The bridge unit test checked origin, input validation and response fields. |
| Handbook | All 16 pages rendered and were visually checked. |

## Reproduce

Use Node 18+ with Playwright available, Chrome installed and a Playwright WebKit installation. From a clean checkout run `node tests/release.cjs --packaged`. Repeat with environment variable BROWSER set to webkit. Node-only suites run independently as tests/core.cjs, flora.cjs, design.cjs, finishes.cjs, codec.cjs and bridge.mjs. The optional public fixture replay in tests/sharing.cjs uses an anonymous API response in proof/public.json. No test requires a real credential.

## Remaining checks

Test the hosted review copy on physical iPhone and iPad Safari, including touch gestures, storage retention and a large arrangement. With an authorized account and configured relay, verify real permission handling, token expiry and two-user publish, update and unpublish. Review extreme settings for collisions. The four-light budget and soft placement constraints are deliberate.
