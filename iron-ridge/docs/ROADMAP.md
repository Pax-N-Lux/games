# Roadmap

## Migration blockers

1. Identify the actual source repository under dpharris-llu or establish whether the game has ever been published to GitHub. Confirm read access to the intended Pax-N-Lux destination. Compare the full branch history and checkpoint files using DEPLOYMENT.md.
2. Review the proposed source inventory, screenshots and license with the owner. Obtain explicit approval before committing, tagging or pushing. Treat infrastructure and transfer as separate decisions.
3. Repeat the clean build from the approved checkout and run the browser checks. Test a real iPhone in Safari, including landscape safe areas, portrait menus, simultaneous touches, app switching, loading on cellular data and reset after the shell camera.

## Engineering follow-up

- Make the browser checks assert their expected values and wait for explicit game states. Older scripts assume immediate hits or the original touch pad. Some print diagnostics without failing. Add true mode-specific coverage and Safari/WebKit checks.
- Verify cold-start performance and memory on older phones. The single HTML bundle is about 22.6 MiB. The source uses global browser state and a legacy Three.js distribution path. Test any upgrade against the build before changing the lockfile.
- Check whether scenery should affect movement and shots. Today the village is decorative. Check the playability of warnings and HUD placement on small screens. Preserve the owner's touch-menu regression case.
- Decide whether standalone downloads and old screenshot links need durable hosting. Any change must be separately authorized.

## Ideas discussed, without a delivery commitment

The original range, Dusk Patrol and Night Hunter are playable. The conversation also explored additional tanks, medals and progression, an upgrade economy, survival and escort missions, snow and urban maps, destructible scenery, detailed damage, suspension and animated tracks, engine audio, a cockpit, haptics, optional aim assistance and joystick sensitivity. These are future concepts. No new gameplay is required for the migration. A flight simulator was a separate idea.
