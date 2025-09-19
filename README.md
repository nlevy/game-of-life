# Conway's Game of Life Simulator

A React-based implementation of Conway's Game of Life with high-performance canvas rendering.

## Features

- **100x100 Grid**: Interactive grid where you can click and drag to set initial cell states
- **Canvas Rendering**: High-performance rendering using HTML5 Canvas for smooth animations
- **Game Controls**:
  - **Start**: Begin the simulation
  - **Stop**: Pause the simulation (button changes to Resume)
  - **Resume**: Continue from where you paused
  - **Clear**: Reset the grid to all dead cells and return to idle state
- **Real-time Generation Counter**: Track the current generation
- **Status Display**: Shows current simulation state (idle/running/paused)

## Game Rules

The Game of Life follows these rules for each cell:

1. Any live cell with fewer than two live neighbors dies (underpopulation)
2. Any live cell with two or three live neighbors lives on (survival)
3. Any live cell with more than three live neighbors dies (overpopulation)
4. Any dead cell with exactly three live neighbors becomes a live cell (reproduction)

## Getting Started

```bash
pnpm install
pnpm dev
```

Open the dev server URL from the terminal to view the app.

## Usage

1. Click and drag on the grid to create your initial pattern
2. Click "Start" to begin the simulation
3. Use "Stop" to pause or "Resume" to continue
4. Use "Clear" to reset the grid and return to idle state

## Technical Details

- Built with React and Vite
- Uses HTML5 Canvas for rendering
- Board stored as `Uint8Array` for memory efficiency
- 100ms tick rate (adjustable in `src/constants.js`)
- Bounded grid (no wrap-around)
