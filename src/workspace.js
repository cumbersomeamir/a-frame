// Advanced VR Workspace - Main Application Logic

import { ModelViewer } from './workspace/model-viewer.js';
import { DataDashboard } from './workspace/data-dashboard.js';
import { AnnotationSystem } from './workspace/annotations.js';
import '/src/components/screenshot-component.js';

let currentTool = 'model';
let modelViewer, dataDashboard, annotationSystem;

document.addEventListener('DOMContentLoaded', () => {
  // Initialize systems
  modelViewer = new ModelViewer();
  dataDashboard = new DataDashboard();
  annotationSystem = new AnnotationSystem();
  window.annotationSystem = annotationSystem; // For global access

  // Toolbar buttons
  document.getElementById('model-tool-btn').addEventListener('click', () => switchTool('model'));
  document.getElementById('data-tool-btn').addEventListener('click', () => switchTool('data'));
  document.getElementById('annotations-tool-btn').addEventListener('click', () => switchTool('annotations'));

  // File operations
  document.getElementById('import-btn').addEventListener('click', () => {
    document.getElementById('file-input').click();
  });

  document.getElementById('file-input').addEventListener('change', (e) => {
    const file = e.target.files[0];
    if (file) {
      handleFileImport(file);
    }
  });

  document.getElementById('export-btn').addEventListener('click', () => {
    exportScene();
  });

  document.getElementById('screenshot-btn').addEventListener('click', () => {
    takeScreenshot();
  });

  document.getElementById('reset-btn').addEventListener('click', () => {
    if (confirm('Reset entire workspace? All models and annotations will be removed.')) {
      resetWorkspace();
    }
  });

  // Update FPS counter
  setInterval(updateFPS, 1000);

  // Model viewer controls
  setupModelControls();
  
  // Data dashboard controls
  setupDataControls();
  
  // Annotation controls
  setupAnnotationControls();
});

function switchTool(tool) {
  currentTool = tool;
  
  // Update UI
  document.querySelectorAll('#hud button').forEach(btn => btn.classList.remove('active'));
  document.getElementById(`${tool}-tool-btn`).classList.add('active');
  
  // Show/hide panels
  document.getElementById('model-panel').style.display = tool === 'model' ? 'block' : 'none';
  document.getElementById('data-panel').style.display = tool === 'data' ? 'block' : 'none';
  document.getElementById('annotations-panel').style.display = tool === 'annotations' ? 'block' : 'none';
  
  // Show/hide 3D containers
  document.getElementById('model-container').setAttribute('visible', tool === 'model');
  document.getElementById('data-container').setAttribute('visible', tool === 'data');
  
  // Update indicator
  const toolNames = {
    model: '3D Model Viewer',
    data: 'Data Dashboard',
    annotations: 'Annotations'
  };
  document.getElementById('tool-indicator').textContent = toolNames[tool];
}

function setupModelControls() {
  const loadBtn = document.getElementById('load-model-btn');
  const modelUrl = document.getElementById('model-url');
  
  loadBtn.addEventListener('click', () => {
    const url = modelUrl.value.trim();
    if (url) {
      modelViewer.loadModel(url);
    } else {
      alert('Please enter a model URL or use Import File');
    }
  });
  
  // Transform controls
  ['pos-x', 'pos-y', 'pos-z', 'rot-x', 'rot-y', 'rot-z', 'scale'].forEach(id => {
    document.getElementById(id).addEventListener('input', (e) => {
      modelViewer.updateTransform();
    });
  });
  
  document.getElementById('reset-transform-btn').addEventListener('click', () => {
    ['pos-x', 'pos-y', 'pos-z'].forEach(id => document.getElementById(id).value = 0);
    ['rot-x', 'rot-y', 'rot-z'].forEach(id => document.getElementById(id).value = 0);
    document.getElementById('scale').value = 1;
    modelViewer.updateTransform();
  });
  
  document.getElementById('export-model-btn').addEventListener('click', () => {
    modelViewer.exportModel();
  });
}

