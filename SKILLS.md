# Choose a skill based on the task in BMA-Ready

[ภาษาไทย](SKILLS.th.md)

Once the user confirms the prompt from [Prompter](.kiro/skills/prompter/SKILL.md), call [/skill-routing](.kiro/skills/skill-routing/SKILL.md) with the confirmed prompt, or start from a Unit in the table below. All four Units use this router when starting work and when changing what they will deliver. See [the list of all sources, including Open Design](.agents/skills/skill-routing/references/catalog.md) and [the tool registry from the Install Open Design chat](.agents/skills/skill-routing/references/tools.md)

Start with **what you must deliver**. If you are responsible for the whole piece, call the Unit's delivery skill in Kiro and state the outcome you want to see. If the task is specific, such as fixing Thai button text, you can choose a specialist skill right away.

| What you want to do | Start with | Add when… |
| --- | --- | --- |
| Let people fill in the form and edit their answers on mobile | [agent-unit-001](.kiro/skills/agent-unit-001/SKILL.md) | Design the page sequence with `bma-civic-ux` · adjust the text with `bma-thai-copywriting` · check keyboard usability with `accessibility-engineering` |
| Have the system ask follow-up questions when the information is not yet sufficient to assess. | [agent-unit-002](.kiro/skills/agent-unit-002/SKILL.md) | Select the service with `bma-service-router` · determine status with `bma-readiness` · check results against sample cases with `bma-prompt-evaluation` |
| Find which coffee shop conditions the official handbook supports. | [agent-unit-003](.kiro/skills/agent-unit-003/SKILL.md) | Check sources with `bma-source-verification` · separate conditions with `bma-rule-extraction` · check completeness with `bma-data-quality` |
| Connect the API so the web app receives assessment results from Kiro. | [agent-unit-004](.kiro/skills/agent-unit-004/SKILL.md) | Validate the data format with `bma-contract-validation` · handle timeouts with `bma-kiro-integration` · check evidence before the demo with `bma-demo-readiness` |

**Examples that work now** Type in Kiro: `/agent-unit-003 ตรวจว่าหลักฐานสำหรับกรณีร้านกาแฟครบไหม ระบุแหล่งที่ยังขาดและ skill ที่เลือกใช้` If work is blocked on a contract, fixture, or file ownership, open the [MOB checklist](MOB-CHECKLIST.md) and use `mbu-flow` to help decide the scope.

## When several skills seem applicable

| If you encounter this situation | How to choose |
| --- | --- |
| Not sure which Unit to use | State the end result, such as a screen, a verdict, evidence, or an API. If the work spans several Units and the interfaces must be agreed, start with `mbu-flow` |
| Choosing a "service" or a "model" | Use `bma-service-router` for citizen cases. Use `intelligent-model-router` for model selection only when there are options permitted in Kiro. |
| Found that the assessment result is wrong | If the source data or rules are wrong, have U003 check the evidence. If the engine still answers incorrectly after being given the correct rules, have U002 write test cases. If the API returns the correct value but the screen shows a value from a previous round, have U001 test the handling of consecutive answer edits. |
| Testing the web app | Use `webapp-testing` to test the running flow. Use `playwright-generate-test` when you need repeatable test files, or `browser-testing-with-devtools` when you need to inspect the DOM, network, or console. |
| Preparing the demo | Use `pitch-deck` when you need to structure the story so the judges understand it. Use `frontend-slides` when you need to build web slides, and use `bma-demo-readiness` when you need to prove that the demo path actually runs. |
| Working on motion or 3D | Open the sections at the end of the handbook when there is a clearly specified visual task, such as binding visuals to page scrolling or fixing a slow-loading model. Core form and assessment work starts from the Units in the first table. |

## Index by task

As of 30 November 2026, the `SKILL.md` file was found in the Kiro workspace for all 95 names in [skills-lock.json](skills-lock.json), plus the 4 delivery skills in the table above and 1 router, for a total of 100 names. The index below gives the reason for choosing each skill individually. The names shown come from the skill metadata and link to the folders actually installed. This check covers files and links only; check the readiness of any supplementary tools when you use that skill.

U004's database or bucket work can still call `neon-postgres` or `neon-object-storage` installed at user level. The total of 100 counts this workspace only.

<details>
<summary>Plan, split work, and deliver (9 skills)</summary>

