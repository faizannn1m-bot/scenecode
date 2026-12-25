#!/usr/bin/env node
/**
 * SceneCode · core/scripts/build-readmes.mjs
 * Generates the SceneCode README suite:
 *   README.md (full English developer & creator documentation)
 *   docs/i18n/README.{zh-CN,ja,ko,fr,pt-BR,tr,id,es}.md
 */

import fs from "node:fs";
import path from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";
import { loadAllStyles, groupByStation } from "./build-catalog.mjs";
import { LOCALES, SITE_PACKS, README_PACKS } from "./i18n-packs.mjs";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const REPO_ROOT = path.resolve(__dirname, "../..");

function escapeHtml(value) {
  return value.replaceAll("&", "&amp;").replaceAll("<", "&lt;").replaceAll(">", "&gt;").replaceAll('"', "&quot;");
}

function buildThemedPicture(darkUrl, lightUrl, alt) {
  return `<picture>\n    <source media="(prefers-color-scheme: dark)" srcset="${darkUrl}" />\n    <source media="(prefers-color-scheme: light)" srcset="${lightUrl}" />\n    <img src="${lightUrl}" width="100%" alt="${alt}" />\n  </picture>`;
}

function buildLangBar(activeLocale) {
  const fromRoot = activeLocale === "en";
  return LOCALES.map((l) => {
    if (l.code === activeLocale) return `**${l.label}**`;
    if (l.code === "en") return `[${l.label}](../../README.md)`;
    const target = fromRoot ? `docs/i18n/README.${l.code}.md` : `README.${l.code}.md`;
    return `[${l.label}](${target})`;
  }).join(" · ");
}

function buildStyleGrid(stylesList, locale, docsRel, repoRel) {
  const useZh = locale === "zh-CN";
  const galleryHref = `${docsRel}index.html${locale === "en" ? "" : `?lang=${locale}`}`;
  let html = `<table width="100%">\n`;
  for (let i = 0; i < stylesList.length; i += 2) {
    html += `  <tr>\n`;
    for (let k = i; k < i + 2; k++) {
      if (k < stylesList.length) {
        const s = stylesList[k];
        const title = escapeHtml(useZh ? s.titleZh : s.titleEn);
        const tagline = escapeHtml(useZh ? s.taglineZh : s.taglineEn);
        html += `    <td width="50%" valign="top">\n`;
        if (s.hasCard) {
          html += `      <a href="${galleryHref}"><img src="${docsRel}cards/${s.id}.webp" width="100%" alt="${title}" /></a><br/>\n`;
        } else {
          const demo = escapeHtml(useZh ? s.demoTitleZh : s.demoTitleEn);
          html += `      <a href="${docsRel}demos/${s.id}/index.html">▶ ${demo}</a><br/>\n`;
        }
        html += `      <a href="${repoRel}styles/${s.id}/STYLE.md"><b>${title}</b></a> (<code>${s.id}</code>)<br/>\n`;
        html += `      <sub>${tagline}</sub>`;
        if (s.benchmarkChannel) {
          const { url, handle, subscribersDisplay } = s.benchmarkChannel;
          const link = `<a href="${escapeHtml(url)}">${escapeHtml(handle)}</a>`;
          const subs = subscribersDisplay && escapeHtml(subscribersDisplay);
          const credit = useZh
            ? `视觉对标 ${link}${subs ? `（${subs} 订阅）` : ""}`
            : `Inspired by ${link}${subs ? ` (${subs})` : ""}`;
          html += `<br/>\n      <sub>${credit}</sub>`;
        }
        html += "\n";
        html += `    </td>\n`;
      } else {
        html += `    <td width="50%"></td>\n`;
      }
    }
    html += `  </tr>\n`;
  }
  html += `</table>\n\n`;
  return html;
}

const README_TOP12_IDS = [
  "desktop-stickman-studio",
  "kurzgesagt-cosmos",
  "teded-editorial-cutout",
  "vox-halftone",
  "llm-transformer-3d",
  "geopolitics-chokepoint",
  "lemmino-noir-dossier",
  "fern-3d-crime-room",
  "machine-cutaway-3d",
  "3d-globe-network",
  "branch-hardware-3d",
  "wealth-scale-skyscraper",
];

