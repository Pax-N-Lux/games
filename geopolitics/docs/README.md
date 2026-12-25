# Geopolitics

Geopolitics is an open-ended browser simulation of international relations. Lead a fictional nation or watch a world develop on its own. There is no score, winner or final turn. Nations can disappear while the simulation continues.

[Play on GitHub Pages](https://dpharris-llu.github.io/geopolitics/) · [Design principles](DESIGN.md) · [Developer handoff](HANDOFF.md) · [Deployment and backups](DEPLOYMENT.md) · [Roadmap](ROADMAP.md)

## Run locally

Open `index.html` directly for a quick trial. For predictable browser storage, run the following from the repository root and open http://127.0.0.1:8000/ in a current desktop browser.

```sh
python3 -m http.server 8000 --bind 127.0.0.1
```

The HTML contains the game, styles and artwork. No build, package installation, API key or server process is required for gameplay. Keep the same browser profile, hostname and port to see the same local saves.

## First session

1. Select a nation and choose **Lead**, or choose **Observe** to let every nation act. Pause Observer mode before exploring the timeline.
2. Click the turn number to inspect your workforce and eight independent actions. You may initiate one each in Learning, Construction, Territory, Diplomacy, Trade, Aid, Culture and Espionage. End the turn whenever ready.
3. Try settling a frontier. Pulsing markers show remaining turns. Gold marks your own project. Blue marks another nation’s project. Review food projections before committing more workers.
4. Use **World → World chronicle** for history and analysis. Use **World → Saved worlds → Export current world** for a playable backup. A chronicle export cannot restore a game.

**Observer mode** advances roughly once a second while visible, with pause and single-step controls. Enter from World during play. Returning to the same nation before any advance restores pending decisions. Advancing hands control to the computer, clears pending decisions and queued studies, and disables hourly play. After advancing or switching nations, new actions unlock next turn.

## Construction and workforce

Building normally takes five turns, or four with Engineering, and ties up 5% of local residents. The six designs are Food storehouse, Workshop, Waterworks, Town hall, School and Theater. Construction draws on national supplies after trade commitments. Planning and changing operating policies are free. Full and reduced operation require staff and automatic upkeep. Mothballing preserves condition with minimal upkeep and suspends benefits. Abandonment removes upkeep and degrades condition. Production falls as more people serve elsewhere. Everyone still needs food.

## National identity and memory

Choose a nation, then open **Dashboard** for separate measures of population, wealth, happiness, health, security, reputation and knowledge. Each chart uses its own scale and shows up to 100 turns. National memory retains 60 recent events. Trust varies by partner. Embassies reveal economic indicators, while personality and private memories remain restricted to the nation's player and observers.

Seeded personality differences influence food precautions, establishing contacts, partner preference and trade terms. Aggression influences border claims. Knowledge combines initial proficiency and all points earned through study. No composite score or win condition.

Choosing a nation or observing starts an autosave. Reloading resumes the last active world. Generating another map leaves previous saves available. Export each world separately before changing site or browser. Save files include private information about all nations.

## Getting started

Download [the project ZIP](https://github.com/dpharris-llu/geopolitics/archive/refs/heads/main.zip) and extract it, or clone the repository. See the local instructions above.

Choose **Generate new world** for a fresh seed. Use **World settings** and Apply settings to reproduce a world with the same seed, geography, nation count, land cover and size variation. Random geography is also seed dependent.

Drag to pan and use the wheel or + and − to zoom. Fit restores the overview. Click a nation or choose its name to see land share, coastline access and neighbors. Hide borders switches to terrain. Save PNG exports the full map in the current layer.

This milestone generates geography and political boundaries. Choose a nation to play or choose Observe for an unrestricted view. Distant islands can share an owner and narrow borders may split territory. Very crowded labels may need zooming.

## Waterways

Blue lines trace accumulated runoff across the drainage surface. Depressions fill to their spill height for routing. The largest coastal outlets get illustrative green deltas. Enclosed water appears in lighter blue. Nation inspection lists major rivers and lakes (at least 90 map pixels), and only sea access counts as coastal. Rivers, lakes and deltas now affect staple production.

## Diplomacy

Select a nation and choose Lead. Foreign statistics stay hidden until you send an embassy. An embassy request uses Diplomacy. An agreed outgoing trade uses Trade. Incoming offers expire at turn end. AI nations explore contacts and seek food, construction materials and amenities. Click a route for its terms. Known routes shows links between visible partners. Supply failure ends an agreement. Imported staples join the food pool. Other imports are tracked separately.

## Economy

Each nation starts with a staple, a strategic good, a luxury and native talents. Choose Food in the map menu or click the deficit warning. One unit feeds 1,000 people per turn, rounded up. Prioritize food increases staple production by 25% at half the other output until switched off. Food priority is adjustable only in your own nation.

End turn adds production, consumes food and adjusts population. A short harvest draws on reserves before population declines. Surplus production supports growth. Agriculture, Medicine and Engineering affect yields, growth and material output respectively. Materials and luxuries support construction, upkeep, trade and well-being. Generating a world starts a new simulation. PNG export saves only the map.

## Trade needs

Open Trade needs to review known partners by what each can supply the other, or select Needs on the map. Suggested trades consider food deficits, construction plans and differences in supply. Review the named senders and adjust quantities before submitting. Imported materials and luxuries can be traded again. Imported staples join the common food reserve. Shipment limits assume current production and demand throughout the agreement. Changing conditions can still cause supply failures.

## Espionage

Choose Spy on a foreign nation without your embassy. Dispatch uses Espionage. The mission persists through saves. At the start of the next turn the target panel opens with a dated report or capture notice. Findings reflect conditions on the return turn. Choose General for a broad search, or favor Economic, Social, Diplomatic or Strategic intelligence. A successful mission yields 2–4 distinct clues. The focus biases selection without guaranteeing any specific discovery. Revisit the nation for the latest dated observation on each topic. Previously saved full reports remain available as earlier reports. A failed mission (10% risk) preserves any previous report, reduces reputation by 5 and reduces the host's trust in you by 15, floored at zero. The outcome is fixed for that world, turn and pair of nations. Your own embassy unlocks live figures. Either nation’s embassy enables trade.

## Independent embassies

An embassy gives only its sender live intelligence. If you host an embassy without sending one back, you can request trade by category without viewing the partner's inventory. Trade offers never open embassies automatically.

The sender spends one action and loses 1% of its population (rounded, minimum 100 people). Double this if the host has more than twice the sender's population. Diplomacy halves the final cost, rounded to the nearest person. The price and remaining population appear before opening. Computer nations follow the same price rule and skip missions costing more than 5%. Existing missions are grandfathered. Newly generated worlds include Diplomacy in the native talent pool.

## Embassy requests

An AI host starts with an 85% acceptance chance, adjusted for sociability, caution, its trust in the sender, the sender's reputation and an existing embassy in the opposite direction. Odds are capped at 98% and floored at 10%. A request uses one action. Only accepted requests cost population. Incoming requests wait in Reports until you accept or decline them, without using your action.

## Embassy staffing

After opening, each embassy abroad assigns 0.1% of the sender’s current population, rounded to the nearest person with a minimum of 10 before the Diplomacy discount of 50%. Assigned personnel remain residents and consume food. Their share of domestic production is unavailable, with fractional losses carried forward. Hosts pay nothing. View the totals in Dashboard.

Select a host and choose Close embassy at any time without spending an action. This returns staff to production immediately and ends live intelligence. The opening cost stays spent. Closing the last embassy between two countries ends their routes and outstanding trade offers. Existing saves use the same staffing rules.

## Arts and heritage

Open Culture after choosing a nation. Music, Painting, Sculpture, Dance, Literature and Architecture raise the happiness ceiling from 70% to 85%, 95% and 100% at one, two and three disciplines. Original works stay with their creator forever. A gallery holds up to 24 original works. Nations occasionally create new works. A loan uses one action and lasts 1–100 turns. The host can offer goodwill or a one-time barter payment. Closing the final embassy returns all works between those nations. Existing worlds retain their original talent assignments.

## Tourism

Natural beauty comes from relief, coasts, rivers, lakes, deltas and islands. Hospitality enables hosting. Visitors favor nearby destinations with appealing scenery, culture, health and security. Each turn visitors return home without consuming resources, spending currency or requiring embassies. Travel can improve happiness, trust and reputation and expose people to new disciplines. Exposure never grants proficiency. See Culture for the last turn's visits.

## Learning

Open Learn to start one study per turn using Learning. Each study occupies 10% of the current population for ten turns. Studies in different subjects can overlap. Students still need food and do not produce goods. Completion releases the students and permanently adds one level. Repeat a subject to deepen mastery indefinitely.

Independent study earns one knowledge point per turn. A more advanced embassy partner can teach through goodwill, barter or reciprocal instruction. Teaching preserves knowledge. Each learner supplies its own students. Instruction, travel exposure and Education can increase points earned per turn. All studies take the same ten turns.

## Diplomatic Corps

Select any nation and open its foreign minister's profile. Heads of state stay offscreen. Forty portraits are shuffled independently of cities and policy. Ministers receive gender-matched first names and independent surnames from international pools. The world seed preserves these assignments. Separate draws determine negotiating style, temperament, patience and candor. Appearance and names never enter decisions.

Direct exchanges reveal traits and create a shared record. The profile keeps up to twelve recent entries. Rapport affects embassy and trade terms separately from national trust. Earlier saves start with empty diplomatic records.

## Foreign aid

Choose another nation and open Foreign aid. One action delivers a one-time unconditional gift from current stock, including imports. No embassy is required. Food joins the recipient's food reserves. Other goods keep their resource names. The donor earns world reputation and both nations build trust and rapport. Computer nations with surplus food can help struggling embassy partners. Conditional offers remain under trade. Saved worlds, settings and generation are under World.

## Cultural exchanges

Select a foreign nation and choose Cultural exchange. A joint festival uses one action and lasts five turns. Each nation can join one festival at a time, including without an embassy. Each presents a mastered art or local traditions. A new art gives lasting exposure for future study, never automatic mastery. Festivals strengthen trust and personal rapport and add three happiness during the event, subject to the arts ceiling. No goods or works change hands. Computer nations can hold festivals with one another.

## World events and migration

One event begins every 5–10 turns and lasts 2–5 turns. Reports links affected nations to their map panels. Neighbors can share events. Drought affects food, floods damage reserves, earthquakes cost lives, and hurricanes pause shipments without penalizing either trading partner. Harvests and discoveries temporarily boost food or material output. Agriculture mitigates drought, Engineering reduces damage to output and flood reserves, and Medicine reduces earthquake mortality.

Select your own nation and expand Migration to set Open, Refugees only or Closed. People facing shortages or disasters can move to neighbors and embassy partners with food to spare. The receiving population increases by exactly the number leaving. Admission policy controls arrivals.

## Foreign relations

Ministers rotate individually after the first 60–100 turns and in pairs when all 40 portraits are occupied. Personal rapport and trait familiarity reset. National history, agreements and trust persist.

Choose a nation and open Relations. An embassy enables a proposal for 20 turns of mutual protection. The pact adds eight security points up to the ceiling, with no stacking, and protects the shared border. Incoming proposals appear in Reports.

Under **Relations**, allied nations at peace with mutual trust of at least 75 may propose federation. Both retain sovereignty. Protection continues until withdrawal or trust drops below 50. New studies earn one extra knowledge point per turn regardless of partner count. Leaving ends shared protection.

## Optional hourly play

World → Away play enables one simulated turn per elapsed hour since enabling or the last manual turn. The browser catches up when the saved world reopens or a hidden tab becomes visible. Stay in a single tab. Settings and saves are local to this browser. Queue up to 20 independent studies. Free turns start the first eligible queued subject in order, with normal labor costs. Unused actions pass. Manual play is the default.

## Regions

New worlds default to **One homeland**. Each nation starts in one region with enough staple production for its initial population. The rest of the regions have resources but no residents or government. The number varies with the seed and map settings. Choose **Established nations** in World settings for the previous layout with three unoccupied regions. Loading a saved world preserves its ownership.

Open your nation’s **Settlement options** or select unoccupied land. Zoom in to see resources. A land border allows overland settlement. A coast allows expeditions to other coastal regions. The first nation to start a project reserves its destination. One action commits 10% of the current population (rounded to whole people) and supplies equal to ten turns of their food consumption, in addition to normal upkeep. These residents remain part of the population but stop producing during the five-turn project. One project may run at a time per nation.

On arrival settlers relocate from home regions without increasing the national population. The new region starts at 90% cohesion and 25% productivity, gaining 15 percentage points per turn to reach full production after five more turns. Computer nations use ambition, available food, resource variety, and access to the sea to decide whether and where to expand. Isolation remains possible. Growth, disasters, projects and trade can change food security after the start.

Zoom in for boundaries, then select land and expand Regions. Regions have population, terrain, local traditions, deposits and cohesion. Regional deposits add goods to national stores. National population changes are allocated proportionally among regions. A region carries its residents and their proportional share of the nation's inventory when it changes hands. Cohesion affects production, migration, and independence. Community support costs 20 food. A region can secede or be released independently.

Embassy partners may exchange land or negotiate annexation for materials, food, or instruction plus food. Mutual trust of 75 and an active protection pact allow a proposal. The invited nation evaluates whether a serious hardship warrants giving up independence. A nation absorbed in full ceases to act. Its standing agreements end.

A territorial war puts two neighboring regions at risk for three turns. Use Relations for ceasefire negotiations or cession. Security, regional cohesion and chance influence the outcome. Either side may gain territory, or the border may hold. Conquest begins with low cohesion. There is no protected homeland. If your nation disappears, observe or select another nation and choose Lead. The world continues without a score or winner.
