# Geopolitics developer handoff

This guide describes the playable baseline at `c10f9c95065a04985ff046e56228cb9b28788bd7`. Read [DESIGN.md](DESIGN.md) for the four elements of a nation and [README.md](README.md) for the rules. The project is a standalone simulation. Power and Politics was an earlier reference. Parties and Politics covers domestic politics. On Call is a separate healthcare project. None supplies runtime files.

## Decisions behind the rules

- The player directs international strategy. Domestic elections, parties, visible heads of state and a universal victory score are outside this game's scope. A small, isolated nation sustained by its staple is a legitimate long-term outcome. It can still face attack and receive proposals. Isolation is a strategy, with no guarantee of immunity.
- Keep metrics, personality, capability and history distinct. Personality biases decisions. Strategies can change. Memory should have consequences. Never assume that every logged event influences future choices.
- Recognizable city names make the map easier to read. Names, portraits and policy are intentionally independent to challenge assumptions about ethnicity. Keep minister appearance out of AI weights. Personal rapport expires with the minister. State trust survives.
- Regions supply goods. Nations barter. Wealth is a measure of holdings, with no spendable currency. A conditional gift is a trade. Knowledge survives teaching. Art is loaned temporarily. Tourism occurs through attraction and hospitality without consuming goods or requiring an embassy.
- The scarce resource that connects activities is working population. Let players take risks with visible consequences. A warning should show the people committed, food balance and estimated reserve duration at current rates. Avoid silently adding a protected labor pool.
- Prefer a readable map, irregular regions, relief and light blue water. Use words for goods, identify both senders, separate negotiations from the nation panel and keep secondary detail off the main display. Show declarations, stakes and outcomes prominently. An early Nairobi player first noticed a war when Sydney lost its homeland.
- Peace can be a successful outcome. Do not force periodic wars to create activity. High trust makes cooperation possible. Surrender of sovereignty requires a separate assessment.

## Code map

Everything runs in one browser document, including two embedded WebP portrait sheets. Search for these functions in index.html. No transpiler, module loader or generated distribution sits between edits and production.

| Concern | Entry points and invariants |
|---|---|
| Geography | generate, generateRegions, syncRegions, draw, labels. Keep seed, settings, opening, edition and deterministic draw order stable. Region IDs index ownership and saves. A seed alone is insufficient for replay across releases. |
| Turn | advance runs computer choices, recording, production, shipments, food, growth and maintenance before advancing time. Completions, weather, migration, diplomacy, regional changes, learning, art, tourism and reports follow. Inspect ordering before moving a calculation. |
| Economy | forecast, outlook, laborState, capacity, projectGap, maintain. Distinguish stock, turn flows and promised deliveries. Staple imports pool as food. Named nonfood imports are tracked separately. Fractional maintenance uses prepaid material balances. |
| Computer players | computers, review, council, strategyTrade, autoBuild, autoStudy, autoTerritory, scoutBorder, willingToFight. Eight strategic aims differ from the eight action categories. Shortage and defeat memory live under globe.councils. |
| Borders | acquire, dissolve, regionalTurn, resolveClaims, unionChoice, federationChange. Check population conservation, routes, projects, embassies, allies and observer transition after ownership changes. |
| UI and time | refresh, update, select, detail, syncObserver, takeControl, catchUp. Observer ticks and optional elapsed-hour play have different semantics. Avoid duplicate timers and multiple active tabs. |
| Persistence | snapshot, validate, restore, recover, persist, archiveSave, wholeArchive. Version 4 snapshots include world state and recent records. Completed chronicle pages move to IndexedDB. Test both stores together. |

## Playtest history that explains the design

These are earlier observations from the owner's exports. They span different builds. They are clues for regression tests, not promised outcomes.

- **Nairobi, lskq4j, T53.** One player participated in five of nine active agreements. A large trade network can obscure weak computer-to-computer trade. Measure both.
- **Dakar, 1p6zr9q, T244–245.** A prosperous one-region state with reputation 100 and six trade agreements joined Perth. Its deals vanished. Perth's food balance moved from +68 to −187. This motivated consent, federation and checking post-union food capacity. See commits 39b179c and c10f9c9.
- **The same world, T416.** All 137 regions had the same four basic buildings. All 24 active trades exchanged materials for food. Repeated Stockholm attacks and uniform development motivated adaptive strategy, scaled barter and memory of defeats. Re-running the seed with different rules changes history.
- **fchd2r, T6817.** A compact report counted 6,817 consecutive observer turns. Last war entry T2853. Two Stockholm regions became independent at T6609 and T6615. All 17 final reputations were 100. Eleven nations had food deficits and eight had zero reserves. Federation counts held at 56 across the T2750–6500 samples. Counts alone cannot establish unchanged membership. Strategy fields were unknown. The exact build and causes of secession are unverified.
- Earlier food abundance gave way to shortages. Before reducing production, compare early, middle and late play across multiple seeds. Compare against [ROADMAP.md](ROADMAP.md).

## Taking over

1. Check the current branch, clean status and deployed revision. Preserve existing work. Reproduce any problem on a disposable copy with seed, settings, opening, turn, player or observer mode and commit recorded.
2. Follow [DEPLOYMENT.md](DEPLOYMENT.md) for backups and smoke checks. Validate old and new saves before altering generation, state fields, IDs or event schemas. Supply defaults for missing fields. Preserve private intelligence boundaries in regular play.
3. For simulation changes, vary one rule at a time. Use the World Chronicle topic filter and JSON to compare trade composition, hunger, changes of strategy, wars and ownership. Check the incomplete flag and consecutive turns. Include the reason for a decision, its timing and consequences.
4. Keep personal saves and raw chronicles out of Git. The standalone Chronicle.html compact analyzer, scratch Playwright scripts and playtest exports were separate working materials. The application does not load them. They have no guaranteed location in a new clone. See the roadmap for preservation work.
5. Keep infrastructure changes, publication and transfers separate from code review. Record what was tested and obtain owner approval before publishing the migration checkpoint.
