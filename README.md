# Tilt Arcade Game Template

An MIT-licensed starter template for publishing a free HTML5/JavaScript game on [Tilt Arcade](https://tilt-arcade.com).

## Tilt Arcade Cartridge Standard 3.5.0

### Your first game

1. Open [Make your first game](https://tilt-arcade.com/?studio=github). Write one sentence about what to do and how to win. Try “Fly a penguin through space. Collect 10 stars and dodge the comets.”
2. Choose **Copy AI Game Builder Prompt**. Paste it into an AI coding tool. If you are under 13, have a parent or teacher use the tool and handle all accounts and publishing. Leave out personal details.
3. Play before sharing. Can you start, score and play again? If something breaks, tell the builder what you pressed, what happened and what you wanted instead.

### Adult helper · Protected publishing (default for new web games)

1. Work locally with a copy of the starter. Do not upload your source to a public template. Choose **Protected** in Creator Studio. Review artwork, clips, public metadata and your rights before publication.
2. Use Node 22+ and the GitHub CLI. An adult signs in with `gh auth login` using their own account. Never paste a token into Studio or a prompt. Download [tilt-publish.mjs](https://tilt-arcade.com/arcade/tilt-publish.mjs) next to tilt.json. A coding assistant with permission can run the helper for you.
3. Run `node tilt-publish.mjs my-game` in that folder. Choose a new name. Confirm to create private **my-game-source** and public **my-game** repositories, upload the game and publish a version. Keep the local folder and hidden .tilt-my-game.json receipt. Repeat the command for updates. The helper checks ownership, privacy and repository IDs and bumps the patch number. Do not rename or transfer the repositories. Remote game edits require reconciliation.
4. Test the printed play link. Use the public repository for claims and review. Put .tilt-claim there when requested. Each release goes through the existing checks. No source repository access is required by reviewers.

Protected v1 supports schema 3 index.html games with inline CSS and bundled classic scripts. Use fetch for packaged data and window.tiltAsset(path) for dynamic media URLs. Start when the script runs. Use tilt.capabilities if init has already fired. Bundle module imports, CSS URLs and workers before publishing. Separate packs and machine.json are outside this profile. Ask before switching to Open, including when a protected build fails.

The public tilt.json includes protection with mode aes-gcm-v1, decimal string repoId and 64 lowercase hex nonce. The usual 50 MiB game.zip contains index.html, open.js and payload.bin. The payload is a fresh 12-byte IV, AES-256-GCM ciphertext of the packed game and a 16-byte tag. Keep the key out of both repositories. Gallery media, preview.zip, labels, listing and release metadata stay public. The host requests the release key online for the pinned manifest and transfers it to the matching isolated player. A running game is inspectable. Never put credentials in game files. The scanner validates the public manifest, repository identity, sizes and preview. Play-test decrypted content before approval.

### Open source only · Get a play link

Review the game and files first. Only publish things you can share publicly. If your builder can publish with your permission, have it use your own copy of the starter. Otherwise ask for a ready-to-upload ZIP and follow these steps.

1. On [GitHub](https://github.com/macsboost/tilt-game-template) select **Use this template → Create a new repository**. Give it a short name, choose **Public** and create it.
2. Unzip the project. In your copy choose **Add file → Upload files**. Drag in src, preview, tilt.json and any extra game assets together. Keep the starter tools and workflow. Choose **Commit changes** on main.
3. In **Actions**, wait for a green check on the latest **Release to Tilt Arcade**. If it turns red, give the builder the error message without passwords or keys. Ask for corrected files and repeat step 2.
4. Paste your GitHub project link into [Creator Studio](https://tilt-arcade.com/?studio=github) under **Check your game**. Choose **Check release**. Open **Instant play** and make sure you see your game. Try the console buttons too. Share the play link when ready. A cabinet in the arcade needs a separate submission and review.

### Build and verify

Schema 3 stays compatible. The executable schema and limits are in tools/manifest.mjs. Use the template tilt.json and preserve required fields. The game version follows its own release tags.

1. Start with [the public template](https://github.com/macsboost/tilt-game-template). Put the static game in src and use relative URLs. Run node tools/pack.mjs . and node tools/pack.mjs . --check with Node 22 or later. Studio → Submit → Test default branch loads a packed public commit without a release tag. Use a separate test repository or a branch without automatic releases if your workflow publishes every push to main. Check release tests the latest stable tag.
2. Declare cabinet.screen in pixels and controls.buttons in play order. Give A and B short labels and describe every action in instructions. Support arrows, A (Space), B (KeyX), and Start (Enter). Menu belongs to Tilt. On game over, report the final score once. Let the host restart the cartridge or reset local state during standalone play.
3. Use src/tilt-console.js from the starter. Call TiltConsole(output, action, options) once, poll() once per frame and compose(world, paintHUD) after rendering. Use a connected 2D output and a detached WebGL or 2D world. A drawing callback receives the context, width and height. Draw title, settings, score, controls, pause state and results in this frame. Leave the arcade's own menu and exit outside it. For a single WebGL canvas, draw the HUD in WebGL instead.
4. The adapter merges keys and standard gamepad edges. options.keys maps codes to action names, options.buttons maps button indices, options.hit maps each normalized pointer to an action, options.aim receives x, y and id. Use tracked(source, action, down, point) for XR select, squeeze or pinch. Clear input on visibility loss and cancel. Keep aim and handedness when switching displays. A held action must stop exactly once. Never depend on native pointer capture for forwarded events.
5. In Studio compare Cabinet, Console controls, Desktop, Mobile portrait, Mobile landscape and VR cabinet. Verify A starts, arrows aim, B releases, audio unlocks on a gesture, scoring updates, pause freezes, resume continues, and returning to Cabinet preserves the round. Check game over, replay and gallery return. Test WebGL fallback separately. F or Camera toggles the actual arcade display. A blank or unresponsive cabinet often means the start target lives only in HTML.
6. Read tilt.capabilities.view on init and capabilities changes. The mode can stay cabinet in fullscreen. A vr view alone is a virtual screen. Use tilt.capabilities.immersive === true for approved embedded WebXR. Offer Enter VR immediately. If needed request a fresh click. Test both hands, pinch when declared, denial, tracking loss and recovery, a 1.5 second Arcade gaze target, session end, return and relaunch on a headset. Unreviewed previews never get headset access.
7. PASS describes the named check only. WARNING asks for inspection. FAIL requires a fix. NOT TESTED means evidence is missing. The release scanner checks declarations and archive metadata without executing game code. Captured pixel variation cannot prove legibility or correct gameplay. Verify manual checks on the target devices. Never claim physical testing from viewport simulation.

### Examples

The root game demonstrates a horizontal timing challenge. The console examples cover vertical, pointer and multitouch play. Orbit Pop demonstrates immersive VR. The downloadable SDK includes the Pinball and Custom-pinball projects. Use their machine.json workflow separately from the schema 3 web template.

**Play the latest build:** `https://tilt-arcade.com/p/OWNER/REPOSITORY`

`OWNER` and `REPOSITORY` are placeholders. Replace both of them before you share the link.

- `OWNER` is the GitHub user or organization that owns the repository.
- `REPOSITORY` is the repository name, not the game's title.
- Together they are the two path parts in `https://github.com/OWNER/REPOSITORY`.

Example: the repository `https://github.com/ada/space-pinball` plays at `https://tilt-arcade.com/p/ada/space-pinball`.

## Open publishing only · Use this template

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

These rates are locked in. Tips, ads and Stripe Connect payouts are still being integrated, so check [Monetization](https://tilt-arcade.com/monetize) for what is live. The production game-specific ticket and multiplayer capabilities depend on the arcade host; see the session bridge section below.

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

## Cartridge standard 3.2.0: arcade-managed return and multiplayer (session bridge 1)

The schema-3 cartridge remains self-contained and playable solo. The optional
session bridge is feature-detected: old arcade builds keep their existing menu
behavior, and instant links, unreviewed releases and solo play do not get a room.

**Return and results.** Report start, local score changes and completion through
`tilt.start()`, `tilt.score(points)` and exactly one `tilt.gameOver(points)`.
Use the arcade's 1.5-second Menu/Arcade hold. Inside a separately owned XR
session, end the session and call `tilt.returnToArcade?.()` (fall back to
`tilt.exit()`) on its end event once. Never navigate the parent or implement a
replacement ticket. The host derives return destination (`vr` or `cabinet`)
from the launching view, not game messages. It returns score, active seconds,
completed status and tracking status to the arcade. A mid-run exit is **not**
a completed score. The host owns the Tilt Ticket, sharing and replay.
A legacy isolated immersive game must end its WebXR session; a fresh user gesture
may be necessary to re-enter VR. Continuous immersive cabinet return requires
the compatible host-owned XR rendering path, not a second independent session.

**Opt-in multiplayer manifest** (omit for a solo title):

```json
{
  "multiplayer": {
    "protocol": 1,
    "crossplay": true,
    "modes": [
      {"id":"coop","name":"Co-op","minPlayers":2,"maxPlayers":2}
    ]
  },
  "network": []
}
```

List 1–8 unique modes with 2–4 players. Crossplay defaults to true; set it false
when the rules or input methods are incompatible. Every game version must keep
a working offline/screen fallback. The arcade, not a cartridge, creates and
joins rooms, verifies exact repository ID, commit and game digest before play,
assigns ephemeral player seats, and negotiates WebRTC. The cartridge receives
only the approved mode, local seat, host seat and current seats. It never gets
account tokens, invite codes, signaling credentials, addresses, or TURN secrets.

```js
const mp = window.tilt?.multiplayer
if (mp?.available) {
  const { localSeat, hostSeat, seats, mode } = mp.room
  const stop = window.tilt.on('multiplayer-message', ({from, channel, value}) => {
    // Validate the game-specific payload and its sender before applying it.
    // Only hostSeat resolves shared game rules.
  })
  window.tilt.on('multiplayer-status', ({seat, connected}) => {
    // Show waiting/disconnected; stop ranked play when peers are missing.
  })
  // Reliable: round start, inputs, confirmed outcomes; up to 4096 UTF-8 bytes
  // and 20 packets/sec per sender/peer. Realtime: newest motion snapshots,
  // up to 1024 bytes and 30 packets/sec. Optional third arg targets one seat.
  mp.send('reliable', {kind:'ready'}, hostSeat === localSeat ? undefined : hostSeat)
  mp.send('realtime', {kind:'pose',x:0,y:0})
}
```

Use `mp.connected()` to inspect connected peers. Send's return value means
locally queued, not acknowledged. Treat data as untrusted; do not send raw
personal information or use direct sockets, arbitrary channels or network
services. Use one peer as the simulation authority; apply sequence numbers
and game-specific validation, keep local rendering responsive, and stop or
reconcile if the authority disconnects. Do not put money, purchases, or trusted
ranking decisions in peer messages. Complete results are still untrusted
client reports until the arcade verifies them. Usage and final score/session
summaries are the only durable match telemetry proposed. Transport queues are
bounded and the arcade closes channels on return. Direct connections are
preferred; a host-configured, budgeted TURN relay may be needed on some networks.

Implementation status: the cartridge/loader bridge and direct data-channel
transport can be tested locally. The arcade's production matchmaking/signaling,
persistent immersive renderer, and cross-mode ticket UI need host integration
before the optional capability can be advertised as live. Solo games work
without it. The normal Creator Studio review and release pinning still apply.

## Versioned save slots (save protocol 1)

One slot per signed-in user per stable game ID, across devices, rooms, modes and
releases. Maximum **65,536 serialized UTF-8 bytes (64 KiB)** of JSON. The arcade
validates the limit in the runtime, play shell, host and database; the cartridge
never receives database credentials or chooses a user ID. Guests may keep a
device-local slot; previews do not write account saves.

A game may declare its data format in tilt.json (default 1 for older titles):
```json
{"saveState":{"version":1}}
```

Increment this integer when the saved data format changes. At init,
`tilt.saved` is the previous value (or null), `tilt.savedVersion` identifies its
format and `tilt.saveVersion` is the new game's declared format. Migrate in
memory before calling `tilt.save(data)`; never assume an older blob already
uses the new structure. Do not overwrite a save with an unsupported newer format.
No extra storage is created by version changes. `tilt.saveLimit` reports the
negotiated quota; old hosts report 16 KiB. The call returns false on an oversize
or unserializable payload. True means locally accepted, not cloud-committed.
Keep your compact state separate from scores and verified match results, never
store raw recordings or personal information, and save periodically. The SDK
debounces updates and flushes pending state on explicit return.

The cartridge protocol remains schema 3 / tilt-v3. Session bridge 1 and save
protocol 1 are independently negotiated, while each release continues to use a
normal semantic version and immutable commit/digest. A future incompatible
protocol can be negotiated without changing or multiplying the saved slot.
The 64 KiB database enforcement uses the staged managed save-slot schema;
cross-device persistence is not live until that schema and host are deployed.

## Exact file limits (cartridge standard 3.2.0)

| File/content | Maximum |
|---|---:|
| Required game.zip | 50 MiB compressed |
| Additional asset pack ZIP | 50 MiB compressed each, up to 40 packs |
| Core + all asset packs | 2,050 MiB compressed (~2 GiB), theoretical maximum |
| preview.zip | 3 MiB compressed |
| cover.webp / individual cabinet art | 400 KiB each |
| Preview GLB model | 2 MiB each, subject to overall preview ZIP limit |
| Optional attract.webp | 1 MiB |
| attract.mp4 or attract.webm | 4 MiB; 20 seconds; 720 × 1280 or 1280 × 720 |
| Expanded size / entries per ZIP | 200 MiB / 2,000 files |
| tilt.json | 16 KiB |
| .tilt-claim | 128 bytes |
| Versioned saved state | 64 KiB (65,536 serialized UTF-8 bytes) per user/game on save protocol 1 |

KiB = 1,024 bytes; MiB = 1,048,576 bytes. The total of all packs is a format
ceiling, not guaranteed free storage on a headset or phone. Load large optional
packs in background or on demand. Video is separate from both archives and is
required for immersive VR or any non-pinball title over 10 MiB compressed core
plus packs. All individual preview assets still must fit in the 3 MiB preview ZIP.

## Adaptive gallery: cartridge standard 3.2.0

Keep schema 3, tilt-v3, game archives and release semver unchanged. The creator
can opt into separate, pinned browse assets at the repository root:

| Asset | Maximum | When used |
|---|---:|---|
| thumb.webp | 64 KiB; static WebP, 320 × 480 or 480 × 320 | Visible cards and nearby stock cabinets |
| attract-lite.mp4 / attract-lite.webm | 512 KiB; max 12 s, 360 × 640 or 640 × 360 | Settled cabinet on a compact/normal link |
| preview.zip | Existing 3 MiB cap | Selected cabinet details, model and artwork |
| attract.mp4 / attract.webm | Existing 4 MiB, 20 s, 720 × 1280 cap | Deliberate inspection or fast connection |
| game.zip and packs | Existing 50 MiB each and 40 extra packs | Explicit Play only; start/background/demand |

The packer automatically stamps root thumb.webp and attract-lite.mp4 or .webm
when supplied. These files are outside both ZIP archives. The optional
`gallery.thumb` and `gallery.lite` descriptors each contain file, bytes and
SHA-256, verified at review and again during loading. Keep the full cover and
required gameplay clip in the existing locations. Older releases without a
thumbnail keep their generated stock cabinet or tiny existing preview, with
full detail available on focus; no mandatory re-release.

Only the selected settled cabinet requests details or video. Quick scrolling
shows thumbnails and stock cabinet geometry; losing focus cancels queued or
active details. Prioritize the selected title and direction of travel. The
arcade schedules at most two browse transfers at a time, reuses verified bytes
by content digest (even across releases), and bounds its byte cache to 8 MiB
on compact/slow devices and 24 MiB otherwise. A verified digest-keyed browser disk cache is also bounded to 32 MiB on compact/slow devices or 96 MiB otherwise; it may be unavailable in private browsing. Only two detailed cabinet
surfaces are retained in the seven-cabinet rack; reclaim object URLs and GPU
resources on eviction. Audio/video stop on departure, hide, play and gallery
suspension. Data saver and reduced motion use still images; on slower links
use the lite clip or poster. Attract clips never fetch game archives.

Published listings use stable keyset pages of 30 entries with one metadata
request in flight. Heavy legacy geometry/programs are omitted from the page. A settled focus may request a visual-only legacy descriptor; release it on cabinet eviction. Resolve full approved game detail only on Play or Remix. Existing hosted databases
fall back to their previous catalog until the managed paginated RPCs are
deployed. The staged browser code works with both. Never start multiplayer,
score recording or account save writes while browsing.

A cold synthetic walk through 100 distinct thumbnails plus five low-size
focused clips is bounded by 8.75 MiB before optional detailed artwork and
base app resources. Actual game transfer requires a deliberate Play command.

## Cartridge standard 3.3.0: dedicated game workers

Schema 3 and all file limits remain unchanged. Cabinet, phone, desktop and
immersive VR cartridges may now explicitly use **dedicated Web Workers** for
CPU-heavy physics, AI, navigation and asset preparation. Package each worker
script and its imports in the pinned, digest-checked `game.zip` (or a loaded
asset pack). No worker or game code starts while the player browses a cabinet.

Use `window.tilt?.threads` (protocol 1) in an arcade; outside the arcade or
on a host without the helper, use a single-threaded fallback. The helper
limits managed workers to one on phones, up to two in VR and up to four on
desktop, reserving a logical core when the browser reports it. Its
`available`, `maxWorkers` and `active` values are advisory to a game; a native
Worker constructor may be used, but it must follow the same lifecycle.
`create('./simulation.worker.mjs', { type: 'module' })` returns a Worker
or null. It only accepts packaged .js/.mjs paths under the currently
running cartridge. A worker load can fail asynchronously: handle its
`error` and a response timeout, stop it, and continue the simulation locally.
`stop(worker)` frees its slot. Managed workers receive
`{ tiltThread: 1, type: 'pause' | 'resume' }`; stop producing new work on pause
and do not queue unlimited frames. Managed workers terminate on pagehide
or arcade return (session bridge 1); unmanaged workers are the creator's
responsibility.

Keep WebXR pose sampling, frame submission, audio, controls and the Tilt
score/save/return bridge on the main thread. Workers exchange bounded
snapshots via postMessage, with transferable ArrayBuffers where appropriate.
Do not block a headset frame waiting for a worker. Drop stale results, carry
the latest valid state, and fall back after worker failure. No worker receives
an arcade account token or a new network permission: script responses enforce
the same approved host allowlist as game documents.

**Not shared-memory threads:** this format does not negotiate cross-origin
isolation and does not promise SharedArrayBuffer, WebAssembly pthreads or
threaded Unity/Godot exports. Use their single-threaded export plus ordinary
message-passing workers where supported. `tilt.threads.sharedMemory` is false.
No change to GitHub size limits, approval, scoring, or the 1.5-second return.
Test a game in a desktop cabinet, mobile screen mode, and a physical Quest
immersive session; check hand/controller tracking, pause, visible return,
worker failure fallback and a second launch.

See the [worker example](https://github.com/macsboost/tilt-game-template/tree/main/starters/worker-threads)
and [Web Workers](https://developer.mozilla.org/en-US/docs/Web/API/Web_Workers_API).

## Cartridge labels and thumbnail browsing

New artwork uses a single 2:3 portrait illustration with the title on the label.
Use **Creator Studio → Artwork** to preview the label on a cartridge, grid and
monitor. Export both static WebP files. Keep important lettering away from the
edges. Tilt supplies the shell, review stars and Insert Coin prompt.

* Put the master in `preview/cover.webp` (1024 × 1536 recommended, 400 KiB max).
* Put `thumb.webp` (320 × 480, 64 KiB max) beside `tilt.json`. Run
  `node tools/pack.mjs . --label` to validate the pair and stamp gallery.thumb.
  Commit both files along with the repacked archives. Existing packages and
  landscape artwork remain playable. Keep all separate cabinet prints.
* Grid and 3D cartridges use only still thumbnails, with identical ratings,
  filters and sorting. They never autoplay movies or start the game.
* A focused arcade monitor shows the label for three seconds, then crossfades
  into the verified gameplay clip with Insert Coin. Repeat from the label.
  The arcade can fetch the clip during the intro. Audio respects mute and
  autoplay settings. Moving away stops playback. On constrained connections or
  with reduced motion the poster can stay visible. Pinball may alternate the
  label with its animated backglass and live table instead of fetching video.
