# Gridiron Dash roadmap

## Migration checkpoint

| Status | Work |
|---|---|
| Complete locally | Preserve 0.4.9 HTML, document owner intent, account for assets and run simulation, rendering and replay checks. |
| Blocked on repository identification | Obtain the exact source repository and access. Confirm branch tips, compare working files, inspect Git history and identify any unpushed work. |
| Pending verification | Run the current build in desktop and touch browsers. Inventory actual CI, permissions, hosting, domains and deployment dependencies. |
| Approval required | Review the source diff and documentation with DP before committing, pushing or tagging. No transfer is part of this checkpoint. |

## Regression priorities

1. Confirm the ball carrier stays visible at the snap, along both boundaries, after catching and during a gang tackle. Inspect the small-screen playbook, stats panel and replay.
2. Test #24 against inside and edge pressure, both with a clean pocket and a second rusher. Keep #42 available as a receiver.
3. Compare repeated calls using fixed inputs. Watch blocking recovery and useful safety blocks, then check tackle and escape balance. Measure results before adjusting parameters.
4. Recheck session totals across drives and after instant replay. Test first downs, goal-to-go, fourth-down interceptions and sacks near the offense's goal line.

## Product ideas awaiting owner prioritization

- Lateral steering and camera framing for sideline runs.
- Defensive play calling with AI execution, alternating possessions and a complete game clock.
- Scoreboard, timeouts, punts, field goals, overtime and game-level statistics.
- Later possibilities include league play, player development, draft and franchise management.

These ideas are outside the migration scope. Version numbers from early plans were provisional. Version 0.4.9 is the current local baseline. No port to another framework has been approved.
