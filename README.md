# Ludo | لودو

A complete Ludo game that installs as an app and works offline. Play against the computer,
pass one device around, or open a room and play a friend online.

- Same visual language as the Chess app, so the two can sit in one launcher later.
- English and Arabic (right to left), light on data, no accounts.
- Rules you can switch: six to leave home, roll again on a six, three sixes lose the turn,
  exact roll to finish, capture, extra roll after a capture, safe squares, blockades.
- Online rooms use WebRTC (PeerJS) with a room code or link.

Open `index.html` for the whole game; `manifest.webmanifest`, `sw.js` and `install.js`
make it installable. PeerJS 1.5.4 is bundled inside `index.html`; see `PEERJS-LICENSE.txt`.
