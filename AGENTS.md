# SceneCode — Agent Guide

> **Code it. Animate it. Tell stories.** — [scenecode.in](https://scenecode.in) · [@scenecode.in](https://instagram.com/scenecode.in)

Welcome! **SceneCode** is a code-powered animation toolkit (MIT) that helps creators and developers build professional 2D and 3D videos using **132 deterministic animation templates** (`Three.js`, `WebGL`, `SVG`, `HiDPI Canvas`) and AI coding agents (**Claude Code**, **OpenAI Codex**, **Google Antigravity**, **Cursor**, and **Gemini CLI**).

SceneCode renders locally in pure code — it is **not** a cloud AI video generator platform and does not use cloud video-generation models.

## Key Entry Points
- **Main Skill Workflow**: [`skills/scenecode/SKILL.md`](skills/scenecode/SKILL.md)
- **Director & Retention Playbook**: [`skills/scenecode/references/director-playbook.md`](skills/scenecode/references/director-playbook.md)
- **Dual-Aspect QA Gate**: [`skills/scenecode/references/dual-aspect-qa.md`](skills/scenecode/references/dual-aspect-qa.md)
- **Audio & `-14 LUFS` Guide**: [`skills/scenecode/references/audio-tts-guide.md`](skills/scenecode/references/audio-tts-guide.md)
- **Thumbnail Workflow**: [`skills/scenecode/references/thumbnails.md`](skills/scenecode/references/thumbnails.md)
- **Engine & CLI Architecture**: [`docs/ARCHITECTURE.md`](docs/ARCHITECTURE.md)
- **Complete 132-Style Catalogue**: [`styles/INDEX.md`](styles/INDEX.md)
- **SceneCode Studio MCP Server**: [`core/mcp/server.mjs`](core/mcp/server.mjs) (configured as `scenecode_studio` in [`mcp_config.json`](mcp_config.json); supports both `ui://scenecode/studio.html` and legacy `ui://explainer-video/studio.html`, as well as `open_scenecode_studio`/`list_scenecode_styles` and legacy `open_explainer_studio`/`list_explainer_styles`)

## Golden Guardrails
1. **Deterministic Frame Function**: Scene visuals must depend strictly on `t` (seconds). Never use `Math.random()` or wall-clock `Date.now()`. Use `createRng(seed)` and `noise2D(x, y, seed)` from `/core/runtime/motion.js`.
2. **Dual-Aspect Native**: Every scene must adapt cleanly to `16:9` (`1920×1080`) and `9:16` (`1080×1920`) using `st.isPortrait` and `st.safe`.
3. **Mandatory QA**: Always run `node core/render/readcheck.mjs <style-or-html> --aspect both` and `npm test` after modifying core runtime or style demos.
4. **Preserve Engine Contracts**: Keep `ExplainerStage`, `window.EXPLAINER_META`, and `window.__EXPLAINER_READCHECK__` intact so all 132 style templates remain compatible.

## Attribution
SceneCode is built upon the MIT-licensed upstream `doorlessai/explainer-video` engine (Copyright © 2026 Crazy Mei). See [`LICENSE`](LICENSE) for full licence details.
