// 3D Model Viewer - GLTF loader and manipulation

export class ModelViewer {
  constructor() {
    this.models = [];
    this.currentModel = null;
    this.container = document.querySelector('#model-container');
    this.loader = null;
    this.loaderPromise = null;
    
    // Initialize GLTF Loader
    this.initGLTFLoader();
  }

  async initGLTFLoader() {
    try {
      // Check if already loaded
      if (typeof window !== 'undefined' && window.THREE && window.THREE.GLTFLoader) {
        this.loader = new window.THREE.GLTFLoader();
        console.log('GLTFLoader already available');
        return;
      }
      
      // Try to load as ES6 module
      try {
        this.loaderPromise = import('https://cdn.jsdelivr.net/npm/three@0.158.0/examples/jsm/loaders/GLTFLoader.js');
        const GLTFLoaderModule = await this.loaderPromise;
        window.THREE = window.THREE || {};
        window.THREE.GLTFLoader = GLTFLoaderModule.GLTFLoader;
        this.loader = new window.THREE.GLTFLoader();
        console.log('GLTFLoader loaded from ES6 module');
      } catch (importError) {
        // Fallback: Use classic script loader
        console.log('Trying classic script loader...');
        return new Promise((resolve, reject) => {
          if (document.querySelector('#gltf-loader-script')) {
            resolve();
            return;
          }
          const script = document.createElement('script');
          script.id = 'gltf-loader-script';
          script.type = 'module';
          script.textContent = `
            import { GLTFLoader } from 'https://cdn.jsdelivr.net/npm/three@0.158.0/examples/jsm/loaders/GLTFLoader.js';
            window.THREE = window.THREE || {};
            window.THREE.GLTFLoader = GLTFLoader;
            window.dispatchEvent(new Event('gltfloader-ready'));
          `;
          script.onerror = reject;
          window.addEventListener('gltfloader-ready', () => {
            this.loader = new window.THREE.GLTFLoader();
            console.log('GLTFLoader loaded via script tag');
            resolve();
          }, { once: true });
          document.head.appendChild(script);
        });
      }
    } catch (error) {
      console.error('Failed to load GLTFLoader:', error);
      alert('3D model loader could not be initialized. Some features may not work.');
    }
  }

  async loadModel(url) {
    const modelEl = document.createElement('a-entity');
    modelEl.setAttribute('id', `model-${Date.now()}`);
    modelEl.setAttribute('position', '0 0 0');
    modelEl.setAttribute('scale', '1 1 1');
    
    // Show loading indicator
    const loadingText = document.createElement('a-text');
    loadingText.setAttribute('value', 'Loading model...');
    loadingText.setAttribute('position', '0 2 0');
    loadingText.setAttribute('align', 'center');
    loadingText.setAttribute('color', '#4a90e2');
    loadingText.setAttribute('id', `loading-${Date.now()}`);
    modelEl.appendChild(loadingText);

    this.container.appendChild(modelEl);

    // Use A-Frame's built-in gltf-model component
    modelEl.setAttribute('gltf-model', `src: ${url}`);
    
    modelEl.addEventListener('model-loaded', () => {
      // Remove loading text
      loadingText.remove();
      
      // Center and scale model
      const model = modelEl.object3D.children[0];
      if (model) {
        const box = new THREE.Box3().setFromObject(model);
        const center = box.getCenter(new THREE.Vector3());
        const size = box.getSize(new THREE.Vector3());
        const maxDim = Math.max(size.x, size.y, size.z);
        const scale = 2 / maxDim;
        
        model.scale.multiplyScalar(scale);
        model.position.sub(center.multiplyScalar(scale));
      }
      
      // Store model data
      this.currentModel = {
        element: modelEl,
        url: url,
        originalScale: 1
      };
      this.models.push(this.currentModel);
      
      // Update UI
      this.updateTransformControls();
      
      console.log('Model loaded:', url);
    });
    
    modelEl.addEventListener('model-error', (e) => {
      loadingText.setAttribute('value', 'Error loading model');
      loadingText.setAttribute('color', '#e74c3c');
      console.error('Error loading model:', e.detail);
      alert('Failed to load model. Please check the URL is valid and accessible.');
    });
    
    // Timeout fallback
    setTimeout(() => {
      if (loadingText.parentNode) {
        loadingText.setAttribute('value', 'Loading timeout - model may still load');
      }
    }, 10000);
  }

  updateTransform() {
    if (!this.currentModel) return;

    const el = this.currentModel.element;
    const posX = parseFloat(document.getElementById('pos-x').value);
    const posY = parseFloat(document.getElementById('pos-y').value);
    const posZ = parseFloat(document.getElementById('pos-z').value);
    const rotX = parseFloat(document.getElementById('rot-x').value);
    const rotY = parseFloat(document.getElementById('rot-y').value);
    const rotZ = parseFloat(document.getElementById('rot-z').value);
    const scale = parseFloat(document.getElementById('scale').value);

    el.setAttribute('position', `${posX} ${posY} ${posZ}`);
    el.setAttribute('rotation', `${rotX} ${rotY} ${rotZ}`);
    el.setAttribute('scale', `${scale} ${scale} ${scale}`);
  }

  updateTransformControls() {
    if (!this.currentModel) return;
    
    const pos = this.currentModel.element.getAttribute('position');
    const rot = this.currentModel.element.getAttribute('rotation');
    const scale = this.currentModel.element.getAttribute('scale');
    
    document.getElementById('pos-x').value = pos.x;
    document.getElementById('pos-y').value = pos.y;
    document.getElementById('pos-z').value = pos.z;
    document.getElementById('rot-x').value = rot.x;
    document.getElementById('rot-y').value = rot.y;
    document.getElementById('rot-z').value = rot.z;
    document.getElementById('scale').value = scale.x;
  }

  exportModel() {
    if (!this.currentModel) {
      alert('No model to export');
      return;
    }

    const modelData = {
      url: this.currentModel.url,
      position: this.currentModel.element.getAttribute('position'),
      rotation: this.currentModel.element.getAttribute('rotation'),
      scale: this.currentModel.element.getAttribute('scale'),
      timestamp: new Date().toISOString()
    };

    const json = JSON.stringify(modelData, null, 2);
    const blob = new Blob([json], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `model-${Date.now()}.json`;
    a.click();
    URL.revokeObjectURL(url);
  }

  getModels() {
    return this.models.map(m => ({
      url: m.url,
      position: m.element.getAttribute('position'),
      rotation: m.element.getAttribute('rotation'),
      scale: m.element.getAttribute('scale')
    }));
  }

  clear() {
    this.models.forEach(m => m.element.remove());
    this.models = [];
    this.currentModel = null;
  }
}

