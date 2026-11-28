# QA checklist

The automated checks drive the real game simulation in headless Chromium
(`qa/*.cjs`). They step the fixed 120 Hz simulation directly, so results do
not depend on render speed.

```bash
npm run build
node qa/serve.mjs dist 8123 &
node qa/routes.cjs normal   # multi-jump routes: swings, lifts, ferry, racks
node qa/hops.cjs normal     # hop routes for the other rooms
node qa/ai.cjs              # creature hearing / distraction / flare / attack
node qa/field.cjs           # block fields between course copies, all 12 rooms
```

## Acceptance criteria

| Criterion | Status | Evidence |
|---|---|---|
| Start a game from the main menu | Pass | Menu, then Play, then New game, then Start |
| Movement and jumping work | Pass | Bot routes in every room |
| Camera responds; first/third-person switch | Pass | `V` key, setting persisted; third person avoids walls |
| Water contact is visible and audible | Pass | Ripple rings, splash particles, positional splash sound |
| Creature reacts to valid noise events | Pass | `ai.cjs`: splash leads to listen, then approach |
| Creature does not track the player without cause | Pass | `ai.cjs`: quiet walking gets no reaction; AI reads only noise events plus a ~3 m sense |
| Throwables redirect the creature | Pass | `ai.cjs`: a can redirects after priority decay; a pebble does not override a fresh splash |
| Muting audio does not disable hearing | Pass | `ai.cjs` case 6 |
| Flare stuns, with immunity afterwards | Pass | `ai.cjs` case 7 / 7b |
| Obstacle collision matches visuals | Pass | Colliders follow mesh transforms every step |
| All twelve rooms can be completed | Pass | See the route table below (Normal and Easy) |
| Retry resets room, creature, player and inventory | Pass | `Game.retryRoom` restores the inventory snapshot taken on room entry |
| Final room shows the escape results | Pass | `bot`: escape trigger leads to the results screen |
| Every visible button works | Pass | Co-op is shown disabled and labelled "Not in this build" |
| Desktop and touch controls | Pass (desktop), touch implemented | Touch layout needs a check on real devices |
| No runtime errors | Pass | No console or page errors in headless runs |
| Stable performance | Not measured on target hardware | Headless software GL only; fixed-step sim keeps logic frame-rate independent |

## Room route results (bots)

| Room | Normal | Easy | Note |
|---|---|---|---|
| 1 Frozen Aisle | 11/11 | 11/11 | Static lids |
| 2 Cold Storage | 16/32 | 16/32 | Intended: the door shuts on every other trip |
| 3 Express Lanes | 1/1 | 1/1 | |
| 4 Returns Bay | 1/1 | 1/1 | |
| 5 Display Carousels | 3/3 | 3/3 | |
| 6 Stock Swings | 15/15 | 15/15 | |
| 7 Retracting Racks | 14/17 | 15/17 | Fails only when the bot boards a shelf that is retracting |
| 8 Stocktake Grid | 1/1 | 1/1 | Follows the previewed path |
| 9 Weigh Stations | 1/1 | 1/1 | |
| 10 Jammed Checkouts | 3/4 | 3/4 | Failure = the belt carried the bot back to the entrance (safe) |
| 11 Lift Transfer | 5/5 | 5/5 | Lift cycle locked to 2 swing periods |
| 12 Final Dispatch | 3/3 | 3/3 | |

## Block fields (field.cjs)

All 12 rooms: the bot crosses the block field to the next copy's walkway and reaches the mid-room checkpoint.

## Not verified / out of scope

* The YouTube reference was used only as a guide to how this kind of game
  plays. No measurements came from it, and all numbers in `config.js` are
  development defaults.
* Co-op, rescue rope, and extra modes are not built. They are shown as
  unavailable in the UI.
* Performance targets (60 / 30 FPS) still need measuring on real desktop and
  mobile hardware.
