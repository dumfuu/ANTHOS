# ANTHOS V1.0 — Development Planning Record

Status: planning, not authorization to implement. This is a consolidated technical handoff; personal motivations and reference-photo context are intentionally omitted.

## 1. Vision and compatibility

Expand ANTHOS from a procedural 3D bouquet generator into a full floral design studio while retaining its simple automatic generator, existing visual identity, starry background, pixelation option and gift reveal. Windows browser/local HTML and hosted iOS Safari are first-class targets. Preserve existing V0.1 recipes, shared URLs and gifts wherever possible. Normal startup remains empty; valid shared/gift URLs load automatically.

### Artistic direction — preserve what made ANTHOS beautiful

The botanical modelling work in ANTHOS V0.1 was exceptional. The user is genuinely delighted by the individual flower and foliage models, even when viewing them without wrapping, accessories or elaborate arrangements. Their distinctive low-poly geometry, delicate shapes, colours and artistic interpretation of real plants are among the greatest successes of the original application.

Preserve this artistic identity throughout V1.0. Do not replace existing models with a different visual style, pursue unnecessary photorealism, or simplify their geometry at the expense of their beauty. Preserve existing models by default; make targeted changes only for requested improvements or specific botanical inaccuracies.

Every new botanical model should receive the same level of artistic care and attention to detail. Make each species individually recognizable, visually distinctive and beautiful enough to appreciate in isolation. Quality takes priority over quantity. The expanded catalogue should feel like a continuation of the original artist's work, not a collection of unrelated assets. Astra has considerable creative freedom precisely because the user appreciates the outstanding modelling work demonstrated in V0.1.

## 2. Asset expansion

V0.1 has 24 flower models, 10 foliage types, 8 paper materials and 8 accessory types. Increase flower limit from 50 to 100 and foliage from 25 to 50, independently. A branching spray counts as one stem. Add new flowers, foliage, paper and accessories; expand existing colour selections. Astra has creative freedom beyond mandatory assets. Agreed target: 50 total flower models (24 existing, six mandatory additions and approximately 20 creative additions). Suggested, not binding, other targets: 18–25 foliage types, 13 paper materials (eight existing plus five new; agreed), 15–20 accessories. Quality and diversity take precedence over quotas.

### Colour philosophy

Keep existing presets and identifiers compatible. Add visibly distinct colours, including pastel shades, rich shades and botanical multicolour patterns. Avoid near-identical presets; no arbitrary maximum if each has a distinct identity. Presets may have handcrafted gradients, markings, contrasting centres, veins and shading. Provide separate custom HEX colouring for flowers, foliage, paper, accessories and other colourable components; generic recolouring may be less faithful than handcrafted presets. Show presets for the selected asset only, with a separate Custom section. Swatches below are artistic references, not strict colour measurements.

### Mandatory new flower models and presets

| Model | Geometry and detail | Priority presets (approximate HEX) |
|---|---|---|
| Alstroemeria (Peruvian lily) | Branching blooms and buds; six tepals, characteristic dark streaks/speckles, natural throats and gradients | Lilac #B889C6; orchid pink #D76DA8; deep mauve #85518D; ivory #F4F0DE with yellow/lime throat; yellow #F3D35E; orange #E99548; red #C83D4D; pale lavender #D8C3E7 |
| Stock (Matthiola incana) | Upright densely packed ruffled flowers, green terminal buds | White #F5F4E9; green ivory #DCE4C3; pastel pink #E6B6CB; lavender #B79ACF; purple #79519B |
| Limonium (Caspia/sea lavender type) | Fine branching sprays of tiny flowers, airy silhouette | Dusty lavender #B1A3BB; silver lilac #CBC4D3; purple #86619E; white #EAE6D8; pastel pink #DDB3CC |
| Spray rose | Multiple small roses per branching stem, open blooms and closed buds, pointed sepals | Ivory #F5EACB; white #F9F7EF; blush #EABCC7; pink #D977A0; peach #E7AA82; red #C92E43; yellow #EED15E; antique mauve (cream-green outer petals, #B79AAE to #92718F centre); lavender #AA8BC4; cerise #C74E83 |
| Disbud chrysanthemum | Large spherical head, densely packed incurving petals; separate from existing flatter chrysanthemum | Pastel pink #E8B4C1; rose pink #D47798; cream #F5F0E4; green #B5C88A; yellow #EBC64E |
| Button chrysanthemum (Santini type) | Small rounded heads on branching sprays, contrasting green/yellow-green centres | Dusty pink #C69AB4; pastel pink #E7B6CC; mauve #9F79AF; white #F3F0DF; lime green #A9C66A; yellow #E9CB50; burgundy #A63C64 |

