# Advanced VR Workspace - User Guide

## Overview

The Advanced VR Workspace is a professional-grade WebXR application designed for real-world use cases including 3D model viewing, data visualization, and collaborative annotation.

## Features

### 1. 3D Model Viewer
- **Import GLTF/GLB Models**: Load 3D models from URLs or local files
- **Transform Controls**: Precise position, rotation, and scale adjustments
- **Auto-centering**: Models automatically centered and scaled to view
- **Export**: Save model configuration as JSON

**Usage:**
1. Enter model URL or click "Import File" to load from disk
2. Use sliders to adjust position (X, Y, Z), rotation (X, Y, Z), and scale
3. Click "Reset Transform" to return to defaults
4. Export model data with "Export Model JSON"

**Sample Model URLs:**
- https://threejs.org/examples/models/gltf/Duck/glTF-Embedded/Duck.gltf
- https://threejs.org/examples/models/gltf/Flamingo.glb
- https://threejs.org/examples/models/gltf/Parrot.glb

### 2. Advanced Data Dashboard

**Chart Types:**
- **3D Bar Chart**: Traditional bar visualization with labels
- **Scatter Plot**: 3D point cloud visualization
- **Surface Plot**: Grid-based height map
- **Network Graph**: Node-based relationship visualization

**Data Sources:**
- Local JSON files (via Import File)
- API endpoints (REST APIs)
- CSV files

**Features:**
- Real-time data updates
- Auto-refresh at configurable intervals
- Color-coded visualizations
- Data statistics display

**Usage:**
1. Select data source type
2. Enter URL or path (or use Import File for local files)
3. Choose chart type
4. Click "Refresh Data" or enable "Auto-Refresh"
5. Set update interval for live data

### 3. Annotation System

**Annotation Types:**
- **Text Note**: Floating text panels
- **Arrow**: Directional arrows with labels
- **Highlight**: Pulsing sphere highlights
- **Measurement**: Ruler with distance markers

**Features:**
- Color customization
- Position tracking
- List management
- Remove individual annotations

**Usage:**
1. Navigate to desired position in 3D space
2. Select annotation type
3. Enter text (optional)
4. Choose color
5. Click "Add Annotation"
6. Manage annotations from the list panel

### 4. File Operations

**Import:**
- GLTF/GLB models (.gltf, .glb)
- JSON data files (.json)
- CSV data files (.csv)

**Export:**
- Entire workspace scene (JSON format)
- Individual model configurations
- Screenshots (PNG format)

### 5. Screenshot Capture

- High-resolution screenshots
- Automatic download
- PNG format
- Includes all 3D content and annotations

## Controls

**Desktop:**
- Mouse: Look around
- WASD: Move
- Click: Interact with UI
- Toolbar: Switch between tools

**VR:**
- VR Controllers: Natural interaction
- Gaze cursor: Point and select
- Grab: Manipulate objects

## Use Cases

### Architecture & Design
- View 3D building models
- Add annotations to design elements
- Measure distances
- Capture presentation screenshots

### Data Analysis
- Real-time dashboard visualization
- Multiple data sources
- Export insights
- Collaborative review

### Training & Education
- 3D model exploration
- Annotated learning materials
- Interactive presentations
- Remote collaboration

### Product Development
- Prototype visualization
- Design review
- Stakeholder presentations
- Version comparisons

## Tips

1. **Performance**: Large models may take time to load. Watch the loading indicator.

2. **Data Format**: JSON data should be an array of objects. CSV automatically converts to JSON.

3. **Annotations**: Position your camera where you want the annotation before adding it.

4. **Screenshots**: Best taken in high-resolution mode. Adjust browser zoom if needed.

5. **Export**: Workspace exports include all models, data, and annotations for later reloading.

## Keyboard Shortcuts

- `Esc`: Exit VR mode
- `Ctrl+Alt+I` (Cmd+Option+I on Mac): Toggle stats overlay

## Browser Compatibility

- Chrome/Edge: Full support, best performance
- Firefox: Supported
- Safari: Limited (desktop mode works)

## Performance Notes

- Large datasets (>1000 points) may impact performance
- Complex GLTF models with many polygons may be slow
- Use auto-refresh sparingly for large datasets
- Screenshots may take a few seconds to process

