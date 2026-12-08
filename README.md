# Pocket Pitch — Own the Night

Original five-a-side soccer under the lights: Ember Foxes versus Azure Herons.
Shape passing moves, manage sprint stamina, beat a pressing defence and lift shots
past the keeper. Three-minute matches include throw-ins, corners, goal kicks,
goal celebrations and a final result. All artwork is drawn on canvas and all
sound is synthesized with WebAudio. No dependencies or external game resources.

Run `node serve.ts`, then open http://localhost:8080. Node 22 with TypeScript
support (or newer) is required for the server and dossier entrypoint.

Controls: WASD/arrows move; Space/J passes; click passes toward the pointer;
K/Shift shoots toward goal; L sprints; Tab/Q switches player; Enter starts or
restarts; M mutes. The selected player has a gold ring. Attack to the right.

`?seed=1` selects a reproducible random seed. The screenshot scenarios
`?shot=start`, `?shot=play`, `?shot=goal`, and `?shot=end` freeze real match states
for inspection. Enter resumes a fresh match from the end scenario.

Package with `MAKEFUN_OUTPUT_DIR=out node main.ts`. The entrypoint copies the
static game and three real browser screenshots and builds the official dossier.

[![Bounty](https://make.fun/badge/best-soccer-game-20261207-1600.svg)](https://make.fun/bounty/best-soccer-game-20261207-1600)
[![Rank](https://make.fun/badge/best-soccer-game-20261207-1600/010dev/makefun-best-soccer-game/rank.svg)](https://make.fun/bounty/best-soccer-game-20261207-1600)
[![Reward](https://make.fun/badge/best-soccer-game-20261207-1600/010dev/makefun-best-soccer-game/reward.svg)](https://make.fun/bounty/best-soccer-game-20261207-1600)