function setupDataControls() {
  const sourceSelect = document.getElementById('data-source');
  const dataUrl = document.getElementById('data-url');
  
  sourceSelect.addEventListener('change', (e) => {
    dataUrl.style.display = e.target.value === 'local' ? 'none' : 'block';
  });
  
  document.getElementById('refresh-data-btn').addEventListener('click', () => {
    const source = sourceSelect.value;
    const url = dataUrl.value || '/data/sample.json';
    dataDashboard.loadData(source, url);
  });
  
  let autoRefreshInterval = null;
  document.getElementById('auto-refresh-btn').addEventListener('click', () => {
    if (autoRefreshInterval) {
      clearInterval(autoRefreshInterval);
      autoRefreshInterval = null;
      document.getElementById('auto-refresh-btn').textContent = 'Start Auto-Refresh';
    } else {
      const interval = parseInt(document.getElementById('update-interval').value);
      autoRefreshInterval = setInterval(() => {
        const source = sourceSelect.value;
        const url = dataUrl.value || '/data/sample.json';
        dataDashboard.loadData(source, url);
      }, interval);
      document.getElementById('auto-refresh-btn').textContent = 'Stop Auto-Refresh';
    }
  });
}

function setupAnnotationControls() {
  document.getElementById('add-annotation-btn').addEventListener('click', () => {
    const type = document.getElementById('annotation-type').value;
    const text = document.getElementById('annotation-text').value;
    const color = document.getElementById('annotation-color').value;
    
    if (text || type !== 'text') {
      annotationSystem.addAnnotation(type, text, color);
      document.getElementById('annotation-text').value = '';
    }
  });
}

function handleFileImport(file) {
  const reader = new FileReader();
  const fileName = file.name.toLowerCase();
  
  if (fileName.endsWith('.gltf') || fileName.endsWith('.glb')) {
    reader.onload = (e) => {
      const url = URL.createObjectURL(file);
      modelViewer.loadModel(url);
    };
    reader.readAsDataURL(file);
  } else if (fileName.endsWith('.json')) {
    reader.onload = (e) => {
      try {
        const data = JSON.parse(e.target.result);
        dataDashboard.importData(data);
      } catch (error) {
        alert('Invalid JSON file: ' + error.message);
      }
    };
    reader.readAsText(file);
  } else if (fileName.endsWith('.csv')) {
    reader.onload = (e) => {
      dataDashboard.importCSV(e.target.result);
    };
    reader.readAsText(file);
  } else {
    alert('Unsupported file type. Please use .gltf, .glb, .json, or .csv');
  }
}

function exportScene() {
  const sceneData = {
    models: modelViewer.getModels(),
    data: dataDashboard.getData(),
    annotations: annotationSystem.getAnnotations(),
    timestamp: new Date().toISOString()
  };
  
  const json = JSON.stringify(sceneData, null, 2);
  const blob = new Blob([json], { type: 'application/json' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = `workspace-${Date.now()}.json`;
  a.click();
  URL.revokeObjectURL(url);
}

function takeScreenshot() {
  const scene = document.querySelector('a-scene');
  if (scene.systems.screenshot) {
    scene.systems.screenshot.capture('perspective', (dataUri) => {
      const link = document.createElement('a');
      link.download = `screenshot-${Date.now()}.png`;
      link.href = dataUri;
      link.click();
    });
  } else {
    // Fallback: use canvas API
    const canvas = document.createElement('canvas');
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
    const ctx = canvas.getContext('2d');
    
    // Try to capture from renderer
    const renderer = scene.renderer;
    if (renderer && renderer.domElement) {
      ctx.drawImage(renderer.domElement, 0, 0);
      const dataUri = canvas.toDataURL('image/png');
      const link = document.createElement('a');
      link.download = `screenshot-${Date.now()}.png`;
      link.href = dataUri;
      link.click();
    } else {
      alert('Screenshot not available in this browser');
    }
  }
}

function resetWorkspace() {
  modelViewer.clear();
  dataDashboard.clear();
  annotationSystem.clear();
}

function updateFPS() {
  const scene = document.querySelector('a-scene');
  if (scene && scene.systems.stats) {
    const stats = scene.systems.stats;
    const fps = stats.getFPS();
    document.getElementById('fps-counter').textContent = `${Math.round(fps)} FPS`;
  }
}

