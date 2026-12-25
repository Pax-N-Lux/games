# Ridgewater developer handoff

## What was previously known from the conversation

The game started as a miniature golf experiment. The owner explicitly pivoted to real golf. Gridiron 3D was a separate earlier project. Do not treat old putting ramps, novelty courses or football assets as missing Ridgewater files.

An earlier workspace lost its source. The team reconstructed the game from conversation history and regenerated the imagery. The recovered v8 used simpler physics and audio than the lost build. Subsequent iterations changed the game again. Preserve the editable v15 source alongside an offline build. There is no verified chain of Git commits connecting these versions.

- **v9** replaced two rows of similar fairways with two loops around a clubhouse. A memorable coastline, distinct choices and the ability to explore the whole course matter to the owner. The map, drone and gameplay must agree. Scorecard lengths follow routing and can exceed direct distance to the pin.
- **v10 and v12** corrected separate putting and full-swing alignment problems. A 31-foot putt with Marcus exposed floating shoes, a misplaced putter and a cap obscuring the cup. The driver still missed after the first fix. Check all four players at address and impact on phone and desktop. Alex's driver extends past its image cell. Preserve the special crop.
- **v11 and v13** made the chase view a signature feature. Stay close, directly behind the actual trajectory, including on replay. The owner wants to watch the dimples rotate. Spin is deliberately slowed and exaggerated for visibility. Keep the cup visible on putts.
- **v11 and v14** made bunkers and trees consequential. The hole 3 bunker used to let balls bounce out. Sand now absorbs first ground contact, including a hop or roll in. Foliage slows shots and trunks deflect them. Preserve clear lanes under, between and above trees. The recommended tee lines on 5 and 7 were changed after tree collisions made the old suggestions land in water.
- **v15** added locally synthesized wind, surf, birds, club sounds, rushing air and impacts. Leaf rustle and a wooden knock should be distinguishable. Replay uses the shot clock. Muting must silence ambience too.

Mouse swing is the preferred default. Preserve the alternative controls, optional golfer visibility and the four distinct profile choices. The owner wanted realistic scenery and different strokes for putting, pitching and driving. The four golfers share gameplay rules.

## Source map

The root redirect and every file below in `output/golf/` belong together.

| Files | Role |
| --- | --- |
| index.html, drone.html | Identical markup, embedded styles, controls and script reference. Path and query parameters determine startup. |
| golf.js | Course data, rendering, game state, physics, input, audio and scoring |
| players.png | Four portraits in picker order |
| p0.png, p1.png, p2.png, p3.png | Alex Reed, Marcus Cole, Mateo Cruz and Lukas Berg. Five frames per row, with full swing, putting and wedge rows. |
| ridge.jpg, turf.jpg | Panorama and grass. Source comment credits Poly Haven CC0. Confirm original asset records before redistribution. |
| coast.png, trees.png | Shore texture and tree strip. These and the golfer images were regenerated during recovery. Keep the exact binaries. |

The original generation inputs and full licensing records are not part of this snapshot. No project-wide license was inferred.

## How to work on the game

Start at the image loader at the end of golf.js. The seeded build creates a Canvas 2D atlas, shoreline mask and grove. The renderer projects a textured ground plane and tree sprites. Elevation affects the physics and putting grid more than the visible landscape. Keep layout scorecard data aligned with plans, the local-to-world transforms, surface tests and hazard drawing. Trees use approximate volumes indexed per hole. The water mask and hazards determine the actual lie.

Follow hole → ready → setup → simulate → begin → animate → finish. Simulation precomputes a track in yards at 120 steps per second. Airborne playback initially runs at half speed. Replay must not count another stroke. Penalties return to the prior lie. The game caps a hole at par plus six. Audio cues are separate from the physics contacts. Avoid changing the seeded course generator for cosmetic randomness.

The stance and swings arrays depend on exact sprite pixels. When replacing artwork recalibrate hands, sole, face and shadow together. The putting shaft is drawn separately. A shot visually crossing a tree sprite need not hit its physical volume.

## Audit baseline

Local v15 golf.js SHA-256 is `7a80aedb0dddf6651d15a2161c9d4e662b84077e56936a55a87a26d0a801fc67`. The workspace .git directory was empty. Git status, tracked changes, upstream divergence and newer remote branches cannot be established. The connected account exposed ten dpharris-llu repositories. No matching project was identified by listing or default-branch searches. No Pax-N-Lux repository was visible. This does not prove absence on GitHub. Confirm the owner and repository before integrating anything.

The bundled source snapshot excludes previous playable ZIPs, screenshots, scratch generators and old game revisions. Preserve the original workspace separately until comparison is complete. Never run legacy rewrite scripts against current source. They can replace newer fixes.

## Verification at review

Node syntax check and all 12 development scripts exited successfully against local v15. The scripts exercise internal state and log observations. They do not guarantee visual correctness or physical device support.

- The mouse test recorded 253 yards carry and 301 total. The drone jumped to 18 and returned to play. Simulated default shots completed all 18 holes in 2–5 strokes each. This simulation bypasses much of the interactive UI.
- On hole 3, the sampled bunker entries stopped in sand. Maximum travel after contact in the sample was about 0.104 yard. A branch shot carried 123 instead of 215 yards. A clear shot carried 222 yards with or without tree collision.
- Audio recorded the same branch, trunk and turf events twice. Mute measured zero and enabling restored output. This verifies the signal, not subjective sound quality.
- The package build passed ZIP validation. The embedded HTML matched the existing v15 offline HTML byte for byte. The managed browser blocked direct file navigation with ERR_BLOCKED_BY_ADMINISTRATOR. With networking disabled, loading the same HTML into Chromium via setContent reached the first tee and all 18 map buttons. Direct file launch on an unrestricted machine remains to be checked.
- No hosted deployment, remote build or GitHub Actions run was verified.
