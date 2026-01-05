// Fade component for smooth scene transitions
AFRAME.registerComponent('fade', {
  schema: {
    duration: { type: 'number', default: 1000 },
    color: { type: 'color', default: '#000000' }
  },
  
  init: function() {
    this.fadeEl = null;
    this.createFadeOverlay();
  },
  
  createFadeOverlay: function() {
    this.fadeEl = document.createElement('a-plane');
    this.fadeEl.setAttribute('geometry', {
      primitive: 'plane',
      width: 100,
      height: 100
    });
    this.fadeEl.setAttribute('material', {
      color: this.data.color,
      opacity: 0,
      transparent: true
    });
    this.fadeEl.setAttribute('position', '0 0 -1');
    this.fadeEl.setAttribute('look-at', '[camera]');
    
    const camera = document.querySelector('[camera]');
    if (camera) {
      camera.appendChild(this.fadeEl);
    }
  },
  
  fadeIn: function(callback) {
    if (!this.fadeEl) return;
    
    this.fadeEl.setAttribute('animation', {
      property: 'material.opacity',
      from: 0,
      to: 1,
      dur: this.data.duration,
      easing: 'easeInQuad'
    });
    
    if (callback) {
      setTimeout(callback, this.data.duration);
    }
  },
  
  fadeOut: function(callback) {
    if (!this.fadeEl) return;
    
    this.fadeEl.setAttribute('animation', {
      property: 'material.opacity',
      from: 1,
      to: 0,
      dur: this.data.duration,
      easing: 'easeOutQuad'
    });
    
    if (callback) {
      setTimeout(callback, this.data.duration);
    }
  }
});

