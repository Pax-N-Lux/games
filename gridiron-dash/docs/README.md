# Gridiron Dash 0.4.9

An 11-on-11 offensive drive game. Pick a run or pass, let the quarterback execute, then steer the ball carrier. The game includes a 12-play book, pass protection, live tackles, replay and session stats.

## Play

Open [Gridiron-Dash-049.html](Gridiron-Dash-049.html) directly in a current desktop browser. To serve locally, run `python3 -m http.server 8000 --bind 127.0.0.1` from this folder and open [the game](http://127.0.0.1:8000/Gridiron-Dash-049.html). No installation is required to play. Use a browser with Canvas 2D, structuredClone, dialog and pointer events.

| Run key | Run | Pass key | Pass |
|---|---|---|---|
| 1 | Inside Dive | 4 | Quick Slants |
| 2 | Off Tackle | 5 | Crossing Routes |
| 3 | Outside Sweep | 6 | Four Verticals |
| 7 | Counter Left | J | Double Outs |
| 8 | Power Right | K | Flood Left |
| 9 | Stretch Right | L | Post Corner |

Use the Runs and Passes tabs or press a play key. WASD or arrows steer. Shift sprints and drives through contact. Q and E cut left and right. R spins or attempts an escape. P pauses. I replays a completed play. Space advances or exits replay. Drag horizontally or use the touch pad and action buttons. Reload clears stats.

## Reproduce the checks

Node 24.24.0 and @napi-rs/canvas 0.1.100 were used for development tests. In a disposable extracted copy run the following commands.

```sh
npm install --no-save --package-lock=false @napi-rs/canvas@0.1.100
node tests/run.cjs
```

The runner reads the script from the shipped HTML and executes each existing test fragment in a fresh Node process. It prints a temporary path for three PNGs. The fragments are plain JavaScript without extensions. `hh` provides the simulated DOM and canvas. `verify` checks basic rules using fixed randomness. `stats49` simulates 1,200 snaps. Output columns are play index, plays with #24 pickups, sacks, completions and mean yards. `protecttest` renders a pass block. `review12` checks replay and per-call counts. The tests do not require network access after installation.

## Project guides

- [HANDOFF.md](HANDOFF.md) covers owner decisions, source lineage, code map, verification and limitations.
- [ROADMAP.md](ROADMAP.md) distinguishes migration work from possible product features.
- [DEPLOYMENT.md](DEPLOYMENT.md) covers dependencies, local validation and ownership risks.

This is a source snapshot with proposed documentation and verification files. It contains no Git history. No license or public distribution permission is inferred.
