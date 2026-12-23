# Tilt Arcade Game Template

An MIT-licensed starter template for publishing a free HTML5/JavaScript game on [Tilt Arcade](https://tilt-arcade.com).

**Play the latest build:** `https://tilt-arcade.com/p/OWNER/REPOSITORY`

`OWNER` and `REPOSITORY` are placeholders. Replace both of them before you share the link.

- `OWNER` is the GitHub user or organization that owns the repository.
- `REPOSITORY` is the repository name, not the game's title.
- Together they are the two path parts in `https://github.com/OWNER/REPOSITORY`.

Example: the repository `https://github.com/ada/space-pinball` plays at `https://tilt-arcade.com/p/ada/space-pinball`.

## Quickstart: use this template

1. Select **Use this template** on GitHub to create your own **public** repository from [macsboost/tilt-game-template](https://github.com/macsboost/tilt-game-template).
2. Describe the game you want to an AI coding assistant, or edit `src/` yourself. `AGENTS.md` tells the assistant the rules.
3. Edit the name, description and colors in `tilt.json`, and replace `preview/cover.webp`.
4. Push to `main`. The release workflow packs the game and publishes a release. About a minute later the link above plays it.
5. Share your instant link, and submit the repository from [tilt-arcade.com/publish](https://tilt-arcade.com/publish) to get a cabinet in the arcade.

Every push that changes the game publishes a new version. The link always plays the newest one, marked as an unreviewed build.

Publishing is free. The step-by-step guide is at [tilt-arcade.com/publish](https://tilt-arcade.com/publish), and the full format reference is at [tilt-arcade.com/docs/game-format](https://tilt-arcade.com/docs/game-format).

## What's in this template

| Path | Purpose |
| --- | --- |
| `src/` | The whole game. `src/index.html` is the entry page; everything it loads stays in `src/` and uses relative paths. |
| `preview/cover.webp` | The listing image (under 400 KB). Optional cabinet art goes in `preview/` too. |
| `tilt.json` | The game manifest (schema 3): name, description, colors, cabinet, controls. |
| `tools/` | The packer (`pack.mjs`) and helpers that build `game.zip` and `preview.zip`. Node 22+, no dependencies. |
| `.github/workflows/release.yml` | Packs and publishes a release on every push to `main`. |
| `AGENTS.md` | The rules for AI coding assistants (and people) working on the game. |
| `LICENSE` | The MIT License for this starter template. |

To pack locally: `node tools/pack.mjs .` (add `--check` to verify `tilt.json` against the archives).

## `tilt.json` example

```json
{
  "schemaVersion": 3,
  "engine": "tilt-v3",
  "version": "1.0.0",
  "name": "My Arcade Game",
  "genre": "Arcade",
  "difficulty": "Easy",
  "description": "Tap the target before the timer runs out.",
  "instructions": "Click, tap or press Space when the ring is over the target.",
  "primary": "#2463d4",
  "secondary": "#90ffb7",
  "discoverable": true,
  "cabinet": {
    "form": "upright",
    "screen": {
      "width": 1280,
      "height": 720
    }
  },
  "controls": {
    "layout": "buttons",
    "buttons": [
      "Hit"
    ]
  },
  "vr": "cabinet",
  "display": "fullscreen",
  "network": [],
  "preview": {
    "file": "preview.zip"
  },
  "game": {
    "file": "game.zip",
    "entry": "index.html"
  }
}
```

The release workflow updates `version` and fills in the archive sizes and digests. See [the game format docs](https://tilt-arcade.com/docs/game-format) for every field.

## Quest VR builds

- Set `vr` in schema 3 `tilt.json` to `cabinet` (default), `none` (screen only) or `immersive` (your own WebXR scene). Enable `hands` only when pinches work through replay.
- Start with the [WebXR starter](https://github.com/macsboost/tilt-game-template/tree/main/starters/immersive). Update `tools/manifest.mjs` from the current template. Keep a playable screen fallback. Test standalone over HTTPS.
- Use `installTiltXR` or check `window.tilt?.capabilities?.immersive` at startup and on `init`. Request a session in a fresh game click. Render both eyes and handle tracking loss.
- Navigation must work without physical controller buttons. In Tilt’s VR gallery, point and pinch or face a menu target until its ring fills. Look away between choices. From ride view choose **Cabinet**, then **Menu** and **Gallery**. Keep Quest system controls available. Gameplay may still use controllers. Set `hands` to true only if the entire game supports hands through replay.
- Pause when the XR session loses visibility, clear held inputs and wait for deliberate resume. Support the headset’s native Exit VR action. On session end, stop audio and rendering, release resources and call `window.tilt.exit()` exactly once to restore the selected cabinet. Re-enter the VR gallery with a fresh **Enter VR** gesture.
- Submit each release through Creator Studio. The usual ownership check, scan and admin approval apply. Immersive play uses the approved commit and digest while updates await review.
- Test screen play and both Quest routes, **Play in VR** and **Enter VR**. Check pause, tracking loss, resume, gallery return, a second launch and **Exit VR**. An instant link only checks the standalone web build. See the [VR checklist](https://tilt-arcade.com/docs/game-format#vr-builds).

## Get a cabinet in the arcade

Open **Creator Studio** on [tilt-arcade.com](https://tilt-arcade.com), choose **Submit** and enter this repository. Follow the claim step shown there. After a review your game gets a cabinet in the hall. Details: [tilt-arcade.com/publish](https://tilt-arcade.com/publish).

## Ownership and creator terms

- **Your game stays yours.** You keep ownership of a game you submit. Tilt Arcade's right to host it is non-exclusive and revocable: you can publish the same game elsewhere at the same time, and you can unpublish it at any time.
- **Direct creator tips:** 80% to creators and 20% to Tilt Arcade, after payment processing fees.
- **Ad and sponsorship pool:** 70% to creators and 30% to Tilt Arcade, of net eligible revenue from verified play.
- **Minimum payout:** $25 USD, paid through Stripe Connect.

These rates are locked in. Tips, ads and Stripe Connect payouts are still being integrated, so check [Monetization](https://tilt-arcade.com/monetize) for what is live. Tilt Tickets are not available for these standalone web games yet.

## Rules in short

One web page in `src/`, everything bundled, no network access, under 50 MiB, drawn on one canvas. Bigger games add asset packs in `packs/<name>/`, each up to 50 MiB. The full list is in `AGENTS.md`.

## License

This starter template is [MIT License](LICENSE). Copyright (c) 2026 John McAlpine / MacsBoost. Games you build from it are yours.

The public template repository is [macsboost/tilt-game-template](https://github.com/macsboost/tilt-game-template). Core Tilt Arcade platform code is not included here and stays private.

## Starters

- [`starters/open-world`](starters/open-world): a third-person open world with mouse look, a car, streamed chunks and saved progress. Copy its `src/` and `tilt.json` over the ones at the top of this repository.

## Gallery gameplay previews

For schema 3 releases, include a short gameplay video with sound for immersive VR and for games over 10 MiB compressed, counting game.zip and every asset pack. Small arcade games and pinball tables can keep their existing native previews. Immersive VR always requires video. A game that can be played on a virtual cabinet alone does not count as immersive.

Place **attract.mp4** or **attract.webm** beside **tilt.json**. Keep the clip outside both archives. Use actual gameplay and game audio. Aim for a seamless 10–15 second vertical loop. The limits are 4 MiB, 20 seconds and 720 × 1280 pixels (either orientation). MP4 with H.264 and AAC at 24 fps works well. Match the monitor when possible. For 9:16 footage keep important action near the center. Leave out external links, embedded players and coin text.

Run `node tools/pack.mjs .` and commit the clip with the release. The packer writes the file name, byte count and SHA-256 under `attract`. Keep the cover for loading and fallback. Tilt verifies the focused clip after an 800 ms stop and draws **Insert Coin** in the center of the monitor. Play stays free. Audio follows arcade sound settings and may need a tap or controller selection. Scrolling, opening the menu and starting a game stop playback. Reduced motion keeps the poster.

## Return to Arcade

Reserve Menu for navigation. Tap Menu or Pause, tap Escape, or press Menu / Options on a standard gamepad to open the menu. Hold any of these for **1.5 seconds** to return directly to the selected machine. A press shorter than 350 ms counts as a tap. Release after the progress indicator starts filling to cancel the return. Moving off the control, losing focus, or disconnecting also cancels. Do not use standard gamepad button 9 for gameplay.

On Quest, pinch and hold Menu or face the Arcade target for 1.5 seconds. Keep the native system menu available. No physical controller button is required for navigation. The arcade handles cabinet controls. A separate immersive session owns its scene and must provide a visible 1.5-second return target with progress, cancel on tracking loss, end its session, and call `window.tilt.exit()` once on session end.

Test short taps, early release, a full hold, and a second launch. Check that play and sound stop, held input clears, unfinished scores stay out of completed results, and the same machine is selected. Studio previews return to Studio.
