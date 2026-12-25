# Hosting and ownership handoff

## Verified baseline

| Item | Current state |
|---|---|
| GitHub | [dpharris-llu/geopolitics](https://github.com/dpharris-llu/geopolitics), default branch main |
| GitHub Pages | [Current game](https://dpharris-llu.github.io/geopolitics/), branch main, root /, GitHub-managed branch publishing |
| Reviewed commit | c10f9c95065a04985ff046e56228cb9b28788bd7 |
| Published index.html | Git blob 9a04308df902a2b2539e5b847d101f6491c26b3a matched the working copy and Pages response during review |
| Build and assets | Single HTML file, inline JavaScript and CSS, two embedded WebP sheets and generated Canvas artwork. No build command or package manifest. |
| Services | GitHub for version control and Pages for static delivery. No application server, remote database, login, analytics service, remote game API, CDN library, external font or AI runtime found. |
| Configuration | No application environment variables, deployment secrets or API credentials required. No repository workflow files. No CNAME file. Pages API reported no custom domain. |
| Cloudflare | No confirmed dependency. External DNS, redirects, account-specific services or integrations outside the repository remain unverified. The On Call planning document is unrelated. |
| Browser requirements | Modern JavaScript, Canvas 2D, WebP, dialog and popover support, browser storage, Blob downloads and file input. Use HTTPS in production. |

Publishing the repository root exposes other public files at the site. Keep private test data, exports, credentials and administrative notes out of that tree. Normal publication occurs after approved changes reach main. Review the Pages deployment result and verify the actual public response. The game requires no compilation or package installation.

## Protect local worlds first

Web storage follows the browser profile and origin, including scheme, hostname and port. Paths on the same origin share storage. A new Pages hostname gets separate storage, even if GitHub redirects repository links. Changing remotes cannot migrate a browser database.

- Saves use localStorage keys beginning with `geo4.world.` and the pointer `geo4.last`. Completed turn pages use IndexedDB `GeopoliticsChronicles`, version 1, store `turns`. Copying localStorage alone can omit older history. Private browsing, eviction and clearing site data can lose worlds.
- Before any change, use the original URL and profile. Use one tab. Pause observer play and disable hourly catch-up if a fixed checkpoint matters. Open **World → Saved worlds**, load each world and choose **Export current world**. Keep distinct filenames for worlds on the same turn. Save these files privately. They contain hidden intelligence.
- `Geopolitics-<turn>.json` is a playable snapshot with history. `Geopolitics-Chronicle-T<turn>.json` is a separate analysis export from **World → World chronicle**. A chronicle, map image, compact report or seed cannot restore the full game.
- Import accepts version 4 JSON with a size ceiling of 250,000,000 bytes. The in-memory archive merge and browser quotas can fail earlier. Check file size, chronicle completeness and any unsaved warning. A ZIP is not accepted by the game importer. If a save is too large or incomplete, preserve the original browser and export. Resolve recovery before retiring access.
- Test a copy under a separate local origin or profile. Import through Saved worlds, compare nation, turn, regions and oldest available chronicle entry, then reload and advance a disposable copy. Retain backups and the original browser data until verification succeeds. Repeat at the confirmed destination URL.

## Transfer checklist for a separately authorized maintenance window

1. Confirm repository name availability, destination plan, Pages permissions, visibility, maintainers, rulesets, required checks, GitHub App installations, automation permissions and any account-level redirects or hooks with both owners. Those settings cannot be inferred from the tracked files.
2. Keep the approved checkpoint commit and tag recorded independently. Proposed tag is `v0.1.0-pre-migration`. Confirm the baseline and user backups before transfer. No transfer commands are required for this review.
3. After an authorized move, confirm the repository and Pages settings before updating references. Expected URLs if the name and hosting remain unchanged are [Pax-N-Lux/geopolitics](https://github.com/Pax-N-Lux/geopolitics) and https://pax-n-lux.github.io/geopolitics/ . These addresses are provisional. A repository redirect does not guarantee a Pages redirect.
4. Update local Git remotes, GitHub App access, the README play and ZIP links, the current-state table here, shared bookmarks and any external links. Retain clearly labeled historical references. Search with `git grep -in dpharris-llu`. The reviewed runtime has no embedded account name.
5. Verify HTTPS, the published artifact, loading at the project subpath, portraits, map, turn advancement, save import, reload and chronicle export. If publication fails, preserve both backups and the checkpoint. Investigate Pages configuration and permissions before changing infrastructure. A code rollback alone cannot restore an origin or user storage.

## Repeatable checks

From the project root, with Git, Python 3, Node.js and curl installed for verification only, run the following. Replace the URL after an approved move.

```sh
git status --short --branch
git branch -avv
git ls-remote --heads --tags origin
git rev-list --left-right --count HEAD...origin/main
git fsck --full
git diff --check
python3 -c 'from pathlib import Path; print(Path("index.html").read_text().split("<script>")[1].split("</script>")[0])' | node --check
curl -fsSL https://dpharris-llu.github.io/geopolitics/ | git hash-object --stdin
git hash-object index.html
python3 -m http.server 8000 --bind 127.0.0.1
```

Compare the last two hashes. Check remote branch tips against local tracking refs before interpreting the counts. There is no checked-in test runner. Use a clean browser profile at http://127.0.0.1:8000/ and check the following.

- Start a world, lead a nation, use two categories, verify same-category limits, reload and advance. Inspect the workforce and the map.
- Enter Observer mode, pause, step, inspect a strategy, open the chronicle and resume leadership. Confirm the timer stops.
- Check a spy's next-turn report, save recovery, map export and a second-origin import. Verify the downloaded file type and turn count.
- For a longer simulation use the seed in ROADMAP.md. A fast simulation that skips rendering and archival writes tests rules only. Run normal browser persistence checks separately.
