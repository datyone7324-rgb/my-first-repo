# Asset manifest

Every asset is generated in code at runtime. The repository has no image, model
or audio files, so there are no third-party licensing dependencies. Fonts come
from Google Fonts (Oswald and Roboto Condensed, SIL Open Font License).

| Asset | Category | Location | Usage | Source | Status |
|---|---|---|---|---|---|
| Ceramic tile, checker ceiling, diamond plate, hazard stripe, rust, belt, concrete, enamel, crates, cardboard, can label, flesh | Texture | `src/textures.js` | Walls, floors, platforms, props, creature | Procedural canvas, original | Done |
| Signs (room names, EXIT, SALE, lane numbers) | Texture | `textures.js#signTexture` | Wayfinding | Procedural, original text | Done |
| Shared materials, world-scale UV boxes | Material/geometry | `src/assets.js` | All geometry | Original | Done |
| Platform kit, caged lamps, railings | Model | `src/assets.js` | Walkways | Original | Done |
| Freezer, lid, pallet, gate, conveyor counter, returns tray, carousel, swing tray, rack shelf, grid tile, weigh station, lift, loading ramp | Model + behaviour | `src/obstacles.js`, `src/rooms.js` | Room obstacles | Original | Done |
| Grocery shelving with stock (instanced) | Model | `rooms.js#shelf` | Room dressing | Original | Done |
| Wall outlets with waterfalls | Model + FX | `rooms.js#outlet` | Final room | Original | Done |
| Player character (blocky humanoid, procedural animation) | Character | `src/player.js` | Third person | Original | Done |
| First-person hands + held items | Character | `player.js#ViewModel` | First person | Original | Done |
| The Hull (creature), leg IK | Character | `src/monster.js` | Enemy | Original design | Done |
| Pebble, tin can, flare, flashlight | Item | `src/items.js` | Inventory/throwables | Original | Done |
| Water surface shader, ripples, lamp reflections | VFX | `src/water.js` | Water | Original | Done |
| Splash particles (pooled) | VFX | `water.js#SplashParticles` | Splashes | Original | Done |
| Flare light + sparks, warning lamps, grid illumination, damage/alert vignette | VFX | `items.js`, `obstacles.js`, `index.html` | Feedback | Original | Done |
| Splash, water movement, drops, bubbles, footsteps, landing, jump, throw, clatter | Audio | `src/audio.js` | Player/water | WebAudio synthesis | Done |
| Clunk, whir, slide, rattle, creak, buzzer, motor loop | Audio | `audio.js` | Machines | WebAudio synthesis | Done |
| Growl, screech, shriek, crunch, rumble loop | Audio | `audio.js` | Creature | WebAudio synthesis | Done |
| Room tone, ventilation, hum, distant drips, tension drone | Audio | `audio.js` | Ambience/music | WebAudio synthesis | Done |
| UI click, select, pickup, room chime, fail, escape | Audio | `audio.js` | Interface | WebAudio synthesis | Done |
| Eye logo, inventory and HUD icons | UI | `index.html`, `src/ui.js` | HUD/menus | Original SVG | Done |
