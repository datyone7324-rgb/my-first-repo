# Last Crossing

A playable 3D horror platformer set in a flooded supermarket. You cross twelve
rooms of moving machinery above dark water. A creature living in the water
hunts by sound, and every splash tells it where you are.

Built with Three.js. All textures, models and sounds are generated at runtime,
so the game uses no external art or audio files.

> **Identity note.** This is an original game in the "stay above the water"
> horror-obstacle genre. It takes its look and HUD from the project's own
> mockups. It does not copy any existing game's name, levels, characters or
> assets. The creature, **The Hull**, is an original design: a corroded
> diving-bell body with a split lamprey maw, a cluster of lamp eyes and long
> jointed legs.

## Run it

```bash
npm install
npm run build        # writes dist/index.html + dist/game.js
npm run serve        # http://localhost:8080
```

`dist/` is a static site. Any web server can host it.

## Controls

| Input | Action |
|---|---|
| W A S D | Move |
| Mouse | Look (click the game to capture the mouse) |
| Space | Jump. In the water: climb out at an edge |
| Shift | Sprint. Faster, but your footsteps can be heard |
| Left click | Throw or use the selected item |
| 1 to 4 / mouse wheel | Select item (Pebbles, Flashlight, Flare, Tin Can) |
| F / E | Pick up |
| V | First / third person |
| Esc | Pause |

**Touch:** left stick to move, drag the right half of the screen to look.
Buttons: Jump, Throw/Light, Run, Cam, Take and Pause. Tap a slot to select it;
tap it again to use it.

## How it plays

* Falling in is not instant death. It makes a loud splash event, and the
  creature comes to that spot. Swim to an edge, press Jump to climb out, and
  get away.
* **Noise events** carry a position, category, intensity, priority, source,
  time and water-contact flag. The same event plays the sound and goes to the
  creature's hearing, so muting audio does not deafen it.
* Priority decays over time (`noise.priorityDecayPerSec`). A tin can thrown a
  few seconds after your splash pulls the creature away. A pebble thrown right
  after a fresh splash does not.
* **Pebbles** skip across the water in three small splashes. **Tin cans** make
  one loud splash. A burning **flare** stuns the creature if it comes close,
  then it can't be stunned again for a while.
* The creature cycles through idle, patrol, listen, investigate, approach,
  search, attack prep, grab, stunned, recovery and return. It never reads the
  player's position. The only extra input is a ~3 m vibration sense when you
  are low and close.

### Rooms

Each room is about five times the length of a single obstacle course. It holds
three copies of the room's obstacle set, joined by two fields of square blocks
to jump across. The walkway at the start of each copy is a checkpoint (Retry
room returns you there). Distant parts of the hall fade into haze, and mist
drifts low over the water.

| # | Room | Rule |
|---|---|---|
| 1 | Frozen Aisle | Freezers and crates that stay still: a calm room to learn jumping |
| 2 | Cold Storage | Pallets on rails; a shut door knocks you off (every other trip) |
| 3 | Express Lanes | Conveyor belts in both directions |
| 4 | Returns Bay | Floating trays sink under your weight |
| 5 | Display Carousels | Rotating arms; ride until they line up |
| 6 | Stock Swings | Pendulum trays between islands |
| 7 | Retracting Racks | Shelves rattle, then retract in sequence |
| 8 | Stocktake Grid | Memorise a lit path, then cross it; wrong tiles drop |
| 9 | Weigh Stations | Scales tip while occupied |
| 10 | Jammed Checkouts | Belts plus sweeping barriers |
| 11 | Lift Transfer | Lift up, catch a swinging tray, lift down |
| 12 | Final Dispatch | Loading ramps flip up and launch you |

## Code layout

| File | System |
|---|---|
| `src/config.js` | All tunable values: movement, camera, noise, creature, items, difficulty, rewards |
| `src/game.js` | Game/session manager, fixed-step loop (120 Hz), noise events, rooms, checkpoints, rewards, saves, lights |
| `src/player.js` | Player controller, character model, first-person viewmodel |
| `src/physics.js` | Oriented-box colliders that follow their meshes |
| `src/obstacles.js` | Reusable obstacles: HingedPanel, Mover, Conveyor, SinkingTray, Carousel, Swing, WeighStation, MemoryGrid |
| `src/rooms.js` | Room builder and the 12 room layouts |
| `src/monster.js` | Creature model, leg IK, hearing and state-machine AI |
| `src/water.js` | Water shader (ripples, reflections, fog) and pooled splash particles |
| `src/items.js` | Inventory, throwables, flare, flashlight, pickups, aim arc |
| `src/audio.js` | Procedural WebAudio: positional sfx, reverb, ambience, tension music |
| `src/camera.js` | First/third-person camera with collision |
| `src/input.js`, `src/ui.js` | Keyboard/mouse/touch input; menus and HUD |

Physics and obstacles run at a fixed 120 Hz step, so timing and collision do
not change with frame rate or graphics quality.

See `docs/QA.md` for the acceptance checklist and `docs/ASSETS.md` for the
asset manifest.
