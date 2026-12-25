# Geopolitics roadmap

The baseline is c10f9c9. This is a planning record. None of the items below authorizes implementation or infrastructure changes.

## Before an ownership change

- Confirm who administers the destination organization, whether it allows Pages for this repository and whether the destination name is available. Record the effective URL, protections and permissions. Follow [DEPLOYMENT.md](DEPLOYMENT.md).
- Back up each playable world on its original browser profile. Verify recovery on a second origin, especially for long games. Preserve a separate chronicle for analysis. Resolve oversized files before relying on a migration.
- Decide whether to version the standalone compact analyzer and a cleaned, portable test suite. Both were outside Git at review. Include a small synthetic fixture, avoid player data and remove workspace-specific paths. Record provenance and reuse permissions for embedded artwork before separate distribution.
- After documentation approval, review the final diff and tag the accepted baseline. No tag has been created.

## Investigation priorities

1. **Long peace and persistent interests.** Determine whether peaceful nations still have meaningful choices. Inspect trust, borders, alliance obligations, food pressure, eligibility for war and which relationships actually change. Consider persistent interests in a former homeland, coastal access, scarce deposits or a dominant neighbor. Evaluate trade and diplomacy alongside conflict. Avoid a timer that forces war.
2. **Reputation and trust.** Reputation reached 100 for all 17 survivors in the T6817 report. Measure gains from completed agreements and aid against losses from defaults, conquest and espionage. Separate global reputation from partner trust and personal rapport.
3. **Federation incentives.** Examine departures, trust decay and costs of mutual obligations. A federation currently grants protection and a non-stacking learning benefit. Revisit whether clustering leaves meaningful alternatives. Preserve sovereignty and voluntary decisions.
4. **Adaptive strategy.** Verify that objectives, memory and espionage change choices across multiple seeds. Track switches, repeat conflicts, recovery, preemptive trades and non-food deals. Check whether cautious nations overcorrect. Include the game revision and strategy fields in future reviews. Older reports may lack this information.
5. **Storage and consumption.** Earlier ideas included population-based capacities, opportunities to trade or donate excess, recurring material and luxury use, and differing spoilage rates. Suggested numbers were exploratory. Compare storage alone, consumption alone and combined effects before tuning. Protect survival through staple self-sufficiency and unconditional aid.
6. **Infrastructure and well-being.** Examine population served per building, pressure on maintenance, distinct regional specialization and saturation of happiness and health. Early prototypes discussed hospitals, more designs and stronger knowledge requirements. Six designs currently ship. A larger catalog remains a proposal.
7. **Conflict costs.** Mobilization, supply consumption, war weariness and reconstruction were discussed. The current territorial conflict system resolves short disputes. Keep any expansion consistent with the international scope.

## Evidence for a decision

Use a fixed build and several recorded seeds, including `1p6zr9q` with 20 nations, Archipelago, Medium land cover, High variation and One homeland. Compare T50, T200, T416 and longer runs. Include a manual session. Record population, zero reserves, food balance after trade, independence events, transfers, pact turnover, unique trade starts, construction mix and condition. Count declarations separately from battle reports. Preserve a pre-change baseline and test one change at a time. See [HANDOFF.md](HANDOFF.md) for why these cases matter.
