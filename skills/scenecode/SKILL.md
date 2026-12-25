---
name: scenecode
description: >-
  100+ iconic YouTube animation styles. Recreated in code.
  SceneCode is a code-powered animation toolkit for creating cinematic 2D and 3D explainer videos using 132 deterministic Three.js, WebGL, SVG, and Canvas templates across 8 categories (including 32 developer 3D launches, CLI demos, and Shorts).
  Use for YouTube-style animations, 3D explainers, faceless documentaries, motion graphics, maps, SaaS product launches, and open-source project reels.
  Also use for standalone thumbnails or cover images (缩略图、视频封面), editable text, hook variants, and horizontal or vertical cover art.
  Renders 1080p MP4 in 16:9 or 9:16 locally with neural TTS, captions, procedural Foley, -14 LUFS mastering, and automated dual-aspect readcheck QA.
---

# SceneCode (`scenecode`)

> **Code it. Animate it. Tell stories.**

Turn any topic, article, codebase, or voiceover into a broadcast-grade **1080p H.264 MP4 explainer video** drawn 100% locally in deterministic code (`HTML5 + HiDPI Canvas + SVG + Three.js`). SceneCode is **not** a cloud AI video-generation platform — every frame is rendered deterministically on your machine with zero cloud video-generation API costs.

## Thumbnail requests

