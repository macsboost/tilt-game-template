# Open-world starter

A third-person open world for Tilt Arcade in one file, `src/game.js`, with no libraries and no build step.

- An endless world made from a formula and streamed in chunks around the player.
- Mouse look (the mouse is taken on click, Esc frees it and opens the arcade menu), right-stick look and touch look.
- Walking, running, jumping, and a car to drive. `V` or D-pad down changes the camera: close, far, first person.
- Things to collect, a score, and progress saved with `tilt.save`.

To use it, copy `src/` and `tilt.json` over the ones in [tilt-game-template](https://github.com/macsboost/tilt-game-template), then push. The template's release workflow packs and publishes it.

`window.world` holds the player, car, camera and loaded chunks for tests in the browser console.
