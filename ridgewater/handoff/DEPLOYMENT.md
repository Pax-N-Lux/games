# Build and hosting notes

## Static site

There is no frontend compilation, runtime package installation, database, backend, remote API, authentication provider or required environment variable in the reviewed source. Canvas 2D, Web Audio, pointer events and modern JavaScript run in the browser. The localStorage keys are `ridgewater.golfer` and `ridgewater.sound`. Changing origin can reset preferences. No account migration or score database is present.

For an authorized deployment, stage only `output/index.html` and the entire `output/golf/` directory with their relative paths intact. Serve over HTTP or HTTPS with standard HTML, JavaScript, JPEG and PNG content types. Keep images same-origin for canvas pixel access. No URL rewrites are required. A strict content security policy must accommodate the existing inline styles. Check both entry pages, the map, audio after interaction and an actual shot. Keep the previous static files together for rollback. Never publish the entire workspace.

Development used an authenticated Cloud preview on port 3000. Sleep or startup delays were suspected in earlier 503s. Source loss also occurred on an earlier occasion. Preview links are temporary. No production host, custom domain, DNS records, GitHub Pages configuration or deployment workflow was established from this snapshot. Do not infer that none exist remotely.

## Offline package

Run in a clean copy at project root with Python 3. The script writes generated files and can overwrite an existing same-version package.

```sh
python3 work/p15.py
python3 -m zipfile -t output/Ridgewater-15.zip
```

Extract and open Ridgewater.html in a modern browser permitting local files. The script inlines JS and image data and adds a short README.txt. The drone is reachable from the picker. Do not edit the generated HTML as source. Both entry pages currently request golf.js?v=15. Future releases must update both references and the literal match in the packager together. Changing only the URL query on the page does not select an older game. Keep generated releases separate from source history.

## Verification environment

Review used Python 3.12.14, Node 24.22.3, playwright-core 1.62.1 and Chromium 156 on Linux. No package manifest or lockfile was present. The following are development dependencies only. Use an isolated trusted test environment. The existing scripts hardcode /usr/bin/chromium and disable its sandbox. Review that setting before running on another machine. Only test trusted local content.

Start the local server from README.md. In a disposable checkout with Node and compatible Chromium installed, make playwright-core available to Node (for example via the following npm command if needed). Run from the project root.

```sh
npm install --no-save --package-lock=false playwright-core@1.62.1
node --check output/golf/golf.js
cd work
for script in test check diag find lines woods sand put full spin phone audio
do
  node "$script.cjs" || exit 1
done
```

Scripts use localhost port 3000, sometimes with old query strings. Run sequentially because image filenames overlap. Review console results, errors and screenshots. Test and check exercise the basic round. Diag, find and lines probe shot choices. Woods and sand exercise hazards. Put, full, spin and phone capture rendering samples. Audio measures the Web Audio signal. Use HANDOFF.md for reference results.

## Ownership review

The proposed move is from dpharris-llu to Pax-N-Lux. No hardcoded GitHub owner references were found in the game or included development scripts. The source review cannot cover unpublished settings.

1. Confirm the exact repository, default branch, visibility and access for both owners. Use a separate clone. Inspect local status, all remote branches, tags, open pull requests, recent commits and unpushed work in any original developer clone. Compare snapshots by path and hash. Do not overwrite the remote from this export.
2. Inventory Pages paths and custom domains, external host repository bindings, deploy keys, GitHub Apps, Actions permissions, environment protection, variable and secret names, webhooks, branch rules, LFS and release assets if present. Never record credential values. Check organization access policies and billing limits.
3. Review old owner URLs in remotes, workflows, badges and external build settings. Verify the new owner would retain deployment access. Treat any infrastructure or DNS change as a separate decision.
4. Obtain approval for the exact diff, branch, commit, push and optional tag. No transfer or infrastructure change is part of this review.
