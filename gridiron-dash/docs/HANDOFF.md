# Gridiron Dash · Developer handoff

**Checkpoint candidate 0.4.9 · December 24, 2026**  
**Owner** DP Harris · Intended GitHub destination **Pax-N-Lux**  
**Status** Local source verified. GitHub parity, latest remote branch and live deployment remain unconfirmed. No commit, push, tag or transfer was made.

## Start here

Open `Gridiron-Dash-049.html` in a modern browser. This 57,784-byte file is both the editable application and the playable build. All game logic, styling, diagrams, graphics and sound generation live in it. The source bundle includes the four Markdown guides and a separate test harness. Run `node tests/run.cjs` after installing the test dependency described in README.md.

The current game is an offensive drive simulator. Call a play from your own 20, gain ten yards within four downs, and try to score. After a touchdown, safety, interception or turnover on downs, start another drive. A complete two-team game, defensive play calling, franchise management and a season are future ideas.

**Verify the exact file** using SHA-256 before reconciling another copy.

```text
cf7d9b0c98f4fff363fb5e105c39118819848152627cf50b5e20c37855873785
```

## What the conversations add

These are the reasons behind the implementation and regression criteria for future work. They come from playtesting and direct owner feedback. A remote repository was unavailable for comparison, so their absence from GitHub cannot be established.

| Decision | Why it matters and how to check it |
|---|---|
| The human calls plays and runs with the ball. | DP explicitly does not want to control the quarterback. After calling a pass, put the controls down. #12 Ellis should drop back, choose a target and throw without input. Control passes to the receiver after a short catch pause. |
| #24 and #42 have different jobs. | DP initially said #42, then corrected the number to **#24**. Brooks (#24) carries on runs and protects the QB on passes. Cole (#42) remains eligible on a route. Watch #24 scan and pick up a free rusher. Protection need not succeed every snap. |
| A good run requires reading the defense. | The original Inside Dive returned six rounded yards in 289 of 300 identical-input trials. Vary fronts, reaction times, leverage and pursuit. Keep variation tied to football actions. Never substitute a random final gain. That number describes an old defect, not a target. |
| A blocker keeps working. | A shed block used to leave the blocker idle. Track moving assignments, recover, re-engage or look upfield. In replay, look for a receiver meeting a safety ahead of the runner. A count of initial contacts alone misses this requirement. |
| Contact has consequences before the whistle. | DP asked for both shove-and-fall and wrap-and-fall, with knees buckling and hips dropping before the torso. Preserve live struggle, spin escapes, second defenders, broken tackles and yards after contact. Some named variants share an animation rig. |
| Players should feel distinct. | Base pace varies by role and jersey within a drive. Each snap adds a smaller variation. Avoid rerolling the same player's ability every frame. |
| The camera is part of playability. | In 0.1 the interface worked but the runner was projected below the screen. DP confirmed the 0.2 framing fix. Inspect the entire formation, runner's feet and ball by eye, including at 1491 × 1232. A successful simulation cannot catch this regression. |
| Keep the presentation legible. | Preserve the behind-the-offense view, visible jersey numbers, coaches and reserves, play diagrams, short post-catch pause and slow-motion replay. The front is visible through alignment. Avoid announcing the computer's exact defensive call. |
| Sideline control is still a design question. | DP asked about reaching the edge. Lateral input normally combines with automatic forward motion. Full lateral steering and wider edge framing were discussed and never established as completed requirements. Test both sweeps before changing controls. |

## Source lineage and boundaries

The earlier upload named **Gridiron Dash.html** is a different prototype with a side-on view, league management, Google Fonts and browser storage. It is separate from the rebuild. Do not replace the current game with it because it has more features. Its league saves have no importer here. Earlier numbered builds, demonstration GIFs, screenshots, scratch patch scripts and extracted JavaScript copies have no runtime role.

