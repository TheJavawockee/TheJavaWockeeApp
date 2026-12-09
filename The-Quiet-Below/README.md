# The Quiet Below

A small, dependency-free horror adventure that runs in a modern browser.

## Run it

Open `index.html` directly, or open this folder in VS Code and use the Live Server extension. No build step or package installation is required.

## Architecture and implementation plan

1. **Content layer (`story.js`)**: room descriptions, visible clues, choices, item definitions, and ending text live as plain data, separate from game rules.
2. **Engine (`game.js`)**: tracks room, inventory, health, nerve, flags, and ending; handles choices and a small command parser (`look`, `inspect`, `inventory`, `use`, `help`).
3. **Presentation (`index.html`, `styles.css`)**: responsive two-column game interface with a narrative log, status panel, choice buttons, and command line. No external assets or dependencies.
4. **Play loop**: explore the flooded Bellwether House, find and use clues, manage nerve and health, and choose how to confront the thing below. State changes drive three endings.

The prototype is a compact vertical slice intended to demonstrate a roughly 15–30 minute story once expanded with more rooms, prose, and puzzle steps. This initial playable build has a shorter route through the central story and demonstrates branching, consequences, inventory, stats, and endings.

## Commands

- `look` — repeat the room description and available exits.
- `inspect [thing]` — examine a visible object or item.
- `inventory` — list carried items.
- `use [item] [on target]` — use an item in the current room.
- `help` — show command examples.

Click a choice any time; keyboard users can also type commands and press Enter.