| Use when | Skill |
| --- | --- |
| Turn each new request into a prompt for the user to confirm before work begins. | [prompter](.kiro/skills/prompter/SKILL.md) |
| Use before starting to build an MVP web page or a large feature, to check risks in demand, positioning, revenue, trust, and adoption. | [before-you-build](.kiro/skills/before-you-build/SKILL.md) |
| Use when you want the plan or design questioned intensively until it is clear, while creating ADRs and a glossary at the same time. | [grill-with-docs](.kiro/skills/grill-with-docs/SKILL.md) |
| Use to plan software delivery from an idea, PRD, feature, or bug into parallel, contract-first units of work, with GitHub tickets and a verification plan. Jira and automatic deployment are not supported. | [mbu-flow](.kiro/skills/mbu-flow/SKILL.md) |
| When taking on a Unit's work, you must define the files that may be edited, use separate test fixtures, and hand the results to the integration team. | [bma-unit-delivery](.kiro/skills/bma-unit-delivery/SKILL.md) |
| Use when editing multiple files or when the work is too large for a single pass. Split it into small pieces that can be verified step by step, or release it behind a feature flag. | [incremental-implementation](.kiro/skills/addy-incremental-implementation/SKILL.md) |
| Use to summarize the current conversation into a handoff document so the next agent or teammate can continue the work. | [handoff](.kiro/skills/handoff/SKILL.md) |
| Use to prepare and review the live demo, pitch, submission, and backup video of BMA-Ready, based on real evidence and the judges' criteria. | [bma-demo-readiness](.kiro/skills/bma-demo-readiness/SKILL.md) |
| Use before going live, when you need a pre-launch checklist, monitoring setup, a phased rollout plan, and a rollback plan. | [shipping-and-launch](.kiro/skills/addy-shipping-and-launch/SKILL.md) |

</details>

<details>
<summary>Build screens and check UX · U001 (9 skills)</summary>

| Use when | Skill |
| --- | --- |
| Use to design, build, and review Thai-language citizen service screens, forms that respond to all screen sizes, additional-information request statuses, and accessible checklists. | [bma-civic-ux](.kiro/skills/bma-civic-ux/SKILL.md) |
| Use to write and review Thai text that citizens can read easily, such as labels, error messages, checklist descriptions, source notices, and accessibility text. | [bma-thai-copywriting](.kiro/skills/bma-thai-copywriting/SKILL.md) |
| Use to build or fix production-grade UI that is accessible, responsive across all sizes, and handles state and components well, so it does not look like generic AI-made work. | [frontend-ui-engineering](.kiro/skills/addy-frontend-ui-engineering/SKILL.md) |
| Use to audit existing pages or components against WCAG 2.2 AA with axe-core or pa11y, and fix screen reader and contrast issues before release. | [accessibility-engineering](.kiro/skills/addy-accessibility-engineering/SKILL.md) |
| Use to design, critique, polish, or improve the look of a frontend, including hierarchy, layout, typography, color, motion, UX text, and design system documentation. | [impeccable](.kiro/skills/impeccable/SKILL.md) |
| Use to look up style, palette, font, and UX guidance locally, to design or fix web, mobile, and desktop UI according to the stack in use. | [ui-ux-pro-max](.kiro/skills/ui-ux-pro-max/SKILL.md) |
| Use to review UI code against the Web Interface Guidelines when asked to check UX, accessibility, or compare against good practice. | [web-design-guidelines](.kiro/skills/web-design-guidelines/SKILL.md) |
| Use to build dark-mode frosted-glass UI, translucent cards, and gradient and glowing borders while keeping it readable. It differs from skeuomorphic-ui, which uses raised and recessed surfaces like real objects. | [glass-dark-ui](.kiro/skills/glass-dark-ui/SKILL.md) |
| Use to build UI surfaces that look like real objects, raised, recessed, plastic or metal, with layered shadows, reflective edges, and fine detail. It differs from glass-dark-ui, which emphasizes transparency. | [skeuomorphic-ui](.kiro/skills/skeuomorphic-ui/SKILL.md) |

</details>

<details>
<summary>Build the assessment system and prompt tests · U002 (7 skills)</summary>

