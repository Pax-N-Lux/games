# Back Nine 3D · Ridgewater Golf Club

Ridgewater v19 is a single-player browser golf game. Play 18 holes on one coastal course (par 72, 6,905 scorecard yards), follow the spinning ball in slow motion or fly a drone around both nines. The version number describes the local build. Its GitHub checkpoint has not been established.

## Run locally

From the project root with Python 3 installed, run

```sh
python3 -m http.server 3000 --bind 127.0.0.1 --directory output
```

Open [the game](http://localhost:3000/golf/), [the drone](http://localhost:3000/golf/drone.html) or [the map](http://localhost:3000/golf/drone.html?map=1) in a recent desktop browser. The static app needs no package installation or credentials. Serve the source over HTTP so canvas pixel reads work. For offline play use the standalone build in [DEPLOYMENT.md](DEPLOYMENT.md).

## Play

Choose a golfer and tee off. Drag the scene or tap the mini-map to aim. Choose a club, confirm with **Set aim**, adjust power and select **Hit shot**. The putter is selected automatically on greens. Changing aim or club returns the golfer to the hands-on-hips stance. The menu offers three-click and mouse swing modes, shot shaping, lighting, golfer visibility and audio. Audio starts after interaction. Open the scorecard from the score button. Reloading starts a new round.

In drone mode drag to look, use W/S to fly, A/D to turn and Q/E to change altitude. The course map jumps to a hole for viewing. Return resumes the current round.

## Project files

- `output/index.html` forwards to `output/golf/`. The two entry pages there load the same game and ten local images.
- `work/p19.py` packages offline play. The 12 CommonJS scripts in `work/` exercise the game and log diagnostics.
- [HANDOFF.md](HANDOFF.md) explains the design, source inventory and verification results.
- [ROADMAP.md](ROADMAP.md) lists open work. [DEPLOYMENT.md](DEPLOYMENT.md) covers packaging, tests and transfer risks.
