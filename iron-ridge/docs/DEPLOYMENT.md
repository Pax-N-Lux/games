# Build, deployment and migration checkpoint

## Reproducible build

From the directory containing range.html, run the README commands. The tested runtime was Node 24.22.3. The lockfile pins three 0.160.0 and playwright-core 1.66.1 from registry.npmjs.org. The latter requires Node 20 or newer and does not supply a Chromium executable. The Three.js dependency must include build/three.min.js and LICENSE. No transpiler, Python asset conversion, runtime CDN or external texture download is needed.

The build overwrites Iron-Ridge.html. It leaves mobile/index.html unchanged. The preview copy therefore can drift. This review built in isolated scratch directories. The fresh npm install, local standalone file, mobile/index.html and HTTP response matched exactly.

- Size in bytes — 23,656,203
- SHA-256 — `cad86aab1d455af70f536714831e01a6709f2fe0de9631861042af7d9f94073b`
- Proposed annotated tag — `iron-ridge-pre-migration-v6` on the reviewed commit after approval. Confirm the name is unused. No tag has been created.

## Hosting and dependencies

This workspace previously served mobile/ using Python's static HTTP server on port 3000 via the Cloud preview launcher with restart on wake. Access was through an owner-authenticated ChatGPT preview. It is tied to that environment and its access policy. A GitHub transfer does not carry that service, identity or URL with it. The review checked the existing local listener without modifying it. Public reachability was not tested.

For an authorized deployment, stage a fresh copy of Iron-Ridge.html named index.html in an empty static site directory. Serve it as text/html over HTTPS. Preserve optional screenshot URLs by copying the JPEGs from mobile/ at their current names. Serve only the staged directory. Confirm the host's file-size limits, inline script/style policy, data image support, cache behavior and WebGL availability. Verify the response checksum after accounting for transport compression. Retain the previous artifact for rollback. Never use the browser tests' Chromium flags as server settings.

No application environment variable names, API credentials, databases, application accounts, analytics, remote gameplay APIs, server-side persistence, DNS configuration or custom domains were found in the working project. WebGL, pointer events, canvas, Web Audio and the browser DOM are client dependencies. No local Actions workflows or production deployment manifests were found. Remote settings remain unknown.

## Browser checks

Use an isolated trusted Linux environment with /usr/bin/chromium. The scripts launch with --no-sandbox and SwiftShader. Use only the trusted local build. Run the browser checks from a disposable copy to avoid overwriting screenshots. Serve the fresh build at http://localhost:3000/ as in README.md. Ensure there is no unrelated service there. test.cjs instead reads Iron-Ridge.html in the working directory. Run each command separately.

```sh
node --check build.cjs
node win.cjs
node night.cjs
node combat.cjs
node mobile-test.cjs
node flight.cjs
node touch.cjs
node test.cjs
```

## GitHub reconciliation

The workspace has an empty .git directory with no usable repository metadata, commit, refs, index or remote. It is impossible to classify these files as tracked, modified, uncommitted or unpushed relative to GitHub from this copy alone. GitHub discovery returned ten repositories for dpharris-llu. No matching repository name or indexed default-branch game title was found. Pax-N-Lux search returned a validation/access error. These results do not prove absence. Private, unindexed and other branch contents remain unknown. No old-owner reference was found in the pre-review project source, scripts or manifests. The owner names here are migration context.

Once the URL is confirmed, use a separate authenticated clone. Preserve any existing developer checkout before reconciling it. Never paste credentials into a URL or report. Inspect the following in a real clone.

```sh
git status --short --branch
git fetch --all --tags
git branch -avv
git log --branches --not --remotes --oneline
git for-each-ref --sort=-committerdate --format='%(refname:short) %(committerdate:iso8601)' refs/remotes/
git branch -r --no-merged origin/HEAD
git grep -il 'dpharris-llu'
```

Confirm origin/HEAD resolves to the intended default branch. For each candidate compare unique commits with git log --left-right --cherry-pick and inspect its tree and actual build inputs. Dates alone do not establish which version is current. Compare the reviewed files by digest, rebuild remote candidates in isolation after reviewing their code, and compare the resulting HTML. Check each developer's original clone for work never pushed. A fresh clone cannot reveal those commits.

Review owner-qualified links, Pages URLs and custom DNS, branch rules, Actions permissions, environment names, integrations, GitHub Apps, deploy keys, webhook destinations, package permissions, collaborators and organization policies in the actual repository. Verify redirects and mobile links after any later authorized move. No transfer, hosting change, tag, commit or push was performed in this review.

## Review results

The isolated install, rebuild, file comparisons and syntax checks on all eight CommonJS files passed. Chromium ran the seven supplied browser scripts against the existing build. Six exited successfully, with the following qualifications.

| Check | Observed result |
| --- | --- |
| win.cjs | Sector clear after five scripted hits. Dusk reset to three visible enemies with village hidden and filter cleared |
| night.cjs and combat.cjs | Both exited successfully. First kill, simultaneous joysticks, defeat and practice reset observed. Both open the current default mission regardless of query string |
| mobile-test.cjs | Recorded a hit and changed view after portrait resize |
| flight.cjs | Returned to normal view with 150 points and replay elements hidden |
| touch.cjs | **Failed** at line 13 waiting 30 seconds for movement. It sends input during the first replay. A disposable copy that waited for replay completion and the first score before continuing passed movement and menu resume. The original test remains unchanged |
| test.cjs | Exited 0 but printed zero immediate counters, a Three.js texture update warning and GL driver messages. It lacks assertions and does not wait for the replay. Treat scoring in this script as inconclusive |

No real iPhone, GitHub checkout or external production endpoint was verified. The review ZIP contains the four documents, nine build inputs including the two manifests, seven original tests and optional linked screenshots. It excludes generated HTML. Rebuild using README.md.
