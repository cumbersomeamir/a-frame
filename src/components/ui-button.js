// UI Button component for in-world interactions
AFRAME.registerComponent('ui-button', {
  schema: {
    label: { type: 'string', default: 'Button' },
    color: { type: 'color', default: '#4a90e2' },
    hoverColor: { type: 'color', default: '#5aa0f2' },
    width: { type: 'number', default: 1 },
    height: { type: 'number', default: 0.3 }
  },
  
  init: function() {
    this.createButton();
    this.setupEvents();
  },
  
  createButton: function() {
    // Button background
    this.buttonBg = document.createElement('a-box');
    this.buttonBg.setAttribute('geometry', {
      primitive: 'box',
      width: this.data.width,
      height: this.data.height,
      depth: 0.05
    });
    this.buttonBg.setAttribute('material', {
      color: this.data.color,
      emissive: this.data.color,
      emissiveIntensity: 0.2
    });
    this.buttonBg.setAttribute('shadow', 'cast: true; receive: false');
    
    // Button text
    this.buttonText = document.createElement('a-text');
    this.buttonText.setAttribute('value', this.data.label);
    this.buttonText.setAttribute('align', 'center');
    this.buttonText.setAttribute('color', '#ffffff');
    this.buttonText.setAttribute('position', `0 0 0.03`);
    this.buttonText.setAttribute('scale', '0.5 0.5 0.5');
    
    this.el.appendChild(this.buttonBg);
    this.el.appendChild(this.buttonText);
    
    // Make clickable
    this.el.setAttribute('class', 'clickable');
  },
  
  setupEvents: function() {
    this.el.addEventListener('mouseenter', () => {
      this.buttonBg.setAttribute('material', 'color', this.data.hoverColor);
      this.buttonBg.setAttribute('material', 'emissiveIntensity', 0.4);
      this.el.setAttribute('animation', {
        property: 'scale',
        from: '1 1 1',
        to: '1.1 1.1 1.1',
        dur: 200,
        easing: 'easeOutQuad'
      });
    });
    
    this.el.addEventListener('mouseleave', () => {
      this.buttonBg.setAttribute('material', 'color', this.data.color);
      this.buttonBg.setAttribute('material', 'emissiveIntensity', 0.2);
      this.el.setAttribute('animation', {
        property: 'scale',
        from: '1.1 1.1 1.1',
        to: '1 1 1',
        dur: 200,
        easing: 'easeOutQuad'
      });
    });
    
    this.el.addEventListener('click', () => {
      this.el.emit('button-clicked');
      // Visual feedback
      this.buttonBg.setAttribute('animation', {
        property: 'scale',
        from: '1.1 1.1 1.1',
        to: '0.95 0.95 0.95',
        dur: 100,
        easing: 'easeOutQuad'
      });
      setTimeout(() => {
        this.buttonBg.setAttribute('animation', {
          property: 'scale',
          from: '0.95 0.95 0.95',
          to: '1.1 1.1 1.1',
          dur: 100,
          easing: 'easeOutQuad'
        });
      }, 100);
    });
  },
  
  update: function() {
    if (this.buttonBg) {
      this.buttonBg.setAttribute('geometry', {
        width: this.data.width,
        height: this.data.height
      });
      this.buttonBg.setAttribute('material', 'color', this.data.color);
    }
    if (this.buttonText) {
      this.buttonText.setAttribute('value', this.data.label);
    }
  }
});

