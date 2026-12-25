<div align="center">

**🇺🇸 EN** · [🇨🇳 简中](docs/i18n/README.zh-CN.md) · [🇯🇵 日本語](docs/i18n/README.ja.md) · [🇰🇷 한국어](docs/i18n/README.ko.md) · [🇫🇷 FR](docs/i18n/README.fr.md) · [🇧🇷 PT-BR](docs/i18n/README.pt-BR.md) · [🇹🇷 TR](docs/i18n/README.tr.md) · [🇮🇩 ID](docs/i18n/README.id.md) · [🇪🇸 ES](docs/i18n/README.es.md)

<br/>

<img src="docs/brand/logo-horizontal.svg" width="360" alt="SceneCode" />

### *Code it. Animate it. Tell stories.*

**100+ iconic YouTube animation styles. Recreated in code.**

<p align="center">
  <a href="#styles"><img src="https://img.shields.io/badge/Templates-132_Deterministic_Styles-8B5CF6?style=flat-square" alt="132 Deterministic Styles" /></a>
  <a href="#quick-start"><img src="https://img.shields.io/badge/Aspect-16%3A9_%26_9%3A16_Native-00D6A0?style=flat-square" alt="16:9 and 9:16 Native" /></a>
  <a href="LICENSE"><img src="https://img.shields.io/badge/License-MIT-F59E0B?style=flat-square" alt="MIT License" /></a>
</p>