Alstroemeria, spray rose and Limonium are especially high priority. The Limonium identification is probable rather than cultivar-confirmed. Six mandatory models bring the minimum flower model count to 30. The explicit list contains 40 presets on new models plus three additions to existing models (43 proposed total); earlier rough totals are superseded by this count.

### Existing models

- Standard rose (AC): preserve existing eight colours; add cerise pink #C74E83 if sufficiently distinct from AC3, and antique mauve with contrasting cream/green outer petals.
- Hydrangea (AE): preserve AE2 pale pink; add rose pink #CF789D; improve geometry with larger, softer, distinguishable four-lobed florets.
- Existing favourite flower species are already represented; no further mandatory species identified.

### Wrapping and accessories

- Independently customizable interior and exterior colours, including lavender exterior / metallic champagne-gold lining.
- Metallic, matte and satin finishes; translucent fibrous/nonwoven tissue as an optional new material.
- Full-length wrapping concealing stems; adjustable height, width and fold shape.
- Ribbon width, loops and tail length controls; silver-white satin and dusty purple examples.
- Existing Korean folds, matte paper, tissue, lavender, pink, gold, white and silver broadly cover reference needs; preserve legacy layering and expand to five independently configurable layers.

### Reference arrangement requirements (technical only)

1. Dense rounded irregular pink/lavender/ivory arrangement: pink hydrangea, spherical pink disbud chrysanthemums, ivory spray roses, purple alstroemeria, white stock, dusty lavender Limonium; lavender/gold two-tone full wrapping.
2. Mauve and rose-pink arrangement: button chrysanthemums with green centres, vivid pink standard roses, antique mauve smaller roses, pale lavender alstroemeria and stock, purple Limonium; dusty mauve matte paper and white fibrous tissue.
3. Compact blush/ivory arrangement: ivory alstroemeria with yellow/lime throats and streaks, pink/lavender spray roses with varied bloom stages, pastel pink Limonium, pastel pink pointed wrapping and silver-white satin ribbon.

Exact cultivars, stem counts and photographic colour matching are not required. These are approximate botanical references.

## 3. Visual bouquet creator — agreed V1.0 direction

Retain the full visual creator and live 3D bouquet, but replace the previously proposed individual-object manual editor with an advanced procedural arrangement system. Manual XYZ positioning, rotation gizmos and individual transform editing are deferred to ANTHOS V2.0. V1.0 must allow complete bouquet creation without typing a code.

### Asset library

- Four tabs: Flowers, Foliage, Wrapping and Accessories. One entry per model, not per colour; show preset swatches and custom HEX after selection.
- Search common, scientific and alternative names. Sort alphabetically, recently used, most used or newest.
- Filter by visual shape, available colour family, size, growth form and asset favourites. Astra determines appropriate visual categories from finished models (e.g. layered blooms, lily-like, rounded blooms, spikes and fillers).
- Use thumbnails rendered from actual ANTHOS assets, not botanical photographs. Browse, select colour and add with a click or tap.

### Creator layout and interaction

Desktop: asset library on the left, prominent live 3D viewport in the centre, bouquet composition panel on the right. Keep the starry aesthetic. Provide orbit, zoom, camera reset, fullscreen and shuffle controls; no individual-object transform editing. Mobile/iOS: prominent viewport with expandable library and composition bottom drawers, touch-friendly controls and gestures. Maintain responsive portrait and landscape layouts. Changes should preview immediately, subject to performance safeguards.

Composition panel: each group supports quantity changes, colour changes, duplication, removal and independent procedural settings. Multiple groups of the same species and even identical colours must remain independently configurable (e.g. eight pink roses at the perimeter, five white roses in the centre and three taller clustered pink roses). Provide total stem counts, limits, new bouquet, explicit catalogue save and share/gift actions.

### Procedural arrangement controls

Retain existing rounded, natural and cascading styles and automatic florist-inspired defaults. Expose global spacing/density, flower size, stem height, outward tilt, height variation and randomness. Provide per-group/species overrides for these parameters and placement preference. Defaults should reproduce natural arrangements; overrides must be intuitive, resettable and not force changes to unrelated groups. Exact slider ranges are implementation decisions; the earlier mockup percentages were illustrative only.

Placement modes:
- Automatic: florist-inspired default.
- Even: distributed throughout, regardless of flower size.
- Centre: preferentially near the middle.
- Perimeter: preferentially near the outside.
- Clustered: natural-looking patches.
- Unrestricted: random placement without size-based preferences.

Treat preferences as soft constraints so the algorithm can limit excessive clipping and unnatural gaps. Smaller flowers must be able to occupy the centre rather than always being forced to the outside. Global spacing adjusts overall density; group spacing adjusts local density without unnecessarily spreading other groups.