| Use when | Skill |
| --- | --- |
| Use to route Thai-language government service requests to the correct service code and district area, ask for clarification when a request is ambiguous or involves multiple services, and reject unsupported requests. | [bma-service-router](.kiro/skills/bma-service-router/SKILL.md) |
| Use to assess a citizen's readiness for a supported service from the evidence provided, extract facts, ask for more information, and produce a cautious checklist that explains what is missing. | [bma-readiness](.kiro/skills/bma-readiness/SKILL.md) |
| Use to evaluate Kiro prompts and readiness outputs with fixtures, deterministic assertions, regression cases against the real Kiro, and source citation checks. | [bma-prompt-evaluation](.kiro/skills/bma-prompt-evaluation/SKILL.md) |
| Use to improve or design prompts, few-shot chain-of-thought templates, and to fix prompt problems for production LLM-based apps. | [prompt-engineering-patterns](.kiro/skills/prompt-engineering-patterns/SKILL.md) |
| Use when a Promptfoo suite is already defined and you want to rerun the cases, using fixtures or Kiro targets the team has permitted. | [promptfoo-evals](.kiro/skills/promptfoo-evals/SKILL.md) |
| Use when you need advice on choosing among several Kiro models you are permitted to use and must pick the one that fits the task. The user or team decides whether to use the result. | [intelligent-model-router](.kiro/skills/intelligent-model-router/SKILL.md) |
| Use to design an AI agent architecture from requirements discovery, or to detect defects in an existing agent, limited to architecture only. Do not write code. | [agent-architecture](.kiro/skills/agent-architecture/SKILL.md) |

</details>

<details>
<summary>Verify evidence and create rules · U003 (4 skills)</summary>

| Use when | Skill |
| --- | --- |
| Use to search and verify government service requirements from official sources, with source dates, conflicts and provenance, recording evidence without summarizing legal provisions. | [bma-source-verification](.kiro/skills/bma-source-verification/SKILL.md) |
| Use to convert reviewed official service manuals into sub-condition rules, specifying actors, scope of application and provenance, for the service directory, without summarizing legal provisions. | [bma-rule-extraction](.kiro/skills/bma-rule-extraction/SKILL.md) |
| Use to check the quality of service data and rules, including schema, codes, provenance, scope, conflicts, coverage, missing values, privacy and release readiness. | [bma-data-quality](.kiro/skills/bma-data-quality/SKILL.md) |
| Use for claim-by-claim fact-checking against multiple independent sources, assigning confidence levels and producing a report with citations. This differs from bma-source-verification, which focuses on government service requirements. | [fact-checker](.kiro/skills/fact-checker/SKILL.md) |

</details>

<details>
<summary>Build integration APIs and design architecture · U004 or MOB (12 skills)</summary>

| Use when | Skill |
| --- | --- |
| Use to check BMA-Ready HTTP contracts and modules, shared SHA-256 hash values, response schemas, rule application and cross-unit interface compatibility. | [bma-contract-validation](.kiro/skills/bma-contract-validation/SKILL.md) |
| Use to connect a logged-in Kiro CLI on the backend: invoke it headless with restricted permissions, convert the output, validate it, and recover from failures while notifying the user. | [bma-kiro-integration](.kiro/skills/bma-kiro-integration/SKILL.md) |
| Use to design stable APIs, module boundaries and type contracts between frontend and backend, covering REST and GraphQL. | [api-and-interface-design](.kiro/skills/addy-api-and-interface-design/SKILL.md) |
| Use to design or review REST and GraphQL specifications and to set API design standards that are easy to use and maintain. | [api-design-principles](.kiro/skills/api-design-principles/SKILL.md) |
| Use to build Node.js servers with Express or Fastify, including middleware, error handling, authentication and database integration. | [nodejs-backend-patterns](.kiro/skills/nodejs-backend-patterns/SKILL.md) |
| Use to generate a complete application from an existing OpenAPI specification. | [openapi-to-application-code](.kiro/skills/openapi-to-application-code/SKILL.md) |
| Use to apply Clean, Hexagonal and DDD in a new microservice, separate bounded contexts from a monolith, or fix circular dependencies between layers. | [architecture-patterns](.kiro/skills/architecture-patterns/SKILL.md) |
| Use to select and review system-level architecture, compare a modular monolith with services, design distributed consistency, and review critical architecture. | [software-architecture](.kiro/skills/software-architecture/SKILL.md) |
| Use to scan code for opportunities to deepen the structure, summarize them in an HTML report, then drill into the items selected. | [improve-codebase-architecture](.kiro/skills/improve-codebase-architecture/SKILL.md) |
| Use to check and harden code security, including input, authentication, sessions, personal data, OWASP and dependency vulnerabilities. | [security-and-hardening](.kiro/skills/addy-security-and-hardening/SKILL.md) |
| Use to add logs, metrics, tracing and alerts when you need evidence that the live system is working correctly, or when you cannot find the cause of a problem that has already occurred. | [observability-and-instrumentation](.kiro/skills/addy-observability-and-instrumentation/SKILL.md) |
| Use when you suspect a slowdown or need to tune Core Web Vitals, load time, N+1 queries and bottlenecks found by profiling, on both frontend and backend. | [performance-optimization](.kiro/skills/addy-performance-optimization/SKILL.md) |

