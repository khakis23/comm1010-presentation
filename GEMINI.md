# Antigravity design handoff

Own the visual treatment, type, palette, motion, imagery and narrative of the COMM 1010 presentation. The presenter, audience voter, and phone clicker are functional wireframes.

## Presenter stage

- `#presenter-lobby` holds the Start button, clicker QR and connection states. `#emergency-controls` holds the pairing link, station navigation, simulation, reset and animation controls. Preserve the paired clicker QR's white margin.
- `#stage-viewport` fills the viewport and provides perspective. `#stage-world` contains `#station-1` through `#station-15`, each marked with `data-station`. Style station interiors, leaving the world and station transforms under camera control. The active station has `data-active`. The other stations use `inert`.
- `#memory-experiment[data-state]` switches between `baseline` and `decayed`. Add `data-memory-card` to each example item and `data-decays` to the items hidden by the simulation.
- `#lifespan-hours` and `#lifespan-result` form the attention calculator. `#friction-protocol[data-state]` switches between `default` and `shielded`.
- `#action-hub[data-goal]` switches between `pending` and `achieved`. Station 18 (the Action Hub, last in the deck) has one beat: beat 0 shows `#action-instructions` (QR, level reminder, voting link); beat 1 shows `#action-telemetry` (total, the `#board-bar` segments colored by level, goal marker, per-level breakdown) and moves the QR to a corner. Preserve the QR's full white margin and the plain voting link.
- Stations 19–23 are the call to action: a wordless transition, the three-level overview, then one instruction slide per level (`data-level` sets the level color). These are the focus of the talk, so they carry exact button labels; see [.agents/SCENES.md](.agents/SCENES.md).

Station headings are shared with the clicker. Keep the heading IDs, focus behavior, reduced-motion support, and live feedback. Keep the viewport and world transforms on their existing elements so all stations retain their relative positions.

## Scene stations

Illustrated stations follow [.agents/SCENES.md](.agents/SCENES.md): whole Storyset "pana" scenes with their people kept, built by `npm run storyset` from `tools/storyset.json`, and animated only with the motion vocabulary listed there. Don't draw or cut up characters. Open Peeps (`npm run peeps`) is retired for new scenes. Scene styles live in `src/scenes/scenes.css`. Bro-era scenes map Storyset colors to `--ss-accent`, `--ss-ink`, `--ss-paper` and `--ss-gray`, and `data-mood` (`calm`, `uneasy`, `stress`) shifts that palette. A station with `data-beats="N"` advances through N extra beats before the camera moves.

## Mobile routes

- `clicker.html` uses `[data-command]` buttons and `#speech-timer`, with `data-running` and `data-target` for elapsed time state. `#clicker-navigation` offers two large tap zones. Keep them reachable and visually distinct.
- `vote.html` uses `[data-action]` fieldsets and `[data-step]` buttons. Preserve visible labels, minimum touch sizes, focus visibility, and confirmation behavior.

See [.agents/ROLES.md](.agents/ROLES.md), [.agents/ARCHITECTURE.md](.agents/ARCHITECTURE.md), and [.agents/WORKFLOW.md](.agents/WORKFLOW.md) for responsibilities, synchronization, and rehearsal.
