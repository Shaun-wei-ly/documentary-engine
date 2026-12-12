# documentary-engine

An EDL-driven renderer for scientific film.

![Frame from the Paper VI video abstract](docs/still-papervi-c02.jpg)

## Problem

Scientific film production usually depends on nonlinear editing software and per-shot manual adjustment. This workflow has three structural defects:

1. Not reproducible: a single-frame change requires re-editing; the result cannot be rebuilt from parameters
2. Not reusable: shot organization depends on operator experience and is difficult to transfer
3. Not verifiable: whether an image is valid depends on viewing judgement, with no computable acceptance condition

## Method

All creative decisions are carried in a single JSON file (EDL). The renderer contains no narrative knowledge; it only interprets fields.

```
script (~30 lines) → storyboard draft (EDL) → pre-render QC → frame rendering → encoding → deliverables
```

Rendering is a pure function: frame i is determined by `t = i / fps`. Three engineering properties follow:

| Property | Implementation | Measured |
|---|---|---|
| Incremental rendering | Shot-level content hashing; only changed shots re-rendered | 13× on single-shot edits |
| Parallel rendering | Segmented across browser instances | 3.7× with two instances |
| Pre-render QC | Five check classes within 30 s | Catches structural errors before rendering |

## Architecture

| Module | Responsibility |
|---|---|
| `director/` | EDL I/O, shot library (21 kinds), script-to-storyboard conversion |
| `render/engine/` | Renderer: DOM typesetting and Canvas graphics, nine modules |
| `qc/` | Five-layer QC: structure, layout, color, temporal, metrics; nine synthetic cases |
| `io/` | Page build, frame capture, render scheduling, encoding, audio, delivery |
| `examples/` | Five complete EDLs: three documentaries and two style samples |
| `reference/` | Thresholds and graphics language specification |
| `docs/` | Method and style notes |

### Renderer modules

| File | Role |
|---|---|
| `core.js` | Main loop, timeline, layer compositing, five moods |
| `text.js` | Six subtitle tiers, accumulation, keyword coloring |
| `graphics.js` | 21 procedural graphics |
| `graphics-camera.js` | Graphics camera: dolly, pan, parallax |
| `graphics-waves.js` | Wave stacks, particle fields |
| `graphics-sci.js` | Scientific graphics: polar grid, wavefronts, black hole, orbiting bodies |
| `graphics-extra.js` | Supplementary graphics: timeline, bars, scatter |
| `asset.js` | Asset loading and color processing |
| `main.js` | EDL parsing and scene scheduling |

## Capabilities

- **Six subtitle tiers**: narration, quotation, data, corner counter, source, time axis; accumulation and keyword coloring
- **Graphics camera**: dolly, pan, anisotropic stretch, depth parallax; annotation layer excluded from transforms
- **21 procedural graphics**: grids and axes, lines and light, data, particles and space, signals
- **Color system**: five moods applied to the asset layer only, leaving typography unaffected
- **Deliverables**: SRT subtitles, cover, chapters, asset license manifest

## Usage

```bash
python film.py lint   examples/sci-style.json          # validate storyboard
python film.py draft  script.md -o examples/demo.json  # script → storyboard draft
python film.py preview examples/sci-style.json         # pre-render preview
python film.py render  examples/sci-style.json --out out/
python film.py all     examples/sci-style.json         # full pipeline
```

For parallel rendering, assign a port range to avoid instance conflicts:

```bash
python film.py all examples/sci-style.json --workers 2 --base-port 9620
```

## Measurements

| Work | Shots | Length | Coverage | Luma |
|---|---|---|---|---|
| sci-style (style sample) | 8 | 16 s | — | — |
| demo-europa | 6 | 40 s | — | — |
| galileo-draft | 21 | 180 s | 0.390 | 40.1 |

Render rate: ~0.3 s/frame at 960×540; ~1.2 s/frame at 1920×1080.

## Sample films

| Film | Length | Content |
|---|---|---|
| `voyager-final-v8.mp4` | 180 s | *One-Way Ticket*, Voyager |
| `galileo-final.mp4` | 180 s | *The Last Day of Galileo* |
| `galileo-draft-final.mp4` | 180 s | Draft version generated from a 30-line script |
| `sci-style-final.mp4` | 16 s | Scientific-visualization style sample |
| `demo-europa-final.mp4` | 40 s | Assembly test (Europa) |

Style engineering and pipeline specification: [studio-proof-film](https://github.com/Shaun-wei-ly/studio-proof-film).

## Files

| Path | Content |
|---|---|
| `film.py` | Command-line entry point |
| `SKILL.md` | Usage notes as an agent skill |
| `examples/*.json` | Complete EDL examples |
| `reference/thresholds.json` | Quantitative thresholds |
| `reference/graphics-language.zh.md` | Graphics and palette specification |
| `docs/sci-style-breakdown.zh.md` | Style provenance analysis |
| `docs/grammar.zh.md` | Animation grammar |
| `docs/aesthetic-brief.zh.md` | Aesthetic and style references (curated) |
| Releases | Five sample films |

## Style engineering

Style is not a post-production adjustment but a set of checkable items inside the pipeline. Three layers:

| Layer | Content | Location |
|---|---|---|
| Grammar | Shot types, duration distribution, transitions, subtitle tiers | `docs/grammar.zh.md` |
| Specification | Palette, typography, graphics language, prohibitions | `reference/graphics-language.zh.md`, `reference/thresholds.json` |
| Provenance | Where the style comes from; curated external references | `docs/sci-style-breakdown.zh.md`, `docs/aesthetic-brief.zh.md` |

The full specification and palette live in [studio-proof-film](https://github.com/Shaun-wei-ly/studio-proof-film) (`spec/`, `grammar/`).

## Known limitations

- Rendering depends on a Chromium browser and the DevTools protocol
- Graphics are 2D projections; no true 3D geometry
- Assets are limited to the NASA image library
- Audio supports only trimming and loudness envelopes of existing tracks
- Paths assume a Windows environment

## License

MIT. Assets are NASA public domain; sample music is CC BY 4.0.