</details>

<details>
<summary>Test, find root causes and review code · every Unit as needed (10 skills)</summary>

| Use when | Skill |
| --- | --- |
| Use before writing the actual code for a feature or bug fix, by writing tests first following the TDD cycle. | [test-driven-development](.kiro/skills/test-driven-development/SKILL.md) |
| Use when you find a bug, a failing test or unexpected behavior, to find the cause systematically before proposing a fix. | [systematic-debugging](.kiro/skills/systematic-debugging/SKILL.md) |
| Use for hard bugs or performance regressions, where you must loop through diagnosis when given a debug command or a report that something is broken, failing or slow. | [diagnosing-bugs](.kiro/skills/diagnose/SKILL.md) |
| Test user flows on a locally running website with Playwright, such as filling in forms, clicking buttons and checking results. | [webapp-testing](.kiro/skills/webapp-testing/SKILL.md) |
| Use the Playwright MCP approach to inspect web pages when the MCP is available in Kiro. | [webapp-testing-copilot](.kiro/skills/webapp-testing-copilot/SKILL.md) |
| Use to inspect in a real browser through the already configured Chrome DevTools MCP, viewing the DOM, console errors, network and performance. | [browser-testing-with-devtools](.kiro/skills/addy-browser-testing-with-devtools/SKILL.md) |
| Use to generate Playwright tests from specified scenarios via the Playwright MCP. | [playwright-generate-test](.kiro/skills/playwright-generate-test/SKILL.md) |
| Use for multi-dimensional code review before merging into the main branch, covering diffs, PRs and code written by agents or people. | [code-review-and-quality](.kiro/skills/addy-code-review-and-quality/SKILL.md) |
| Use to reduce the complexity of already-working code so it is easier to read, for example by reducing nesting, without changing behavior. | [code-simplification](.kiro/skills/addy-code-simplification/SKILL.md) |
| Use before saying work is done, fixed or passing, and before committing or opening a PR. You must run verification commands and confirm the results first. | [verification-before-completion](.kiro/skills/verification-before-completion/SKILL.md) |

</details>

<details>
<summary>Handle Git, documentation and team skill maintenance (8 skills)</summary>

| Use when | Skill |
| --- | --- |
| Use to plan and check branch names, Conventional Commits, PR descriptions, squash messages, versions, changelogs and workflow templates, without publishing unless authorized. | [git-flowkit](.kiro/skills/git-flowkit/SKILL.md) |
| Use to organize git work, including commits, branches, PRs, splitting messy work into small commits, and choosing versions, tags or writing changelogs. | [git-workflow-and-versioning](.kiro/skills/addy-git-workflow-and-versioning/SKILL.md) |
| Use to write, improve and check Markdown on GitHub, including documents, guides, runbooks, tables, Mermaid and illustrations, so they are readable and match the evidence. | [github-markdown-studio](.kiro/skills/github-markdown-studio/SKILL.md) |
| Use to record ADRs and documentation when changing an API or shipping a feature, to check for old documents that no longer match the code, and to set up checks that prevent stale documentation. | [documentation-and-adrs](.kiro/skills/addy-documentation-and-adrs/SKILL.md) |
| Use to set up and maintain project-wide decision records, such as ADRs, PRDs, a constitution, research and Mermaid diagrams, so each topic has a single home and the index stays accurate. | [living-docs](.kiro/skills/living-docs/SKILL.md) |
| Use to read local code to produce verifiable architecture documentation, or to plan phased improvement, migration and upgrade of a system. | [doc-and-modernize](.kiro/skills/doc-and-modernize/SKILL.md) |
| Use to write or edit documents that agents read, such as skills, AGENTS.md or CLAUDE.md. | [writing-for-agents](.kiro/skills/writing-for-agents/SKILL.md) |
| Use to create, edit, measure and tune skill descriptions by running evals and comparing performance. | [anthropic-skill-creator](.kiro/skills/skill-creator/SKILL.md) |

