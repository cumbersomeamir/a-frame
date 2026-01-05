// Grab component for physics objects
if (!AFRAME.components.grab) {
AFRAME.registerComponent('grab', {
  schema: {
    hand: { type: 'string', default: 'left' }
  },
  
  init: function() {
    this.isGrabbed = false;
    this.grabbedObject = null;
    this.originalParent = null;
    
    // Listen for controller events
    this.el.addEventListener('gripdown', this.onGripDown.bind(this));
    this.el.addEventListener('gripup', this.onGripUp.bind(this));
    this.el.addEventListener('triggerdown', this.onTriggerDown.bind(this));
    this.el.addEventListener('triggerup', this.onTriggerUp.bind(this));
    
    // Mouse/touch support for desktop
    this.onMouseDown = this.onMouseDown.bind(this);
    this.onMouseUp = this.onMouseUp.bind(this);
    this.onMouseMove = this.onMouseMove.bind(this);
    
    document.addEventListener('mousedown', this.onMouseDown);
    document.addEventListener('mouseup', this.onMouseUp);
    document.addEventListener('mousemove', this.onMouseMove);
  },
  
  onMouseDown: function(e) {
    if (e.button !== 0) return; // Left click only
    
    const raycaster = this.el.components.raycaster;
    if (!raycaster) return;
    
    const intersections = raycaster.intersectedEls;
    if (intersections.length > 0) {
      const target = intersections[0];
      if (target.hasAttribute('grabbable')) {
        this.grabObject(target);
      }
    }
  },
  
  onMouseUp: function() {
    if (this.isGrabbed) {
      this.releaseObject();
    }
  },
  
  onMouseMove: function(e) {
    if (this.isGrabbed && this.grabbedObject) {
      // Update position based on mouse ray
      const camera = document.querySelector('[camera]');
      const direction = new THREE.Vector3();
      camera.object3D.getWorldDirection(direction);
      const distance = 2;
      const newPos = camera.object3D.position.clone().add(direction.multiplyScalar(distance));
      this.grabbedObject.setAttribute('position', newPos);
    }
  },
  
  onGripDown: function() {
    const raycaster = this.el.components.raycaster;
    if (!raycaster) return;
    
    const intersections = raycaster.intersectedEls;
    if (intersections.length > 0) {
      const target = intersections[0];
      if (target.hasAttribute('grabbable')) {
        this.grabObject(target);
      }
    }
  },
  
  onGripUp: function() {
    if (this.isGrabbed) {
      this.releaseObject();
    }
  },
  
  onTriggerDown: function() {
    // Can be used for secondary actions
  },
  
  onTriggerUp: function() {
    // Can be used for secondary actions
  },
  
  grabObject: function(obj) {
    if (this.isGrabbed) return;
    
    this.isGrabbed = true;
    this.grabbedObject = obj;
    this.originalParent = obj.parentNode;
    
    // Make it kinematic temporarily
    if (obj.body) {
      obj.body.type = 'kinematic';
    }
    
    // Visual feedback
    obj.setAttribute('material', 'emissive', '#ffff00');
    obj.setAttribute('material', 'emissiveIntensity', 0.5);
    
    // Emit event
    obj.emit('grabbed');
  },
  
  releaseObject: function() {
    if (!this.isGrabbed || !this.grabbedObject) return;
    
    const obj = this.grabbedObject;
    
    // Restore physics
    if (obj.body) {
      obj.body.type = 'dynamic';
      // Apply velocity based on movement
      const velocity = this.getReleaseVelocity();
      if (velocity) {
        obj.body.velocity.set(velocity.x, velocity.y, velocity.z);
      }
    }
    
    // Remove visual feedback
    obj.setAttribute('material', 'emissive', '#000000');
    obj.setAttribute('material', 'emissiveIntensity', 0);
    
    // Emit event
    obj.emit('released');
    
    this.isGrabbed = false;
    this.grabbedObject = null;
    this.originalParent = null;
  },
  
  getReleaseVelocity: function() {
    // Calculate throw velocity (simplified)
    const camera = document.querySelector('[camera]');
    const direction = new THREE.Vector3();
    camera.object3D.getWorldDirection(direction);
    return direction.multiplyScalar(5);
  },
  
  tick: function() {
    if (this.isGrabbed && this.grabbedObject && this.el.object3D) {
      // Update grabbed object position to follow controller
      const controllerWorldPos = new THREE.Vector3();
      this.el.object3D.getWorldPosition(controllerWorldPos);
      this.grabbedObject.setAttribute('position', controllerWorldPos);
    }
  },
  
  remove: function() {
    document.removeEventListener('mousedown', this.onMouseDown);
    document.removeEventListener('mouseup', this.onMouseUp);
    document.removeEventListener('mousemove', this.onMouseMove);
  }
});
}