function buildStationBlocks(locale, stations, docsRel, repoRel) {
  const sitePack = SITE_PACKS[locale] || SITE_PACKS.en;
  const pack = README_PACKS[locale] || README_PACKS.en;
  const useZhAssets = locale === "zh-CN";
  const assetLang = useZhAssets ? "zh" : "en";
  const galleryHref = `${docsRel}index.html${locale === "en" ? "" : `?lang=${locale}`}`;

  let stationBlocks = "";
  for (let i = 0; i < stations.length; i++) {
    const st = stations[i];
    const num = String(i + 1).padStart(2, "0");
    const label = (sitePack.stations && sitePack.stations[st.id]) || (useZhAssets ? st.titleZh : st.titleEn);
    const handles = st.styles
      .filter((s) => s.benchmarkChannel?.handle)
      .sort((a, b) => (b.benchmarkChannel.subscribers || 0) - (a.benchmarkChannel.subscribers || 0))
      .slice(0, 3)
      .map((s) => escapeHtml(s.benchmarkChannel.handle));
    if (handles.length === 0) {
      handles.push(useZhAssets ? "3D MacBook" : "3D MacBook", useZhAssets ? "空间毛玻璃" : "Spatial Glass", useZhAssets ? "开源天际线" : "Commit Skyline");
    } else if (st.id === "08-creative-brand") {
      handles.push(useZhAssets ? "液态毛玻璃" : "Liquid Glass");
    }
    const highlights = handles.join(" · ");
    const banner = st.styles.every((s) => s.hasCard)
      ? buildThemedPicture(
          `${docsRel}readme/stations/${st.id}-${assetLang}-dark.webp`,
          `${docsRel}readme/stations/${st.id}-${assetLang}-light.webp`,
          `${num} · ${label}`
        )
      : `<img src="${docsRel}logo.svg" width="18" alt="SceneCode" /> ${st.styles.length} ${sitePack.countSuffix}`;

    stationBlocks += `<a id="${st.id}"></a>\n<details>\n`;
    stationBlocks += `<summary><b>${num} · ${escapeHtml(label)}</b> &nbsp;<code>${st.styles.length} ${escapeHtml(sitePack.countSuffix)}</code> &nbsp;<sub>${highlights}</sub></summary>\n\n<br/>\n\n`;
    stationBlocks += `<p align="center">\n  <a href="${galleryHref}#${st.id}">\n  ${banner}\n  </a>\n</p>\n\n`;
    stationBlocks += buildStyleGrid(st.styles, locale, docsRel, repoRel);
    stationBlocks += `</details>\n\n`;
  }
  return stationBlocks;
}

function buildSponsorBlock(pack, docsRel) {
  if (!pack.sponsorRenoiseHtml) return "";
  const sponsorUrlHtml = "https://renoise.ai/?utm_medium=github&amp;utm_source=explainer-video-chen-202612";
  const openSpeakerUrlHtml = "https://openspeaker.ai/?r=403259&amp;s=explainer";
  const openSpeakerRow = pack.sponsorOpenSpeakerHtml
    ? `\n<tr>\n<td width="140" align="center" valign="middle"><a id="sponsor-openspeaker"></a><a href="${openSpeakerUrlHtml}"><img src="${docsRel}readme/sponsors/openspeaker.png" alt="OpenSpeaker" width="64"><br><strong>OpenSpeaker</strong></a></td>\n<td>${pack.sponsorOpenSpeakerHtml}</td>\n</tr>`
    : "";
  return `<!-- project-sponsor:start -->\n<a id="project-sponsor"></a>\n\n#### ${pack.sponsorHeading} (Upstream) · [${pack.sponsorSupportCta}](https://telegram.me/CrazyKaomei)\n\n<table>\n<tr>\n<td width="140" align="center" valign="middle"><a id="sponsor-renoise"></a><a href="${sponsorUrlHtml}"><img src="${docsRel}readme/sponsors/renoise.png" alt="Renoise" width="64"><br><strong>Renoise</strong></a></td>\n<td>${pack.sponsorRenoiseHtml}</td>\n</tr>${openSpeakerRow}\n</table>\n\n<!-- project-sponsor:end -->\n\n---\n\n`;
}

