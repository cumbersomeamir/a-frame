// Tooltip component for showing data on hover
AFRAME.registerComponent('tooltip', {
  schema: {
    text: { type: 'string', default: '' },
    offset: { type: 'vec3', default: { x: 0, y: 0.5, z: 0 } }
  },
  
  init: function() {
    this.tooltipEl = null;
    this.isVisible = false;
    
    this.createTooltip();
    this.setupEvents();
  },
  
  createTooltip: function() {
    this.tooltipEl = document.createElement('a-entity');
    this.tooltipEl.setAttribute('geometry', {
      primitive: 'plane',
      width: 1,
      height: 0.3
    });
    this.tooltipEl.setAttribute('material', {
      color: '#000000',
      opacity: 0.8,
      transparent: true
    });
    this.tooltipEl.setAttribute('text', {
      value: this.data.text,
      align: 'center',
      color: '#ffffff',
      width: 5
    });
    this.tooltipEl.setAttribute('position', this.data.offset);
    this.tooltipEl.setAttribute('visible', false);
    this.tooltipEl.setAttribute('look-at', '[camera]');
    
    this.el.appendChild(this.tooltipEl);
  },
  
  setupEvents: function() {
    this.el.addEventListener('mouseenter', () => {
      this.showTooltip();
    });
    
    this.el.addEventListener('mouseleave', () => {
      this.hideTooltip();
    });
  },
  
  showTooltip: function() {
    if (this.tooltipEl) {
      this.tooltipEl.setAttribute('visible', true);
      this.tooltipEl.setAttribute('animation', {
        property: 'scale',
        from: '0 0 0',
        to: '1 1 1',
        dur: 200,
        easing: 'easeOutQuad'
      });
      this.isVisible = true;
    }
  },
  
  hideTooltip: function() {
    if (this.tooltipEl) {
      this.tooltipEl.setAttribute('animation', {
        property: 'scale',
        from: '1 1 1',
        to: '0 0 0',
        dur: 200,
        easing: 'easeInQuad'
      });
      setTimeout(() => {
        if (this.tooltipEl) {
          this.tooltipEl.setAttribute('visible', false);
        }
        this.isVisible = false;
      }, 200);
    }
  },
  
  update: function() {
    if (this.tooltipEl) {
      this.tooltipEl.setAttribute('text', 'value', this.data.text);
    }
  }
});

