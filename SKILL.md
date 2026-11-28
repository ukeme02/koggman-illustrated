---
name: koggman-illustrated
description: Create source-built 2D illustrated explainers with jointed silent actors, coherent perspective sets, warm practical lighting, purposeful cameras and event-timed sound. Includes an original Koggman cast, unchanged MIT WhatIf FK rig and a portable no-video-API renderer.
---

# Koggman Illustrated

Build from the shipped drawing and moving example. Inspect [the furnished scene](assets/furnished-wide.png), [the character scene](assets/scene.jpg), and [the cover](assets/cover.jpg). Use [runtime/Actor.tsx](runtime/Actor.tsx); do not redraw an approximation from the style name. The face and costume are original Koggman artwork. The unchanged MIT skeleton and lighting helpers are attributed in [provenance.json](provenance.json) and [THIRD-PARTY-NOTICES](THIRD-PARTY-NOTICES).

## Production decisions

Read [the visual contract](references/visual-contract.md) before a new scene. Start with a viewer's recognisable failed task or decision. Give part of the useful answer early, then show cause, action and consequence. Actors are silent stand-ins; the narrator addresses the viewer without introducing the cast by name. Research technical claims from primary sources. An animated explanation is not evidence that a real test was performed.

Keep warm brown skin, black curls, sparse chin marks, blue shirt, continuous denim and black shoes for Koggman. Supporting actors may vary costume, glasses and silhouette while sharing the rig. Build immersive SVG sets with an aligned floor, supported furniture, practical lights, contact shadows and a clear subject. Minimal characters do not require empty backgrounds. Use new locations when the explanation needs them.

Before a full film, inspect a furnished wide and an animated contact action. Plan shots by what the viewer learns: wide to establish, medium for action, close-up for consequence, insert for a control. PTZ reframes a view; it does not produce a new camera orbit. Read [transitions](references/transitions.md) and [narration/sound](references/narration-and-sound.md) when planning the edit. Fast action can coexist with an understandable voice. Avoid a repeated pointing loop, constant sway, text paragraphs or lip sync.

## Fragile rig conventions

- Import `Actor` from `runtime/Actor.tsx`, and props, `palm` and `solve` from `runtime/Art.tsx`. Each `armL`, `armR`, `legL`, `legR` is `{a,b}` in **degrees**: upper segment from down, lower relative to upper. The skeleton already mirrors arms.
- Bones remain 62/58 arm and 72/68 leg units. Straight segments, joint bends, uniform actor scale. No spline limbs, stretched bones or changing IK branches. Resting legs are `{a:0,b:0}`.
- `x/y` is the ankle baseline; the adapter owns the upstream 140-unit leg offset. For a stationary reaction, keep root and leg angles fixed. Move head/gaze/arms instead of sliding the entire person.
- The hand axis is **+Y**, with palm `(0,10)` after the canonical forearm rotation. Parent `leftProp`/`rightProp` there. The actor provides an upright prop constraint. Do not animate the held item separately or import another rig's wrist formula.
- Mount `<KitDefs/>` once inside the outer SVG for `rimR`; add `<SetDefs/>` for environment lighting. Inspect the actor against its actual set, not only a transparent sprite.

```tsx
import {Actor} from './runtime/Actor';
import {Phone} from './runtime/Art';
<Actor x={687} y={952} s={1.43} yaw={.32}
  armR={{a:41,b:118}} armL={{a:12,b:-8}}
  legL={{a:0,b:0}} legR={{a:0,b:0}} head={-3}
  rightProp={<g transform="translate(0 -36)"><Phone s={.41}/></g>}/>;
```

## Runnable example and checks

Use [README.md](README.md) for installation and exact commands. `npm ci`, `npm run check`, `npm run prepare`, `npm run stills`, `npm run demo` create a silent original scene without any image/video API. `npm run gallery` exports six editable environments. `example/Scene.tsx` demonstrates the shared horizon, object support and prop contacts; `example/World.tsx` adds the other sets and inserts. Static architecture PNGs are disposable internal caches of source SVG. Actors, screens and cameras stay live.

The sample is 1920×1080, 30 fps. Reframe portrait work deliberately. Inspect encoded motion and transition overlaps; verify decoding, captions and audio on a completed production. Geometry checks cannot establish visual quality, hearing clarity or audience retention. Save an honest QA receipt and leave unknowns unknown.

George is the Koggman narrator. Optional `scripts/george-voice.py` accepts a user's environment key and voice ID; it is never run by installation or rendering. Cache takes and timings. Start a new plain explanation around 150–170 words/minute, with meaningful pauses; adjust after listening rather than relying only on an API speed value. Deliver the useful answer before a save/share/Subscribe closing (Follow on TikTok/X). Publishing is a separate user instruction; creating the film does not publish it.

For thumbnails read [packaging](references/packaging.md). Reuse the richer illustrated blue/teal/navy and amber family when filling old Koggman cover gaps; do not restyle existing public covers without the requested scope. Keep original assets and approved masters intact.
