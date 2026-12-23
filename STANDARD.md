## Tilt Arcade Cartridge Standard 3.4.0

### Your first game

1. Open [Make your first game](https://tilt-arcade.com/?studio=github). Write one sentence about what to do and how to win. Try “Fly a penguin through space. Collect 10 stars and dodge the comets.”
2. Choose **Copy AI Game Builder Prompt**. Paste it into an AI coding tool. If you are under 13, have a parent or teacher use the tool and handle all accounts and publishing. Leave out personal details.
3. Play before sharing. Can you start, score and play again? If something breaks, tell the builder what you pressed, what happened and what you wanted instead.

### Adult helper · Get a play link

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
