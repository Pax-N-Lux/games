# Ridgewater Golf Club v19

Play 18 holes on a par-72 coastal course or explore both nines by drone.

## Play offline

Download [Ridgewater.html](standalone/Ridgewater.html) using GitHub’s Download raw file button and open it in Chrome. Choose a golfer and start a round. Select **Drone** for a course tour.

## Run the multi-file version

From the repository root, run `python3 -m http.server 3000 --bind 127.0.0.1 --directory ridgewater/handoff/output` and open [the course](http://127.0.0.1:3000/golf/).

The [handoff](handoff/) keeps its original layout so the documentation, scripts and checksums work from that directory.

[Game guide](handoff/README.md) · [Developer notes](handoff/HANDOFF.md) · [Roadmap](handoff/ROADMAP.md) · [Deployment](handoff/DEPLOYMENT.md)
