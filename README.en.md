# documentary-engine

An EDL-driven renderer for scientific film.

## Problem

Scientific film production usually depends on editing software and per-shot manual adjustment. Such work is difficult to reproduce, difficult to revise in bulk, and its quality depends on operator experience rather than verifiable rules.

## Method

All creative decisions are described in a single data file (EDL). The renderer carries no narrative knowledge:

```
script (~30 lines) → storyboard draft (EDL) → five-layer QC → incremental parallel render → film / subtitles / cover
```

Rendering is a pure function: frame i is determined by `t = i / fps`. Three engineering properties follow:

| Property | Implementation | Result |
|---|---|---|
| Incremental rendering | Shot-level content hashing; only changed shots are re-rendered | 13× on single-shot edits |
| Parallel rendering | Segmented across browser instances | 3.7× with two instances |
| Quantitative QC | Structure / layout / color / temporal / metrics, five layers | Issues caught in 30 s before rendering |

## Structure

| Module | Responsibility |
|---|---|
| `director/` | EDL I/O, shot library, script-to-storyboard conversion |
| `render/engine/` | Renderer: DOM typesetting and Canvas graphics, nine modules |
| `qc/` | Five-layer QC and self-test; nine synthetic cases |
| `io/` | Page build, frame capture, render scheduling, encoding, audio, delivery |

## Capabilities

- Six subtitle tiers: narration, quotation, data, corner counter, source, time axis; accumulation and keyword coloring
- Graphics camera: dolly, pan, anisotropic stretch, depth-based parallax; annotation layer excluded from transforms
- 21 procedural graphics: grids and axes, lines and light, data (bars, scatter, wave stacks), particles and space, signals
- Color system: five moods applied to the asset layer only, leaving typography unaffected
- Deliverables: SRT subtitles, cover, chapters, asset license manifest

## Status

Migration in progress. The engine resides in the local workspace and is being prepared for public release.
