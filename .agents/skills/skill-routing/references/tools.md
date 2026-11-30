# Tools and references from the Install Open Design chat

[ภาษาไทย](tools.th.md)

Checked locally on 26 November 2026 against the items in source chat (`codex://threads/01a21698-267e-7f70-8cae-9698a6bbf6f4`). The table shows which files or CLIs were found and which local services answered HTTP in this check round. The license column is the SPDX value that GitHub reports for the main repository. For any asset, plugin or binary that is distributed, check that item's own LICENSE again.

Each Unit should first choose a skill based on the output it must deliver, then choose tools from this table based on the evidence required. For example, U004 uses `bma-contract-validation` with Spectral to check a spec, or uses Bruno when it must send real requests.

| Project | Primary users | Use when | Local evidence | Upstream license | Example paired skill |
| --- | --- | --- | --- | --- | --- |
| [Open Design](https://github.com/nexu-io/open-design) | U001 / Demo | Use the layout examples, resources and templates already verified in Kiro | Found `/Applications/Open Design.app` | Apache-2.0 | `frontend-ui-engineering` |
| [OpenSpec](https://github.com/Fission-AI/OpenSpec) | MOB | Read or review spec change proposals; let MBUFlow own the B001 scope | Found CLI `openspec` | MIT | `mbu-flow` |
| [Open Props](https://github.com/argyleink/open-props) | U001 | Apply the team-accepted CSS tokens to UI deliverables | Found `assets/vendor/open-props/open-props.min.css` | MIT | `bma-civic-ux` |
| [OpenAPI Specification](https://github.com/OAI/OpenAPI-Specification) | U004 / MOB | Reference the format of API contract documents | Reference standard | Apache-2.0 | `bma-contract-validation` |
| [Redocly CLI](https://github.com/Redocly/redocly-cli) | U004 | Check OpenAPI files when there is a spec to check | Found CLI `redocly` | MIT | `api-and-interface-design` |
| [Penpot](https://github.com/penpot/penpot) | U001 | Review designs and screen components together with the team | HTTP 200 · http://localhost:9001 | MPL-2.0 | `bma-civic-ux` |
| [Lucide](https://github.com/lucide-icons/lucide) | U001 | Place icons with Thai labels in the UI | Found `frontend-toolkit/node_modules/lucide-static/package.json` | See the upstream LICENSE | `frontend-ui-engineering` |
| [Google DESIGN.md](https://github.com/google-labs-code/design.md) | U001 / MOB | Review and exchange design requirements | Found CLI `designmd` | Apache-2.0 | `bma-civic-ux` |
| [Awesome DESIGN.md](https://github.com/VoltAgent/awesome-design-md) | U001 | Find reference design approaches and adapt them to public services | Found `references/awesome-design-md/README.md` | MIT | `impeccable` |
| [Mermaid](https://github.com/mermaid-js/mermaid) | All Units | Create diagrams from the text in the handover documents | Found CLI `mmdc` | MIT | `github-markdown-studio` |
| [D2](https://github.com/d2lang/d2) | All Units | Render architecture diagrams from D2 files | Found CLI `d2` | MPL-2.0 | `github-markdown-studio` |
| [draw.io](https://github.com/jgraph/drawio) | All Units | Edit diagrams manually and hand over the source files | Found `/Applications/draw.io.app` | Apache-2.0 | `documentation-and-adrs` |
| [Prism](https://github.com/stoplightio/prism) | U001 / U004 | Simulate HTTP from the agreed OpenAPI for isolated testing | Found CLI `prism` | Apache-2.0 | `bma-contract-validation` |
| [Spectral](https://github.com/stoplightio/spectral) | U004 | Check the API with the team's ruleset | Found CLI `spectral` | Apache-2.0 | `bma-contract-validation` |
| [Bruno](https://github.com/usebruno/bruno) | U004 | Test requests and responses from the real API or a mock | Found `/Applications/Bruno.app` | MIT | `bma-contract-validation` |
| [Mock Service Worker](https://github.com/mswjs/msw) | U001 | Control HTTP results in browser tests with fixtures | Found `frontend-toolkit/node_modules/msw/package.json` | MIT | `webapp-testing` |
| [Ajv](https://github.com/ajv-validator/ajv) | U002 / U003 / U004 | Validate JSON against a schema in fixtures or contract tests | Found CLI `ajv` | MIT | `bma-contract-validation` |
| [OpenRefine](https://github.com/OpenRefine/OpenRefine) | U003 | Reconcile names and duplicate values in data tables before checking evidence | HTTP 200 · http://localhost:3333 | BSD-3-Clause | `bma-data-quality` |
| [CKAN](https://github.com/ckan/ckan) | U003 | Explore dataset metadata in the catalog | HTTP 200 · https://localhost:8443 | See the upstream LICENSE | `bma-source-verification` |
| [Gitleaks](https://github.com/gitleaks/gitleaks) | All Units | Scan delivery files for secrets that may have leaked | Found CLI `gitleaks` | MIT | `security-and-hardening` |
| [SOPS](https://github.com/getsops/sops) | U004 / MOB | Manage config files that must be encrypted, within the permitted scope | Found CLI `sops` | MPL-2.0 | `security-and-hardening` |
| [OpenTelemetry](https://github.com/open-telemetry/opentelemetry-js) | U004 | Measure API traces or durations with personal data removed | Found `frontend-toolkit/node_modules/@opentelemetry/api/package.json` | Apache-2.0 | `observability-and-instrumentation` |
| [Cisco Skill Scanner](https://github.com/cisco-ai-defense/skill-scanner) | MOB / skill maintainer | Check the instructions and scripts of external skills before adopting them | Found CLI `skill-scanner` | See the upstream LICENSE | `anthropic-skill-creator` |
| [Marp](https://github.com/marp-team/marp-cli) | Demo | Render a deck from Markdown into a presentation file | Found CLI `marp` | MIT | `presentation-builder` |
| [Slidev](https://github.com/slidevjs/slidev) | Demo | Build web slides that need components or interactions | Found CLI `slidev` | MIT | `frontend-slides` |
| [OBS Studio](https://github.com/obsproject/obs-studio) | Demo | Record screen and audio for a backup video | Found `/Applications/OBS.app` | GPL-2.0 | `bma-demo-readiness` |
| [FFmpeg](https://github.com/FFmpeg/FFmpeg) | Demo | Cut, edit and check video files ready for delivery | Found CLI `ffmpeg` | See the upstream LICENSE | `hyperframes` |
| [W&B OpenUI](https://github.com/wandb/openui) | Outside the inference path | Check the resources available on the machine. The project's AI path uses Kiro only | HTTP 200 · http://localhost:7878 | Apache-2.0 | Use Kiro according to the Unit's task |
| [Open WebUI](https://github.com/open-webui/open-webui) | Outside the inference path | Separate the chat service on this machine from the BMA-Ready evaluation system | HTTP 200 · http://localhost:3000 | See the upstream LICENSE | Use Kiro according to the Unit's task |

## Official data sources for U003

[BMA Open Data, BMA Government Services, Info.go.th and BORA Guidebook](../../../../references/bma-government-sources.md) are sources for finding evidence. Use `bma-source-verification` every time to check the agency, rule scope, date, and the page or clause cited. A URL being in the registry does not confirm legal conditions.

## Skill sets and sources

[Task-based selection guide](../../../../SKILLS.md) lists 94 names in the [lockfile](../../../../skills-lock.json). The [original install script](../../../../.kiro/install-skills.sh) specifies the upstream of the copied-in sets. Use these two files to check what came with the actual folders. The [catalog](catalog.md) also includes user-level skills and the skills bundled in the app.

The sources named in the install records and lockfile are 28 repositories, linked to 81 skills in the workspace. The table uses the names declared in the metadata of the files found.

| Source repository | Skills in the Kiro workspace |
| --- | --- |
| [addyosmani/agent-skills](https://github.com/addyosmani/agent-skills) | `api-and-interface-design`, `incremental-implementation`, `code-simplification`, `code-review-and-quality`, `frontend-ui-engineering`, `accessibility-engineering`, `security-and-hardening`, `documentation-and-adrs`, `git-workflow-and-versioning`, `observability-and-instrumentation`, `shipping-and-launch`, `performance-optimization`, `browser-testing-with-devtools` |
| [anthropics/skills](https://github.com/anthropics/skills) | `webapp-testing`, `anthropic-skill-creator` |
| [CloudAI-X/threejs-skills](https://github.com/CloudAI-X/threejs-skills) | `threejs-fundamentals`, `threejs-geometry`, `threejs-materials`, `threejs-lighting`, `threejs-animation`, `threejs-performance`, `threejs-loaders`, `threejs-textures`, `threejs-interaction`, `threejs-shaders`, `threejs-postprocessing`, `threejs-asset-pipeline`, `threejs-react-three-fiber` |
| [ejklock/living-docs-skill](https://github.com/ejklock/living-docs-skill) | `living-docs` |
| [github/awesome-copilot](https://github.com/github/awesome-copilot) | `agent-architecture`, `openapi-to-application-code`, `doc-and-modernize`, `playwright-generate-test`, `webapp-testing-copilot` |
| [greensock/gsap-skills](https://github.com/greensock/gsap-skills) | `gsap-core`, `gsap-timeline`, `gsap-scrolltrigger`, `gsap-plugins` |
| [heygen-com/hyperframes](https://github.com/heygen-com/hyperframes) | `hyperframes` |
| [LottieFiles/motion-design-skill](https://github.com/LottieFiles/motion-design-skill) | `motion-design` |
| [magnus919/agent-skills](https://github.com/magnus919/agent-skills) | `software-architecture` |
| [mattpocock/skills](https://github.com/mattpocock/skills) | `grill-with-docs`, `improve-codebase-architecture`, `diagnosing-bugs`, `handoff`, `writing-for-agents` |
| [MengTo/Skills](https://github.com/MengTo/Skills) | `cinematic-scroll-storytelling`, `build-threejs-scroll-worlds`, `scroll-world-storytelling`, `scroll-scrubbed-visual-sequence`, `gsap-scrolltrigger-storytelling`, `scroll-scrubbed-word-reveal`, `staggered-word-reveal`, `masked-reveal`, `progressive-blur`, `glass-dark-ui`, `skeuomorphic-ui`, `build-awwwards-quality-sites` |
| [moonlight-lupin/agent-skills](https://github.com/moonlight-lupin/agent-skills) | `fact-checker` |
| [motionharvest/agent-skills](https://github.com/motionharvest/agent-skills) | `motion-web-design` |
| [mthines/agent-skills](https://github.com/mthines/agent-skills) | `animations` |
| [nextlevelbuilder/ui-ux-pro-max-skill](https://github.com/nextlevelbuilder/ui-ux-pro-max-skill) | `ui-ux-pro-max` |
| [obra/superpowers](https://github.com/obra/superpowers) | `test-driven-development`, `systematic-debugging`, `verification-before-completion` |
| [pbakaus/impeccable](https://github.com/pbakaus/impeccable) | `impeccable` |
| [pjhprojects/dynamic-decks-skill](https://github.com/pjhprojects/dynamic-decks-skill) | `dynamic-decks` |
| [promptfoo/promptfoo](https://github.com/promptfoo/promptfoo) | `promptfoo-evals` |
| [sgatwork/YC-Pitch-Deck](https://github.com/sgatwork/YC-Pitch-Deck) | `pitch-deck` |
| [thedesignproject/agent-skills](https://github.com/thedesignproject/agent-skills) | `presentation` |
| [vercel-labs/agent-skills](https://github.com/vercel-labs/agent-skills) | `web-design-guidelines` |
| [whale-devx/git-flowkit-skills](https://github.com/whale-devx/git-flowkit-skills) | `git-flowkit` |
| [whale-devx/github-markdown-studio-skills](https://github.com/whale-devx/github-markdown-studio-skills) | `github-markdown-studio` |
| [whale-devx/intelligent-model-router-skills](https://github.com/whale-devx/intelligent-model-router-skills) | `intelligent-model-router` |
| [whale-devx/mbu-flow-skills](https://github.com/whale-devx/mbu-flow-skills) | `mbu-flow` |
| [wshobson/agents](https://github.com/wshobson/agents) | `api-design-principles`, `architecture-patterns`, `nodejs-backend-patterns`, `prompt-engineering-patterns`, `before-you-build` |
| [zarazhangrui/frontend-slides](https://github.com/zarazhangrui/frontend-slides) | `frontend-slides` |

Another 12 originate from the [BMA v1.0.0 set](../../../../references/bma-skills-v1.0.0/). [presentation-builder](../../../../.kiro/skills/presentation-builder/SKILL.md) has only a local path in the lockfile, so its upstream and license cannot yet be confirmed from project data. The other 5 are the delivery skills of the four Units and skill-routing, which are maintained in this workspace.
