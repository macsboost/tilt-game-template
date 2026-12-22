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
- Use `installTiltXR` or check `window.tilt?.capabilities?.immersive` at startup and on `init`. Request a session in a fresh game click. Render both eyes, handle tracking loss, reserve a B or Y hold for exit and call `window.tilt.exit()` on session end.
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