function buildEnglishReadme(styles, stations) {
  const pack = README_PACKS.en;
  const byId = new Map(styles.map((s) => [s.id, s]));
  const featured = README_TOP12_IDS.map((id) => byId.get(id)).filter(Boolean);
  const featuredGrid = buildStyleGrid(featured, "en", "docs/", "");
  const sponsorBlock = buildSponsorBlock(pack, "docs/");
  const stationBlocks = buildStationBlocks("en", stations, "docs/", "");
  const faqBlocks = pack.faqs
    .map(([q, a], idx) => `<details${idx < 2 ? " open" : ""}>\n<summary><b>${q}</b></summary>\n\n${a}\n\n</details>`)
    .join("\n\n");

  return `<div align="center">

${buildLangBar("en")}

<br/>

<img src="docs/brand/logo-horizontal.svg" width="360" alt="SceneCode" />

### *Code it. Animate it. Tell stories.*

**100+ iconic YouTube animation styles. Recreated in code.**

<p align="center">
  <a href="#styles"><img src="https://img.shields.io/badge/Templates-${styles.length}_Deterministic_Styles-8B5CF6?style=flat-square" alt="132 Deterministic Styles" /></a>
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

> **Important:** **SceneCode is NOT an AI video-generation platform.** It does not run cloud text-to-video models or generate pixels via remote video APIs. Your AI coding agent directs and customizes deterministic HTML/JS/\`Three.js\`/\`Canvas\` scenes, and every frame, caption, Foley sound, and \`-14 LUFS\` MP4 render executes locally in your project environment.

### What SceneCode Does
- **132 Deterministic Templates**: **100 iconic YouTube benchmark styles** (inspired by Vox, Kurzgesagt, Fern, 3Blue1Brown, Johnny Harris, LEMMiNO, Branch Education, OverSimplified, TED-Ed, MetaBallStudios, and more) plus **32 developer 3D product launch, CLI, and Shorts templates**.
- **Pure-Code Rendering Pipeline**: Draws crisp vector typography, 3D PBR lighting (\`ACESFilmicToneMapping\` + \`PCFSoftShadowMap\`), shaders, maps, and charts in \`Three.js\`, \`WebGL\`, \`SVG\`, and \`HiDPI Canvas\`.
- **Dual-Aspect Native (\`16:9\` & \`9:16\`)**: Every template adapts natively between \`1920×1080\` landscape and \`1080×1920\` vertical Shorts/Reels using \`st.isPortrait\` and \`st.safe\`.
- **Automated Visual QA (\`readcheck.mjs\`)**: Verifies text boundary clearance, pairwise label overlap collisions, non-blank frames, and frame-to-frame motion before encoding MP4s.
- **Complete Audio & Speech Pipeline**: Built-in neural TTS (\`edge-tts\` with offline fallback), word-aligned \`.srt\` + \`captions.json\`, 14 procedural Foley SFX + 6 ambient BGM beds (\`synth_audio.py\`), and \`-14 LUFS\` sidechain mastering (\`mix_master.py\`).
- **Thumbnail Studio & Repo-to-Video CLI**: Built-in local thumbnail workflow (\`skills/scenecode/scripts/thumbnail.mjs\`) and instant repository-to-3D-launch CLI (\`npx scenecode <owner/repo>\`).

${pack.whyHeading}

${pack.whyTable}

---

<a id="quick-start"></a>

## Quick Start (2 Steps)

### STEP 1 — Install SceneCode

Clone the repository, install dependencies, connect \`skills/scenecode\` to your coding agent, and read \`SKILL.md\`.

Send this prompt to your AI coding agent (**Claude Code**, **OpenAI Codex**, **Google Antigravity**, **Cursor**, or **Gemini CLI**):

\`\`\`text
${pack.installPrompt}
\`\`\`

**Repository URL:**
\`\`\`text
https://github.com/faizannn1m-bot/scenecode
\`\`\`

### STEP 2 — Create your first video

Paste this official SceneCode demonstration prompt into your coding agent:

\`\`\`text
${pack.createPrompt}
\`\`\`

> **Verified Engine Style:** The \`wealth-scale-skyscraper\` style is included in \`styles/wealth-scale-skyscraper/\` (\`ExplainerStage\`, \`Three.js\` instanced beveled cubes, \`editorial_pulse\` BGM, \`16:9\` & \`9:16\` support).

---

## Installation Instructions

### Supported AI Coding Agents
- **Claude Code**: Skill auto-discovery via \`.claude-plugin/plugin.json\` or symlink \`skills/scenecode\` into \`~/.claude/skills/scenecode\`.
- **OpenAI Codex**: Symlink \`skills/scenecode\` into \`~/.codex/skills/scenecode\`.
- **Google Antigravity**: Native \`plugin.json\` + \`mcp_config.json\` (**SceneCode Studio** \`aux_pane\` MCP app via \`core/mcp/server.mjs\`).
  - *MCP migration note*: \`mcp_config.json\` uses \`"scenecode_studio"\` (previously \`"explainer_video_studio"\`). Existing MCP clients referencing legacy tool names (\`open_explainer_studio\`, \`list_explainer_styles\`) or legacy resource URI (\`ui://explainer-video/studio.html\`) remain supported by \`core/mcp/server.mjs\`.
- **Cursor**: Native \`.cursor-plugin/plugin.json\` pointing to \`./skills/scenecode\`.
- **Gemini CLI / Other Agents**: Direct repository workspace usage referencing \`AGENTS.md\` and \`skills/scenecode/SKILL.md\`.

### Manual CLI & Agent Setup

\`\`\`bash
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
\`\`\`

---

## Example Prompts

**1. 3D Scale & Data Storytelling (\`wealth-scale-skyscraper\`):**
\`\`\`text
Using SceneCode, create a cinematic 25-second, 16:9 3D explainer video in the "wealth-scale-skyscraper" style comparing $1M vs $1B with narration, synchronized captions, Foley, and -14 LUFS 1080p MP4 output.
\`\`\`

**2. Developer Product / Open-Source 3D Launch (\`macbook-3d-showcase\` / \`saas-spatial-tour\`):**
\`\`\`text
${pack.launchCreatePrompt}
\`\`\`

**3. 9:16 Vertical Investigation / Editorial Documentary (\`vox-halftone\` / \`fern-3d-crime-room\`):**
\`\`\`text
Using SceneCode, create a 20-second 9:16 vertical explainer video in the "vox-halftone" style with animated map callouts, voiceover, and -14 LUFS audio.
\`\`\`

**4. CLI Instant Repo-to-Video:**
\`\`\`bash
node core/cli.mjs list
node core/cli.mjs render wealth-scale-skyscraper --aspect 16:9 --out out/wealth-scale.mp4
node core/cli.mjs vercel/ai --style macbook-3d-showcase --aspect both --voice
\`\`\`

---

## Animation Style Showcase

${pack.featuredQuote}

${featuredGrid}
---

${sponsorBlock}<a id="styles"></a>

## Complete Style Catalogue — ${styles.length} Templates Across ${stations.length} Collections

Every template natively reframes for **\`16:9\`** (\`1920×1080\`) and **\`9:16\`** (\`1080×1920\`). Click any collection below to expand all styles, descriptions, and links to each \`STYLE.md\`:

${stationBlocks}---

<a id="architecture"></a>

## How SceneCode Works & Technical Architecture

\`\`\`text
Script / Topic / Repo Payload
   │
   ├──► 1. Deterministic Scene HTML (\`ExplainerStage\` in \`core/runtime/stage.js\`)
   │       ├─ Dual-aspect layout (\`16:9\` 1920×1080 & \`9:16\` 1080×1920)
   │       ├─ Virtual camera (\`pan\`, \`zoom\`, \`rotate\`, \`shake\`)
   │       └─ Screen-space text registry (\`__EXPLAINER_READCHECK__\`)
   │
   ├──► 2. Automated Visual QA Gate (\`core/render/readcheck.mjs\`)
   │       ├─ Frame boundary clearance & pairwise text collision IoU (≤32%)
   │       └─ Grayscale variance & frame-to-frame motion verification
   │
   ├──► 3. Audio & Speech Pipeline (\`core/audio/\`)
   │       ├─ \`tts_align.py\`: Neural \`edge-tts\` + word boundaries (\`.srt\` + \`captions.json\`) + offline fallback
   │       ├─ \`synth_audio.py\`: 14 procedural Foley SFX + 6 ambient BGM beds (48kHz stereo)
   │       └─ \`mix_master.py\`: Sidechain voice ducking (-9 dB) + FFmpeg EBU R128 (\`-14 LUFS\`)
   │
   └──► 4. Deterministic Frame Capture (\`core/render/render-video.mjs\`)
           └─ Headless Chromium (\`playwright-core\`) \`seekTo(i / fps)\` ──► FFmpeg H.264 MP4 + WebP + Poster
\`\`\`

See [\`docs/ARCHITECTURE.md\`](docs/ARCHITECTURE.md) for the full runtime contract.

### Rendering Requirements

| Requirement | Purpose | Notes |
| :--- | :--- | :--- |
| **Node.js \`>= 20\`** | CLI, MCP server, catalog/gallery builders, Playwright runner | Uses ES modules (\`"type": "module"\`) |
| **\`npm install\`** | Installs \`three\` (\`^0.170.0\`) and \`playwright-core\` (\`^1.50.0\`) | On filesystems without symlink support, use \`npm install --no-bin-links\` |
| **Google Chrome / Chromium** | Headless WebGL/Canvas frame capture via \`playwright-core\` | Set \`CHROME_PATH\` if Chrome is in a custom location |
| **Python 3 + NumPy / SciPy** | Procedural Foley SFX, BGM synthesis, and audio mixing | Optional \`edge-tts\` for free neural voiceover (falls back offline automatically) |
| **FFmpeg & FFprobe** | H.264 MP4 encoding, \`-14 LUFS\` mastering, frame extraction | Required for video/audio export |

---

## Project Structure

\`\`\`text
scenecode/
├── AGENTS.md                         # Coding-agent guardrails and entry points
├── LICENSE                           # MIT License (upstream copyright preserved)
├── package.json                      # Package metadata, bin CLI, npm scripts
├── plugin.json                       # Antigravity plugin manifest
├── mcp_config.json                   # MCP server configuration (\`scenecode_studio\`)
├── .claude-plugin/                   # Claude Code plugin & marketplace manifests
├── .cursor-plugin/                   # Cursor plugin manifest
├── skills/scenecode/                 # Rebranded SceneCode agent skill
│   ├── SKILL.md                      # 5-step production workflow
│   ├── references/                   # Director playbook, QA gate, TTS, thumbnails, style catalog
│   └── scripts/                      # \`quick-render.sh\`, \`thumbnail.mjs\`, \`thumbnail.test.mjs\`
├── core/                             # Deterministic rendering, audio, MCP & CLI engine
│   ├── cli.mjs                       # Unified \`scenecode\` CLI
│   ├── build-film.mjs                # End-to-end QA + TTS + Foley + MP4 builder
│   ├── repo-ingest.mjs               # GitHub / local repo metadata resolver
│   ├── audio/                        # \`tts_align.py\`, \`synth_audio.py\`, \`mix_master.py\`, \`openspeaker-tts.mjs\`
│   ├── mcp/                          # \`server.mjs\` & \`studio-app.html\` (SceneCode Studio)
│   ├── render/                       # \`browser.mjs\`, \`readcheck.mjs\`, \`render-video.mjs\`, \`server.mjs\`
│   ├── runtime/                      # \`stage.js\`, \`motion.js\`, \`physical-world.js\`, \`cinema.js\`, \`primitives.js\`, etc.
│   ├── scripts/                      # \`build-catalog.mjs\`, \`build-gallery.mjs\`, \`build-readmes.mjs\`, etc.
│   ├── tests/                        # \`repo-ingest.test.mjs\`, \`run-all-tests.mjs\`
│   └── trailer/                      # Flagship launch trailer stages
├── styles/                           # 132 deterministic templates across 8 categories + \`INDEX.md\`
└── docs/                             # Local Studio Gallery (\`docs/index.html\`), SVG brand kit (\`docs/brand/\`), thumbnails, docs
\`\`\`

---

## Customization & Adding Styles

1. **Customize any template**: Copy or edit \`styles/<style-id>/demo/index.html\` and adjust \`shots\`, colors, narration, and camera curves while keeping all rendering purely dependent on \`t\`.
2. **Add a new visual style**: Follow [\`docs/CONTRIBUTING.md\`](docs/CONTRIBUTING.md) to create \`styles/<new-slug>/style.json\`, \`STYLE.md\`, and \`demo/index.html\`.
3. **Rebuild catalog & verify**:
   \`\`\`bash
   npm run build:catalog
   node core/render/readcheck.mjs <your-style-slug> --aspect both
   npm test
   \`\`\`

---

## Troubleshooting

- **Playwright cannot find Chrome/Chromium**: Set \`export CHROME_PATH=/path/to/chrome\` or install Chrome/Chromium locally.
- **\`npm install\` fails with \`EACCES\` on \`symlink\`** (e.g. Android/FUSE filesystems): Run \`npm install --no-bin-links\`.
- **\`edge-tts\` offline or network blocked**: \`core/audio/tts_align.py\` automatically falls back to offline local timing (\`say\` on macOS or WPM-paced silent cues). Pass \`--require-voice\` to fail strictly instead.
- **\`readcheck.mjs\` reports clipped or overlapping text**: Keep all primary text inside \`st.safe\` using \`st.drawText\` / \`st.drawChip\` and adjust \`st.isPortrait\` spacing for \`9:16\`.

---

<a id="faq"></a>

## FAQ

${faqBlocks}

---

## SceneCode Brand & Links

- **Website**: [https://scenecode.in](https://scenecode.in)
- **Instagram**: [@scenecode.in](https://instagram.com/scenecode.in)
- **Tagline**: *Code it. Animate it. Tell stories.*

<a id="community"></a>

### Upstream Community & Ecosystem

${pack.communityBody}

${pack.sisterText}

### Licence & Upstream Attribution
Released under the **[MIT License](LICENSE)**.

SceneCode builds upon the open-source [\`doorlessai/explainer-video\`](https://github.com/doorlessai/explainer-video) engine (Copyright © 2026 Crazy Mei, MIT License). All original MIT copyright notices, bundled Three.js/JSM licences, upstream partner integrations, and style benchmark attributions are preserved intact.
`;
}

