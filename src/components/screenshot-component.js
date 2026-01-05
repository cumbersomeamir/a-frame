// Screenshot component for A-Frame
AFRAME.registerSystem('screenshot', {
  schema: {
    width: { type: 'number', default: 1920 },
    height: { type: 'number', default: 1080 }
  },
  
  init: function() {
    this.renderer = this.el.renderer;
  },
  
  capture: function(perspective, callback) {
    const renderer = this.renderer;
    const scene = this.el.object3D;
    const camera = this.el.camera;
    
    // Get renderer size
    const width = this.data.width;
    const height = this.data.height;
    
    // Create canvas for screenshot
    const canvas = document.createElement('canvas');
    canvas.width = width;
    canvas.height = height;
    const ctx = canvas.getContext('2d');
    
    // Get image data from WebGL
    const imageData = new Uint8Array(width * height * 4);
    const gl = renderer.getContext();
    
    // Read pixels
    gl.readPixels(0, 0, width, height, gl.RGBA, gl.UNSIGNED_BYTE, imageData);
    
    // Flip vertically (WebGL has origin at bottom-left)
    const flippedImageData = new Uint8Array(width * height * 4);
    for (let y = 0; y < height; y++) {
      for (let x = 0; x < width; x++) {
        const srcIndex = (y * width + x) * 4;
        const dstIndex = ((height - 1 - y) * width + x) * 4;
        flippedImageData[dstIndex] = imageData[srcIndex];
        flippedImageData[dstIndex + 1] = imageData[srcIndex + 1];
        flippedImageData[dstIndex + 2] = imageData[srcIndex + 2];
        flippedImageData[dstIndex + 3] = imageData[srcIndex + 3];
      }
    }
    
    // Put image data to canvas
    const imageDataObj = ctx.createImageData(width, height);
    imageDataObj.data.set(flippedImageData);
    ctx.putImageData(imageDataObj, 0, 0);
    
    // Convert to data URL
    const dataUrl = canvas.toDataURL('image/png');
    
    if (callback) {
      callback(dataUrl);
    }
    
    return dataUrl;
  }
});

// Component registration
AFRAME.registerComponent('screenshot', {
  init: function() {
    // Component can be added to scene for initialization
  }
});

