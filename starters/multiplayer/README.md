# Peer Rally: two-seat cooperative cartridge

Copy index.html and rally.js into a new template's src folder. This reference
game takes turns hitting a target. Solo fallback works with no arcade or room.
When the arcade supplies an approved two-seat room, both devices share a score;
only the designated host accepts a valid turn and announces the result. Guests
never award their own points. No identifiers, network hosts, or WebRTC setup
are required in the cartridge. A disconnect ends the shared attempt as incomplete.

Add to tilt.json (retain the standard required fields):
```json
{"multiplayer":{"protocol":1,"crossplay":true,"modes":[{"id":"coop","name":"Co-op","minPlayers":2,"maxPlayers":2}]},"network":[]}
```
Pack with the current template tools. An instant link plays the solo fallback.
The host's room feature must be available for real shared play; the cartridge
cannot launch a room itself. After eight hits call gameOver, then use the
standard return control. This is a reference for the API, not a production-scale game.
