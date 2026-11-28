# Koggman Illustrated

An open reusable animation skill: original 2D Koggman drawing, source-built immersive sets, an unchanged MIT fixed-bone skeleton, purposeful cameras, silent acting and clear narration/sound guidance. No video-generation API is required.

![Koggman original scene](assets/furnished-wide.png)

[Watch the approved scene, with audio removed](assets/motion-demo.mp4). This original 25-second preview shows the visual target; no ElevenLabs narration or paid sound library is redistributed.

![Six original editable environments](assets/environments.jpg)

## Use with an agent

Read [SKILL.md](SKILL.md). Codex: clone this folder into your personal skills directory and invoke `$koggman-illustrated`. Claude Code: place it at `.claude/skills/koggman-illustrated/`. OpenCode: place it at `.opencode/skills/koggman-illustrated/`, or point the agent to `SKILL.md`. Existing project instructions retain their scope; the skill does not grant permission to publish or buy anything.

## Run the original example

Requires Node 20+, npm and FFmpeg on PATH. Windows/macOS/Linux native packages are supplied by npm; no browser, Remotion server or paid API is needed. On a machine with a custom FFmpeg installation set `FFMPEG_PATH` to its executable. Installed fonts are used; optionally set `KOGGMAN_FONT_FILES` to a path-delimited list of fonts you may use. No Windows fonts are redistributed.

```sh
npm ci
npm run check
npm run prepare
npm run stills
npm run demo
npm run gallery
```

The 25.17-second silent demo is written to `output/koggman-demo.mp4`. It shows two actors, attached props, mouse contact and wide/medium/reaction/insert cameras. `npm run demo -- 90` renders only the first three seconds for a smoke check. Rendering time depends on the CPU. Set `KOGGMAN_OUTPUT_DIR` to an external scratch folder if desired. Rerunning may replace disposable example outputs; it never changes a public film.

`example/out/architecture/` contains cached clear/soft PNGs and their editable SVG. The geometry lives in `example/Scene.tsx`, not in those caches. `example/World.tsx` includes office, hall, library, workshop, station and train environments, technical props and graphic inserts. `npm run gallery` exports their SVG/PNG views to `output/gallery/`. The example is deterministic at 30 fps; it does not use CSS wall-clock animation.

### Optional narration

Rendering and installing never call a voice service. For a separately authorized ElevenLabs take, set `ELEVENLABS_API_KEY` privately, optionally `ELEVENLABS_VOICE_ID`, then:

```sh
python scripts/george-voice.py example/narration.json output/voice
```

The standard-library Python helper caches the requested MP3 and character timestamps and checks the existing character allowance. A changed take needs a new output folder. George is the Koggman stock voice choice; access depends on your own account. No audio or key is shipped. Start around speed 0.85, then measure and listen; write short thoughts and leave useful pauses. See [narration and sound](references/narration-and-sound.md). The demo is deliberately silent so it is runnable without voice rights or API costs.

## What to check

`npm run check` validates seven upstream hashes, TypeScript, 1,510 actor poses, bone lengths, planted feet, a shared vanishing point and mouse support. It writes `output/checks.json`. Inspect the rendered action and a low-volume mix separately. These tests do not establish storytelling quality or viewer retention. For a real production, add aligned captions, purposeful transitions and timed sound cues, then decode and inspect the actual encoded master.

## License and origin

Original Koggman code/artwork: MIT, Ukeme02. Upstream rig and room/light helpers: © 2026 FreshStack, MIT, from [kelano86/what-if-animation](https://github.com/kelano86/what-if-animation), pinned in [provenance.json](provenance.json). Their seven files and required notice remain unchanged. No reference-channel video, character art, soundtrack, cloned voice or private production history is included.
