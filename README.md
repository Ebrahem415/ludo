# Ludo | لودو

A complete Ludo game that installs as an app and works offline. Play against the computer,
pass one device around, or open a room and play up to three friends online.

- Same visual language as the Chess app, so the two can sit in one launcher later.
- English and Arabic (right to left), light on data, no accounts.
- A real board: coloured home bases, star squares, a four-triangle centre, and pieces that
  hop square by square. Two pieces on one square fan out with a count badge so you can see
  there are two.
- The dice is a 3D cube that tumbles and lands on its face. It sits on the board corner of
  the player whose turn it is, and moves to the next corner when the turn passes.
- Rules you can switch (offline games): six to leave home, roll again on a six, three sixes
  lose the turn, exact roll to finish, capture, extra roll after a capture, safe squares,
  blockades.
- Online rooms: pick 2, 3 or 4 players, create a room and share the code or link. Seats fill
  as friends join and the game starts when every seat is filled. Press **Start now** and the
  computer plays the empty seats, so a friend who never turns up cannot block the game. If a
  player drops mid-game the computer takes over their pieces.
- Online games use the standard rules (fixed, so nobody can disagree about them).
- Resigning in a three or four player game takes your pieces out and lets the others play on.

Open `index.html` for the whole game; `manifest.webmanifest`, `sw.js` and `install.js`
make it installable. PeerJS 1.5.4 is bundled inside `index.html`; see `PEERJS-LICENSE.txt`.
