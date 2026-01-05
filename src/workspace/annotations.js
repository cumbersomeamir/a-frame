// Annotation System - Add notes, arrows, highlights to 3D space

export class AnnotationSystem {
  constructor() {
    this.container = document.querySelector('#annotations-container');
    this.annotations = [];
    this.annotationCounter = 0;
  }

  addAnnotation(type, text, color) {
    const camera = document.querySelector('[camera]');
    const direction = new THREE.Vector3();
    camera.object3D.getWorldDirection(direction);
    const distance = 2;
    const position = camera.object3D.position.clone().add(direction.multiplyScalar(distance));
    
    const annotation = {
      id: this.annotationCounter++,
      type: type,
      text: text,
      color: color,
      position: { x: position.x, y: position.y, z: position.z },
      timestamp: new Date().toISOString()
    };
    
    this.annotations.push(annotation);
    this.renderAnnotation(annotation);
    this.updateAnnotationsList();
  }

  renderAnnotation(annotation) {
    const el = document.createElement('a-entity');
    el.setAttribute('id', `annotation-${annotation.id}`);
    el.setAttribute('position', `${annotation.position.x} ${annotation.position.y} ${annotation.position.z}`);
    el.setAttribute('class', 'interactive');
    
    switch (annotation.type) {
      case 'text':
        this.createTextAnnotation(el, annotation);
        break;
      case 'arrow':
        this.createArrowAnnotation(el, annotation);
        break;
      case 'highlight':
        this.createHighlightAnnotation(el, annotation);
        break;
      case 'measure':
        this.createMeasureAnnotation(el, annotation);
        break;
    }
    
    this.container.appendChild(el);
  }

  createTextAnnotation(parent, annotation) {
    // Background panel
    const panel = document.createElement('a-box');
    panel.setAttribute('geometry', 'primitive: box; width: 2; height: 1; depth: 0.1');
    panel.setAttribute('material', `color: ${annotation.color}; opacity: 0.8; transparent: true`);
    panel.setAttribute('look-at', '[camera]');
    
    // Text
    const text = document.createElement('a-text');
    text.setAttribute('value', annotation.text || 'Annotation');
    text.setAttribute('position', '0 0 0.05');
    text.setAttribute('align', 'center');
    text.setAttribute('color', '#ffffff');
    text.setAttribute('width', 10);
    
    parent.appendChild(panel);
    parent.appendChild(text);
  }

  createArrowAnnotation(parent, annotation) {
    // Arrow shaft
    const shaft = document.createElement('a-cylinder');
    shaft.setAttribute('position', '0 0 -0.5');
    shaft.setAttribute('radius', '0.05');
    shaft.setAttribute('height', '1');
    shaft.setAttribute('material', `color: ${annotation.color}`);
    
    // Arrow head
    const head = document.createElement('a-cone');
    head.setAttribute('position', '0 0 0');
    head.setAttribute('radius-bottom', '0.15');
    head.setAttribute('radius-top', '0');
    head.setAttribute('height', '0.3');
    head.setAttribute('material', `color: ${annotation.color}`);
    head.setAttribute('rotation', '0 0 0');
    
    // Label
    if (annotation.text) {
      const label = document.createElement('a-text');
      label.setAttribute('value', annotation.text);
      label.setAttribute('position', '0 0.5 0');
      label.setAttribute('align', 'center');
      label.setAttribute('color', annotation.color);
      label.setAttribute('scale', '0.5 0.5 0.5');
      parent.appendChild(label);
    }
    
    parent.appendChild(shaft);
    parent.appendChild(head);
    parent.setAttribute('look-at', '[camera]');
  }

  createHighlightAnnotation(parent, annotation) {
    // Sphere highlight
    const sphere = document.createElement('a-sphere');
    sphere.setAttribute('radius', '0.5');
    sphere.setAttribute('material', `color: ${annotation.color}; opacity: 0.3; transparent: true`);
    sphere.setAttribute('animation', 'property: scale; to: 1.2 1.2 1.2; loop: true; dur: 2000; dir: alternate');
    
    // Text
    if (annotation.text) {
      const text = document.createElement('a-text');
      text.setAttribute('value', annotation.text);
      text.setAttribute('position', '0 0.8 0');
      text.setAttribute('align', 'center');
      text.setAttribute('color', annotation.color);
      text.setAttribute('scale', '0.6 0.6 0.6');
      parent.appendChild(text);
    }
    
    parent.appendChild(sphere);
  }

  createMeasureAnnotation(parent, annotation) {
    // Ruler line
    const line = document.createElement('a-cylinder');
    line.setAttribute('position', '0 0 -0.5');
    line.setAttribute('radius', '0.02');
    line.setAttribute('height', '1');
    line.setAttribute('material', `color: ${annotation.color}`);
    
    // Measurement text
    const text = document.createElement('a-text');
    text.setAttribute('value', annotation.text || '1m');
    text.setAttribute('position', '0 0.2 0');
    text.setAttribute('align', 'center');
    text.setAttribute('color', annotation.color);
    text.setAttribute('scale', '0.5 0.5 0.5');
    
    parent.appendChild(line);
    parent.appendChild(text);
    parent.setAttribute('look-at', '[camera]');
  }

  updateAnnotationsList() {
    const list = document.getElementById('annotations-list');
    list.innerHTML = '';
    
    this.annotations.forEach(ann => {
      const item = document.createElement('div');
      item.style.cssText = 'padding: 8px; margin: 5px 0; background: rgba(255,255,255,0.1); border-radius: 4px; cursor: pointer;';
      item.innerHTML = `
        <strong>${ann.type}</strong>: ${ann.text || '(no text)'}
        <button style="float: right; background: #e74c3c; border: none; color: white; padding: 4px 8px; border-radius: 3px; cursor: pointer;" 
                onclick="window.annotationSystem?.removeAnnotation(${ann.id})">Remove</button>
      `;
      item.addEventListener('click', () => {
        // Focus on annotation
        const el = document.querySelector(`#annotation-${ann.id}`);
        if (el) {
          const camera = document.querySelector('[camera]');
          const pos = el.getAttribute('position');
          // Could implement smooth camera movement here
        }
      });
      list.appendChild(item);
    });
  }

  removeAnnotation(id) {
    const index = this.annotations.findIndex(a => a.id === id);
    if (index !== -1) {
      this.annotations.splice(index, 1);
      const el = document.querySelector(`#annotation-${id}`);
      if (el) el.remove();
      this.updateAnnotationsList();
    }
  }

  getAnnotations() {
    return this.annotations;
  }

  clear() {
    this.container.innerHTML = '';
    this.annotations = [];
    this.updateAnnotationsList();
  }
}

// Make available globally for onclick handlers - will be set in workspace.js