### Randomization and history

- Shuffle bouquet: rearrange all floral placements while preserving quantities, colours, placement preferences, wrapping and accessories.
- Shuffle group/species: rearrange the selected group while keeping other groups as stationary as reasonably possible.
- Randomness slider: vary structured/symmetrical versus irregular/natural arrangement.
- Undo/redo, especially for shuffle and parameter changes; reset group settings and global settings independently.
- Deterministic, versioned generation with stored global and group seeds/state sufficient to reproduce arrangements exactly. Preserve old arrangements through generator version compatibility or migration.

Legacy manually typed bouquet codes disabled by default, available via Settings. Preserve old code parser and legacy shared links.

## 3A. Wrapping, grip accessories and lighting — agreed direction

### Wrapping
- Retain eight existing materials and add five distinct new materials (13 total). Prioritize metallic, satin and fibrous/translucent finishes where not already represented; Astra chooses remaining materials. Distinguish transparency, reflectivity, texture and stiffness. Expand handcrafted colours and custom HEX, independently for interior and exterior.
- Separate material from shape. Include classic cone, Korean folded, full-length stem-concealing, asymmetrical, minimal and ruffled styles, preserving legacy styles. Support completely unwrapped bouquets.
- Procedural controls: height, width, stem coverage, fold count/depth, asymmetry, tightness and edge irregularity. Automatically fit dimensions to bouquet size and spacing; controls adjust relative proportions. Avoid excessive gaps and clipping.
- Up to five independently configurable layers, with material, colours and geometry per layer; reorder, duplicate, hide and remove.
- Shuffle all wrapping or a single layer without changing colours/materials; adjustable randomness from symmetrical to organic, deterministic seeds and undo/redo.

### Grip accessories
Accessories specifically mean decorations attached around the grip where wrapping is gathered and tied, not objects inserted among blooms. Preserve eight existing types; approximately 15–20 total is a suggested target. Expand colours and custom HEX. Allow multiple instances of a type with independent settings. Candidate additions include wide satin ribbon, organza bow, hanging gift tag and miniature lantern. Decorative inserts among flowers (e.g. butterfly ornaments, pearl pins, crystals) are a separate optional asset category, not grip accessories; do not treat them as mandatory.
- Automatically adapt to outer wrapping circumference and grip position, including multilayer wrapping; use stem bundle for unwrapped bouquets. Reposition as geometry changes; prevent floating and excessive clipping.
- Type-specific controls: ribbon width/thickness/position, bow size/loops/tails, twine thickness/loops, lace width/pattern, pearls size/quantity where applicable, charms size/hanging length, gift card size/colour/text, lights density/brightness/colour. Grip decorations remain attached around the grip.
- Mandatory Mini Lantern: detailed small low-poly lantern hanging from ribbon or wrapping near the grip, with visible luminous interior and actual local illumination of paper, bow and nearby lower bouquet. Frame presets antique gold, silver, black, bronze; light presets amber, warm/cool white, blue, lavender, pink, emerald; custom HEX for both. Adjustable size, intensity and hanging length; steady or gentle flicker. Attractive when unlit. No placement among flower heads required.

### Lighting and fantasy assets
- Environmental lighting presets: natural daylight, golden glow, moonlight, midnight/dark; adjustable ambient brightness, light colour, intensity and direction. Save with bouquet; gift can override independently.
- Decorative luminous elements may include grip fairy lights, glowing ribbons/threads and lanterns; optional inserts or floating particles are distinct from grip accessories. Adjustable colour, intensity and relevant animation (pulse/twinkle).
- Small optional fantasy foliage collection alongside realistic assets, separately filterable. Examples: Moonfern (glowing veins), Stardust (star-like branching buds), Crystalleaf, Nightvine, Firefly sprigs and Aurora foliage. Names, exact models and counts are creative suggestions for Astra. Support colour variants and custom HEX where practical.
- Gift atmosphere: starfield, dark, gradient or custom-colour background; lighting presets/custom; classic or gradual illumination/magical reveal; optional stars, petals, sparkles or fireflies; static/pulse/twinkle and adjustable bloom. Gift atmosphere independent of saved bouquet.
- Use emissive materials and selective bloom plus a limited number of actual local lights, especially on iOS. Preserve pixelation compatibility. Serialize all relevant wrapping, accessory, lighting and gift parameters and seeds, omitting defaults where practical.

## 4. Personal catalogue

