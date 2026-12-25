# Iron Ridge handoff

## What to preserve

The project began as a choice between tank and flight target practice. The tank won for simpler movement and accessible controls on iPhone. The design goal is realistic scenery with easy arcade controls. Keep the original range accessible when adding missions. The latest working local build opens Night Hunter. “Iron Ridge III” is the display title. The earlier URL suffixes ?v=3 through ?v=6 were cache-busting links to one mutable HTML file. They do not select old releases.

The owner could neither see the original chat attachments nor play a downloaded HTML file on iPhone. An authenticated HTTP preview solved the delivery problem in development. Prefer a tap-to-open HTTPS link and landscape layout. Physical iPhone Safari verification remains outstanding.

The owner also reported that every touch opened the menu. Focus loss was suspected. The earlier automatic menu-on-blur handler was replaced with input release on blur and visibility changes. Preserve that distinction, independent pointer capture for each thumb, pointer cancel cleanup and the drag threshold that distinguishes aiming from firing. Recheck them after control changes. Never infer real iPhone support from Chromium viewport tests.

The owner specifically asked for a close slow-motion projectile view on a kill. Only confirmed hits trigger it, including training targets. Misses retain the current view. The 3D shell, glow and impact are a replay of a hit already selected by raycasting. Scoring occurs at impact. Normal simulation pauses during the replay and then the previous view resumes. Changing this affects the timed challenge.

## Source of truth and inventory

| Files | Purpose |
| --- | --- |
| range.html | Canonical HTML, CSS, inline game logic and procedural art |
| build.cjs, package.json, package-lock.json | Required builder and dependency specifications |
| alpine.jpg, soil.jpg, normal.jpg, sunset.jpg, sand.jpg | All five required build textures. Preserve spelling, case and bytes |
| test.cjs, mobile-test.cjs, touch.cjs, flight.cjs, combat.cjs, night.cjs, win.cjs | Historical and current browser checks |
| README.md, HANDOFF.md, ROADMAP.md, DEPLOYMENT.md | Proposed migration documentation |
| Iron-Ridge.html, mobile/index.html | Generated standalone file and its manually copied preview equivalent |
| mobile/*.jpg | Previously linked screenshots. Keep these if preserving old screenshot routes |

The large alps.jpg and dusk.jpg originals were resized to make alpine.jpg and sunset.jpg. sky.jpg was exploratory. assets.json was a search result. Other root JPEGs are captures or previews. None are additional build inputs. Textures came from Poly Haven's [Alps Field](https://polyhaven.com/a/alps_field), [Qwantani Sunset](https://polyhaven.com/a/qwantani_sunset), [Rocky Terrain 02](https://polyhaven.com/a/rocky_terrain_02) diffuse and OpenGL normal maps, and [Sandy Gravel 02](https://polyhaven.com/a/sandy_gravel_02) diffuse. Retain the actual local derivatives to reproduce the checked build.

original.html, v4.html and v5.html are older snapshots. upgrade.py, follow.py, integrate.py and night.py are one-time text transformations. battle.js and night.js are intermediate fragments already integrated into range.html. **Do not rerun those transformations on current source.** They can overwrite newer work. Keep historical files separate pending owner review. Exclude node_modules, scratch data, cloud metadata and credentials from any proposed commit.

## How the game works

- Three.js uses one scene, perspective camera and WebGL renderer. The build replaces the THREE marker and quoted asset names. Check the generated output after renaming any texture. The builder does not check that a replacement succeeded.
- start(i) resets state. Stable indices are 0 practice, 1 timed sprint, 2 long range, 3 qualification, 4 free roam, 5 Dusk Patrol and 6 Night Hunter. The mode list, numeric comparisons and tests depend on this order. setupBattle and nightSetup control scene visibility and lighting.
- frame updates input, tank pose, camera, targets, HUD and battle state. shoot selects a hit through the reticle. follow and film run the replay. battle manages enemy patrols, incoming warnings, health and the objective. Four undodged hits disable a full-health tank. Dusk has three enemies and Night has five.
- optics uses a canvas filter and enemy material emission. Night vision and thermal are simulated. Village buildings are scenery. Hit testing ignores buildings and does not simulate armor or ballistic penetration. Enemy patrols follow scripted routes. Progress is in memory only.
- The menu, HUD, Web Audio cannon sound, input and simulation share global state. There is no separate engine process. A few handlers rely on browser globals created by HTML IDs.

## Instructions for the next developer

Start with a clean build and verify its hash against the checkpoint in DEPLOYMENT.md. Compare the actual Git checkout before copying any files over it. Preserve unrelated remote work. Read the browser checks before running them because several generate screenshots in their working directory. Recheck normal and thermal views, ability to resume, a missed shot, replay return, simultaneous drive and aim, victory, defeat, and switching from Night to Dusk and practice. Keep a physical iPhone pass separate from emulation. See ROADMAP.md for limitations and optional ideas.