</details>

<details>
<summary>Prepare pitch, slides and video (6 skills)</summary>

| Use when | Skill |
| --- | --- |
| Use to write or review YC-style startup pitch slide content: what each slide should contain and how to tell the story to investors. | [pitch-deck](.kiro/skills/yc-pitch-deck/SKILL.md) |
| Use to create clearly communicating web slides, starting from a message summary before design, supporting data-driven narratives, or converting PPT to web. | [presentation-builder](.kiro/skills/presentation-builder/SKILL.md) |
| Use to create single-file HTML/CSS/JS slides with animation, keyboard or touch navigation, and bullet points revealed one at a time. | [presentation](.kiro/skills/presentation/SKILL.md) |
| Use to create animated HTML slides from scratch or convert them from PowerPoint, helping non-designers choose a style from visual examples. | [frontend-slides](.kiro/skills/frontend-slides/SKILL.md) |
| Use to create single-file HTML slides that work offline, with counting numbers, animated charts, interactive controls, speaker notes, a presenter window and PDF export. | [dynamic-decks](.kiro/skills/dynamic-decks/SKILL.md) |
| Use for creating, editing, animating, and rendering video from HTML, such as explainer videos, captions, charts, and vertical clips. | [hyperframes](.kiro/skills/hyperframes/SKILL.md) |

</details>

<details>
<summary>Storytelling pages and motion work, when within the scope of the task (16 skills)</summary>

| Use when | Skill |
| --- | --- |
| Use for building premium, motion-focused marketing sites, portfolios, or landing pages with GSAP, smooth scrolling, and optionally Three.js. | [build-awwwards-quality-sites](.kiro/skills/build-awwwards-quality-sites/SKILL.md) |
| Use for designing animations, transitions, and micro-interactions according to the principles of timing, easing, and sequencing. Works with any animation tool. | [motion-design](.kiro/skills/motion-design/SKILL.md) |
| Use after the visual identity and the website-build prompt are ready, to create a Vite project with GSAP and Lenis, with animation on every section of the page. | [motion-web-design](.kiro/skills/motion-web-design/SKILL.md) |
| Use for writing smooth CSS animations, such as hover, View Transitions, scroll-driven, reduced motion, and skeleton loaders that make the interface feel faster. | [animations](.kiro/skills/animations/SKILL.md) |
| Use for building cinematic scrolling pages with Lenis and ScrollTrigger, such as stacked cards, parallax, animated text, and preloaders. | [cinematic-scroll-storytelling](.kiro/skills/cinematic-scroll-storytelling/SKILL.md) |
| Use for converting long articles or narratives into cinematic scrolling pages using Three.js video or HTML/SVG. Differs from build-threejs-scroll-worlds, which focuses on continuous 3D worlds. | [scroll-world-storytelling](.kiro/skills/scroll-world-storytelling/SKILL.md) |
| Use when the core GSAP API is needed, such as to, from, fromTo, easing, stagger, and matchMedia for reduced motion. | [gsap-core](.kiro/skills/gsap-core/SKILL.md) |
| Use for ordering and sequencing GSAP animations with timelines, positioning, overlapping, and playback control. | [gsap-timeline](.kiro/skills/gsap-timeline/SKILL.md) |
| Use when GSAP plugins are needed, such as Flip, Draggable, SplitText, ScrollSmoother, SVG, or plugin registration. | [gsap-plugins](.kiro/skills/gsap-plugins/SKILL.md) |
| Use for scroll-based animation with ScrollTrigger, such as parallax, pin, scrub, and sections pinned to the screen. | [gsap-scrolltrigger](.kiro/skills/gsap-scrolltrigger/SKILL.md) |
| Use for building pinned product storytelling with ScrollTrigger, revealing the UI step by step, and transitioning smoothly between sections. | [gsap-scrolltrigger-storytelling](.kiro/skills/gsap-scrolltrigger-storytelling/SKILL.md) |
| Use for creating transformation visuals that play forward and backward with scrolling, using video, canvas image sequences, or SVG, such as product assembly or object rotation. | [scroll-scrubbed-visual-sequence](.kiro/skills/scroll-scrubbed-visual-sequence/SKILL.md) |
| Use for text that appears word by word on scroll, keeping links and readability intact when motion is reduced. Differs from masked-reveal, which starts when the text enters the screen. | [scroll-scrubbed-word-reveal](.kiro/skills/scroll-scrubbed-word-reveal/SKILL.md) |
| Use for headings or text revealed word by word through an overflow mask with GSAP ScrollTrigger when entering the viewport. | [masked-reveal](.kiro/skills/masked-reveal/SKILL.md) |
| Use for text in which each word fades in and floats up gently using IntersectionObserver, for headings and short text, without relying on GSAP. | [staggered-word-reveal](.kiro/skills/staggered-word-reveal/SKILL.md) |
| Use for creating a progressive blur at the top or bottom edge of the screen using multiple layers of CSS backdrop-filter and masks. | [progressive-blur](.kiro/skills/progressive-blur/SKILL.md) |