The original rebuild plan discussed TypeScript, Three.js, WebGL, Vite and IndexedDB. The shipped checkpoint uses plain JavaScript, a Canvas 2D perspective projection, DOM controls and Web Audio. It has no compilation stage and no persistent save. The AI should edit the HTML directly. Generating it again from historical patch scripts could silently lose later changes.

## Code map

Search by function name in the inline script. There are no imported application modules.

| Area | Entry points and invariants |
|---|---|
| Drive and downs | `reset`, `lineup`, `start`, `finish`, `advance`. The offense moves toward z = 100. The start spot is 20. Lateral x is centered on zero. The ball carrier is tracked separately from ten teammates. |
| Playbook | `names`, `hotkeys`, `isRun`, `cards`, `tab`. The first three entries of each six-play group are runs. Route arrays, job indexes, labels, diagrams and historical stats share this ordering. |
| Passing | `setupPass`, `passTick`, `protect`, `flight`. The QB is team[9]. The four receivers are team[5..8]. The separate back fills the receiver's slot after a catch. The air phase also uses x and z to position the camera. Preserve the original line on incompletions. |
| Rushing | `tick`, `move`, `runBlocks`, `paceFor`. Assignment and lock references connect both teams. Preserve release timing, retry windows and upfield escorts. |
| Contact | `grabRunner`, `struggle`, `miss`, `chooseHit`, `grapple`. Resolve yards and possession once. Finish animations must not award more yards. |
| Drawing | `frame`, `drawScene`, `proj`, `field`, `athlete`, `chain`, `benchPlayer`, `sidelines`, `referee`. Active players use procedural joints. Reserves and tackle poses have separate drawing paths. |
| Replay | Fixed 60 Hz simulation, snapshots every second tick, playback at 0.65×. `snapshot` and `applyView` must stay aligned. Preserve object identity across cyclic references with structuredClone. Replay must leave field position, downs, player state and stats unchanged. |
| Statistics | `credit`, `summary`, `calls`, `roster`. Drive state resets separately from session totals. Reload clears the session. The speed map keys by jersey number. Check for collisions if teams or substitutions expand. |

## Verification and known limits

On December 24 the exact HTML's extracted script matched the working JavaScript copy byte for byte and passed Node syntax checking. The packaged tests passed in Node 24.24.0 with @napi-rs/canvas 0.1.100. The renderer uses a stub document, so these checks do not exercise browser layout or actual input devices.

- 1,200 seeded snaps, 100 per play, completed with finite ending positions. Every other trial attempted a spin during contact. Of 600 pass calls, 199 recorded at least one #24 pickup and three ended in sacks. These are observations for this seed and input policy.
- All 12 play keys and sampled replay frames passed the state checks. Separate tests exercised pause, spin, downs, touchdown/reset and rendered a #24 pickup.
- The legacy Playwright script targets the 0.1 gate course. Its Chromium executable was unavailable. This test could not run and is excluded from the current suite. No successful live browser test of 0.4.9 is claimed.
- The game uses Math.random in normal play. Test seeding is external. A recorded replay is a set of snapshots, not a portable deterministic game log.
- Audit high-gain outliers, repeated spin timing and gang-tackle frequency before tuning balance. The game caps a live run at 24 seconds. No evidence establishes mobile performance or a deployed URL.

## Instructions for the next developer

1. Verify the owner, project and branch before editing a remote. Compare the candidate against all plausible branches and record commit IDs. Preserve newer remote changes. Do not assume this is a blank repository.
2. Run the supplied suite. Manually verify a run, a clean pocket, a blitz, a catch, contact, replay, a fourth-down stop and a touchdown. Test mouse, keyboard and touch. See DEPLOYMENT.md for hosting checks.
3. Preserve automatic QB operation and the #24 correction. Keep changes to gameplay separate from migration documentation. Record a failing seed, play and input timing when reporting a regression.
4. Present the exact diff and proposed tag to DP before committing or pushing. The proposed tag is `v0.4.9-migration.1`. Confirm availability first. Repository ownership and infrastructure changes require separate authorization.
