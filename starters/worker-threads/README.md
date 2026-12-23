# Dedicated worker-thread example (Cartridge Standard 3.3.0)

Copy these three modules beside your game code in `src/` and import the
simulation helper from your main game module:

```js
import { createSimulation } from './threaded-simulation.mjs'
let state = { x: 0, vx: 2 }
const sim = createSimulation(next => { state = next })
// From your normal render loop: draw(state); sim.request(state, dtSeconds)
// On teardown: sim.dispose()
```

The helper falls back to the same pure computation on an older arcade, a
device without Workers, or after an async failure/timeout. It keeps a single
job in flight, drops stale replies, and pauses its own queue when the game
pauses. A real game maintains a fixed-step accumulator and reconciles input
events; this minimal example intentionally does not approximate an entire
physics engine. Keep headset pose and rendering on the main thread. No
SharedArrayBuffer or external network dependencies. Package all modules in the
game archive and verify screen mode, cabinet mode, and physical Quest before release.
