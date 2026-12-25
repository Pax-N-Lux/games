# Iron Ridge III — Night Hunter

Iron Ridge is a single-player, browser-based 3D tank game. It opens in Night Hunter, where five tanks patrol a moonlit desert village. The menu also offers Dusk Patrol and five training modes. The game uses arcade handling and cinematic hit replays. It requires a browser with WebGL and runs entirely on the client.

## Run locally

Use Node.js 20 or newer (verified with 24.22.3), npm and Python 3. Run from the source directory in a fresh checkout.

```sh
npm ci --ignore-scripts
node build.cjs
mkdir -p local-preview
cp Iron-Ridge.html local-preview/index.html
python3 -m http.server 3000 --bind 127.0.0.1 --directory local-preview
```

Open http://localhost:3000/ on the same computer. Choose a free port if necessary. The browser checks expect port 3000. The standalone HTML includes its own textures and Three.js. Serve over HTTPS for iPhone users. A phone's localhost points at the phone.

## Play

- In landscape on touch screens, steer with DRIVE and aim with AIM or drag the scene. Tap FIRE or tap the scene to shoot. Move away from incoming fire.
- On desktop, drive with WASD, aim with the arrow keys or drag, and press Space or click to fire.
- SCOPE or C cycles the magnified sight, driver and chase views. In Night Hunter, OPTICAL or N cycles thermal, green night vision and normal vision.
- Open ☰ or press Escape to pause, restart a mission, change modes or toggle sound. Selecting a mode resets the session.

## Development

Edit [range.html](range.html) and rebuild. See [HANDOFF.md](HANDOFF.md) for the file inventory, history and game loop, [DEPLOYMENT.md](DEPLOYMENT.md) for verification and hosting, and [ROADMAP.md](ROADMAP.md) for unfinished work. No npm scripts are defined. Browser checks are standalone CommonJS files.

Three.js is MIT licensed. The build embeds its license. Playwright Core is Apache-2.0 licensed and used for testing. The photographic assets come from Poly Haven under [CC0](https://polyhaven.com/license). No project-wide license was found in this workspace.