function buildLocaleReadme(locale, styles, stations) {
  if (locale === "en") return buildEnglishReadme(styles, stations);

  const pack = README_PACKS[locale] || README_PACKS.en;
  const useZhAssets = locale === "zh-CN";
  const assetLang = useZhAssets ? "zh" : "en";
  const docsRel = "../";
  const repoRel = "../../";
  const galleryUrl = `${docsRel}index.html?lang=${locale}`;

  const byId = new Map(styles.map((s) => [s.id, s]));
  const featured = README_TOP12_IDS.map((id) => byId.get(id)).filter(Boolean);

  const featuredBlock =
    featured.length > 0
      ? `${pack.featuredHeading}\n\n${pack.featuredQuote}\n\n` + buildStyleGrid(featured, locale, docsRel, repoRel) + `---\n\n`
      : "";

  const sponsorBlock = buildSponsorBlock(pack, docsRel);

  const stationBlocks = buildStationBlocks(locale, stations, docsRel, repoRel);

  const faqBlocks = pack.faqs
    .map(([q, a], idx) => `<details${idx < 2 ? " open" : ""}>\n<summary><b>${q}</b></summary>\n\n${a}\n\n</details>`)
    .join("\n\n");

  const badgesBar = `<p align="center">
  <a href="#styles"><img src="https://img.shields.io/badge/Templates-${styles.length}_Styles-8B5CF6?style=flat-square" alt="132 Styles" /></a>
  <a href="#quick-start"><img src="https://img.shields.io/badge/Aspect-16%3A9_%26_9%3A16-00D6A0?style=flat-square" alt="16:9 and 9:16" /></a>
  <a href="${repoRel}LICENSE"><img src="https://img.shields.io/badge/License-MIT-F59E0B?style=flat-square" alt="MIT License" /></a>
</p>`;

  return `<div align="center">

${buildLangBar(locale)}

<br/>

<img src="${docsRel}brand/logo-horizontal.svg" width="320" alt="SceneCode" />

### *Code it. Animate it. Tell stories.*

**${pack.studioLead}**

${badgesBar}

${pack.workflowLine}

<br/>

${pack.studioSub}

[scenecode.in](https://scenecode.in) · [@scenecode.in](https://instagram.com/scenecode.in) · [${pack.nav[1]}](#quick-start) · [${pack.nav[2]}](#styles) · [${pack.nav[3]}](#faq)

[**${pack.watchWithSound}**](${galleryUrl})

<br/>

<a href="${galleryUrl}">
  ${buildThemedPicture(`${docsRel}readme/cover-${assetLang}-dark.webp`, `${docsRel}readme/cover-${assetLang}-light.webp`, "SceneCode")}
</a>

</div>

---

${pack.whyHeading}

${pack.whyTable}

---

${featuredBlock}${sponsorBlock}<a id="quick-start"></a>

${pack.quickHeading}

${pack.quickIntro}

${pack.step1Title}

${pack.step1Desc}

\`\`\`text
${pack.installPrompt}
\`\`\`

${pack.skillsShDesc}

\`\`\`bash
npx skills add faizannn1m-bot/scenecode
\`\`\`

${pack.step2Title}

**${pack.promptYoutubeLabel}**

\`\`\`text
${pack.createPrompt}
\`\`\`

**${pack.promptLaunchLabel}**

\`\`\`text
${pack.launchCreatePrompt}
\`\`\`

<details>
<summary><b>${pack.manualDetailsSummary}</b></summary>

\`\`\`bash
git clone https://github.com/faizannn1m-bot/scenecode.git
cd scenecode
npm install

# Google Antigravity
agy plugin install .

# Claude Code
ln -s "$PWD/skills/scenecode" ~/.claude/skills/scenecode

# OpenAI Codex / Cursor
ln -s "$PWD/skills/scenecode" ~/.codex/skills/scenecode
\`\`\`

</details>

---

<a id="styles"></a>

${pack.catalogHeading}

${pack.catalogIntro}

${stationBlocks}---

<a id="faq"></a>

${pack.faqHeading}

${faqBlocks}

---

<a id="community"></a>

${pack.communityHeading}

${pack.communityBody}

${pack.sisterText}

**SceneCode:** [https://scenecode.in](https://scenecode.in) · [@scenecode.in](https://instagram.com/scenecode.in)

${pack.licenseHeading}

${pack.licenseText.replace("(LICENSE)", `(${repoRel}LICENSE)`)}
`;
}

export function buildReadmes() {
  const styles = loadAllStyles().map((s) => ({
    ...s,
    hasCard: fs.existsSync(path.join(REPO_ROOT, "docs/cards", `${s.id}.webp`)),
  }));
  const stations = groupByStation(styles);

  const i18nDir = path.join(REPO_ROOT, "docs/i18n");
  fs.mkdirSync(i18nDir, { recursive: true });

  const written = [];
  for (const loc of LOCALES) {
    const content = buildLocaleReadme(loc.code, styles, stations);
    if (loc.code === "en") {
      fs.writeFileSync(path.join(REPO_ROOT, "README.md"), content, "utf-8");
      written.unshift("README.md");
    } else {
      const relPath = path.join("docs/i18n", `README.${loc.code}.md`);
      fs.writeFileSync(path.join(REPO_ROOT, relPath), content, "utf-8");
      written.push(relPath);
    }
  }
  console.log(`Generated ${written.length} localized READMEs (${written.join(", ")}) for ${styles.length} styles.`);
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  buildReadmes();
}
