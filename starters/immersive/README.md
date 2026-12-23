# Orbit Pop · WebXR starter

Aim and pinch or use a controller trigger to hit the moving pink target eight times. On screen, tap or click it. After a headset interruption, select the green disc to resume. Face the gold ring to the right for 1.5 seconds or use the headset’s native Exit VR action to return to the selected cabinet.

## Build a game

Record a gameplay clip with audio before packing. Include attract.mp4 or attract.webm beside tilt.json, up to 4 MiB, 20 seconds and 720 × 1280. Update both tools/pack.mjs and tools/manifest.mjs.

1. Make a fresh copy of the [web template](https://github.com/macsboost/tilt-game-template). Replace its sample src contents with index.html, orbit.js and tilt-xr.js from this folder. Existing projects should also update tools/manifest.mjs.
2. Merge the following fields into tilt.json. Keep the required metadata, name the game, describe your controls and replace the cover.

```json
{
  "vr": "immersive",
  "display": "fullscreen",
  "hands": false,
  "controls": {"layout":"pointer","buttons":["Pop"]}
}
```

3. Serve src over HTTPS. Check both screen play and Enter VR on a headset. Test denial, recentering, lost tracking, headset sleep and a second launch.
4. From the template root with Node 22, run `node tools/pack.mjs .` then `node tools/pack.mjs . --check`. Push your source to main. Check the stable release in [Creator Studio](https://tilt-arcade.com/?studio=github), complete the ownership steps and submit for review. Each update needs a new version and normal approval. Instant previews stay on screen.

## Connect another renderer

Import installTiltXR from ./tilt-xr.js in your entry module. Call it once with an async function accepting the session. Set up your reference space, renderer and tracked controls there. Return a function to stop audio, release resources and restore screen play. See orbit.js for a WebGL2 example. Bundle all dependencies locally.

Tilt ends gallery VR before launching your isolated game. The helper checks the approved launch capability, offers Enter VR, requests a fresh session on click and handles native session end. Navigation must work without physical controller buttons. In Tilt’s VR gallery, point and pinch or face a menu target until its ring fills. Look away between choices. From ride view choose **Cabinet**, then **Menu** and **Gallery**. Keep Quest system controls available. Gameplay may still use controllers. Set `hands` to true only if the entire game supports hands through replay. Report starts, scores and completed rounds through the standard Tilt API.

[Full release checklist](https://tilt-arcade.com/docs/game-format#vr-builds)

If the host offers the session bridge, the helper requests the host-owned result destination after ending the game’s XR session. It never starts a second session. For legacy isolated games a new Enter VR gesture is needed to return to immersion. Use the optional multiplayer protocol documented in the root README for shared games; keep solo and screen play functional.

## Dedicated simulation workers (3.3.0)

For CPU-heavy simulation, copy the [worker-thread example](../worker-threads/) into your game and keep WebXR input, tracking and render submission on the main thread. Do not wait for worker replies in XR frames; retain a single-threaded fallback and stop managed workers on arcade return. SharedArrayBuffer and WebAssembly pthreads are not supported by the current embedded shell.
