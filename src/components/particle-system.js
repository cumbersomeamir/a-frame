// Particle system component for visual effects
AFRAME.registerComponent('particle-system', {
  schema: {
    color: { type: 'color', default: '#ffffff' },
    count: { type: 'number', default: 50 },
    lifetime: { type: 'number', default: 1000 },
    size: { type: 'number', default: 0.1 },
    speed: { type: 'number', default: 2 }
  },
  
  init: function() {
    this.particles = [];
    this.createParticles();
    
    // Listen for collision events
    this.el.addEventListener('collide', this.onCollision.bind(this));
  },
  
  createParticles: function() {
    const geometry = new THREE.BufferGeometry();
    const positions = new Float32Array(this.data.count * 3);
    const colors = new Float32Array(this.data.count * 3);
    const sizes = new Float32Array(this.data.count);
    
    const color = new THREE.Color(this.data.color);
    
    for (let i = 0; i < this.data.count; i++) {
      const i3 = i * 3;
      positions[i3] = 0;
      positions[i3 + 1] = 0;
      positions[i3 + 2] = 0;
      
      colors[i3] = color.r;
      colors[i3 + 1] = color.g;
      colors[i3 + 2] = color.b;
      
      sizes[i] = this.data.size;
    }
    
    geometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    geometry.setAttribute('color', new THREE.BufferAttribute(colors, 3));
    geometry.setAttribute('size', new THREE.BufferAttribute(sizes, 1));
    
    const material = new THREE.ShaderMaterial({
      uniforms: {
        time: { value: 0 }
      },
      vertexShader: `
        attribute float size;
        attribute vec3 color;
        varying vec3 vColor;
        void main() {
          vColor = color;
          vec4 mvPosition = modelViewMatrix * vec4(position, 1.0);
          gl_PointSize = size * (300.0 / -mvPosition.z);
          gl_Position = projectionMatrix * mvPosition;
        }
      `,
      fragmentShader: `
        varying vec3 vColor;
        void main() {
          float distanceToCenter = distance(gl_PointCoord, vec2(0.5));
          float alpha = 1.0 - smoothstep(0.0, 0.5, distanceToCenter);
          gl_FragColor = vec4(vColor, alpha);
        }
      `,
      transparent: true,
      vertexColors: true
    });
    
    this.particleSystem = new THREE.Points(geometry, material);
    this.el.object3D.add(this.particleSystem);
    
    // Initialize particle data
    for (let i = 0; i < this.data.count; i++) {
      this.particles.push({
        position: new THREE.Vector3(),
        velocity: new THREE.Vector3(),
        life: 0,
        maxLife: this.data.lifetime
      });
    }
  },
  
  onCollision: function() {
    this.emit();
  },
  
  emit: function() {
    if (!this.el.object3D) return;
    const pos = this.el.object3D.position;
    
    for (let i = 0; i < this.particles.length; i++) {
      const particle = this.particles[i];
      if (particle.position && pos) {
        particle.position.set(pos.x || 0, pos.y || 0, pos.z || 0);
      }
      
      // Random velocity
      const angle = Math.random() * Math.PI * 2;
      const speed = (Math.random() * 0.5 + 0.5) * this.data.speed;
      if (particle.velocity) {
        particle.velocity.set(
          Math.cos(angle) * speed,
          Math.random() * speed * 0.5 + speed * 0.5,
          Math.sin(angle) * speed
        );
      }
      
      particle.life = particle.maxLife;
    }
  },
  
  tick: function(time, delta) {
    if (!this.particleSystem) return;
    
    const positions = this.particleSystem.geometry.attributes.position.array;
    const material = this.particleSystem.material;
    
    material.uniforms.time.value = time;
    
    let activeCount = 0;
    
    for (let i = 0; i < this.particles.length; i++) {
      const particle = this.particles[i];
      const i3 = i * 3;
      
      if (particle.life > 0) {
        // Update position
        particle.position.add(
          particle.velocity.clone().multiplyScalar(delta / 1000)
        );
        
        // Apply gravity
        particle.velocity.y -= 9.8 * (delta / 1000);
        
        // Update geometry
        positions[i3] = particle.position.x;
        positions[i3 + 1] = particle.position.y;
        positions[i3 + 2] = particle.position.z;
        
        // Decrease life
        particle.life -= delta;
        
        activeCount++;
      } else {
        // Hide particle
        positions[i3] = 0;
        positions[i3 + 1] = -1000;
        positions[i3 + 2] = 0;
      }
    }
    
    this.particleSystem.geometry.attributes.position.needsUpdate = true;
  }
});