[Website: scenecode.in](https://scenecode.in) · [Instagram: @scenecode.in](https://instagram.com/scenecode.in) · [Quick Start](#quick-start) · [132 Styles](#styles) · [Architecture](#architecture) · [FAQ](#faq)

<br/>

<img src="docs/brand/social-preview.svg" width="100%" alt="SceneCode — 100+ iconic YouTube animation styles. Recreated in code." />

</div>

---

## Product Overview

**SceneCode** is a code-powered animation toolkit that helps creators and developers produce cinematic 2D and 3D explainer videos using reusable animation styles, deterministic templates, and AI coding agents.

> **Important:** **SceneCode is NOT an AI video-generation platform.** It does not run cloud text-to-video models or generate pixels via remote video APIs. Your AI coding agent directs and customizes deterministic HTML/JS/`Three.js`/`Canvas` scenes, and every frame, caption, Foley sound, and `-14 LUFS` MP4 render executes locally in your project environment.

### What SceneCode Does
- **132 Deterministic Templates**: **100 iconic YouTube benchmark styles** (inspired by Vox, Kurzgesagt, Fern, 3Blue1Brown, Johnny Harris, LEMMiNO, Branch Education, OverSimplified, TED-Ed, MetaBallStudios, and more) plus **32 developer 3D product launch, CLI, and Shorts templates**.
- **Pure-Code Rendering Pipeline**: Draws crisp vector typography, 3D PBR lighting (`ACESFilmicToneMapping` + `PCFSoftShadowMap`), shaders, maps, and charts in `Three.js`, `WebGL`, `SVG`, and `HiDPI Canvas`.
- **Dual-Aspect Native (`16:9` & `9:16`)**: Every template adapts natively between `1920×1080` landscape and `1080×1920` vertical Shorts/Reels using `st.isPortrait` and `st.safe`.
- **Automated Visual QA (`readcheck.mjs`)**: Verifies text boundary clearance, pairwise label overlap collisions, non-blank frames, and frame-to-frame motion before encoding MP4s.
- **Complete Audio & Speech Pipeline**: Built-in neural TTS (`edge-tts` with offline fallback), word-aligned `.srt` + `captions.json`, 14 procedural Foley SFX + 6 ambient BGM beds (`synth_audio.py`), and `-14 LUFS` sidechain mastering (`mix_master.py`).
- **Thumbnail Studio & Repo-to-Video CLI**: Built-in local thumbnail workflow (`skills/scenecode/scripts/thumbnail.mjs`) and instant repository-to-3D-launch CLI (`npx scenecode <owner/repo>`).

## Why SceneCode?

| Approach | Text & Data Accuracy | Rendering Model | Effort & Style Library |
| :--- | :--- | :--- | :--- |
| **Cloud AI Video Models** (Sora / Runway / Kling) | Garbled text, hallucinated numbers & charts | Cloud video-generation credits per retry | Unpredictable look; changing 1 word means re-rolling |
| **Coding from Scratch** (Remotion / Manim) | Crisp programmatic text | Local deterministic render | Hours of manual scene & camera scaffolding |
| **SceneCode (This Toolkit)** | **Crisp 1080p 3D & Canvas + auto overlap QA** | **100% local deterministic code render** | **132 ready-to-direct templates across 8 categories** |

---

<a id="quick-start"></a>

## Quick Start (2 Steps)

### STEP 1 — Install SceneCode

Clone the repository, install dependencies, connect `skills/scenecode` to your coding agent, and read `SKILL.md`.

Send this prompt to your AI coding agent (**Claude Code**, **OpenAI Codex**, **Google Antigravity**, **Cursor**, or **Gemini CLI**):

```text
Help me install SceneCode — clone the SceneCode repository, run npm install, connect the skills/scenecode skill to my coding agent, and read SKILL.md.
```

**Repository URL:**
```text
https://github.com/faizannn1m-bot/scenecode
```

### STEP 2 — Create your first video

Paste this official SceneCode demonstration prompt into your coding agent:

```text
Using SceneCode, create a cinematic 25-second, 16:9 3D explainer video in the "wealth-scale-skyscraper" style.

Topic: How Many Million-Dollar Cubes Make a Billion?

Visually demonstrate how 1,000 cubes representing $1 million each combine into $1 billion. Arrange them in a 10 × 10 × 10 formation, then compare their combined volume with a single billion-dollar cube. Use $100 bills as the consistent physical reference and ensure all scale comparisons are mathematically accurate.

Include cinematic camera movements, realistic 3D environments, engaging narration, synchronized captions, immersive Foley and background sound design.

Output: Professionally rendered 1920×1080 MP4, 16:9, with audio normalized to -14 LUFS.
```

> **Verified Engine Style:** The `wealth-scale-skyscraper` style is included in `styles/wealth-scale-skyscraper/` (`ExplainerStage`, `Three.js` instanced beveled cubes, `editorial_pulse` BGM, `16:9` & `9:16` support).

---

## Installation Instructions

### Supported AI Coding Agents
- **Claude Code**: Skill auto-discovery via `.claude-plugin/plugin.json` or symlink `skills/scenecode` into `~/.claude/skills/scenecode`.
- **OpenAI Codex**: Symlink `skills/scenecode` into `~/.codex/skills/scenecode`.
- **Google Antigravity**: Native `plugin.json` + `mcp_config.json` (**SceneCode Studio** `aux_pane` MCP app via `core/mcp/server.mjs`).
  - *MCP migration note*: `mcp_config.json` uses `"scenecode_studio"` (previously `"explainer_video_studio"`). Existing MCP clients referencing legacy tool names (`open_explainer_studio`, `list_explainer_styles`) or legacy resource URI (`ui://explainer-video/studio.html`) remain supported by `core/mcp/server.mjs`.
- **Cursor**: Native `.cursor-plugin/plugin.json` pointing to `./skills/scenecode`.
- **Gemini CLI / Other Agents**: Direct repository workspace usage referencing `AGENTS.md` and `skills/scenecode/SKILL.md`.

### Manual CLI & Agent Setup

```bash
# 1. Clone the SceneCode repository
git clone https://github.com/faizannn1m-bot/scenecode.git
cd scenecode

# (Or clone from the original upstream source for initial development)
# git clone https://github.com/doorlessai/explainer-video.git scenecode

# 2. Install Node.js dependencies
npm install

# 3. Connect the SceneCode skill to your coding agent
# Claude Code
ln -s "$PWD/skills/scenecode" ~/.claude/skills/scenecode

# OpenAI Codex
ln -s "$PWD/skills/scenecode" ~/.codex/skills/scenecode

# Google Antigravity (loads Skill + SceneCode Studio MCP side-pane)
agy plugin install .
```

---

## Example Prompts

**1. 3D Scale & Data Storytelling (`wealth-scale-skyscraper`):**
```text
Using SceneCode, create a cinematic 25-second, 16:9 3D explainer video in the "wealth-scale-skyscraper" style comparing $1M vs $1B with narration, synchronized captions, Foley, and -14 LUFS 1080p MP4 output.
```

**2. Developer Product / Open-Source 3D Launch (`macbook-3d-showcase` / `saas-spatial-tour`):**
```text
Using SceneCode, read the core highlights of my project and direct a 20-second 16:9 3D product launch film in the saas-spatial-tour or macbook-3d-showcase style, export 1080p MP4.
```

**3. 9:16 Vertical Investigation / Editorial Documentary (`vox-halftone` / `fern-3d-crime-room`):**
```text
Using SceneCode, create a 20-second 9:16 vertical explainer video in the "vox-halftone" style with animated map callouts, voiceover, and -14 LUFS audio.
```

**4. CLI Instant Repo-to-Video:**
```bash
node core/cli.mjs list
node core/cli.mjs render wealth-scale-skyscraper --aspect 16:9 --out out/wealth-scale.mp4
node core/cli.mjs vercel/ai --style macbook-3d-showcase --aspect both --voice
```

---

## Animation Style Showcase

Signature 2D and 3D motion aesthetics inspired by iconic YouTube explainer channels — built 100% in deterministic Three.js and Canvas code. Click any style to open its director spec:

<table width="100%">
  <tr>
    <td width="50%" valign="top">
      <a href="docs/index.html"><img src="docs/cards/desktop-stickman-studio.webp" width="100%" alt="Desktop Stickman Animation" /></a><br/>
      <a href="styles/desktop-stickman-studio/STYLE.md"><b>Desktop Stickman Animation</b></a> (<code>desktop-stickman-studio</code>)<br/>
      <sub>A stick figure steals the marquee tool and turns the tables on a very pushy cursor.</sub><br/>
      <sub>Inspired by <a href="https://www.youtube.com/@alanbecker">@alanbecker</a> (30M)</sub>
    </td>
    <td width="50%" valign="top">
      <a href="docs/index.html"><img src="docs/cards/kurzgesagt-cosmos.webp" width="100%" alt="Flat Vector Science Cosmos" /></a><br/>
      <a href="styles/kurzgesagt-cosmos/STYLE.md"><b>Flat Vector Science Cosmos</b></a> (<code>kurzgesagt-cosmos</code>)<br/>
      <sub>A seaside expedition follows a beam of white light through a crystal and into a sky full of color.</sub><br/>
      <sub>Inspired by <a href="https://www.youtube.com/@kurzgesagt">@kurzgesagt</a> (25.9M)</sub>
    </td>
  </tr>
  <tr>
    <td width="50%" valign="top">
      <a href="docs/index.html"><img src="docs/cards/teded-editorial-cutout.webp" width="100%" alt="Storybook Paper-Cut Animation" /></a><br/>
      <a href="styles/teded-editorial-cutout/STYLE.md"><b>Storybook Paper-Cut Animation</b></a> (<code>teded-editorial-cutout</code>)<br/>
      <sub>A breeze turns a dandelion's white filaments into a tiny traveler's parachute.</sub><br/>
      <sub>Inspired by <a href="https://www.youtube.com/@TEDEd">@TEDEd</a> (21M)</sub>
    </td>
    <td width="50%" valign="top">
      <a href="docs/index.html"><img src="docs/cards/vox-halftone.webp" width="100%" alt="Editorial Halftone &amp; Relief Map" /></a><br/>
      <a href="styles/vox-halftone/STYLE.md"><b>Editorial Halftone &amp; Relief Map</b></a> (<code>vox-halftone</code>)<br/>
      <sub>Trace Vancouver’s shoreline from orbit, then see how a slender tower meets the street.</sub><br/>
      <sub>Inspired by <a href="https://www.youtube.com/@Vox">@Vox</a> (12.7M)</sub>
    </td>
  </tr>
  <tr>
    <td width="50%" valign="top">
      <a href="docs/index.html"><img src="docs/cards/llm-transformer-3d.webp" width="100%" alt="3D Neural &amp; Math Matrix" /></a><br/>
      <a href="styles/llm-transformer-3d/STYLE.md"><b>3D Neural &amp; Math Matrix</b></a> (<code>llm-transformer-3d</code>)<br/>
      <sub>Follow four tokens through a stack of matrices to see how context shapes the next word.</sub><br/>
      <sub>Inspired by <a href="https://www.youtube.com/@3blue1brown">@3blue1brown</a> (8.83M)</sub>
    </td>
    <td width="50%" valign="top">
      <a href="docs/index.html"><img src="docs/cards/geopolitics-chokepoint.webp" width="100%" alt="3D Geopolitical Map &amp; Globe" /></a><br/>
      <a href="styles/geopolitics-chokepoint/STYLE.md"><b>3D Geopolitical Map &amp; Globe</b></a> (<code>geopolitics-chokepoint</code>)<br/>
      <sub>Dive from a paper globe to tanker level, measure a strait and follow the oil east.</sub><br/>
      <sub>Inspired by <a href="https://www.youtube.com/@johnnyharris">@johnnyharris</a> (6.4M)</sub>
    </td>
  </tr>
  <tr>
    <td width="50%" valign="top">
      <a href="docs/index.html"><img src="docs/cards/lemmino-noir-dossier.webp" width="100%" alt="Dark Minimalist Mystery Dossier" /></a><br/>
      <a href="styles/lemmino-noir-dossier/STYLE.md"><b>Dark Minimalist Mystery Dossier</b></a> (<code>lemmino-noir-dossier</code>)<br/>
      <sub>An ink portrait leads to a single red landing and two witnesses, seventy-five minutes apart.</sub><br/>
      <sub>Inspired by <a href="https://www.youtube.com/@LEMMiNO">@LEMMiNO</a> (5.8M)</sub>
    </td>
    <td width="50%" valign="top">
      <a href="docs/index.html"><img src="docs/cards/fern-3d-crime-room.webp" width="100%" alt="3D Isometric Crime Scene" /></a><br/>
      <a href="styles/fern-3d-crime-room/STYLE.md"><b>3D Isometric Crime Scene</b></a> (<code>fern-3d-crime-room</code>)<br/>
      <sub>A steel door swings open. Follow a seven-second walk through the vault, then read the route on the floor plan.</sub><br/>
      <sub>Inspired by <a href="https://www.youtube.com/@fern-tv">@fern-tv</a> (5.77M)</sub>
    </td>
  </tr>
  <tr>
    <td width="50%" valign="top">
      <a href="docs/index.html"><img src="docs/cards/machine-cutaway-3d.webp" width="100%" alt="3D Engineering Cutaway" /></a><br/>
      <a href="styles/machine-cutaway-3d/STYLE.md"><b>3D Engineering Cutaway</b></a> (<code>machine-cutaway-3d</code>)<br/>
      <sub>Follow a moving part from the whole machine into a working cross section and back.</sub><br/>
      <sub>Inspired by <a href="https://www.youtube.com/@JaredOwen">@JaredOwen</a> (4.45M)</sub>
    </td>
    <td width="50%" valign="top">
      <a href="docs/index.html"><img src="docs/cards/3d-globe-network.webp" width="100%" alt="3D Subsea &amp; Orbital Network" /></a><br/>
      <a href="styles/3d-globe-network/STYLE.md"><b>3D Subsea &amp; Orbital Network</b></a> (<code>3d-globe-network</code>)<br/>
      <sub>Trace a signal across the Atlantic, inside an armored fiber cable and through low Earth orbit.</sub><br/>
      <sub>Inspired by <a href="https://www.youtube.com/@neoexplains">@neoexplains</a> (3.05M)</sub>
    </td>
  </tr>
  <tr>
    <td width="50%" valign="top">
      <a href="docs/index.html"><img src="docs/cards/branch-hardware-3d.webp" width="100%" alt="3D Microchip &amp; Silicon Cutaway" /></a><br/>
      <a href="styles/branch-hardware-3d/STYLE.md"><b>3D Microchip &amp; Silicon Cutaway</b></a> (<code>branch-hardware-3d</code>)<br/>
      <sub>Follow a processor from its voltage regulators down to a single conducting channel.</sub><br/>
      <sub>Inspired by <a href="https://www.youtube.com/@BranchEducation">@BranchEducation</a> (2.78M)</sub>
    </td>
    <td width="50%" valign="top">
      <a href="docs/index.html"><img src="docs/cards/wealth-scale-skyscraper.webp" width="100%" alt="3D City-Scale Size Comparison" /></a><br/>
      <a href="styles/wealth-scale-skyscraper/STYLE.md"><b>3D City-Scale Size Comparison</b></a> (<code>wealth-scale-skyscraper</code>)<br/>
      <sub>Stand beside a million-dollar cube, then watch a thousand of them rise above the city.</sub><br/>
      <sub>Inspired by <a href="https://www.youtube.com/@MetaBallStudios">@MetaBallStudios</a> (1.98M)</sub>
    </td>
  </tr>
</table>


---

<!-- project-sponsor:start -->
<a id="project-sponsor"></a>

#### Sponsors (Upstream) · [Support this project ↗](https://telegram.me/CrazyKaomei)

<table>
<tr>
<td width="140" align="center" valign="middle"><a id="sponsor-renoise"></a><a href="https://renoise.ai/?utm_medium=github&amp;utm_source=explainer-video-chen-202612"><img src="docs/readme/sponsors/renoise.png" alt="Renoise" width="64"><br><strong>Renoise</strong></a></td>
<td><p>Realistic footage, AI presenters or product ads? Drop in a reference or idea: top AI video models, one subscription, consistent characters.</p><p>Cutting Room auto-edits captions and sound in minutes on Web, mobile, or Claude Code / Codex via MCP — with 1080p video from $0.033/s.</p><p>🔥 <strong>Advanced annual 79% off for a limited time — under $1.40/day, unlimited popular models for new members.</strong> <a href="https://renoise.ai/?utm_medium=github&amp;utm_source=explainer-video-chen-202612">Unlock Unlimited + 79% Off&nbsp;→</a></p></td>
</tr>
<tr>
<td width="140" align="center" valign="middle"><a id="sponsor-openspeaker"></a><a href="https://openspeaker.ai/?r=403259&amp;s=explainer"><img src="docs/readme/sponsors/openspeaker.png" alt="OpenSpeaker" width="64"><br><strong>OpenSpeaker</strong></a></td>
<td><p>OpenSpeaker is an affordable multi-provider AI voiceover &amp; audio API built for creators and AI agents — access ElevenLabs, MiniMax, Fish Audio, Vbee, and Edge voices through one unified API or MCP server (Claude Code / Codex / Cursor), with built-in SRT transcript alignment.</p><p>Pay as you go with no monthly subscription required — <strong>starting at $5 for 1,000,000 credits</strong>. <a href="https://openspeaker.ai/?r=403259&amp;s=explainer">Get Started with OpenSpeaker&nbsp;→</a></p></td>
</tr>
</table>

<!-- project-sponsor:end -->

---

<a id="styles"></a>

## Complete Style Catalogue — 132 Templates Across 8 Collections

Every template natively reframes for **`16:9`** (`1920×1080`) and **`9:16`** (`1080×1920`). Click any collection below to expand all styles, descriptions, and links to each `STYLE.md`:

<a id="01-product-launch"></a>
<details>
<summary><b>01 · Product &amp; Launches</b> &nbsp;<code>10 styles</code> &nbsp;<sub>3D MacBook · Spatial Glass · Commit Skyline</sub></summary>

<br/>

<p align="center">
  <a href="docs/index.html#01-product-launch">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="docs/readme/stations/01-product-launch-en-dark.webp" />
    <source media="(prefers-color-scheme: light)" srcset="docs/readme/stations/01-product-launch-en-light.webp" />
    <img src="docs/readme/stations/01-product-launch-en-light.webp" width="100%" alt="01 · Product & Launches" />
  </picture>
  </a>
</p>

<table width="100%">
  <tr>
    <td width="50%" valign="top">
      <a href="docs/index.html"><img src="docs/cards/macbook-3d-showcase.webp" width="100%" alt="Titanium Laptop Reveal" /></a><br/>
      <a href="styles/macbook-3d-showcase/STYLE.md"><b>Titanium Laptop Reveal</b></a> (<code>macbook-3d-showcase</code>)<br/>
      <sub>A hinged notebook opens on a porcelain turntable. Its live blue display carries the camera into a personalized repository launch.</sub>
    </td>
    <td width="50%" valign="top">
      <a href="docs/index.html"><img src="docs/cards/saas-spatial-tour.webp" width="100%" alt="Spatial Glass Walkthrough" /></a><br/>
      <a href="styles/saas-spatial-tour/STYLE.md"><b>Spatial Glass Walkthrough</b></a> (<code>saas-spatial-tour</code>)<br/>
      <sub>Perspective-tilted frosted workspace with animated cursor choreography, Command-K modal, and live metrics.</sub>
    </td>
  </tr>
  <tr>
    <td width="50%" valign="top">
      <a href="docs/index.html"><img src="docs/cards/iphone-spatial-reel.webp" width="100%" alt="Mobile Studio Reel" /></a><br/>
      <a href="styles/iphone-spatial-reel/STYLE.md"><b>Mobile Studio Reel</b></a> (<code>iphone-spatial-reel</code>)<br/>
      <sub>Warm cyclorama 3D smartphone showcase with live Dynamic Island waveforms and swipeable cards.</sub>
    </td>
    <td width="50%" valign="top">
      <a href="docs/index.html"><img src="docs/cards/spatial-command-k.webp" width="100%" alt="Command-K Spotlight" /></a><br/>
      <a href="styles/spatial-command-k/STYLE.md"><b>Command-K Spotlight</b></a> (<code>spatial-command-k</code>)<br/>
      <sub>Aurora mesh-gradient shader behind a frosted spotlight bar, keystroke search, and edge deployment pulse.</sub>
    </td>
  </tr>
  <tr>
    <td width="50%" valign="top">
      <a href="docs/index.html"><img src="docs/cards/github-3d-skyline.webp" width="100%" alt="Commit Skyline" /></a><br/>
      <a href="styles/github-3d-skyline/STYLE.md"><b>Commit Skyline</b></a> (<code>github-3d-skyline</code>)<br/>
      <sub>Isometric 3D city of emerald contribution towers with low-altitude camera fly-through and release milestones.</sub>
    </td>
    <td width="50%" valign="top">
      <a href="docs/index.html"><img src="docs/cards/bento-keynote.webp" width="100%" alt="Keynote Bento Grid" /></a><br/>
      <a href="styles/bento-keynote/STYLE.md"><b>Keynote Bento Grid</b></a> (<code>bento-keynote</code>)<br/>
      <sub>Daylight architectural Bento layout with macro camera dives into custom silicon and performance tiles.</sub>
    </td>
  </tr>
  <tr>
    <td width="50%" valign="top">
      <a href="docs/index.html"><img src="docs/cards/product-hunt-teaser.webp" width="100%" alt="Launch Day Reel" /></a><br/>
      <a href="styles/product-hunt-teaser/STYLE.md"><b>Launch Day Reel</b></a> (<code>product-hunt-teaser</code>)<br/>
      <sub>Before-and-after workflow contrast, 3D product card flip, maker quotes, and launch-day milestone lockup.</sub>
    </td>
    <td width="50%" valign="top">
      <a href="docs/index.html"><img src="docs/cards/before-after-ux-slider.webp" width="100%" alt="Before &amp; After Split Wipe" /></a><br/>
      <a href="styles/before-after-ux-slider/STYLE.md"><b>Before &amp; After Split Wipe</b></a> (<code>before-after-ux-slider</code>)<br/>
      <sub>One checkout stays in register as a laser handle strips away competing controls.</sub>
    </td>
  </tr>
  <tr>
    <td width="50%" valign="top">
      <a href="docs/index.html"><img src="docs/cards/pricing-tier-magnet.webp" width="100%" alt="SaaS Pricing &amp; Pro-Tier Spotlight" /></a><br/>
      <a href="styles/pricing-tier-magnet/STYLE.md"><b>SaaS Pricing &amp; Pro-Tier Spotlight</b></a> (<code>pricing-tier-magnet</code>)<br/>
      <sub>Three glass plans orbit a billing switch before the Pro cohort resolves into monthly revenue.</sub>
    </td>
    <td width="50%" valign="top">
      <a href="docs/index.html"><img src="docs/cards/founder-mrr-milestone.webp" width="100%" alt="Founder Revenue Milestone" /></a><br/>
      <a href="styles/founder-mrr-milestone/STYLE.md"><b>Founder Revenue Milestone</b></a> (<code>founder-mrr-milestone</code>)<br/>
      <sub>Follow the first subscription through a sapphire ledger to a five-figure monthly run rate.</sub>
    </td>
  </tr>
</table>

</details>

<a id="02-viral-shorts"></a>
<details>
<summary><b>02 · Viral Shorts &amp; Hooks</b> &nbsp;<code>11 styles</code> &nbsp;<sub>@TheInfographicsShow · @CasuallyExplained · @theangryexplainer</sub></summary>

<br/>

<p align="center">
  <a href="docs/index.html#02-viral-shorts">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="docs/readme/stations/02-viral-shorts-en-dark.webp" />
    <source media="(prefers-color-scheme: light)" srcset="docs/readme/stations/02-viral-shorts-en-light.webp" />
    <img src="docs/readme/stations/02-viral-shorts-en-light.webp" width="100%" alt="02 · Viral Shorts & Hooks" />
  </picture>
  </a>
</p>

<table width="100%">
  <tr>
    <td width="50%" valign="top">
      <a href="docs/index.html"><img src="docs/cards/kinetic-stomp-drums.webp" width="100%" alt="Percussion Type Stomp" /></a><br/>
      <a href="styles/kinetic-stomp-drums/STYLE.md"><b>Percussion Type Stomp</b></a> (<code>kinetic-stomp-drums</code>)<br/>
      <sub>Full-bleed color inversions and beat-synced typographic slams built for fast-paced teasers.</sub>
    </td>
    <td width="50%" valign="top">
      <a href="docs/index.html"><img src="docs/cards/social-thread-viral.webp" width="100%" alt="Thread &amp; Chat Breakdown" /></a><br/>
      <a href="styles/social-thread-viral/STYLE.md"><b>Thread &amp; Chat Breakdown</b></a> (<code>social-thread-viral</code>)<br/>
      <sub>3D-angled social post thread paired with team chat excerpts and optical highlight zoom.</sub>
    </td>
  </tr>
  <tr>
    <td width="50%" valign="top">
      <a href="docs/index.html"><img src="docs/cards/year-wrapped-recap.webp" width="100%" alt="Annual Wrapped Reel" /></a><br/>
      <a href="styles/year-wrapped-recap/STYLE.md"><b>Annual Wrapped Reel</b></a> (<code>year-wrapped-recap</code>)<br/>
      <sub>Kinetic geometric ribbons, rolling milestone odometers, ranked highlights, and summary persona card.</sub>
    </td>
    <td width="50%" valign="top">
      <a href="docs/index.html"><img src="docs/cards/satire-punch-explainer.webp" width="100%" alt="Satire Punch Explainer" /></a><br/>
      <a href="styles/satire-punch-explainer/STYLE.md"><b>Satire Punch Explainer</b></a> (<code>satire-punch-explainer</code>)<br/>
      <sub>A smug stick figure makes one tiny change. Hand-lettered punchlines and a row of toppling dominoes do the rest.</sub><br/>
      <sub>Inspired by <a href="https://www.youtube.com/@theangryexplainer">@theangryexplainer</a> (350K)</sub>
    </td>
  </tr>
  <tr>
    <td width="50%" valign="top">
      <a href="docs/index.html"><img src="docs/cards/quiz-countdown-hook.webp" width="100%" alt="5-Second Brain-Teaser Quiz Reel" /></a><br/>
      <a href="styles/quiz-countdown-hook/STYLE.md"><b>5-Second Brain-Teaser Quiz Reel</b></a> (<code>quiz-countdown-hook</code>)<br/>
      <sub>Three folds, one hole, and five seconds to call the result.</sub>
    </td>
    <td width="50%" valign="top">
      <a href="docs/index.html"><img src="docs/cards/receipt-expose-scroll.webp" width="100%" alt="Itemized Cost Receipt Unroll" /></a><br/>
      <a href="styles/receipt-expose-scroll/STYLE.md"><b>Itemized Cost Receipt Unroll</b></a> (<code>receipt-expose-scroll</code>)<br/>
      <sub>An adding machine follows a cabin quote all the way to checkout.</sub>
    </td>
  </tr>
  <tr>
    <td width="50%" valign="top">
      <a href="docs/index.html"><img src="docs/cards/day30-challenge-tracker.webp" width="100%" alt="30-Day Experiment Scoreboard" /></a><br/>
      <a href="styles/day30-challenge-tracker/STYLE.md"><b>30-Day Experiment Scoreboard</b></a> (<code>day30-challenge-tracker</code>)<br/>
      <sub>A printmaker's order log stamps every sale and every quiet day.</sub>
    </td>
    <td width="50%" valign="top">
      <a href="docs/index.html"><img src="docs/cards/quote-highlighter-reel.webp" width="100%" alt="Editorial Book Quote Highlighter" /></a><br/>
      <a href="styles/quote-highlighter-reel/STYLE.md"><b>Editorial Book Quote Highlighter</b></a> (<code>quote-highlighter-reel</code>)<br/>
      <sub>An open clothbound book becomes a two-color pull quote you can pass on.</sub>
    </td>
  </tr>
  <tr>
    <td width="50%" valign="top">
      <a href="docs/index.html"><img src="docs/cards/viral-retention-hook.webp" width="100%" alt="3-Second Pattern-Interrupt Hook" /></a><br/>
      <a href="styles/viral-retention-hook/STYLE.md"><b>3-Second Pattern-Interrupt Hook</b></a> (<code>viral-retention-hook</code>)<br/>
      <sub>A drop jumps back into the pipette, posing a question that holds the cut together.</sub>
    </td>
    <td width="50%" valign="top">
      <a href="docs/index.html"><img src="docs/cards/casually-minimal-doodle.webp" width="100%" alt="Deadpan Minimalist Stick Doodle" /></a><br/>
      <a href="styles/casually-minimal-doodle/STYLE.md"><b>Deadpan Minimalist Stick Doodle</b></a> (<code>casually-minimal-doodle</code>)<br/>
      <sub>A crooked marker line, an uncomfortably long stare and a chart that gives away the joke.</sub><br/>
      <sub>Inspired by <a href="https://www.youtube.com/@CasuallyExplained">@CasuallyExplained</a> (4.1M)</sub>
    </td>
  </tr>
  <tr>
    <td width="50%" valign="top">
      <a href="docs/index.html"><img src="docs/cards/infographics-flat-motion.webp" width="100%" alt="Bold Flat Motion Infographic" /></a><br/>
      <a href="styles/infographics-flat-motion/STYLE.md"><b>Bold Flat Motion Infographic</b></a> (<code>infographics-flat-motion</code>)<br/>
      <sub>A broker takes a four-dollar coupon from the bank steps to a crowded market and a classroom.</sub><br/>
      <sub>Inspired by <a href="https://www.youtube.com/@TheInfographicsShow">@TheInfographicsShow</a> (15.5M)</sub>
    </td>
    <td width="50%"></td>
  </tr>
</table>

</details>

<a id="03-ai-tech"></a>
<details>
<summary><b>03 · AI &amp; Dev Workflows</b> &nbsp;<code>18 styles</code> &nbsp;<sub>@3blue1brown · @BranchEducation · @ByteByteGo</sub></summary>

<br/>

<p align="center">
  <a href="docs/index.html#03-ai-tech">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="docs/readme/stations/03-ai-tech-en-dark.webp" />
    <source media="(prefers-color-scheme: light)" srcset="docs/readme/stations/03-ai-tech-en-light.webp" />
    <img src="docs/readme/stations/03-ai-tech-en-light.webp" width="100%" alt="03 · AI & Dev Workflows" />
  </picture>
  </a>
</p>

<table width="100%">
  <tr>
    <td width="50%" valign="top">
      <a href="docs/index.html"><img src="docs/cards/agent-swarm-orch.webp" width="100%" alt="Multi-Agent Topology" /></a><br/>
      <a href="styles/agent-swarm-orch/STYLE.md"><b>Multi-Agent Topology</b></a> (<code>agent-swarm-orch</code>)<br/>
      <sub>Central orchestrator fanning tasks across six live sandbox panes with self-healing QA feedback.</sub>
    </td>
    <td width="50%" valign="top">
      <a href="docs/index.html"><img src="docs/cards/cinema-code-diff.webp" width="100%" alt="Code Diff &amp; Flamegraph" /></a><br/>
      <a href="styles/cinema-code-diff/STYLE.md"><b>Code Diff &amp; Flamegraph</b></a> (<code>cinema-code-diff</code>)<br/>
      <sub>Clean dark-mode editor showing a live algorithmic refactor alongside a collapsing latency flamegraph.</sub>
    </td>
  </tr>
  <tr>
    <td width="50%" valign="top">
      <a href="docs/index.html"><img src="docs/cards/cli-terminal-launch.webp" width="100%" alt="Frosted CLI Walkthrough" /></a><br/>
      <a href="styles/cli-terminal-launch/STYLE.md"><b>Frosted CLI Walkthrough</b></a> (<code>cli-terminal-launch</code>)<br/>
      <sub>Translucent terminal over an aurora desktop running a one-line build alongside a live preview window.</sub>
    </td>
    <td width="50%" valign="top">
      <a href="docs/index.html"><img src="docs/cards/llm-transformer-3d.webp" width="100%" alt="3D Neural &amp; Math Matrix" /></a><br/>
      <a href="styles/llm-transformer-3d/STYLE.md"><b>3D Neural &amp; Math Matrix</b></a> (<code>llm-transformer-3d</code>)<br/>
      <sub>Follow four tokens through a stack of matrices to see how context shapes the next word.</sub><br/>
      <sub>Inspired by <a href="https://www.youtube.com/@3blue1brown">@3blue1brown</a> (8.83M)</sub>
    </td>
  </tr>
  <tr>
    <td width="50%" valign="top">
      <a href="docs/index.html"><img src="docs/cards/system-arch-iso.webp" width="100%" alt="Isometric Cloud Diagram" /></a><br/>
      <a href="styles/system-arch-iso/STYLE.md"><b>Isometric Cloud Diagram</b></a> (<code>system-arch-iso</code>)<br/>
      <sub>Follow a profile request through an isometric server pool, Redis and PostgreSQL on a white diagram board.</sub><br/>
      <sub>Inspired by <a href="https://www.youtube.com/@ByteByteGo">@ByteByteGo</a> (1.44M)</sub>
    </td>
    <td width="50%" valign="top">
      <a href="docs/index.html"><img src="docs/cards/algorithm-manim-canvas.webp" width="100%" alt="Animated Algorithm Visualizer" /></a><br/>
      <a href="styles/algorithm-manim-canvas/STYLE.md"><b>Animated Algorithm Visualizer</b></a> (<code>algorithm-manim-canvas</code>)<br/>
      <sub>Watch two search fronts cross a river of violet ink and trace the same shortest path.</sub><br/>
      <sub>Inspired by <a href="https://www.youtube.com/@Reducible">@Reducible</a> (338K)</sub>
    </td>
  </tr>
  <tr>
    <td width="50%" valign="top">
      <a href="docs/index.html"><img src="docs/cards/intuitive-3d-physics.webp" width="100%" alt="Intuitive 3D Physics" /></a><br/>
      <a href="styles/intuitive-3d-physics/STYLE.md"><b>Intuitive 3D Physics</b></a> (<code>intuitive-3d-physics</code>)<br/>
      <sub>Follow the red arrows around a gold circuit, then look inside the transistor to see what sets the electrons in motion.</sub><br/>
      <sub>Inspired by <a href="https://www.youtube.com/@EugeneKhutoryansky">@EugeneKhutoryansky</a> (1.04M)</sub>
    </td>
    <td width="50%" valign="top">
      <a href="docs/index.html"><img src="docs/cards/kinetic-data-poster.webp" width="100%" alt="Kinetic Data Poster" /></a><br/>
      <a href="styles/kinetic-data-poster/STYLE.md"><b>Kinetic Data Poster</b></a> (<code>kinetic-data-poster</code>)<br/>
      <sub>A red electric sedan races from a factory floor to a global delivery tally, one illustrated chart at a time.</sub><br/>
      <sub>Inspired by <a href="https://www.youtube.com/@visualcap">@visualcap</a> (95K)</sub>
    </td>
  </tr>
  <tr>
    <td width="50%" valign="top">
      <a href="docs/index.html"><img src="docs/cards/stat-chart-race.webp" width="100%" alt="Animated Bar Chart Race" /></a><br/>
      <a href="styles/stat-chart-race/STYLE.md"><b>Animated Bar Chart Race</b></a> (<code>stat-chart-race</code>)<br/>
      <sub>Follow ten colorful bars through a thousand years of changing ranks.</sub><br/>
      <sub>Inspired by <a href="https://www.youtube.com/@DataIsBeautifulOfficial">@DataIsBeautifulOfficial</a> (1.41M)</sub>
    </td>
    <td width="50%" valign="top">
      <a href="docs/index.html"><img src="docs/cards/ai-risk-creature-fable.webp" width="100%" alt="Illustrated Thought-Experiment Fable" /></a><br/>
      <a href="styles/ai-risk-creature-fable/STYLE.md"><b>Illustrated Thought-Experiment Fable</b></a> (<code>ai-risk-creature-fable</code>)<br/>
      <sub>A one-eyed guard earns a medal for locking up the rabbits it was meant to protect.</sub><br/>
      <sub>Inspired by <a href="https://www.youtube.com/@RationalAnimations">@RationalAnimations</a> (506K)</sub>
    </td>
  </tr>
  <tr>
    <td width="50%" valign="top">
      <a href="docs/index.html"><img src="docs/cards/ai-automation-pipeline.webp" width="100%" alt="Autonomous Content &amp; Lead Pipeline" /></a><br/>
      <a href="styles/ai-automation-pipeline/STYLE.md"><b>Autonomous Content &amp; Lead Pipeline</b></a> (<code>ai-automation-pipeline</code>)<br/>
      <sub>Slate marbles pass through three brass gates and a glass prism. A stream of gold takes over the flywheel.</sub>
    </td>
    <td width="50%" valign="top">
      <a href="docs/index.html"><img src="docs/cards/old-vs-new-workflow.webp" width="100%" alt="Manual vs. AI Split Comparison" /></a><br/>
      <a href="styles/old-vs-new-workflow/STYLE.md"><b>Manual vs. AI Split Comparison</b></a> (<code>old-vs-new-workflow</code>)<br/>
      <sub>Run one edit through a tangled timeline and a single command.</sub>
    </td>
  </tr>
  <tr>
    <td width="50%" valign="top">
      <a href="docs/index.html"><img src="docs/cards/prompt-to-profit-loop.webp" width="100%" alt="Multi-Channel Content Flywheel" /></a><br/>
      <a href="styles/prompt-to-profit-loop/STYLE.md"><b>Multi-Channel Content Flywheel</b></a> (<code>prompt-to-profit-loop</code>)<br/>
      <sub>Watch one research idea take five shapes and feed the next edition.</sub>
    </td>
    <td width="50%" valign="top">
      <a href="docs/index.html"><img src="docs/cards/side-hustle-scoreboard.webp" width="100%" alt="ROI Tier &amp; Ranking Scoreboard" /></a><br/>
      <a href="styles/side-hustle-scoreboard/STYLE.md"><b>ROI Tier &amp; Ranking Scoreboard</b></a> (<code>side-hustle-scoreboard</code>)<br/>
      <sub>Put five creator businesses on the same ninety-day score sheet.</sub>
    </td>
  </tr>
  <tr>
    <td width="50%" valign="top">
      <a href="docs/index.html"><img src="docs/cards/api-cost-showdown.webp" width="100%" alt="SaaS vs. Open-Source Cost Breakdown" /></a><br/>
      <a href="styles/api-cost-showdown/STYLE.md"><b>SaaS vs. Open-Source Cost Breakdown</b></a> (<code>api-cost-showdown</code>)<br/>
      <sub>Break a monthly software bill into four replaceable line items.</sub>
    </td>
    <td width="50%" valign="top">
      <a href="docs/index.html"><img src="docs/cards/local-vs-cloud-stack.webp" width="100%" alt="Cloud vs. Local AI Architecture" /></a><br/>
      <a href="styles/local-vs-cloud-stack/STYLE.md"><b>Cloud vs. Local AI Architecture</b></a> (<code>local-vs-cloud-stack</code>)<br/>
      <sub>Follow a single prompt from a throttled cloud gate into a shielded GPU.</sub>
    </td>
  </tr>
  <tr>
    <td width="50%" valign="top">
      <a href="docs/index.html"><img src="docs/cards/tool-stack-blueprint.webp" width="100%" alt="Solo Creator Tech Stack Layers" /></a><br/>
      <a href="styles/tool-stack-blueprint/STYLE.md"><b>Solo Creator Tech Stack Layers</b></a> (<code>tool-stack-blueprint</code>)<br/>
      <sub>Explode a one-person production line into four glass plates and follow one idea through it.</sub>
    </td>
    <td width="50%" valign="top">
      <a href="docs/index.html"><img src="docs/cards/branch-hardware-3d.webp" width="100%" alt="3D Microchip &amp; Silicon Cutaway" /></a><br/>
      <a href="styles/branch-hardware-3d/STYLE.md"><b>3D Microchip &amp; Silicon Cutaway</b></a> (<code>branch-hardware-3d</code>)<br/>
      <sub>Follow a processor from its voltage regulators down to a single conducting channel.</sub><br/>
      <sub>Inspired by <a href="https://www.youtube.com/@BranchEducation">@BranchEducation</a> (2.78M)</sub>
    </td>
  </tr>
</table>

</details>

<a id="04-documentary"></a>
<details>
<summary><b>04 · Investigations &amp; Crime</b> &nbsp;<code>14 styles</code> &nbsp;<sub>@Vox · @LEMMiNO · @fern-tv</sub></summary>

<br/>

<p align="center">
  <a href="docs/index.html#04-documentary">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="docs/readme/stations/04-documentary-en-dark.webp" />
    <source media="(prefers-color-scheme: light)" srcset="docs/readme/stations/04-documentary-en-light.webp" />
    <img src="docs/readme/stations/04-documentary-en-light.webp" width="100%" alt="04 · Investigations & Crime" />
  </picture>
  </a>
</p>

<table width="100%">
  <tr>
    <td width="50%" valign="top">
      <a href="docs/index.html"><img src="docs/cards/coldfusion-empire.webp" width="100%" alt="Dark Tech Empire Documentary" /></a><br/>
      <a href="styles/coldfusion-empire/STYLE.md"><b>Dark Tech Empire Documentary</b></a> (<code>coldfusion-empire</code>)<br/>
      <sub>Follow a graphics chip from a flight simulator to the racks of an AI data center.</sub><br/>
      <sub>Inspired by <a href="https://www.youtube.com/@ColdFusion">@ColdFusion</a> (4.9M)</sub>
    </td>
    <td width="50%" valign="top">
      <a href="docs/index.html"><img src="docs/cards/vox-halftone.webp" width="100%" alt="Editorial Halftone &amp; Relief Map" /></a><br/>
      <a href="styles/vox-halftone/STYLE.md"><b>Editorial Halftone &amp; Relief Map</b></a> (<code>vox-halftone</code>)<br/>
      <sub>Trace Vancouver’s shoreline from orbit, then see how a slender tower meets the street.</sub><br/>
      <sub>Inspired by <a href="https://www.youtube.com/@Vox">@Vox</a> (12.7M)</sub>
    </td>
  </tr>
  <tr>
    <td width="50%" valign="top">
      <a href="docs/index.html"><img src="docs/cards/magnates-corkboard.webp" width="100%" alt="Investigative Evidence Board" /></a><br/>
      <a href="styles/magnates-corkboard/STYLE.md"><b>Investigative Evidence Board</b></a> (<code>magnates-corkboard</code>)<br/>
      <sub>Follow a crimson thread from a shared mailbox to a midnight wire under a moving tungsten lamp.</sub><br/>
      <sub>Inspired by <a href="https://www.youtube.com/@MagnatesMedia">@MagnatesMedia</a> (1.86M)</sub>
    </td>
    <td width="50%" valign="top">
      <a href="docs/index.html"><img src="docs/cards/split-timeline-heist.webp" width="100%" alt="Split Timeline Heist" /></a><br/>
      <a href="styles/split-timeline-heist/STYLE.md"><b>Split Timeline Heist</b></a> (<code>split-timeline-heist</code>)<br/>
      <sub>One clock follows a figure at a window and a car on the street until their paths meet.</sub><br/>
      <sub>Inspired by <a href="https://www.youtube.com/@primalspace">@primalspace</a> (1.95M)</sub>
    </td>
  </tr>
  <tr>
    <td width="50%" valign="top">
      <a href="docs/index.html"><img src="docs/cards/sunnyv2-rise-fall.webp" width="100%" alt="Creator Rise &amp; Fall Documentary" /></a><br/>
      <a href="styles/sunnyv2-rise-fall/STYLE.md"><b>Creator Rise &amp; Fall Documentary</b></a> (<code>sunnyv2-rise-fall</code>)<br/>
      <sub>A skater spends four years building an audience. In three minutes, 4.2 million subscribers leave.</sub><br/>
      <sub>Inspired by <a href="https://www.youtube.com/@SunnyV2">@SunnyV2</a> (4.4M)</sub>
    </td>
    <td width="50%" valign="top">
      <a href="docs/index.html"><img src="docs/cards/aviation-blackbox-radar.webp" width="100%" alt="Flight Radar &amp; Black-Box Timeline" /></a><br/>
      <a href="styles/aviation-blackbox-radar/STYLE.md"><b>Flight Radar &amp; Black-Box Timeline</b></a> (<code>aviation-blackbox-radar</code>)<br/>
      <sub>Radar loses Flight 721. The recorders capture another 36 seconds.</sub><br/>
      <sub>Inspired by <a href="https://www.youtube.com/@MiniAirCrashInvestigation">@MiniAirCrashInvestigation</a> (238K)</sub>
    </td>
  </tr>
  <tr>
    <td width="50%" valign="top">
      <a href="docs/index.html"><img src="docs/cards/fern-3d-crime-room.webp" width="100%" alt="3D Isometric Crime Scene" /></a><br/>
      <a href="styles/fern-3d-crime-room/STYLE.md"><b>3D Isometric Crime Scene</b></a> (<code>fern-3d-crime-room</code>)<br/>
      <sub>A steel door swings open. Follow a seven-second walk through the vault, then read the route on the floor plan.</sub><br/>
      <sub>Inspired by <a href="https://www.youtube.com/@fern-tv">@fern-tv</a> (5.77M)</sub>
    </td>
    <td width="50%" valign="top">
      <a href="docs/index.html"><img src="docs/cards/ponzi-pyramid-collapse.webp" width="100%" alt="3D Ponzi Liquidity Collapse" /></a><br/>
      <a href="styles/ponzi-pyramid-collapse/STYLE.md"><b>3D Ponzi Liquidity Collapse</b></a> (<code>ponzi-pyramid-collapse</code>)<br/>
      <sub>Trace a $100 deposit up a glass pyramid and watch the base split when the money stops.</sub><br/>
      <sub>Inspired by <a href="https://www.youtube.com/@Explains101">@Explains101</a> (354K)</sub>
    </td>
  </tr>
  <tr>
    <td width="50%" valign="top">
      <a href="docs/index.html"><img src="docs/cards/dayone-docu-essay.webp" width="100%" alt="Monochrome Ink &amp; Crimson Essay" /></a><br/>
      <a href="styles/dayone-docu-essay/STYLE.md"><b>Monochrome Ink &amp; Crimson Essay</b></a> (<code>dayone-docu-essay</code>)<br/>
      <sub>A shadow offers one more minute. A bedside clock keeps the receipt.</sub><br/>
      <sub>Inspired by <a href="https://www.youtube.com/@dayonefilmsofficial">@dayonefilmsofficial</a> (200K)</sub>
    </td>
    <td width="50%" valign="top">
      <a href="docs/index.html"><img src="docs/cards/aviation-design-chronicle.webp" width="100%" alt="Cinematic 3D Aviation Cutaway" /></a><br/>
      <a href="styles/aviation-design-chronicle/STYLE.md"><b>Cinematic 3D Aviation Cutaway</b></a> (<code>aviation-design-chronicle</code>)<br/>
      <sub>Orbit a polar airliner, peel back its silver skin and trace the route that shaped its wings.</sub><br/>
      <sub>Inspired by <a href="https://www.youtube.com/@MustardChannel">@MustardChannel</a> (2.4M)</sub>
    </td>
  </tr>
  <tr>
    <td width="50%" valign="top">
      <a href="docs/index.html"><img src="docs/cards/kento-bento-blueprint.webp" width="100%" alt="Paper-Cut Heist Blueprint" /></a><br/>
      <a href="styles/kento-bento-blueprint/STYLE.md"><b>Paper-Cut Heist Blueprint</b></a> (<code>kento-bento-blueprint</code>)<br/>
      <sub>A broken cord, three suspects and two photographs trace a missing theatre mask.</sub><br/>
      <sub>Inspired by <a href="https://www.youtube.com/@KentoBento">@KentoBento</a> (1.3M)</sub>
    </td>
    <td width="50%" valign="top">
      <a href="docs/index.html"><img src="docs/cards/lemmino-noir-dossier.webp" width="100%" alt="Dark Minimalist Mystery Dossier" /></a><br/>
      <a href="styles/lemmino-noir-dossier/STYLE.md"><b>Dark Minimalist Mystery Dossier</b></a> (<code>lemmino-noir-dossier</code>)<br/>
      <sub>An ink portrait leads to a single red landing and two witnesses, seventy-five minutes apart.</sub><br/>
      <sub>Inspired by <a href="https://www.youtube.com/@LEMMiNO">@LEMMiNO</a> (5.8M)</sub>
    </td>
  </tr>
  <tr>
    <td width="50%" valign="top">
      <a href="docs/index.html"><img src="docs/cards/epichistory-3d-campaign.webp" width="100%" alt="Atmospheric 3D Historical Campaign" /></a><br/>
      <a href="styles/epichistory-3d-campaign/STYLE.md"><b>Atmospheric 3D Historical Campaign</b></a> (<code>epichistory-3d-campaign</code>)<br/>
      <sub>A commander signals through a break in the storm. A painted chart follows his fleet through the narrows.</sub><br/>
      <sub>Inspired by <a href="https://www.youtube.com/@EpichistoryTv">@EpichistoryTv</a></sub>
    </td>
    <td width="50%" valign="top">
      <a href="docs/index.html"><img src="docs/cards/macmave-3d-mystery.webp" width="100%" alt="Noir 3D Night Mystery Scene" /></a><br/>
      <a href="styles/macmave-3d-mystery/STYLE.md"><b>Noir 3D Night Mystery Scene</b></a> (<code>macmave-3d-mystery</code>)<br/>
      <sub>A search helicopter banks over a mountain lake. A second light holds still above the water.</sub><br/>
      <sub>Inspired by <a href="https://www.youtube.com/@MacMaveStudios">@MacMaveStudios</a> (173K)</sub>
    </td>
  </tr>
</table>

</details>

<a id="05-finance-maps"></a>
<details>
<summary><b>05 · Business &amp; Global Maps</b> &nbsp;<code>31 styles</code> &nbsp;<sub>@OverSimplified · @RealLifeLore · @johnnyharris</sub></summary>

<br/>

<p align="center">
  <a href="docs/index.html#05-finance-maps">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="docs/readme/stations/05-finance-maps-en-dark.webp" />
    <source media="(prefers-color-scheme: light)" srcset="docs/readme/stations/05-finance-maps-en-light.webp" />
    <img src="docs/readme/stations/05-finance-maps-en-light.webp" width="100%" alt="05 · Business & Global Maps" />
  </picture>
  </a>
</p>

<table width="100%">
  <tr>
    <td width="50%" valign="top">
      <a href="docs/index.html"><img src="docs/cards/3d-globe-network.webp" width="100%" alt="3D Subsea &amp; Orbital Network" /></a><br/>
      <a href="styles/3d-globe-network/STYLE.md"><b>3D Subsea &amp; Orbital Network</b></a> (<code>3d-globe-network</code>)<br/>
      <sub>Trace a signal across the Atlantic, inside an armored fiber cable and through low Earth orbit.</sub><br/>
      <sub>Inspired by <a href="https://www.youtube.com/@neoexplains">@neoexplains</a> (3.05M)</sub>
    </td>
    <td width="50%" valign="top">
      <a href="docs/index.html"><img src="docs/cards/geopolitics-chokepoint.webp" width="100%" alt="3D Geopolitical Map &amp; Globe" /></a><br/>
      <a href="styles/geopolitics-chokepoint/STYLE.md"><b>3D Geopolitical Map &amp; Globe</b></a> (<code>geopolitics-chokepoint</code>)<br/>
      <sub>Dive from a paper globe to tanker level, measure a strait and follow the oil east.</sub><br/>
      <sub>Inspired by <a href="https://www.youtube.com/@johnnyharris">@johnnyharris</a> (6.4M)</sub>
    </td>
  </tr>
  <tr>
    <td width="50%" valign="top">
      <a href="docs/index.html"><img src="docs/cards/wealth-compounding.webp" width="100%" alt="Editorial Finance &amp; Compounding" /></a><br/>
      <a href="styles/wealth-compounding/STYLE.md"><b>Editorial Finance &amp; Compounding</b></a> (<code>wealth-compounding</code>)<br/>
      <sub>A torn banknote opens onto a working brass vault. Follow one deposit from a split paycheck to four decades of growth.</sub><br/>
      <sub>Inspired by <a href="https://www.youtube.com/@HowMoneyWorks">@HowMoneyWorks</a> (1.77M)</sub>
    </td>
    <td width="50%" valign="top">
      <a href="docs/index.html"><img src="docs/cards/macro-cycle-clock.webp" width="100%" alt="Macroeconomic Gear Train" /></a><br/>
      <a href="styles/macro-cycle-clock/STYLE.md"><b>Macroeconomic Gear Train</b></a> (<code>macro-cycle-clock</code>)<br/>
      <sub>A brass gear train shows how a rate change travels through credit, spending, inflation and asset prices.</sub><br/>
      <sub>Inspired by <a href="https://www.youtube.com/@principlesbyraydalio">@principlesbyraydalio</a> (3.21M)</sub>
    </td>
  </tr>
  <tr>
    <td width="50%" valign="top">
      <a href="docs/index.html"><img src="docs/cards/rich-vs-broke-cashflow.webp" width="100%" alt="Dual-Path Cashflow Diagram" /></a><br/>
      <a href="styles/rich-vs-broke-cashflow/STYLE.md"><b>Dual-Path Cashflow Diagram</b></a> (<code>rich-vs-broke-cashflow</code>)<br/>
      <sub>One paycheck splits between car payments and shares that can pay dividends.</sub><br/>
      <sub>Inspired by <a href="https://www.youtube.com/@escaping.ordinary">@escaping.ordinary</a> (1.76M)</sub>
    </td>
    <td width="50%" valign="top">
      <a href="docs/index.html"><img src="docs/cards/inflation-basket-shrink.webp" width="100%" alt="Purchasing Power &amp; Shrinkflation" /></a><br/>
      <a href="styles/inflation-basket-shrink/STYLE.md"><b>Purchasing Power &amp; Shrinkflation</b></a> (<code>inflation-basket-shrink</code>)<br/>
      <sub>Follow $100 through a grocery aisle, weigh a lighter pack and compare cash with a hypothetical CPI hedge.</sub><br/>
      <sub>Inspired by <a href="https://www.youtube.com/@EconomicsExplained">@EconomicsExplained</a> (2.9M)</sub>
    </td>
  </tr>
  <tr>
    <td width="50%" valign="top">
      <a href="docs/index.html"><img src="docs/cards/spotlight-map-flyover.webp" width="100%" alt="Dark Topographic Spotlight Map" /></a><br/>
      <a href="styles/spotlight-map-flyover/STYLE.md"><b>Dark Topographic Spotlight Map</b></a> (<code>spotlight-map-flyover</code>)<br/>
      <sub>A spotlight follows one gold container from a ship in Honolulu to a barge bound for Hilo.</sub><br/>
      <sub>Inspired by <a href="https://www.youtube.com/@Wendoverproductions">@Wendoverproductions</a> (4.92M)</sub>
    </td>
    <td width="50%" valign="top">
      <a href="docs/index.html"><img src="docs/cards/empire-territory-timelapse.webp" width="100%" alt="Market Conquest Map Timelapse" /></a><br/>
      <a href="styles/empire-territory-timelapse/STYLE.md"><b>Market Conquest Map Timelapse</b></a> (<code>empire-territory-timelapse</code>)<br/>
      <sub>Follow a fictional parcel carrier from one Portland depot to six rail hubs and 74% of U.S. parcel volume.</sub><br/>
      <sub>Inspired by <a href="https://www.youtube.com/@RealLifeLore">@RealLifeLore</a> (7.93M)</sub>
    </td>
  </tr>
  <tr>
    <td width="50%" valign="top">
      <a href="docs/index.html"><img src="docs/cards/battle-map-tactics.webp" width="100%" alt="Tactical Battle Maps" /></a><br/>
      <a href="styles/battle-map-tactics/STYLE.md"><b>Tactical Battle Maps</b></a> (<code>battle-map-tactics</code>)<br/>
      <sub>Rank by rank, an army disappears inside a closing crescent on a sculpted parchment map.</sub><br/>
      <sub>Inspired by <a href="https://www.youtube.com/@KingsandGenerals">@KingsandGenerals</a> (3.4M)</sub>
    </td>
    <td width="50%" valign="top">
      <a href="docs/index.html"><img src="docs/cards/billion-dark-cinema.webp" width="100%" alt="Dark Minimalist Wealth Essay" /></a><br/>
      <a href="styles/billion-dark-cinema/STYLE.md"><b>Dark Minimalist Wealth Essay</b></a> (<code>billion-dark-cinema</code>)<br/>
      <sub>A gold pawn advances, sand falls and a staircase climbs out of black marble.</sub><br/>
      <sub>Inspired by <a href="https://www.youtube.com/@billioninspire">@billioninspire</a> (150K)</sub>
    </td>
  </tr>
  <tr>
    <td width="50%" valign="top">
      <a href="docs/index.html"><img src="docs/cards/metro-line-growth.webp" width="100%" alt="Metro Line Growth" /></a><br/>
      <a href="styles/metro-line-growth/STYLE.md"><b>Metro Line Growth</b></a> (<code>metro-line-growth</code>)<br/>
      <sub>Follow a waterfront railway across the river and out to the suburbs, one station at a time.</sub><br/>
      <sub>Inspired by <a href="https://www.youtube.com/@MetroLiner">@MetroLiner</a> (69K)</sub>
    </td>
    <td width="50%" valign="top">
      <a href="docs/index.html"><img src="docs/cards/ops-room-track.webp" width="100%" alt="Tactical Radar &amp; Naval Unit Tracks" /></a><br/>
      <a href="styles/ops-room-track/STYLE.md"><b>Tactical Radar &amp; Naval Unit Tracks</b></a> (<code>ops-room-track</code>)<br/>
      <sub>Follow a fleet and an air wing past a moonlit coastline, one GMT fix at a time.</sub><br/>
      <sub>Inspired by <a href="https://www.youtube.com/@TheOperationsRoom">@TheOperationsRoom</a> (1.45M)</sub>
    </td>
  </tr>
  <tr>
    <td width="50%" valign="top">
      <a href="docs/index.html"><img src="docs/cards/military-toe-cards.webp" width="100%" alt="Military TO&amp;E Cards" /></a><br/>
      <a href="styles/military-toe-cards/STYLE.md"><b>Military TO&amp;E Cards</b></a> (<code>military-toe-cards</code>)<br/>
      <sub>Follow one field ambulance from an empty slot on a team card to the platoon inventory.</sub><br/>
      <sub>Inspired by <a href="https://www.youtube.com/@BattleOrder">@BattleOrder</a> (540K)</sub>
    </td>
    <td width="50%" valign="top">
      <a href="docs/index.html"><img src="docs/cards/siege-fortress-diagram.webp" width="100%" alt="Siege Fortress Diagram" /></a><br/>
      <a href="styles/siege-fortress-diagram/STYLE.md"><b>Siege Fortress Diagram</b></a> (<code>siege-fortress-diagram</code>)<br/>
      <sub>An engraved map of Candia tilts into relief as twenty-one years pass along the coast of Crete.</sub><br/>
      <sub>Inspired by <a href="https://www.youtube.com/@SandRhomanHistory">@SandRhomanHistory</a> (528K)</sub>
    </td>
  </tr>
  <tr>
    <td width="50%" valign="top">
      <a href="docs/index.html"><img src="docs/cards/naval-convoy-chart.webp" width="100%" alt="Naval Convoy Chart" /></a><br/>
      <a href="styles/naval-convoy-chart/STYLE.md"><b>Naval Convoy Chart</b></a> (<code>naval-convoy-chart</code>)<br/>
      <sub>Follow a convoy from a banked aerial view to the pencil line on a wartime chart.</sub><br/>
      <sub>Inspired by <a href="https://www.youtube.com/@HoH">@HoH</a> (367K)</sub>
    </td>
    <td width="50%" valign="top">
      <a href="docs/index.html"><img src="docs/cards/polity-year-morph.webp" width="100%" alt="Year-by-Year Political Atlas" /></a><br/>
      <a href="styles/polity-year-morph/STYLE.md"><b>Year-by-Year Political Atlas</b></a> (<code>polity-year-morph</code>)<br/>
      <sub>Follow a moving frontier one year at a time, from the whole continent down to a single strait.</sub><br/>
      <sub>Inspired by <a href="https://www.youtube.com/@OllieBye">@OllieBye</a> (377K)</sub>
    </td>
  </tr>
  <tr>
    <td width="50%" valign="top">
      <a href="docs/index.html"><img src="docs/cards/empire-rank-timeline.webp" width="100%" alt="Empire Rank Timeline" /></a><br/>
      <a href="styles/empire-rank-timeline/STYLE.md"><b>Empire Rank Timeline</b></a> (<code>empire-rank-timeline</code>)<br/>
      <sub>Follow five empires across the map and watch each take its place by peak land area.</sub><br/>
      <sub>Inspired by <a href="https://www.youtube.com/@Cottereau1">@Cottereau1</a> (291K)</sub>
    </td>
    <td width="50%" valign="top">
      <a href="docs/index.html"><img src="docs/cards/border-microcartography.webp" width="100%" alt="Border Microcartography" /></a><br/>
      <a href="styles/border-microcartography/STYLE.md"><b>Border Microcartography</b></a> (<code>border-microcartography</code>)<br/>
      <sub>Follow a pin from a shaded world map into the twists of a single border.</sub><br/>
      <sub>Inspired by <a href="https://www.youtube.com/@WonderWhy">@WonderWhy</a> (849K)</sub>
    </td>
  </tr>
  <tr>
    <td width="50%" valign="top">
      <a href="docs/index.html"><img src="docs/cards/geo-puzzle-diagram.webp" width="100%" alt="Geography Puzzles" /></a><br/>
      <a href="styles/geo-puzzle-diagram/STYLE.md"><b>Geography Puzzles</b></a> (<code>geo-puzzle-diagram</code>)<br/>
      <sub>Spot the difference between two maps, then follow a boat and a grain of silt to the answer.</sub><br/>
      <sub>Inspired by <a href="https://www.youtube.com/@KhAnubis">@KhAnubis</a> (312K)</sub>
    </td>
    <td width="50%" valign="top">
      <a href="docs/index.html"><img src="docs/cards/nation-animated-chronicle.webp" width="100%" alt="Nation Animated Chronicle" /></a><br/>
      <a href="styles/nation-animated-chronicle/STYLE.md"><b>Nation Animated Chronicle</b></a> (<code>nation-animated-chronicle</code>)<br/>
      <sub>The courtiers reach across the table. On the map beneath their hands, a country disappears.</sub><br/>
      <sub>Inspired by <a href="https://www.youtube.com/@Suibhne">@Suibhne</a> (686K)</sub>
    </td>
  </tr>
  <tr>
    <td width="50%" valign="top">
      <a href="docs/index.html"><img src="docs/cards/rise-fall-map-essay.webp" width="100%" alt="Bold Flat History Character &amp; Map" /></a><br/>
      <a href="styles/rise-fall-map-essay/STYLE.md"><b>Bold Flat History Character &amp; Map</b></a> (<code>rise-fall-map-essay</code>)<br/>
      <sub>Two envoys agree on a price. A flag comes down and Alaska changes color.</sub><br/>
      <sub>Inspired by <a href="https://www.youtube.com/@HistoryScope">@HistoryScope</a> (573K)</sub>
    </td>
    <td width="50%" valign="top">
      <a href="docs/index.html"><img src="docs/cards/ancient-civ-mapboard.webp" width="100%" alt="Ancient Civilization Mapboard" /></a><br/>
      <a href="styles/ancient-civ-mapboard/STYLE.md"><b>Ancient Civilization Mapboard</b></a> (<code>ancient-civ-mapboard</code>)<br/>
      <sub>Ink portraits give way to a parchment atlas of sea crossings, coastal cities and painted pottery.</sub><br/>
      <sub>Inspired by <a href="https://www.youtube.com/@EpimetheusHistory">@EpimetheusHistory</a> (718K)</sub>
    </td>
  </tr>
  <tr>
    <td width="50%" valign="top">
      <a href="docs/index.html"><img src="docs/cards/token-senate-diagram.webp" width="100%" alt="Senate Token Diagram" /></a><br/>
      <a href="styles/token-senate-diagram/STYLE.md"><b>Senate Token Diagram</b></a> (<code>token-senate-diagram</code>)<br/>
      <sub>Follow a single square across the senate floor and watch a tied vote release three ships.</sub><br/>
      <sub>Inspired by <a href="https://www.youtube.com/@HistoriaCivilis">@HistoriaCivilis</a> (1.09M)</sub>
    </td>
    <td width="50%" valign="top">
      <a href="docs/index.html"><img src="docs/cards/flotilla-track-diagram.webp" width="100%" alt="Flotilla Track Diagram" /></a><br/>
      <a href="styles/flotilla-track-diagram/STYLE.md"><b>Flotilla Track Diagram</b></a> (<code>flotilla-track-diagram</code>)<br/>
      <sub>Follow two white tracks across a midnight sea and watch the order of events reverse.</sub><br/>
      <sub>Inspired by <a href="https://www.youtube.com/@historigraph">@historigraph</a> (530K)</sub>
    </td>
  </tr>
  <tr>
    <td width="50%" valign="top">
      <a href="docs/index.html"><img src="docs/cards/finance-diorama-3d.webp" width="100%" alt="Stylized Finance History Diorama" /></a><br/>
      <a href="styles/finance-diorama-3d/STYLE.md"><b>Stylized Finance History Diorama</b></a> (<code>finance-diorama-3d</code>)<br/>
      <sub>Follow a bank receipt from a moonlit deal to a boardroom reckoning in Bombay.</sub><br/>
      <sub>Inspired by <a href="https://www.youtube.com/@DOK_io">@DOK_io</a> (10K)</sub>
    </td>
    <td width="50%" valign="top">
      <a href="docs/index.html"><img src="docs/cards/polymatter-vector-econ.webp" width="100%" alt="Pastel Vector Economics" /></a><br/>
      <a href="styles/polymatter-vector-econ/STYLE.md"><b>Pastel Vector Economics</b></a> (<code>polymatter-vector-econ</code>)<br/>
      <sub>Follow one bag of tortilla chips from a store roof to a doorstep and isolate the online markup.</sub><br/>
      <sub>Inspired by <a href="https://www.youtube.com/@PolyMatter">@PolyMatter</a> (1.9M)</sub>
    </td>
  </tr>
  <tr>
    <td width="50%" valign="top">
      <a href="docs/index.html"><img src="docs/cards/realdata-3d-columns.webp" width="100%" alt="3D Monument Scale Comparison" /></a><br/>
      <a href="styles/realdata-3d-columns/STYLE.md"><b>3D Monument Scale Comparison</b></a> (<code>realdata-3d-columns</code>)<br/>
      <sub>Travel along a waterfront line of statues, then read their heights on flag-topped towers above the clouds.</sub><br/>
      <sub>Inspired by <a href="https://www.youtube.com/@RealDatacomparison">@RealDatacomparison</a> (529K)</sub>
    </td>
    <td width="50%" valign="top">
      <a href="docs/index.html"><img src="docs/cards/bazbattles-war-parchment.webp" width="100%" alt="Parchment Heraldry Battle Map" /></a><br/>
      <a href="styles/bazbattles-war-parchment/STYLE.md"><b>Parchment Heraldry Battle Map</b></a> (<code>bazbattles-war-parchment</code>)<br/>
      <sub>Ivory portraits and gilded standards track two armies across a crimson relief map.</sub><br/>
      <sub>Inspired by <a href="https://www.youtube.com/@BazBattles">@BazBattles</a> (724K)</sub>
    </td>
  </tr>
  <tr>
    <td width="50%" valign="top">
      <a href="docs/index.html"><img src="docs/cards/eastory-frontline-map.webp" width="100%" alt="Animated Frontline War Map" /></a><br/>
      <a href="styles/eastory-frontline-map/STYLE.md"><b>Animated Frontline War Map</b></a> (<code>eastory-frontline-map</code>)<br/>
      <sub>Follow a changing front day by day, from a continental atlas to individual counters on a relief map.</sub><br/>
      <sub>Inspired by <a href="https://www.youtube.com/@eastory">@eastory</a></sub>
    </td>
    <td width="50%" valign="top">
      <a href="docs/index.html"><img src="docs/cards/geohistory-map-chronicle.webp" width="100%" alt="Flat Atlas &amp; Border Timelapse" /></a><br/>
      <a href="styles/geohistory-map-chronicle/STYLE.md"><b>Flat Atlas &amp; Border Timelapse</b></a> (<code>geohistory-map-chronicle</code>)<br/>
      <sub>Follow the line between two German states until it disappears from the map.</sub><br/>
      <sub>Inspired by <a href="https://www.youtube.com/@GeoHistory">@GeoHistory</a> (1.04M)</sub>
    </td>
  </tr>
  <tr>
    <td width="50%" valign="top">
      <a href="docs/index.html"><img src="docs/cards/oversimplified-history-stage.webp" width="100%" alt="Comic Character &amp; Map History" /></a><br/>
      <a href="styles/oversimplified-history-stage/STYLE.md"><b>Comic Character &amp; Map History</b></a> (<code>oversimplified-history-stage</code>)<br/>
      <sub>Two armies cross Europe for one carrot. A horse settles the dispute.</sub><br/>
      <sub>Inspired by <a href="https://www.youtube.com/@OverSimplified">@OverSimplified</a> (9.71M)</sub>
    </td>
    <td width="50%"></td>
  </tr>
</table>

</details>

<a id="06-science-3d"></a>
<details>
<summary><b>06 · 3D Worlds &amp; Science</b> &nbsp;<code>33 styles</code> &nbsp;<sub>@kurzgesagt · @nucleusmedicalmedia · @Lesics</sub></summary>

<br/>

<p align="center">
  <a href="docs/index.html#06-science-3d">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="docs/readme/stations/06-science-3d-en-dark.webp" />
    <source media="(prefers-color-scheme: light)" srcset="docs/readme/stations/06-science-3d-en-light.webp" />
    <img src="docs/readme/stations/06-science-3d-en-light.webp" width="100%" alt="06 · 3D Worlds & Science" />
  </picture>
  </a>
</p>

<table width="100%">
  <tr>
    <td width="50%" valign="top">
      <a href="docs/index.html"><img src="docs/cards/blackhole-glsl.webp" width="100%" alt="Relativistic Black Hole" /></a><br/>
      <a href="styles/blackhole-glsl/STYLE.md"><b>Relativistic Black Hole</b></a> (<code>blackhole-glsl</code>)<br/>
      <sub>Fall feet first toward a black hole and follow the light from the far side of its disk.</sub><br/>
      <sub>Inspired by <a href="https://www.youtube.com/@ScienceClicEN">@ScienceClicEN</a> (959K)</sub>
    </td>
    <td width="50%" valign="top">
      <a href="docs/index.html"><img src="docs/cards/exploded-3d.webp" width="100%" alt="3D Compute Node Cutaway" /></a><br/>
      <a href="styles/exploded-3d/STYLE.md"><b>3D Compute Node Cutaway</b></a> (<code>exploded-3d</code>)<br/>
      <sub>Follow coolant through copper fins, then lift the cooler to trace data from stacked memory to silicon.</sub><br/>
      <sub>Inspired by <a href="https://www.youtube.com/@Animagraffs">@Animagraffs</a> (2.4M)</sub>
    </td>
  </tr>
  <tr>
    <td width="50%" valign="top">
      <a href="docs/index.html"><img src="docs/cards/kurzgesagt-cosmos.webp" width="100%" alt="Flat Vector Science Cosmos" /></a><br/>
      <a href="styles/kurzgesagt-cosmos/STYLE.md"><b>Flat Vector Science Cosmos</b></a> (<code>kurzgesagt-cosmos</code>)<br/>
      <sub>A seaside expedition follows a beam of white light through a crystal and into a sky full of color.</sub><br/>
      <sub>Inspired by <a href="https://www.youtube.com/@kurzgesagt">@kurzgesagt</a> (25.9M)</sub>
    </td>
    <td width="50%" valign="top">
      <a href="docs/index.html"><img src="docs/cards/bio-cellular-micro.webp" width="100%" alt="Clinical Anatomy &amp; Cellular Cutaways" /></a><br/>
      <a href="styles/bio-cellular-micro/STYLE.md"><b>Clinical Anatomy &amp; Cellular Cutaways</b></a> (<code>bio-cellular-micro</code>)<br/>
      <sub>Travel from a glistening organ surface to the cells and ducts beneath it.</sub><br/>
      <sub>Inspired by <a href="https://www.youtube.com/@nucleusmedicalmedia">@nucleusmedicalmedia</a> (6.91M)</sub>
    </td>
  </tr>
  <tr>
    <td width="50%" valign="top">
      <a href="docs/index.html"><img src="docs/cards/wealth-scale-skyscraper.webp" width="100%" alt="3D City-Scale Size Comparison" /></a><br/>
      <a href="styles/wealth-scale-skyscraper/STYLE.md"><b>3D City-Scale Size Comparison</b></a> (<code>wealth-scale-skyscraper</code>)<br/>
      <sub>Stand beside a million-dollar cube, then watch a thousand of them rise above the city.</sub><br/>
      <sub>Inspired by <a href="https://www.youtube.com/@MetaBallStudios">@MetaBallStudios</a> (1.98M)</sub>
    </td>
    <td width="50%" valign="top">
      <a href="docs/index.html"><img src="docs/cards/dopamine-brain-spike.webp" width="100%" alt="Neural Pathway Medical Diagram" /></a><br/>
      <a href="styles/dopamine-brain-spike/STYLE.md"><b>Neural Pathway Medical Diagram</b></a> (<code>dopamine-brain-spike</code>)<br/>
      <sub>Follow dopamine across a synapse, then compare a sharp spike with a gradual rise.</sub><br/>
      <sub>Inspired by <a href="https://www.youtube.com/@Alilamedicalmedia">@Alilamedicalmedia</a> (1.6M)</sub>
    </td>
  </tr>
  <tr>
    <td width="50%" valign="top">
      <a href="docs/index.html"><img src="docs/cards/clean-vector-explainer.webp" width="100%" alt="Clean Vector Explainer" /></a><br/>
      <a href="styles/clean-vector-explainer/STYLE.md"><b>Clean Vector Explainer</b></a> (<code>clean-vector-explainer</code>)<br/>
      <sub>A tiny runner pushes a giant switch. Each morning, a colored signal traces the habit taking shape.</sub><br/>
      <sub>Inspired by <a href="https://www.youtube.com/@simplyanimatedvisuals">@simplyanimatedvisuals</a> (120K)</sub>
    </td>
    <td width="50%" valign="top">
      <a href="docs/index.html"><img src="docs/cards/motorsport-crash-replay.webp" width="100%" alt="Motorsport Crash Replay" /></a><br/>
      <a href="styles/motorsport-crash-replay/STYLE.md"><b>Motorsport Crash Replay</b></a> (<code>motorsport-crash-replay</code>)<br/>
      <sub>Follow the draft into a banked chicane and freeze the instant two wheels touch.</sub><br/>
      <sub>Inspired by <a href="https://www.youtube.com/@3dcrash">@3dcrash</a> (33K)</sub>
    </td>
  </tr>
  <tr>
    <td width="50%" valign="top">
      <a href="docs/index.html"><img src="docs/cards/heritage-architecture-walk.webp" width="100%" alt="Heritage Architecture Walk" /></a><br/>
      <a href="styles/heritage-architecture-walk/STYLE.md"><b>Heritage Architecture Walk</b></a> (<code>heritage-architecture-walk</code>)<br/>
      <sub>Descend from tiled rooftops to a Roman forum, walk beneath its marble arches and watch the roof rise one truss at a time.</sub><br/>
      <sub>Inspired by <a href="https://www.youtube.com/@historyin3d">@historyin3d</a> (110K)</sub>
    </td>
    <td width="50%" valign="top">
      <a href="docs/index.html"><img src="docs/cards/amerra-medical-3d.webp" width="100%" alt="Clinical 3D Tissue Cutaway" /></a><br/>
      <a href="styles/amerra-medical-3d/STYLE.md"><b>Clinical 3D Tissue Cutaway</b></a> (<code>amerra-medical-3d</code>)<br/>
      <sub>Follow a fine mist through a translucent nasal passage to the surface of the lining.</sub><br/>
      <sub>Inspired by <a href="https://www.youtube.com/@Amerra">@Amerra</a> (389K)</sub>
    </td>
  </tr>
  <tr>
    <td width="50%" valign="top">
      <a href="docs/index.html"><img src="docs/cards/ancient-athens-3d.webp" width="100%" alt="3D Classical Temple Reconstruction" /></a><br/>
      <a href="styles/ancient-athens-3d/STYLE.md"><b>3D Classical Temple Reconstruction</b></a> (<code>ancient-athens-3d</code>)<br/>
      <sub>Fly over a marble roof, look up into a painted pediment and cross the shaded hall toward daylight.</sub><br/>
      <sub>Inspired by <a href="https://www.youtube.com/@AncientAthens3D">@AncientAthens3D</a> (28K)</sub>
    </td>
    <td width="50%" valign="top">
      <a href="docs/index.html"><img src="docs/cards/astrum-space-odyssey.webp" width="100%" alt="Deep Space Planetary Flyby" /></a><br/>
      <a href="styles/astrum-space-odyssey/STYLE.md"><b>Deep Space Planetary Flyby</b></a> (<code>astrum-space-odyssey</code>)<br/>
      <sub>Follow Voyager 1 past the cloud belts of Jupiter and the rings of Saturn into interstellar space.</sub><br/>
      <sub>Inspired by <a href="https://www.youtube.com/@astrumspace">@astrumspace</a></sub>
    </td>
  </tr>
  <tr>
    <td width="50%" valign="top">
      <a href="docs/index.html"><img src="docs/cards/cellular-bio-3d.webp" width="100%" alt="Bioluminescent Microscopic 3D Biology" /></a><br/>
      <a href="styles/cellular-bio-3d/STYLE.md"><b>Bioluminescent Microscopic 3D Biology</b></a> (<code>cellular-bio-3d</code>)<br/>
      <sub>Travel from a capillary bed through a translucent cell to the rotating machinery of a mitochondrial membrane.</sub><br/>
      <sub>Inspired by <a href="https://www.youtube.com/@corticalstudios">@corticalstudios</a> (119K)</sub>
    </td>
    <td width="50%" valign="top">
      <a href="docs/index.html"><img src="docs/cards/crash-physics-3d.webp" width="100%" alt="3D Vehicle Trajectory &amp; Impact Physics" /></a><br/>
      <a href="styles/crash-physics-3d/STYLE.md"><b>3D Vehicle Trajectory &amp; Impact Physics</b></a> (<code>crash-physics-3d</code>)<br/>
      <sub>Follow a yellow coupe into a tunnel and replay the instant a glancing blow turns its nose.</sub><br/>
      <sub>Inspired by <a href="https://www.youtube.com/@need1228">@need1228</a> (20K)</sub>
    </td>
  </tr>
  <tr>
    <td width="50%" valign="top">
      <a href="docs/index.html"><img src="docs/cards/evolution-agent-blobs.webp" width="100%" alt="Evolutionary Blob Agents" /></a><br/>
      <a href="styles/evolution-agent-blobs/STYLE.md"><b>Evolutionary Blob Agents</b></a> (<code>evolution-agent-blobs</code>)<br/>
      <sub>Watch two blobs fight over lunch, then follow the cost of that fight across fifty generations.</sub><br/>
      <sub>Inspired by <a href="https://www.youtube.com/@PrimerBlobs">@PrimerBlobs</a> (1.94M)</sub>
    </td>
    <td width="50%" valign="top">
      <a href="docs/index.html"><img src="docs/cards/hoog-3d-monolith.webp" width="100%" alt="Stylized 3D Civil Engineering" /></a><br/>
      <a href="styles/hoog-3d-monolith/STYLE.md"><b>Stylized 3D Civil Engineering</b></a> (<code>hoog-3d-monolith</code>)<br/>
      <sub>A cargo ship approaches a low bridge. Four counterweights sink as the road rises above the mast.</sub><br/>
      <sub>Inspired by <a href="https://www.youtube.com/@Hoog">@Hoog</a> (1.1M)</sub>
    </td>
  </tr>
  <tr>
    <td width="50%" valign="top">
      <a href="docs/index.html"><img src="docs/cards/lesics-engineering-3d.webp" width="100%" alt="3D Electromechanical Cutaway" /></a><br/>
      <a href="styles/lesics-engineering-3d/STYLE.md"><b>3D Electromechanical Cutaway</b></a> (<code>lesics-engineering-3d</code>)<br/>
      <sub>Slide a motor apart and follow the current from copper windings to a spinning fan.</sub><br/>
      <sub>Inspired by <a href="https://www.youtube.com/@Lesics">@Lesics</a> (6.5M)</sub>
    </td>
    <td width="50%" valign="top">
      <a href="docs/index.html"><img src="docs/cards/science-scale-journeys.webp" width="100%" alt="3D Aerospace &amp; Cosmic Scale" /></a><br/>
      <a href="styles/science-scale-journeys/STYLE.md"><b>3D Aerospace &amp; Cosmic Scale</b></a> (<code>science-scale-journeys</code>)<br/>
      <sub>Follow a silver research aircraft above the clouds, then pull back from a solar loop to the observable universe.</sub><br/>
      <sub>Inspired by <a href="https://www.youtube.com/@ScienceTime24">@ScienceTime24</a></sub>
    </td>
  </tr>
  <tr>
    <td width="50%" valign="top">
      <a href="docs/index.html"><img src="docs/cards/pharma-moa-whiteboard.webp" width="100%" alt="Pharmacology MOA Whiteboard" /></a><br/>
      <a href="styles/pharma-moa-whiteboard/STYLE.md"><b>Pharmacology MOA Whiteboard</b></a> (<code>pharma-moa-whiteboard</code>)<br/>
      <sub>Follow the marker from a stomach cutaway to the receptor where famotidine acts.</sub><br/>
      <sub>Inspired by <a href="https://www.youtube.com/@SpeedPharmacology">@SpeedPharmacology</a> (933K)</sub>
    </td>
    <td width="50%" valign="top">
      <a href="docs/index.html"><img src="docs/cards/machine-cutaway-3d.webp" width="100%" alt="3D Engineering Cutaway" /></a><br/>
      <a href="styles/machine-cutaway-3d/STYLE.md"><b>3D Engineering Cutaway</b></a> (<code>machine-cutaway-3d</code>)<br/>
      <sub>Follow a moving part from the whole machine into a working cross section and back.</sub><br/>
      <sub>Inspired by <a href="https://www.youtube.com/@JaredOwen">@JaredOwen</a> (4.45M)</sub>
    </td>
  </tr>
  <tr>
    <td width="50%" valign="top">
      <a href="docs/index.html"><img src="docs/cards/engineering-force-diagram.webp" width="100%" alt="Engineering Force Diagram" /></a><br/>
      <a href="styles/engineering-force-diagram/STYLE.md"><b>Engineering Force Diagram</b></a> (<code>engineering-force-diagram</code>)<br/>
      <sub>Follow a streamline through a narrowing pipe as section cuts, pressure forces and equations explain the flow.</sub><br/>
      <sub>Inspired by <a href="https://www.youtube.com/@TheEfficientEngineer">@TheEfficientEngineer</a> (1.52M)</sub>
    </td>
    <td width="50%" valign="top">
      <a href="docs/index.html"><img src="docs/cards/civic-infra-exploded.webp" width="100%" alt="Civic Infrastructure Exploded" /></a><br/>
      <a href="styles/civic-infra-exploded/STYLE.md"><b>Civic Infrastructure Exploded</b></a> (<code>civic-infra-exploded</code>)<br/>
      <sub>Lift a city street, peel back a submarine cable and follow a flash of light across the Atlantic.</sub><br/>
      <sub>Inspired by <a href="https://www.youtube.com/@explodedworks">@explodedworks</a> (34K)</sub>
    </td>
  </tr>
  <tr>
    <td width="50%" valign="top">
      <a href="docs/index.html"><img src="docs/cards/structural-load-sketch.webp" width="100%" alt="Structural Load Sketches" /></a><br/>
      <a href="styles/structural-load-sketch/STYLE.md"><b>Structural Load Sketches</b></a> (<code>structural-load-sketch</code>)<br/>
      <sub>Trace a load through a concrete section with force arrows, bending diagrams and a rotating cutaway.</sub><br/>
      <sub>Inspired by <a href="https://www.youtube.com/@StructuresExplained">@StructuresExplained</a> (46K)</sub>
    </td>
    <td width="50%" valign="top">
      <a href="docs/index.html"><img src="docs/cards/industrial-flow-cutaway.webp" width="100%" alt="Industrial Flow Cutaway" /></a><br/>
      <a href="styles/industrial-flow-cutaway/STYLE.md"><b>Industrial Flow Cutaway</b></a> (<code>industrial-flow-cutaway</code>)<br/>
      <sub>Follow a stream through a cutaway plant, from the feed pipe to a glass of separated product.</sub><br/>
      <sub>Inspired by <a href="https://www.youtube.com/@Jaescompany">@Jaescompany</a> (263K)</sub>
    </td>
  </tr>
  <tr>
    <td width="50%" valign="top">
      <a href="docs/index.html"><img src="docs/cards/nautical-diagram-cutaway.webp" width="100%" alt="Nautical Engineering Cutaways" /></a><br/>
      <a href="styles/nautical-diagram-cutaway/STYLE.md"><b>Nautical Engineering Cutaways</b></a> (<code>nautical-diagram-cutaway</code>)<br/>
      <sub>Follow a trimaran from overhead to the waterline and see how a small float can right a leaning ship.</sub><br/>
      <sub>Inspired by <a href="https://www.youtube.com/@CasualNavigation">@CasualNavigation</a> (634K)</sub>
    </td>
    <td width="50%" valign="top">
      <a href="docs/index.html"><img src="docs/cards/anatomy-orbit-tutorial.webp" width="100%" alt="3D Anatomy Orbit Tutorial" /></a><br/>
      <a href="styles/anatomy-orbit-tutorial/STYLE.md"><b>3D Anatomy Orbit Tutorial</b></a> (<code>anatomy-orbit-tutorial</code>)<br/>
      <sub>Orbit a dissected shoulder and follow each golden muscle from the shoulder blade to the upper arm.</sub><br/>
      <sub>Inspired by <a href="https://www.youtube.com/@Anatomyzone">@Anatomyzone</a> (1.4M)</sub>
    </td>
  </tr>
  <tr>
    <td width="50%" valign="top">
      <a href="docs/index.html"><img src="docs/cards/organ-physiology-anim.webp" width="100%" alt="Clean Clinical Anatomy &amp; Bloodflow" /></a><br/>
      <a href="styles/organ-physiology-anim/STYLE.md"><b>Clean Clinical Anatomy &amp; Bloodflow</b></a> (<code>organ-physiology-anim</code>)<br/>
      <sub>Follow a red cell through a vessel, examine separated blood and watch a valve close in a leg vein.</sub><br/>
      <sub>Inspired by <a href="https://www.youtube.com/@AniMedical-Animations">@AniMedical-Animations</a> (77K)</sub>
    </td>
    <td width="50%" valign="top">
      <a href="docs/index.html"><img src="docs/cards/clinical-procedure-3d.webp" width="100%" alt="Clinical Procedures &amp; Childbirth in 3D" /></a><br/>
      <a href="styles/clinical-procedure-3d/STYLE.md"><b>Clinical Procedures &amp; Childbirth in 3D</b></a> (<code>clinical-procedure-3d</code>)<br/>
      <sub>Follow a birth from the first incision to the last stitch with close surgical views and a four-stage timeline.</sub><br/>
      <sub>Inspired by <a href="https://www.youtube.com/@RMHAnimations">@RMHAnimations</a> (110K)</sub>
    </td>
  </tr>
  <tr>
    <td width="50%" valign="top">
      <a href="docs/index.html"><img src="docs/cards/cosmos-ambient-odyssey.webp" width="100%" alt="Ambient Cosmos Odyssey" /></a><br/>
      <a href="styles/cosmos-ambient-odyssey/STYLE.md"><b>Ambient Cosmos Odyssey</b></a> (<code>cosmos-ambient-odyssey</code>)<br/>
      <sub>Drift through a spiral galaxy, follow filaments around a void and pull back to the horizon of visible space.</sub><br/>
      <sub>Inspired by <a href="https://www.youtube.com/@SEA">@SEA</a> (783K)</sub>
    </td>
    <td width="50%" valign="top">
      <a href="docs/index.html"><img src="docs/cards/speculative-ship-systems.webp" width="100%" alt="Speculative Ship Systems" /></a><br/>
      <a href="styles/speculative-ship-systems/STYLE.md"><b>Speculative Ship Systems</b></a> (<code>speculative-ship-systems</code>)<br/>
      <sub>Orbit a starship, peel back its armor and follow a pulse from the core to the exhaust.</sub><br/>
      <sub>Inspired by <a href="https://www.youtube.com/@Spacedock">@Spacedock</a> (480K)</sub>
    </td>
  </tr>
  <tr>
    <td width="50%" valign="top">
      <a href="docs/index.html"><img src="docs/cards/canon-ship-turntable.webp" width="100%" alt="Cinematic Ship Turntable" /></a><br/>
      <a href="styles/canon-ship-turntable/STYLE.md"><b>Cinematic Ship Turntable</b></a> (<code>canon-ship-turntable</code>)<br/>
      <sub>Orbit a weathered cargo tug, duck beneath its hull and measure the gap that makes the whole design work.</sub><br/>
      <sub>Inspired by <a href="https://www.youtube.com/@ECHenry">@ECHenry</a> (246K)</sub>
    </td>
    <td width="50%" valign="top">
      <a href="docs/index.html"><img src="docs/cards/globaldata-3d-scale.webp" width="100%" alt="Dark Studio 3D Scale Arena" /></a><br/>
      <a href="styles/globaldata-3d-scale/STYLE.md"><b>Dark Studio 3D Scale Arena</b></a> (<code>globaldata-3d-scale</code>)<br/>
      <sub>Track a row of sculpted worlds from Hyperion to Ganymede, with their diameters suspended above the floor.</sub><br/>
      <sub>Inspired by <a href="https://www.youtube.com/@globaldata1">@globaldata1</a> (804K)</sub>
    </td>
  </tr>
  <tr>
    <td width="50%" valign="top">
      <a href="docs/index.html"><img src="docs/cards/nasa-cosmos-sim.webp" width="100%" alt="Scientific Orbital &amp; Space Simulation" /></a><br/>
      <a href="styles/nasa-cosmos-sim/STYLE.md"><b>Scientific Orbital &amp; Space Simulation</b></a> (<code>nasa-cosmos-sim</code>)<br/>
      <sub>Follow light from an orbiting observatory to the warped image of a black hole’s disk.</sub><br/>
      <sub>Inspired by <a href="https://www.youtube.com/@NASAGoddard">@NASAGoddard</a> (1.72M)</sub>
    </td>
    <td width="50%"></td>
  </tr>
</table>

</details>

<a id="07-courses-books"></a>
<details>
<summary><b>07 · Mindset &amp; Book Essays</b> &nbsp;<code>9 styles</code> &nbsp;<sub>@alanbecker · @theschooloflifetv · @CGPGrey</sub></summary>

<br/>

<p align="center">
  <a href="docs/index.html#07-courses-books">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="docs/readme/stations/07-courses-books-en-dark.webp" />
    <source media="(prefers-color-scheme: light)" srcset="docs/readme/stations/07-courses-books-en-light.webp" />
    <img src="docs/readme/stations/07-courses-books-en-light.webp" width="100%" alt="07 · Mindset & Book Essays" />
  </picture>
  </a>
</p>

<table width="100%">
  <tr>
    <td width="50%" valign="top">
      <a href="docs/index.html"><img src="docs/cards/domino-chain-3d.webp" width="100%" alt="Exponential Domino Chain" /></a><br/>
      <a href="styles/domino-chain-3d/STYLE.md"><b>Exponential Domino Chain</b></a> (<code>domino-chain-3d</code>)<br/>
      <sub>A steel ball tips a five-centimetre domino. The thirtieth towers over the park at 101 metres.</sub><br/>
      <sub>Inspired by <a href="https://www.youtube.com/@Dominoeffectsimulation">@Dominoeffectsimulation</a> (1.86M)</sub>
    </td>
    <td width="50%" valign="top">
      <a href="docs/index.html"><img src="docs/cards/pareto-80-20-lever.webp" width="100%" alt="Minimalist Productivity &amp; Lever Diagram" /></a><br/>
      <a href="styles/pareto-80-20-lever/STYLE.md"><b>Minimalist Productivity &amp; Lever Diagram</b></a> (<code>pareto-80-20-lever</code>)<br/>
      <sub>Four iron weights, one gold ball. See how a small share of the work can drive most of the results.</sub><br/>
      <sub>Inspired by <a href="https://www.youtube.com/@BetterThanYesterday">@BetterThanYesterday</a> (2.62M)</sub>
    </td>
  </tr>
  <tr>
    <td width="50%" valign="top">
      <a href="docs/index.html"><img src="docs/cards/desktop-stickman-studio.webp" width="100%" alt="Desktop Stickman Animation" /></a><br/>
      <a href="styles/desktop-stickman-studio/STYLE.md"><b>Desktop Stickman Animation</b></a> (<code>desktop-stickman-studio</code>)<br/>
      <sub>A stick figure steals the marquee tool and turns the tables on a very pushy cursor.</sub><br/>
      <sub>Inspired by <a href="https://www.youtube.com/@alanbecker">@alanbecker</a> (30M)</sub>
    </td>
    <td width="50%" valign="top">
      <a href="docs/index.html"><img src="docs/cards/mindset-minimal-ink.webp" width="100%" alt="Minimal Ink Mindset Essays" /></a><br/>
      <a href="styles/mindset-minimal-ink/STYLE.md"><b>Minimal Ink Mindset Essays</b></a> (<code>mindset-minimal-ink</code>)<br/>
      <sub>A reader loses their place. A little red bell shows how to get it back.</sub><br/>
      <sub>Inspired by <a href="https://www.youtube.com/@abettermind">@abettermind</a> (250K)</sub>
    </td>
  </tr>
  <tr>
    <td width="50%" valign="top">
      <a href="docs/index.html"><img src="docs/cards/stick-qa-history.webp" width="100%" alt="Stick-Figure History Q&amp;A" /></a><br/>
      <a href="styles/stick-qa-history/STYLE.md"><b>Stick-Figure History Q&amp;A</b></a> (<code>stick-qa-history</code>)<br/>
      <sub>The Americans came for a port. France offered an entire territory.</sub><br/>
      <sub>Inspired by <a href="https://www.youtube.com/@HistoryMatters">@HistoryMatters</a> (1.92M)</sub>
    </td>
    <td width="50%" valign="top">
      <a href="docs/index.html"><img src="docs/cards/illustrated-civilization-story.webp" width="100%" alt="Hand-Drawn Chalkboard History" /></a><br/>
      <a href="styles/illustrated-civilization-story/STYLE.md"><b>Hand-Drawn Chalkboard History</b></a> (<code>illustrated-civilization-story</code>)<br/>
      <sub>A raised eyebrow, a clay impression and a question the Indus Valley left us.</sub><br/>
      <sub>Inspired by <a href="https://www.youtube.com/@OddCompass">@OddCompass</a> (412K)</sub>
    </td>
  </tr>
  <tr>
    <td width="50%" valign="top">
      <a href="docs/index.html"><img src="docs/cards/domain-knowledge-poster.webp" width="100%" alt="Subject Map &amp; Knowledge Poster" /></a><br/>
      <a href="styles/domain-knowledge-poster/STYLE.md"><b>Subject Map &amp; Knowledge Poster</b></a> (<code>domain-knowledge-poster</code>)<br/>
      <sub>Follow a falling apple, a curved grid and a photon across one hand-lettered map of physics.</sub><br/>
      <sub>Inspired by <a href="https://www.youtube.com/@DomainofScience">@DomainofScience</a> (1.67M)</sub>
    </td>
    <td width="50%" valign="top">
      <a href="docs/index.html"><img src="docs/cards/cgpgrey-stick-logic.webp" width="100%" alt="Monochrome Stick-Figure Logic" /></a><br/>
      <a href="styles/cgpgrey-stick-logic/STYLE.md"><b>Monochrome Stick-Figure Logic</b></a> (<code>cgpgrey-stick-logic</code>)<br/>
      <sub>Nine pirates, three candidates and a single very important hat.</sub><br/>
      <sub>Inspired by <a href="https://www.youtube.com/@CGPGrey">@CGPGrey</a> (6.7M)</sub>
    </td>
  </tr>
  <tr>
    <td width="50%" valign="top">
      <a href="docs/index.html"><img src="docs/cards/schooloflife-vintage-collage.webp" width="100%" alt="Vintage Paper-Collage Essay" /></a><br/>
      <a href="styles/schooloflife-vintage-collage/STYLE.md"><b>Vintage Paper-Collage Essay</b></a> (<code>schooloflife-vintage-collage</code>)<br/>
      <sub>Six paper portraits, two quiet people and a record that keeps skipping.</sub><br/>
      <sub>Inspired by <a href="https://www.youtube.com/@theschooloflifetv">@theschooloflifetv</a> (9.82M)</sub>
    </td>
    <td width="50%"></td>
  </tr>
</table>

</details>

<a id="08-creative-brand"></a>
<details>
<summary><b>08 · Cinema &amp; Visual Craft</b> &nbsp;<code>6 styles</code> &nbsp;<sub>@TEDEd · @Tifo · Liquid Glass</sub></summary>

<br/>

<p align="center">
  <a href="docs/index.html#08-creative-brand">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="docs/readme/stations/08-creative-brand-en-dark.webp" />
    <source media="(prefers-color-scheme: light)" srcset="docs/readme/stations/08-creative-brand-en-light.webp" />
    <img src="docs/readme/stations/08-creative-brand-en-light.webp" width="100%" alt="08 · Cinema & Visual Craft" />
  </picture>
  </a>
</p>

<table width="100%">
  <tr>
    <td width="50%" valign="top">
      <a href="docs/index.html"><img src="docs/cards/quantum-fluid-shader.webp" width="100%" alt="Iridescent Wavefield" /></a><br/>
      <a href="styles/quantum-fluid-shader/STYLE.md"><b>Iridescent Wavefield</b></a> (<code>quantum-fluid-shader</code>)<br/>
      <sub>Domain-warped liquid shader resolving from organic turbulence into coherent wave interference.</sub>
    </td>
    <td width="50%" valign="top">
      <a href="docs/index.html"><img src="docs/cards/swiss-kinetic.webp" width="100%" alt="Swiss Grid Typography" /></a><br/>
      <a href="styles/swiss-kinetic/STYLE.md"><b>Swiss Grid Typography</b></a> (<code>swiss-kinetic</code>)<br/>
      <sub>Exposed modular grid rules, International Orange slabs, and counter-sliding grotesk bands.</sub>
    </td>
  </tr>
  <tr>
    <td width="50%" valign="top">
      <a href="docs/index.html"><img src="docs/cards/cyberpunk-glitch.webp" width="100%" alt="Industrial Glitch HUD" /></a><br/>
      <a href="styles/cyberpunk-glitch/STYLE.md"><b>Industrial Glitch HUD</b></a> (<code>cyberpunk-glitch</code>)<br/>
      <sub>High-contrast yellow and carbon frames with chamfered type, telemetry matrices, and RGB cuts.</sub>
    </td>
    <td width="50%" valign="top">
      <a href="docs/index.html"><img src="docs/cards/liquid-glass-manifesto.webp" width="100%" alt="Liquid Glass &amp; Serif Manifesto" /></a><br/>
      <a href="styles/liquid-glass-manifesto/STYLE.md"><b>Liquid Glass &amp; Serif Manifesto</b></a> (<code>liquid-glass-manifesto</code>)<br/>
      <sub>Three turning optics bring a suspended pair of crimson and cobalt spheres into and out of focus.</sub>
    </td>
  </tr>
  <tr>
    <td width="50%" valign="top">
      <a href="docs/index.html"><img src="docs/cards/teded-editorial-cutout.webp" width="100%" alt="Storybook Paper-Cut Animation" /></a><br/>
      <a href="styles/teded-editorial-cutout/STYLE.md"><b>Storybook Paper-Cut Animation</b></a> (<code>teded-editorial-cutout</code>)<br/>
      <sub>A breeze turns a dandelion's white filaments into a tiny traveler's parachute.</sub><br/>
      <sub>Inspired by <a href="https://www.youtube.com/@TEDEd">@TEDEd</a> (21M)</sub>
    </td>
    <td width="50%" valign="top">
      <a href="docs/index.html"><img src="docs/cards/sports-telestrator.webp" width="100%" alt="3D Sports Tactical Telestrator" /></a><br/>
      <a href="styles/sports-telestrator/STYLE.md"><b>3D Sports Tactical Telestrator</b></a> (<code>sports-telestrator</code>)<br/>
      <sub>A winger pulls a defender wide. Freeze the play, draw the passing lane and watch the move unfold.</sub><br/>
      <sub>Inspired by <a href="https://www.youtube.com/@Tifo">@Tifo</a> (1.83M)</sub>
    </td>
  </tr>
</table>

</details>

---

<a id="architecture"></a>

## How SceneCode Works & Technical Architecture

```text
Script / Topic / Repo Payload
   │
   ├──► 1. Deterministic Scene HTML (`ExplainerStage` in `core/runtime/stage.js`)
   │       ├─ Dual-aspect layout (`16:9` 1920×1080 & `9:16` 1080×1920)
   │       ├─ Virtual camera (`pan`, `zoom`, `rotate`, `shake`)
   │       └─ Screen-space text registry (`__EXPLAINER_READCHECK__`)
   │
   ├──► 2. Automated Visual QA Gate (`core/render/readcheck.mjs`)
   │       ├─ Frame boundary clearance & pairwise text collision IoU (≤32%)
   │       └─ Grayscale variance & frame-to-frame motion verification
   │
   ├──► 3. Audio & Speech Pipeline (`core/audio/`)
   │       ├─ `tts_align.py`: Neural `edge-tts` + word boundaries (`.srt` + `captions.json`) + offline fallback
   │       ├─ `synth_audio.py`: 14 procedural Foley SFX + 6 ambient BGM beds (48kHz stereo)
   │       └─ `mix_master.py`: Sidechain voice ducking (-9 dB) + FFmpeg EBU R128 (`-14 LUFS`)
   │
   └──► 4. Deterministic Frame Capture (`core/render/render-video.mjs`)
           └─ Headless Chromium (`playwright-core`) `seekTo(i / fps)` ──► FFmpeg H.264 MP4 + WebP + Poster
```

See [`docs/ARCHITECTURE.md`](docs/ARCHITECTURE.md) for the full runtime contract.

### Rendering Requirements

| Requirement | Purpose | Notes |
| :--- | :--- | :--- |
| **Node.js `>= 20`** | CLI, MCP server, catalog/gallery builders, Playwright runner | Uses ES modules (`"type": "module"`) |
| **`npm install`** | Installs `three` (`^0.170.0`) and `playwright-core` (`^1.50.0`) | On filesystems without symlink support, use `npm install --no-bin-links` |
| **Google Chrome / Chromium** | Headless WebGL/Canvas frame capture via `playwright-core` | Set `CHROME_PATH` if Chrome is in a custom location |
| **Python 3 + NumPy / SciPy** | Procedural Foley SFX, BGM synthesis, and audio mixing | Optional `edge-tts` for free neural voiceover (falls back offline automatically) |
| **FFmpeg & FFprobe** | H.264 MP4 encoding, `-14 LUFS` mastering, frame extraction | Required for video/audio export |

---

## Project Structure

```text
scenecode/
├── AGENTS.md                         # Coding-agent guardrails and entry points
├── LICENSE                           # MIT License (upstream copyright preserved)
├── package.json                      # Package metadata, bin CLI, npm scripts
├── plugin.json                       # Antigravity plugin manifest
├── mcp_config.json                   # MCP server configuration (`scenecode_studio`)
├── .claude-plugin/                   # Claude Code plugin & marketplace manifests
├── .cursor-plugin/                   # Cursor plugin manifest
├── skills/scenecode/                 # Rebranded SceneCode agent skill
│   ├── SKILL.md                      # 5-step production workflow
│   ├── references/                   # Director playbook, QA gate, TTS, thumbnails, style catalog
│   └── scripts/                      # `quick-render.sh`, `thumbnail.mjs`, `thumbnail.test.mjs`
├── core/                             # Deterministic rendering, audio, MCP & CLI engine
│   ├── cli.mjs                       # Unified `scenecode` CLI
│   ├── build-film.mjs                # End-to-end QA + TTS + Foley + MP4 builder
│   ├── repo-ingest.mjs               # GitHub / local repo metadata resolver
│   ├── audio/                        # `tts_align.py`, `synth_audio.py`, `mix_master.py`, `openspeaker-tts.mjs`
│   ├── mcp/                          # `server.mjs` & `studio-app.html` (SceneCode Studio)
│   ├── render/                       # `browser.mjs`, `readcheck.mjs`, `render-video.mjs`, `server.mjs`
│   ├── runtime/                      # `stage.js`, `motion.js`, `physical-world.js`, `cinema.js`, `primitives.js`, etc.
│   ├── scripts/                      # `build-catalog.mjs`, `build-gallery.mjs`, `build-readmes.mjs`, etc.
│   ├── tests/                        # `repo-ingest.test.mjs`, `run-all-tests.mjs`
│   └── trailer/                      # Flagship launch trailer stages
├── styles/                           # 132 deterministic templates across 8 categories + `INDEX.md`
└── docs/                             # Local Studio Gallery (`docs/index.html`), SVG brand kit (`docs/brand/`), thumbnails, docs
```

---

## Customization & Adding Styles

1. **Customize any template**: Copy or edit `styles/<style-id>/demo/index.html` and adjust `shots`, colors, narration, and camera curves while keeping all rendering purely dependent on `t`.
2. **Add a new visual style**: Follow [`docs/CONTRIBUTING.md`](docs/CONTRIBUTING.md) to create `styles/<new-slug>/style.json`, `STYLE.md`, and `demo/index.html`.
3. **Rebuild catalog & verify**:
   ```bash
   npm run build:catalog
   node core/render/readcheck.mjs <your-style-slug> --aspect both
   npm test
   ```

---

## Troubleshooting

- **Playwright cannot find Chrome/Chromium**: Set `export CHROME_PATH=/path/to/chrome` or install Chrome/Chromium locally.
- **`npm install` fails with `EACCES` on `symlink`** (e.g. Android/FUSE filesystems): Run `npm install --no-bin-links`.
- **`edge-tts` offline or network blocked**: `core/audio/tts_align.py` automatically falls back to offline local timing (`say` on macOS or WPM-paced silent cues). Pass `--require-voice` to fail strictly instead.
- **`readcheck.mjs` reports clipped or overlapping text**: Keep all primary text inside `st.safe` using `st.drawText` / `st.drawChip` and adjust `st.isPortrait` spacing for `9:16`.

---

<a id="faq"></a>

## FAQ

<details open>
<summary><b>Is SceneCode a cloud AI video generator?</b></summary>

No. **SceneCode is NOT an AI video-generation platform.** It does not use cloud video-generation models. Your AI coding agent writes and customizes deterministic HTML/JS/Three.js scenes, and your local machine renders every frame in headless Chromium (`playwright-core`) and mixes audio locally with Python and FFmpeg.

</details>

<details open>
<summary><b>How does SceneCode compare to AI video models or writing Remotion/Manim from scratch?</b></summary>

**Cloud AI video models** often garble text, hallucinate numbers, and charge per generation. **Remotion & Manim** require scaffolding every camera, material, and layout from zero. **SceneCode** equips your coding agent with 132 art-directed 2D & 3D templates plus automated `readcheck` overlap QA — crisp typography, deterministic math, and instant local re-renders.

</details>

<details>
<summary><b>Can I use rendered videos commercially on YouTube and social platforms?</b></summary>

Yes. Rendered MP4s are yours under the MIT License, built from deterministic code, custom camera choreography, and your own script or voiceover.

</details>

<details>
<summary><b>Do I need Three.js experience or a dedicated GPU?</b></summary>

No. Pick a style ID and describe your topic; your coding agent adapts the scene parameters, runs `readcheck.mjs` QA, and exports the 1080p MP4 via `build-film.mjs` on standard laptops.

</details>

<details>
<summary><b>Does every style support both 16:9 landscape and 9:16 vertical?</b></summary>

Yes. All 132 templates support `16:9` (`1920×1080`) and `9:16` (`1080×1920`) using `st.isPortrait` and `st.safe`, verified by `readcheck.mjs`.

</details>

---

## SceneCode Brand & Links

- **Website**: [https://scenecode.in](https://scenecode.in)
- **Instagram**: [@scenecode.in](https://instagram.com/scenecode.in)
- **Tagline**: *Code it. Animate it. Tell stories.*

<a id="community"></a>

### Upstream Community & Ecosystem

Want a specific YouTube channel's visual style added next, or built a video with this skill? Join our **[Telegram Community](https://t.me/explainerskill)**:

- **Request a YouTube Style**: Drop a channel or reference video link + your niche — top community picks get built into the catalog next.
- **Get Featured**: Share a clip you rendered to get showcased in this README and on [@AveryRunsAI on X](https://x.com/AveryRunsAI).

🔔 **Follow [@AveryRunsAI](https://x.com/AveryRunsAI) on X for step-by-step tutorials, pure-code 3D video workflows, and faceless channel growth tips.**

Need **character-led 2D stick-figure storytelling** instead of 3D & motion graphics? Explore our **11,000+ ★** sister project [**`doorlessai/stickman-video-director`**](https://github.com/doorlessai/stickman-video-director) ([Stickman Telegram](https://t.me/stickmanskill)).

### Licence & Upstream Attribution
Released under the **[MIT License](LICENSE)**.

SceneCode builds upon the open-source [`doorlessai/explainer-video`](https://github.com/doorlessai/explainer-video) engine (Copyright © 2026 Crazy Mei, MIT License). All original MIT copyright notices, bundled Three.js/JSM licences, upstream partner integrations, and style benchmark attributions are preserved intact.