</details>

<details>
<summary>3D scene work, when assigned to this area (14 skills)</summary>

| Use when | Skill |
| --- | --- |
| Use for building continuous 3D worlds where the camera, lighting, and objects change with scrolling in chapters, such as portfolios or spatial storytelling. | [build-threejs-scroll-worlds](.kiro/skills/build-threejs-scroll-worlds/SKILL.md) |
| Use for setting up a basic Three.js scene: camera, renderer, animation loop, resizing, and object placement. | [threejs-fundamentals](.kiro/skills/threejs-fundamentals/SKILL.md) |
| Use for creating and adjusting Three.js geometry, such as 3D text, custom vertices, instancing, and large numbers of points or lines. | [threejs-geometry](.kiro/skills/threejs-geometry/SKILL.md) |
| Use for selecting and adjusting Three.js materials, such as PBR, toon, unlit, blending, and environment response. | [threejs-materials](.kiro/skills/threejs-materials/SKILL.md) |
| Use for managing Three.js textures, such as image loading, color space, UV, cubemap, render targets, and memory reduction. | [threejs-textures](.kiro/skills/threejs-textures/SKILL.md) |
| Use for adding or adjusting lighting and shadows in Three.js, fixing shadow acne, and setting up HDR environment lighting. | [threejs-lighting](.kiro/skills/threejs-lighting/SKILL.md) |
| Use for loading models, textures, and HDR in Three.js, such as glTF with compression, progress, caching, and memory release. | [threejs-loaders](.kiro/skills/threejs-loaders/SKILL.md) |
| Use for reducing the size of glTF models and inspecting them with gltf-transform before loading, including texture compression and configuring the loader to match the output. | [threejs-asset-pipeline](.kiro/skills/threejs-asset-pipeline/SKILL.md) |
| Use for making 3D objects interactive with raycasting, camera controls, dragging, hovering, and selection. | [threejs-interaction](.kiro/skills/threejs-interaction/SKILL.md) |
| Use for Three.js animation, such as keyframes, skeletons, morph targets, playing glTF clips, and blending clips. | [threejs-animation](.kiro/skills/threejs-animation/SKILL.md) |
| Use for writing GLSL or TSL, such as custom materials, effects, and vertex movement in shaders. | [threejs-shaders](.kiro/skills/threejs-shaders/SKILL.md) |
| Use for adding post-processing effects in Three.js, such as bloom, depth of field, color grading, and full-screen effects. | [threejs-postprocessing](.kiro/skills/threejs-postprocessing/SKILL.md) |
| Use for measuring and speeding up Three.js scenes that stutter or consume too much memory, reducing draw calls with instancing, LOD, and shadow tuning. | [threejs-performance](.kiro/skills/threejs-performance/SKILL.md) |
| Use for building Three.js scenes in React with React Three Fiber and drei, covering JSX, hooks, pointer events, and performance. | [threejs-react-three-fiber](.kiro/skills/threejs-react-three-fiber/SKILL.md) |

</details>
