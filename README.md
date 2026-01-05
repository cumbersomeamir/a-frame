# VR Lab - A-Frame Interactive WebXR Experience

A complete VR Lab built with A-Frame showcasing 5 interactive scenes with physics, portals, data visualization, 3D drawing, and training simulations.

## Features

- **Physics Playground**: Grab and throw objects with collision detection and particle effects
- **Portal Gallery**: Walk through portals with animated lighting and music
- **Data Sculpture**: Interactive 3D data visualization with filtering
- **VR Whiteboard**: Draw in 3D space with color picker and export functionality
- **Training Simulator**: Timed challenges with score tracking and best time records
- **Advanced Workspace** (NEW): Professional VR workspace with:
  - 3D Model Viewer: Import and manipulate GLTF/GLB models with transform controls
  - Advanced Data Dashboard: Real-time data visualization with multiple chart types (bar, scatter, surface, network)
  - Annotation System: Add text notes, arrows, highlights, and measurements to 3D space
  - File Import/Export: Load models, JSON, CSV files and export entire scenes
  - Screenshot Capture: Save high-resolution screenshots

## Requirements

- Node.js 18+ (with npm)
- Modern browser with WebXR support (Chrome, Firefox, Edge)
- Works without VR headset (mouse/keyboard controls)

## Installation

1. Clone or download this repository
2. Install dependencies:

```bash
npm install
```

## Running the Project

Start the development server:

```bash
npm run dev
```

The server will start at `http://localhost:3000` and automatically open in your browser.

## Usage

### Controls

**Desktop/Mouse:**
- **Look around**: Move mouse
- **Move**: WASD keys
- **Interact**: Click on objects
- **Draw (Whiteboard)**: Click and drag
- **Grab (Physics)**: Click and drag objects

**VR (if available):**
- Enter VR mode using the VR button in the bottom-right
- Use controllers for interaction
- Press ESC to exit VR mode

### Scenes

1. **Hub**: Navigate between scenes by clicking on the colored tiles
2. **Physics Playground**: Grab objects (click/drag) and throw them. Watch collisions spawn particles!
3. **Portal Gallery**: Walk through the purple portal to experience a scene transition
4. **Data Sculpture**: Use filter buttons to view data by quarter. Hover over bars for details
5. **VR Whiteboard**: Select color and thickness, then draw in 3D space. Export your drawings!
6. **Training Simulator**: Click "Start Challenge" and pick items in the correct order as indicated by arrows

## Project Structure

```
vr-lab/
├── index.html              # Hub scene with navigation
├── physics.html            # Physics playground scene
├── portal.html             # Portal gallery scene
├── data.html               # Data visualization scene
├── whiteboard.html         # 3D drawing scene
├── training.html           # Training simulator scene
├── package.json            # Dependencies and scripts
├── vite.config.js          # Vite configuration
├── src/
│   ├── components/         # Custom A-Frame components
│   │   ├── grab-component.js
│   │   ├── particle-system.js
│   │   ├── tooltip-component.js
│   │   ├── fade-component.js
│   │   └── ui-button.js
│   └── hub.js              # Hub navigation logic
└── data/
    └── sample.json         # Sample dataset for visualization
```

## Custom Components

- **grab-component**: Enables grabbing and throwing objects (desktop and VR)
- **particle-system**: Visual particle effects on collisions
- **tooltip-component**: Hover tooltips for data visualization
- **fade-component**: Smooth scene transitions
- **ui-button**: Reusable in-world UI buttons

## Building for Production

To build a production version:

```bash
npm run build
```

Output will be in the `dist/` directory.

## Browser Compatibility

- **Chrome/Edge**: Full WebXR support
- **Firefox**: WebXR support (enable in settings)
- **Safari**: Limited support (works in desktop mode)

## Performance

- Press `Ctrl+Alt+I` (or Cmd+Option+I on Mac) to toggle stats overlay
- Shows FPS and performance metrics
- Optimized for 60 FPS on modern devices

## Troubleshooting

**Server won't start:**
- Make sure Node.js 18+ is installed
- Try deleting `node_modules` and running `npm install` again

**VR not working:**
- Ensure your browser supports WebXR
- Try Chrome or Edge for best compatibility
- Desktop mode works fine without VR

**Scenes not loading:**
- Check browser console for errors
- Ensure all files are in the correct directories
- Make sure the dev server is running

## License

MIT

## Credits

Built with:
- [A-Frame](https://aframe.io/) - WebXR framework
- [A-Frame Extras](https://github.com/donmccurdy/aframe-extras) - Additional components
- [A-Frame Physics System](https://github.com/donmccurdy/aframe-physics-system) - Physics engine
- [Vite](https://vitejs.dev/) - Development server

# a-frame
