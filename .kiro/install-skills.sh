#!/bin/zsh
# Copies selected skills from shallow clones into .kiro/skills
R=$KIROCREW_SCRATCH/repos
W=/Users/pakawat/workplace/Work/hackathon-bma-ready/.kiro/skills
LOG=$KIROCREW_SCRATCH/log.txt
mkdir -p $W; : > $LOG
inst(){
  local repo=$1 name=$2 dest=${3:-$2} src d
  src=""
  for d in $(find $R/$repo -type d -name "$name" -not -path '*/node_modules/*' -not -path '*/tests/*' -not -path '*/.claude/*' -not -path '*/.cursor/*' -not -path '*/examples/*' 2>/dev/null | awk '{print length, $0}' | sort -n | cut -d' ' -f2-); do
    if [ -f $d/SKILL.md ]; then src=$d; break; fi
  done
  if [ -z "$src" ]; then echo "MISSING $repo $name" >> $LOG; return; fi
  rm -rf $W/$dest; cp -R $src $W/$dest; echo "OK $dest" >> $LOG
}
inst whale-devx_mbu-flow-skills mbu-flow
for n in test-driven-development systematic-debugging verification-before-completion; do inst obra_superpowers $n; done
for n in api-and-interface-design incremental-implementation code-simplification code-review-and-quality frontend-ui-engineering accessibility-engineering security-and-hardening documentation-and-adrs git-workflow-and-versioning observability-and-instrumentation shipping-and-launch performance-optimization browser-testing-with-devtools; do inst addyosmani_agent-skills $n addy-$n; done
for n in api-design-principles architecture-patterns nodejs-backend-patterns prompt-engineering-patterns before-you-build; do inst wshobson_agents $n; done
inst magnus919_agent-skills software-architecture
for n in agent-architecture openapi-to-application-code doc-and-modernize playwright-generate-test; do inst github_awesome-copilot $n; done
inst github_awesome-copilot webapp-testing webapp-testing-copilot
inst anthropics_skills webapp-testing
inst anthropics_skills skill-creator
inst promptfoo_promptfoo promptfoo-evals
inst moonlight-lupin_agent-skills fact-checker
for n in grill-with-docs improve-codebase-architecture diagnose handoff writing-for-agents; do inst mattpocock_skills $n; done
inst ejklock_living-docs-skill living-docs
inst pbakaus_impeccable impeccable
inst vercel-labs_agent-skills web-design-guidelines
inst nextlevelbuilder_ui-ux-pro-max-skill ui-ux-pro-max
for n in cinematic-scroll-storytelling build-threejs-scroll-worlds scroll-world-storytelling scroll-scrubbed-visual-sequence gsap-scrolltrigger-storytelling scroll-scrubbed-word-reveal staggered-word-reveal masked-reveal progressive-blur glass-dark-ui skeuomorphic-ui build-awwwards-quality-sites; do inst MengTo_Skills $n; done
for n in threejs-fundamentals threejs-geometry threejs-materials threejs-lighting threejs-animation threejs-performance threejs-loaders threejs-textures threejs-interaction threejs-shaders threejs-postprocessing threejs-asset-pipeline threejs-react-three-fiber; do inst CloudAI-X_threejs-skills $n; done
for n in gsap-core gsap-timeline gsap-scrolltrigger gsap-plugins; do inst greensock_gsap-skills $n; done
inst LottieFiles_motion-design-skill motion-design
inst mthines_agent-skills animations
inst motionharvest_agent-skills motion-web-design
inst zarazhangrui_frontend-slides frontend-slides
inst pjhprojects_dynamic-decks-skill dynamic-decks
inst thedesignproject_agent-skills presentation
inst heygen-com_hyperframes hyperframes
mkdir -p $W/yc-pitch-deck && cp -R $R/sgatwork_YC-Pitch-Deck/. $W/yc-pitch-deck/ && rm -rf $W/yc-pitch-deck/.git && echo "OK yc-pitch-deck" >> $LOG
grep -v '^OK' $LOG
echo "installed: $(grep -c '^OK' $LOG)"