Explicit save only; never automatically save every generated bouquet. Beautiful visual album with thumbnails and favourites. Proposed metadata/actions: custom name, creation date, optional description, edit, duplicate, export and gift. Local persistence by default. Provide full catalogue export/import including favourites, and individual self-contained bouquet export/import (suggested .anthos extension). Browser storage can be cleared or lost on device changes, so backups are essential. Cross-device synchronization is optional, not committed.

## 5. Sharing architecture — agreed direction

Hybrid sharing: short GitHub-backed links plus long self-contained links as fallback. No mandatory account or separate backend. Offline creation and local catalogue remain functional. Internet is required for publishing and retrieving hosted shared bouquets.

### GitHub publishing

User supplies a fine-grained GitHub personal access token with minimal Contents read/write permissions restricted to a dedicated bouquet repository. Optional settings for username, repository, branch and token. Never embed token in source, shared URLs, exported files, logs or published data. Prefer session-memory token storage; persistent credential storage has not been agreed. Use GitHub REST Contents API to create/update selected JSON files. Keep application hosting repository separate from bouquet data repository to avoid app rebuilds on each publish. Recipient needs no token or account for publicly readable files.

Three distinct actions:
- Save to catalogue: local only.
- Publish to GitHub: explicitly upload selected design and generate short link.
- Share without GitHub: generate self-contained long link.

Illustrative links: `https://dumfuu.github.io/ANTHOS/?b=a7k29x` and `?g=m8p42z`. Actual repository names, URL format and ID generation are implementation decisions. Use collision-resistant IDs, validate fetched data, handle upload failures, and only show a published link after confirmed upload. Retrieve public JSON via raw/static file delivery where practical; account for caching and availability. Published design management proposals: copy link, create gift link, update same URL, publish copy, unpublish, check local/published revision. Gift snapshots should be independent by default so later edits do not alter gifts already sent.

Public repository data is public, including messages; random IDs are not privacy controls. Git history may retain deleted content. Do not promise permanent availability or deletion. GitHub limits discussed: authenticated REST 5,000 requests/hour, unauthenticated 60/hour/IP, secondary content creation generally 80/minute and 500/hour; Pages 1 GB published size, 100 GB/month soft bandwidth, 10 builds/hour soft limit. These are planning references, not freshly verified guarantees; check official documentation before implementation. At personal scale storage should be modest (e.g. 1,000 designs × 25 KB ≈ 25 MB excluding history). Expected extra cost zero within applicable free limits.

### Data format

Versioned complete design serialization: stable asset identifiers, quantities, independently configurable groups, preset/custom colours, global arrangement settings, per-group overrides, global/group seeds or equivalent deterministic state, paper/accessories and gift configuration. Encode only non-default procedural settings where practical, using compact identifiers and compression as needed. Do not serialize individual flower coordinates or rotations as the normal V1.0 format. Identical serialized settings and generator version must reproduce the same arrangement. Preserve legacy parser and migration paths. Compact self-contained codes/links are preferred; GitHub short-link publishing remains an optional convenience, not a prerequisite for sharing. File export remains a backup. No exact code length target agreed.

## 6. Gift customization

Retain animated box opening and bouquet assembly on iOS and Windows. Proposed customization: box design, ribbon colours, recipient name, personal message, reveal effects, background theme, optional digital greeting card. Preview gift before sharing. Recipients open a URL without installation/account. Gift configuration is part of serialized data. Treat published messages as public.

## 7. Performance and delivery

150 floral objects plus paper/accessories must be practical on iOS as well as Windows. Use reusable geometry/materials, instancing where appropriate, efficient lighting/shadows, adaptive render resolution and quality settings. Maintain responsive UI and existing pixelation option. Test Safari/WebGL, portrait/landscape, touch creator controls, local persistence, export/import, old links, short and long links, gift reveal and large bouquets. Preserve self-contained Windows HTML and hosting-ready index.html where feasible; any change to packaging needs agreement. Develop in staged working checkpoints rather than a single uncontrolled rewrite. Update handbook for new UI, assets, legacy codes, sharing and GitHub setup when implementation is complete.

## 8. Open decisions

- Exact wrapping slider ranges, final five new materials, accessory models and fantasy foliage selection; Astra may choose practical defaults.
- Exact procedural slider ranges, arrangement algorithm and mobile drawer details; Astra may choose practical defaults.
- Additional creative species and final foliage/paper/accessory counts.
- Catalogue layout and metadata, backup format and optional synchronization.
- GitHub repository setup, token lifetime, ID scheme, revision/caching behaviour and publishing UI.
- Gift customization scope, performance targets and delivery packaging.

No implementation requested yet. Agreed creator, wrapping, grip accessory distinction, mini lantern, lighting and 50-flower/13-material targets are finalized for planning; illustrative presets, creative asset examples and other suggested numerical targets remain proposals unless explicitly agreed.
