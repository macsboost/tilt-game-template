# Rules for building this game

<!-- tilt-standard -->
## Tilt Arcade Cartridge Standard 3.7.0

### AI publishing quick start

When asked to publish or submit a game to Tilt Arcade, use **Protected** for a new schema 3 web game. An authorized coding assistant can do the release work in a cloud workspace while the creator uses a phone. Start with [the builder instructions](https://tilt-arcade.com/agents.md) and [the publishing workflow](https://tilt-arcade.com/skill.md).

**Choose the creator’s host first.** Use the existing host for updates. For a new protected release, use Cloudflare Pages if selected, or GitHub otherwise. Never change providers on failure. Keep source, signing receipts and credentials private. Only release approved public artwork, previews and encrypted game files.

#### Protected Cloudflare Pages · no GitHub account needed

1. Use a trusted Node 22+ runner with Wrangler 4 on PATH. Get [tilt-publish.mjs](https://tilt-arcade.com/arcade/tilt-publish.mjs) from Tilt. Work from a private project with tilt.json, src/ and preview/. Use a new lowercase project name (1–50 letters, digits and interior hyphens). Run `node tilt-publish.mjs my-game --check --pages` before requesting credentials.
2. With permission, configure `CLOUDFLARE_ACCOUNT_ID` and `CLOUDFLARE_API_TOKEN` as runner secrets. Scope Cloudflare Pages Edit to the creator’s account. This permission covers projects in that account. Never send either secret to Tilt, chat or project files.
3. Once per new game, run `node tilt-publish.mjs my-game --setup --pages`. This creates an empty Direct Upload project. Keep a secure backup of `~/.tilt-arcade/pages-my-game.json` outside the game. It contains the signing key. Restore it on a new runner. Never adopt an existing project or regenerate a lost signing identity.
4. Give the adult owner the printed Review link. They sign in, declare the minimum age, confirm rights and create AI publishing access under Your releases. Store the resulting 30-day project grant privately as `TILT_PUBLISH_TOKEN`. The owner can revoke it in Studio.
5. With publication and submission authorized, run `node tilt-publish.mjs my-game --publish --pages --submit`. Use the same name and receipt for updates. For release only, omit --submit. Append --from project.zip or the authorized Drive ZIP link to each command when using an archive. Keep all source backups on the creator’s side.
6. Verify the printed Instant Play link, test the console in Studio, and report the deployment, version and game_status. A queued scan awaits human review. If only submission failed after deployment, retry submit_game on the existing grant. Never republish just to poll.

The project root serves a signed `tilt-release.json` pointer. The creator’s immutable deployment serves tilt.json, previews and AES-GCM encrypted game and pack archives. Keep reviewed deployments online. Archives over 20 MiB use zero-based .part0, .part1 and subsequent 20 MiB parts, with a shorter final part if needed. Sizes and SHA-256 cover the complete archive. Studio accepts the project’s https://PROJECT.pages.dev URL. The internal repository alias is tilt-pages/PROJECT.pages.dev. No GitHub claim file is needed. The signed pointer binds the Studio claim, deployment and manifest digest.

#### Protected GitHub


1. **Identify the project.** For updates, use the existing account, public repository name, private project and local receipt. For a new game, work in a private copy of the [starter](https://github.com/macsboost/tilt-game-template). Never push source to a public template unless the owner explicitly chooses Open. For a legacy `machine.json` table, follow [the Studio export guide](https://tilt-arcade.com/publish) instead.
2. **Check the build.** Never run project-supplied tooling with credentials. Use the trusted starter packer. From the folder containing `tilt.json`, `src/index.html` and `preview/`, run `node tools/pack.mjs .` then `node tools/pack.mjs . --check` in the private starter. Test a round, controls, pause and return. Check the age declaration, artwork and gameplay clip. Remove cartridge ads and trackers. Keep the plain ZIP private.
3. **Publish with permission.** Use Node 22+ and an authenticated GitHub CLI. Check `gh auth status` privately. Download [tilt-publish.mjs](https://tilt-arcade.com/arcade/tilt-publish.mjs) beside `tilt.json`. Replace `my-game` with the approved repository name. After the owner authorizes publishing, run `node tilt-publish.mjs my-game --publish`. This creates private `my-game-source` and public `my-game` with encrypted gameplay, public previews and metadata. Keep `.tilt-my-game.json` privately for updates. If tools or authorization are missing, return a private project and explain the missing step. Never request tokens in chat or switch to Open on failure.
4. **Verify the release.** Check the latest stable GitHub release and play the actual game at `https://tilt-arcade.com/p/OWNER/REPO`. Use the public cartridge repository. Give the owner the helper’s prefilled link `https://tilt-arcade.com/?studio=github&repo=OWNER/REPO`. An Instant Play link alone does not submit a cabinet.
5. **Submit for review.** The signed-in adult publisher confirms rights, selects the age level when prompted and gets a claim code for a first listing. With authorization, commit only that code in `.tilt-claim` at the public repository root within seven days. Rerun the helper from the same private folder to include the proof in a new release. Check **Your releases** for the scan and human review outcome. For an already claimed repository, reuse the existing listing.
6. **Report the actual outcome.** Return the repository, version, commit, tested play link, Studio link, tests and any remaining action. Distinguish built, released, awaiting claim, in review and approved. Never promise a listing until confirmed.

### Direct submission · metadata only

**The creator hosts the files.** Keep project files in the creator’s workspace or private Drive. For GitHub, the creator’s repositories hold private source and public encrypted releases. The player downloads archives directly from the chosen provider. Tilt handles listing metadata, key delivery, checks and approval. Never upload source, ZIPs, Drive URLs or GitHub credentials to Tilt’s submission API.

- First setup on a phone works through the prefilled Studio link above. The owner can register the intended public repo before publishing. In Your releases, open AI publishing access and create a 30-day, single-project grant. Store it as `TILT_PUBLISH_TOKEN` in the authorized runner’s secret manager. Revoke or replace it in Studio. Never paste a token into chat or project files.
- On that runner use `node tilt-publish.mjs my-game --check` for local preflight. With publication and submission permission use `node tilt-publish.mjs my-game --publish --submit`. This retrieves the claim, preserves it on the public release and requests a scan. Omit --submit to release without a new scan request. Keep the existing local receipt. For releases with a backup on the private source repo, append --recover on a new runner with the current source. Never re-create a missing project under another identity.
- For a ZIP, append `--from project.zip` after --check or --publish. A Google Drive file link also works with `GOOGLE_DRIVE_ACCESS_TOKEN` supplied privately on the runner. Use one source ZIP up to 64 MiB with tilt.json, src/, preview/ and optional packs/ and gallery media. Never use a Drive sharing link as a live cabinet URL. Publish a fresh version after edits.
- REST clients POST JSON to `https://tilt-arcade.com/api/publish` with a Bearer grant. The only field is `action`. Use `prepare_submission` for repo and claim, `submit_game` after release, and `game_status` for pending and active versions. The separate streamable HTTP endpoint `https://tilt-arcade.com/api/mcp/publish` offers those three tools with no arguments. The Tilt Motion MCP is unrelated. Check the active version before reporting approval. When the service is unavailable, use Studio claims and review. Never use internal account or admin endpoints to bypass review.

### Your first game

1. Open [Make your first game](https://tilt-arcade.com/?studio=github). Write one sentence about what to do and how to win. Try “Fly a penguin through space. Collect 10 stars and dodge the comets.”
2. Choose **Copy AI Game Builder Prompt**. Paste it into an AI coding tool. If you are under 13, have a parent or teacher use the tool and handle all accounts and publishing. Leave out personal details.
3. Play before sharing. Can you start, score and play again? If something breaks, tell the builder what you pressed, what happened and what you wanted instead.

### Adult helper · Protected GitHub publishing (default for new web games)

1. Work locally with a copy of the starter. Do not upload your source to a public template. Studio also defaults to **Protected**. Review artwork, clips, public metadata and your rights before publication.
2. Use Node 22+ and the GitHub CLI. An adult signs in with `gh auth login` using their own account. Never paste a token into Studio or a prompt. Download [tilt-publish.mjs](https://tilt-arcade.com/arcade/tilt-publish.mjs) next to tilt.json. A coding assistant with permission can run the helper for you.
3. Run `node tilt-publish.mjs my-game` in that folder. Choose a new name only for a new game. Confirm to create private **my-game-source** and public **my-game** repositories, upload the game and publish a version. Keep the local folder and hidden .tilt-my-game.json receipt. Repeat the command for updates. The helper checks ownership, privacy and repository IDs and bumps the patch number. Do not rename or transfer the repositories. Remote game edits require reconciliation.
4. Test the printed play link. Use the public repository for claims and review. Put .tilt-claim there when requested. Each release goes through the existing checks. No source repository access is required by reviewers.

Protected v1 supports schema 3 index.html games with inline CSS and bundled classic scripts. Use fetch for packaged data and window.tiltAsset(path) for dynamic media URLs. Start when the script runs. Use tilt.capabilities if init has already fired. The helper bundles local relative JavaScript module imports when esbuild is installed beside the trusted publisher. Prebundle npm imports, workers and CSS URLs yourself. Separate packs are encrypted individually under packs/NAME/payload.bin. Use fetch for pack files and await window.tiltAssetAsync(path) for deferred media. Keep each sealed archive under 50 MiB. The legacy machine.json path remains separate. Ask before switching to Open, including when a protected build fails.

The public tilt.json includes protection with mode aes-gcm-v1, decimal string repoId and 64 lowercase hex nonce. The usual 50 MiB game.zip contains index.html, open.js and payload.bin. The payload is a fresh 12-byte IV, AES-256-GCM ciphertext of the packed game and a 16-byte tag. Keep the key out of both repositories. Gallery media, preview.zip, labels, listing and release metadata stay public. The host requests the release key online for the pinned manifest and transfers it to the matching isolated player. A running game is inspectable. Never put credentials in game files. The scanner validates the public manifest, repository identity, sizes and preview. Play-test decrypted content before approval.

### Open source only · Get a play link

Review the game and files first. Only publish things you can share publicly. If your builder can publish with your permission, have it use your own copy of the starter. Otherwise ask for a ready-to-upload ZIP and follow these steps.

1. On [GitHub](https://github.com/macsboost/tilt-game-template) select **Use this template → Create a new repository**. Give it a short name, choose **Public** and create it.
2. Unzip the project. In your copy choose **Add file → Upload files**. Drag in src, preview, tilt.json and any extra game assets together. Keep the starter tools and workflow. Choose **Commit changes** on main.
3. In **Actions**, wait for a green check on the latest **Release to Tilt Arcade**. If it turns red, give the builder the error message without passwords or keys. Ask for corrected files and repeat step 2.
4. Paste your GitHub project link into [Creator Studio](https://tilt-arcade.com/?studio=github) under **Check your game**. Choose **Check release**. Open **Instant play** and make sure you see your game. Try the console buttons too. Share the play link when ready. A cabinet in the arcade needs a separate submission and review.

### Age suitability, advertising and tracking

Use the same U.S. content age in Studio and in the optional schema 3 `rating` field. Choose `everyone` (all ages), `everyone10` (10+), `teen` (13+), `mature` (17+) or `adult18` (18+). These creator estimates follow the [ESRB age bands](https://www.esrb.org/ratings-guide/). They carry no ESRB or government certification.

Tilt reviews each release separately. The higher age declaration sets the minimum. For browsing, Tilt estimates kindergarten at 5, grade 5 at 10, grade 8 at 13 and grade 12 at 17. Adults-only games stay out of every school grade. Reviewers can raise placement for reading or controls. A grade recommendation does not verify a player's age or restrict direct play.

 Check the youngest intended player's reading and control skills, frightening scenes, violence, language, substances, gambling, purchases and contact with other players. Studio flags potential issues at 10+, 13+ and 17+ for human review. These are screening suggestions, not official ratings. Check art, audio, previews and live play manually.

Only the Tilt Arcade host may serve ads or collect tracking telemetry. Keep `network` empty. Remove embedded ads, sponsorships, affiliate links, tracking pixels, fingerprinting, analytics SDKs and direct telemetry calls, even ones claiming to represent Tilt. Use the built-in arcade bridge for scores and game events. Run **Scan files without playing** or **Run console test** in Studio. Resolve failures and review warnings and uninspected files before submitting. Studio checks the pinned archives locally with a 48 MiB download budget. Protected games require normal playback access. The registry separately rejects external host declarations.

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

<!-- /tilt-standard -->

This repository is a Tilt Arcade game. It is an ordinary web page that the arcade loads from GitHub or Cloudflare Pages and runs in a frame. Follow these rules when you write or change code here.

## Layout

- `src/` is the whole game. `src/index.html` is the entry page. Everything the game loads must be inside `src/` and referenced with relative paths.
- `preview/cover.webp` is the listing image. Keep it under 400 KB. Optional: `marquee.webp`, `side.webp`, `attract.webp`.
- Cabinet art is optional and goes in `preview/`: `marquee.webp`, `side.webp`, `side-right.webp`, `front.webp`, `bezel.webp`, `panel.webp`, each under 400 KB, and `attract.webp` under 1 MB for the cabinet screen. Add attract.mp4 or attract.webm beside tilt.json for immersive VR and non-pinball games over 10 MiB including packs. Use gameplay with sound up to 4 MiB and 20 seconds. See README.md.
- In `tilt.json`, `cabinet.style` picks the stock upright shape: `classic`, `retro` or `swoop` (two rounded 1980s shapes) or `modern`.
- `cabinet.form` can also be `sitdown` (style `racing` or `flight`) or `rideon` (style `motorcycle` or `jetski`). These use a 16:9 cover. `cabinet.size` is `[width, depth, height]` in metres: at most 0.9 × 1.1 × 2.2 for upright, 1.2 × 2.2 × 2.2 for sitdown, 1.4 × 3.2 × 2.4 for rideon.
- `cabinet.form` `motion` is a seat on a motion platform, at most 2.6 × 2.6 × 2.4. `cabinet.platform` is `gimbal` (roll, pitch, and yaw that can be `"continuous"`), `gt` (six axes), `ct` (pitch, yaw, sway, surge) or `yaw`. `cabinet.style` is `screens` or `headset`. `cabinet.motion` may only name axes the platform has.
- On a motion platform `cabinet.cockpit` lists controls round the seat: `wheel`, `yoke`, `joystick`, `shifter`, `pedals`, each with optional `buttons`, `knobs`, `displays` and a `.glb` `model`. `window.tilt.cockpit({ wheel: { displays: ['3'] } })` writes to the displays. `cabinet.screens` sets `count`, `size` (inches), `aspect`, `distance`, `curve`, `angle` and `height`.
- For motion platforms set `"motion": true` in `tilt.json` and call `window.tilt.motion.drive({ speed, heading, pitch, roll, climb })` each frame (m/s and degrees), or `window.tilt.motion({ pitch, roll, heading, surge, sway, heave, ... })` with forces in g. `tilt.motion.bump(0.6)` is a jolt and `tilt.motion({ crash: true })` levels the seat. Never assume a seat is there: the arcade fits motion to the player's rig. `window.tilt.capabilities` says what the player has, and its `view` is `fullscreen` (ride view), `cabinet` or `vr`. The player can step between ride view and cabinet view at any time and the game keeps running in both, so listen with `tilt.on('capabilities', ...)` if the camera or HUD should change.
- `window.tilt.haptics({ strength: 0.8, duration: 120 })` buzzes the player's controller, phone or seat. `window.tilt.save(data)` keeps one versioned JSON save per player/game, up to 64 KiB UTF-8 on save protocol 1; check `window.tilt.saveLimit` and `window.tilt.savedVersion`.
- `controls.layout` `gun` (with `controls.guns` 1 or 2) is a light-gun game: read pointer events for aim and trigger, and `window.tilt.on('reload', fn)` for a shot off the screen.
- Mouse look: call `canvas.requestPointerLock()` (or `await tilt.mouse.lock()`) from a click, read `movementX` and `movementY`, and set `"mouse": "look"` in `tilt.json`. Esc frees the mouse and the arcade opens its menu; do not draw your own pause screen for that. Always offer right-stick look too, since a cabinet has no mouse.
- Engine exports (Unity, Godot) must be single-threaded: the game frame has no `SharedArrayBuffer`.
- Tilt Tokens are reserved and not live. A game may set `"tokens": true` and list `store.items` (`{ id, name, kind, price }`, price in tokens), and guard any shop with `if (window.tilt?.store.available)`. That is `false` today, so the shop stays hidden.
- Set `"hands": true` if the game plays in VR with pinches alone, and `"rating"` to `everyone`, `teen` or `mature`.
- `window.tilt.lights({...})` drives the cabinet's lights: `rim` and `ring` strips take a colour, a list of colours or `{ pattern, color, speed }`. With `cabinet.lights` set to `vehicle` or `aircraft` the game switches named lamps (`brake`, `turn-left`, `hazard`, `headlights`, `nav`, `beacon`, `strobe`, `landing`) and the arcade runs their colours and flashing.
- A `.glb` model in `preview/` can replace the ride-on vehicle (`cabinet.model`) or the wheel, yoke, light gun or joystick (`controls.model`). Metres, +Y up, +Z forward, textures embedded, at most 2 MiB and 30,000 triangles. Name the steering node `Handlebars`.
- `cabinet.motion` sets how far a sitdown or rideon cabinet moves: `roll` up to 20 and `pitch` up to 15 degrees, `heave` up to 0.1 m.
- In `tilt.json`, `display` is `fullscreen` for a game that fills the view or `cabinet` for a game played on the cabinet's screen.
- `tilt.json` is the listing. Edit the name, genre, difficulty, description, instructions, colors and controls. Do not edit `bytes` or `sha256`. The release workflow writes them.
- Do not edit `tools/` or `.github/`. Do not commit `game.zip` or `preview.zip` by hand.

## Hard limits

- No network. The game cannot load scripts, fonts, images or data from other sites, and cannot call APIs. Bundle every library and asset into `src/`. No CDN links.
- `game.zip` must stay under 50 MiB. Smaller loads faster. Compress audio as `.ogg`, `.mp3` or `.m4a` and images as `.webp`.
- More than that goes in asset packs. Each folder `packs/<name>/` (lowercase letters, digits, hyphens) is packed into `pack-<name>.zip`, at most 50 MiB each, up to 40 packs. Do not put pack files in `src/`. The game reads them at `packs/<name>/...`, relative to `index.html`.
- A pack is `"when": "start"` by default: it downloads before the game opens. Set `"background"` (downloads in order once the game runs) or `"demand"` (downloads when asked) in the matching `tilt.json` `packs` entry, and `await tilt.packs.load(name)` before using those files. `tilt.on('pack', ({ name, state, loaded, total }) => {})` reports progress; `tilt.packs.list()` is filled once `init` has arrived.
- No frames, pop-ups, links that leave the page or forms.
- Draw the game into one main `<canvas>`. The arcade copies that canvas onto the cabinet screen in 3D and VR.
- Use `requestAnimationFrame` for the game loop. Do not use `setInterval` or `setTimeout` to drive frames. The arcade pauses and steps the game through `requestAnimationFrame`.
- Start audio only after the first key, click, tap or button press.

## Cabinet and headset acceptance test

- Tilt captures the largest connected canvas by pixel area after the animation callback. CSS backgrounds, DOM overlays and sibling canvases do not appear in that picture. Composite the title, start target, score, aiming reticle, controls, pause and results into the captured canvas. Keep alternate render targets detached or smaller. Repaint after every resize or view change, including while waiting for Start.
- Read `tilt.capabilities.view` on init and capabilities changes. The loader can keep `tilt.mode === 'cabinet'` during fullscreen play. A VR view can still be a flat screen. Only `tilt.capabilities.immersive === true` authorizes an embedded WebXR launch. Keep previews and instant links playable on screen.
- Use requestAnimationFrame so the cabinet can drive the clock. Accept forwarded pointer events. Native pointer capture can throw for synthetic IDs, so guard it and handle release and cancellation. Keep hit targets aligned with the canvas CSS box. Support the deck's arrow keys, Space (A) and KeyX (B), or equivalent virtual gamepad input. Avoid double firing when both arrive.
- Test through the real loader with the external clock and frame capture enabled. Start without clicking inside the hidden iframe. Verify one complete action, a held action and release, pause/resume, cabinet → fullscreen → cabinet without restarting, and returning to the gallery. Check the captured bitmap, not just the page. Repeat with any fallback renderer.
- For a reviewed immersive launch, offer Play in VR first and request the session directly from a permitted user action. Never require starting a flat round first. Keep a fresh gesture available if the browser requires it. Test permission denial, both controllers, session end and return. A successful instant link does not verify immersive play or the cabinet.

## Quest VR builds

- Set `vr` in schema 3 `tilt.json` to `cabinet` (default), `none` (screen only) or `immersive` (your own WebXR scene). Enable `hands` only when pinches work through replay.
- Start with the [WebXR starter](https://github.com/macsboost/tilt-game-template/tree/main/starters/immersive). Update `tools/manifest.mjs` from the current template. Keep a playable screen fallback. Test standalone over HTTPS.
- Use `installTiltXR` or check `window.tilt?.capabilities?.immersive` at startup and on `init`. Request a session in a fresh game click. Render both eyes and handle tracking loss.
- Navigation must work without physical controller buttons. In Tilt’s VR gallery, point and pinch or face a menu target until its ring fills. Look away between choices. From ride view choose **Cabinet**, then **Menu** and **Gallery**. Keep Quest system controls available. Gameplay may still use controllers. Set `hands` to true only if the entire game supports hands through replay.
- Pause when the XR session loses visibility, clear held inputs and wait for deliberate resume. Support the headset’s native Exit VR action. On session end, stop audio and rendering, release resources and call `window.tilt.exit()` exactly once to restore the selected cabinet. Re-enter the VR gallery with a fresh **Enter VR** gesture.
- Submit each release through Creator Studio. The usual ownership check, scan and admin approval apply. Immersive play uses the approved commit and digest while updates await review.
- Test screen play and both Quest routes, **Play in VR** and **Enter VR**. Check pause, tracking loss, resume, gallery return, a second launch and **Exit VR**. An instant link only checks the standalone web build. See the [VR checklist](https://tilt-arcade.com/docs/game-format#vr-builds).

## Input

Support as many of these as fit the game, using standard browser events:

- Keyboard: `keydown` and `keyup` with `event.code`.
- Pointer: `pointerdown`, `pointermove`, `pointerup` on the canvas. This covers mouse and touch.
- Gamepad: `navigator.getGamepads()` with the standard mapping. Button 0 is the main action.

`controls.layout` in `tilt.json` picks the hardware drawn on the cabinet: `stick`, `rotary`, `twin`, `trackball`, `spinner`, `wheel`, `yoke`, `flippers` or `buttons`. Read the matching standard input: axes 0 and 1 to move, axes 2 and 3 to aim, pointer movement for a trackball or spinner, axis 0 with buttons 7 and 6 for a wheel with gas and brake.

For your own arrangement use `"layout": "custom"` with `controls.items`, a list of up to 12 parts, each `{ "type", "x", "y" }` with positions from 0 to 1 across and front-to-back on the deck. `preview/panel.webp` is the printed overlay under the hardware, drawn at 2:1.

The arcade forwards its own controllers, including VR controllers, through these same events. Do not require a mouse hover, right click or a physical keyboard.

## Score

The arcade exposes `window.tilt` inside the frame. It is undefined everywhere else, so guard every call:

```js
window.tilt?.start()          // on the first input of a run
window.tilt?.score(points)    // whenever the score changes, whole numbers
window.tilt?.gameOver(points) // once, when the run ends
```

Pause, mute, volume, fullscreen and leaving are handled by the arcade. The game may call `canvas.requestFullscreen()`, and the arcade then shows its whole frame fullscreen. Size the canvas with CSS so it fits any window shape, as the starter does. Do not build your own pause menu or exit button.

## Check your work

```sh
node tools/release.mjs     # packs and reports any problem with tilt.json or the archives
```

Open `src/index.html` in a browser to play outside the arcade.

## Return to Arcade

Reserve Menu for navigation. Tap Menu or Pause, tap Escape, or press Menu / Options on a standard gamepad to open the menu. Hold any of these for **1.5 seconds** to return directly to the selected machine. A press shorter than 350 ms counts as a tap. Release after the progress indicator starts filling to cancel the return. Moving off the control, losing focus, or disconnecting also cancels. Do not use standard gamepad button 9 for gameplay.

On Quest, pinch and hold Menu or face the Arcade target for 1.5 seconds. Keep the native system menu available. No physical controller button is required for navigation. The arcade handles cabinet controls. A separate immersive session owns its scene and must provide a visible 1.5-second return target with progress, cancel on tracking loss, end its session, and call `window.tilt.exit()` once on session end.

Test short taps, early release, a full hold, and a second launch. Check that play and sound stop, held input clears, unfinished scores stay out of completed results, and the same machine is selected. Studio previews return to Studio.

### Cartridge standard 3.2.0: opt-in arcade session bridge

- Keep schema 3 and solo play working; check `window.tilt?.multiplayer?.available` after init. Multiplayer needs the optional manifest protocol 1 and declared modes (2–4 players); leave `network: []`. No arbitrary sockets, external matchmaking, or account identity. See README's session bridge section.
- Only the host-designated peer resolves shared game rules. Validate all peer data and bound reliable/realtime messages. Use status events to stop or mark incomplete on disconnect; do not fabricate rankings or trust a peer-reported score for paid awards.
- Arcade owns navigation and tickets. Record completion through gameOver once; end an independent immersive session on the 1.5-second hold, then use returnToArcade or exit on session end. Do not open a second XR session or the arcade parent's window. Preserve native system exit. The full VR cabinet return and multiplayer lobby are host capabilities, not game promises.
- Version save data with `saveState.version` (default 1); read `tilt.savedVersion` and migrate before saving. Keep one slot per game/player, never separate slots per release or mode. No payload above 65,536 UTF-8 bytes. Older hosts negotiate 16 KiB.

- Optional adaptive browse assets: root thumb.webp (static WebP ≤64 KiB, ≤320 × 480 in either orientation) and attract-lite.mp4 or .webm (≤512 KiB, ≤12 s, ≤360 × 640 either orientation). Packer stamps gallery.thumb and gallery.lite; never put them inside game.zip. Keep required full gameplay video, existing game archive limits, and solo fallback. The gallery loads thumbnail/stock cabinet while scrolling; actual gameplay only on Play.

### Cartridge standard 3.3.0: background simulation workers

- Dedicated Web Workers are supported in packaged, reviewed schema-3 games. Keep them within `src/` or a loaded pack; no remote workers or new network privileges.
- Feature-detect `window.tilt?.threads?.available`; use `tilt.threads.create('./simulation.worker.mjs', { type: 'module' })` and `tilt.threads.stop(worker)`. Respect its reported worker budget; handle null, async errors and timeouts with single-thread fallback.
- Keep XR tracking/rendering, audio, inputs and Tilt bridge calls on the main thread; send bounded messages or transfer buffers. Pause work on `{ tiltThread: 1, type: 'pause' }` and resume on `resume`; terminate on return/unload. Never start a gameplay worker while browsing.
- No SharedArrayBuffer or WebAssembly pthreads: the embedded frame is not cross-origin isolated. Use ordinary dedicated workers or single-thread exports. Test desktop, mobile and real Quest before claiming compatibility.