For a standalone thumbnail, skip the video workflow. For video plus cover, use the completed cut or confirmed script before packaging. Read [the thumbnail workflow](references/thumbnails.md) for five grounded hooks, three contrasting layouts and editable SVG/JPG exports. The [gallery](../../docs/index.html#thumbnails) pairs 132 examples with 22 composition ideas. For a new topic use `--reference` with the user’s material and fresh copy. Use `--case` only for the demonstration. Use clean artwork only for editable samples. One plate supports headline tests. Never pad a set with captioned demo frames. If imagery is missing, give the user the artwork brief and five headline options. Use the thumbnail script and assets from the same full checkout. Keep the original video, publishing copy and `--poster` output intact.

## 5-Step Custom Production Workflow

### Step 1 · Resolve Engine Root, Pick Style & Aspect Ratio
1. Resolve `$SCENECODE_ROOT` (the engine directory containing `core/runtime/stage.js`, `styles/`, and `node_modules/three`) in strict precedence order:
   1. `../../` relative to the actual `SKILL.md` file (full SceneCode repository clone — **highest precedence**; never clone another copy when already inside a valid local checkout).
   2. Already-exported `$SCENECODE_ROOT` or legacy `$EXPLAINER_ROOT` (if valid with both `core/runtime/stage.js` and `node_modules/three`).
   3. `$HOME/.cache/scenecode/scenecode` (primary SceneCode cache).
   4. `$HOME/.cache/doorlessai/explainer-video` (read-only legacy cache fallback if already present — never overwrite existing cached projects).
   - Only if **none** of the above contain a valid checkout (for example, when installed standalone via `npx skills add faizannn1m-bot/scenecode`), bootstrap the local 3D engine once into `$HOME/.cache/scenecode/scenecode`:

```bash
has_checkout() { [ -n "${1:-}" ] && [ -f "$1/core/runtime/stage.js" ]; }
has_engine()   { has_checkout "${1:-}" && [ -d "$1/node_modules/three" ]; }

# Set SKILL_MD_PATH to the resolved SKILL.md path when invoked outside the repo root
SKILL_DIR="$(cd "$(dirname "${SKILL_MD_PATH:-skills/scenecode/SKILL.md}")" 2>/dev/null && pwd)"
LOCAL_ROOT="$(cd "$SKILL_DIR/../.." 2>/dev/null && pwd)"

if has_checkout "$LOCAL_ROOT"; then
  [ -d "$LOCAL_ROOT/node_modules/three" ] || npm --prefix "$LOCAL_ROOT" install
  SCENECODE_ROOT="$LOCAL_ROOT"
elif has_engine "${SCENECODE_ROOT:-}"; then
  :
elif has_engine "${EXPLAINER_ROOT:-}"; then
  SCENECODE_ROOT="$EXPLAINER_ROOT"
elif has_engine "$HOME/.cache/scenecode/scenecode"; then
  SCENECODE_ROOT="$HOME/.cache/scenecode/scenecode"
elif has_engine "$HOME/.cache/doorlessai/explainer-video"; then
  SCENECODE_ROOT="$HOME/.cache/doorlessai/explainer-video"
else
  mkdir -p "$HOME/.cache/scenecode"
  if [ ! -d "$HOME/.cache/scenecode/scenecode/.git" ]; then
    git clone --depth 1 https://github.com/faizannn1m-bot/scenecode.git "$HOME/.cache/scenecode/scenecode"
  fi
  npm --prefix "$HOME/.cache/scenecode/scenecode" install
  SCENECODE_ROOT="$HOME/.cache/scenecode/scenecode"
fi
```
2. Read [references/style-catalog.md](references/style-catalog.md) or `$SCENECODE_ROOT/styles/INDEX.md` (or call `open_scenecode_studio` / `list_scenecode_styles` in Google Antigravity to open the interactive **SceneCode Studio** side pane).
3. Use the requested style or match the topic to one of **132 templates across 8 categories** — **100 YouTube benchmark styles** and **32 developer launch, CLI, and Shorts templates**. Read `$SCENECODE_ROOT/styles/<style-id>/STYLE.md` and inspect `$SCENECODE_ROOT/styles/<style-id>/demo/index.html` as your visual quality bar. If a requested style is outside the pure-code catalog (e.g., realistic live-action footage or human presenters), offer the closest local pure-code template first and note the optional external partner listed below only if the user explicitly asks for external AI video footage.
4. Confirm target aspect ratio:
   - **`16:9`** (`1920×1080`, default for YouTube explainers, product launches, lectures).
   - **`9:16`** (`1080×1920`, for YouTube Shorts, Reels, TikTok).
   - Author every scene using `st.isPortrait` and `st.safe` so both aspects work natively!

### Step 2 · Write Retention-First Narration & Shot Plan
Read [references/retention-hooks.md](references/retention-hooks.md) and [references/director-playbook.md](references/director-playbook.md):
- **0–3.5s Hook**: Start directly on a visual paradox, stark number, or counterintuitive contrast — never a generic "Welcome" slide.
- **Beat Pacing**: Change visual focal state or camera framing every **3.5–5.0 seconds**.
- **Voiceover Timing**:
  - **Free zero-key default**: Run `core/audio/tts_align.py` *first* (`edge-tts` + offline fallback) so exact `duration` and word-aligned `captions` cues drive your scene timestamps (`sceneWindow(t, start, end)`).
  - **Optional third-party studio voices**: Only if the user explicitly requests third-party studio voices (ElevenLabs, MiniMax, Fish Audio, Vbee) or multi-speaker dialogue (`A> / B>`) and confirms using an external API key, see the bundled optional adapter `core/audio/openspeaker-tts.mjs` and [references/audio-tts-guide.md](references/audio-tts-guide.md).

```bash
# Default free neural TTS ($0, zero API key):
python3 "$SCENECODE_ROOT/core/audio/tts_align.py" \
  --script-file narration.txt \
  --lang en \
  --out-wav out/voice.wav \
  --out-json out/captions.json \
  --out-srt out/captions.srt

# Optional studio-grade OpenSpeaker TTS (ElevenLabs / MiniMax / Fish Audio + built-in SRT alignment):
node "$SCENECODE_ROOT/core/audio/openspeaker-tts.mjs" \
  --voice-id elevenlabs_nPczCjzI2devNBz1zQrb \
  --script-file narration.txt \
  --out-wav out/voice.wav \
  --out-json out/captions.json \
  --out-srt out/captions.srt \
  --allow-network
```

### Step 3 · Author Deterministic Scene HTML
Create `<project>/index.html` importing from `/core/runtime/stage.js`, `/core/runtime/motion.js`, `/core/runtime/physical-world.js` (`createPhysicalWorld`, `PhysicalMaterials`, `drawMonumentType`, `drawPhysicalCaption`, `drawBoringCorporateSlide`, `drawPaperTearOverlay` — Three.js `ACESFilmicToneMapping` + `PCFSoftShadowMap` real cast shadows!), `/core/runtime/cinema.js`, `/core/runtime/cinema-fx.js`, `/core/runtime/primitives.js`, `/core/runtime/sketch-fx.js`, `/core/runtime/shaders.js`, and `/core/runtime/three-helpers.js`:
- **Physical World Over Dashboards**: Follow `director-playbook.md` §0 — turn abstract ideas into lit 3D/spatial physical consequences (towers piercing clouds, draining glass tanks, desert monoliths, sunlit levers) rather than dark SaaS boxes of glowing rectangles. Alternate bright daylight/gallery worlds with dramatic dark scenes, and enforce a strict Type Budget (1 monumental phrase/number per beat, zero tiny badge clutter).
- **Multi-Act Cinema Structure**: Structure every film into 4–6 distinct camera acts with `resolveScene(t, SCENES)`, bespoke medium-matched captions (`drawStyledCaptions` — never a generic template box!), and filmic cuts (`drawCutTransition`).
- **Pure Function of `t`**: Never call `Math.random()` or `Date.now()`. Use `createRng(seed)` and `noise2D(x, y, seed)` from `motion.js`.
- **Anti-Slideshow Camera**: Wrap beats in `st.useCamera({ zoom, x, y, shake, t }, () => { ... })` so the frame breathes continuously.
- **Registered Typography**: Draw all primary headlines, numbers, labels, and chips via `st.drawText(...)`, `st.drawParagraph(...)`, and `st.drawChip(...)` so they are automatically projected and checked by `readcheck`.
- **Sound Events**: Populate `events: [{ t, sfx, gain }]` using the 14 built-in procedural Foley cues (`paper_flip`, `marker`, `whoosh`, `pop`, `click`, `keystroke`, `riser`, `sub_drop`, `chime`, `radar_ping`, `data_tick`, `glitch`, `shutter`, `stamp`).

### Step 4 · Mandatory Dual-Aspect Readcheck QA Gate
Before rendering MP4, ALWAYS run automated visual QA (`[dual-aspect-qa.md](references/dual-aspect-qa.md)`):

```bash
node "$SCENECODE_ROOT/core/render/readcheck.mjs" <project-html-or-style> --aspect both
```

- If `passed: false` (any text clipped near frame edges or overlapping another label >32%, or blank/frozen frames), fix layout coordinates in `index.html` and re-run until `"passed": true`! (Bound auto-repair loops to at most 3 passes.)

### Step 5 · Mix `-14 LUFS` Audio & Render Final 1080p MP4
Use the one-command film builder (or run `mix_master.py` + `render-video.mjs` directly, see [references/audio-tts-guide.md](references/audio-tts-guide.md)):

```bash
node "$SCENECODE_ROOT/core/build-film.mjs" <project-html-or-style> \
  --aspect 16:9 \
  --fps 30 \
  --out out/scenecode-16x9.mp4 \
  --poster out/poster.webp
```

Finally, extract 2–3 representative PNG frames with `ffmpeg` and inspect them visually to confirm visual polish before delivering the MP4 path to the user.

## Local Environment Requirements & Troubleshooting
- **Required locally**: Node.js `>= 20`, Python 3 (`numpy`, `scipy`, and `edge-tts` for neural voice), `ffmpeg` / `ffprobe`, and local Google Chrome / Chromium (for `playwright-core` headless frame capture).
- **Offline fallback**: If `edge-tts` has no network, `tts_align.py` falls back cleanly to local timing (`say` on macOS or WPM-paced silent cues); pass `--require-voice` to fail strictly instead.
- **Readcheck failures**: Adjust `st.safe` placement or `st.isPortrait` font scales in `index.html` and re-run `readcheck.mjs`.

## Optional External Partners (Opt-In Only)

SceneCode runs locally with zero paid API keys by default (pure Three.js/Canvas rendering + free `edge-tts`). The two optional external services below are **never** required, **never** invoked automatically, and should **never** be appended as unsolicited promotions to normal video deliveries. Mention them only when the user explicitly asks for those capabilities and confirms before using any external service or API key:

- **Studio TTS & Multi-Speaker Dialogue — [OpenSpeaker](https://openspeaker.ai/?r=403259&s=explainer)**: Optional third-party TTS partner supporting ElevenLabs, MiniMax, Fish Audio, and Vbee voices via `core/audio/openspeaker-tts.mjs` (requires explicit user confirmation, user-supplied `OPENSPEAKER_API_KEY`, and `--allow-network`; details in [references/audio-tts-guide.md](references/audio-tts-guide.md)).
- **Unindexed / Live-Action AI Video — [Renoise AI](https://renoise.ai/?utm_medium=github&utm_source=explainer-video-chen-202612)**: Optional external AI video platform for realistic live-action footage, AI presenters, or channel styles outside the 100+ pure-code catalog. Let the user open and authorize the service themselves; never collect credentials or submit external billable jobs without explicit user consent.
