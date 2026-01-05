// Advanced Data Dashboard - Real-time visualization

export class DataDashboard {
  constructor() {
    this.container = document.querySelector('#data-container');
    this.data = [];
    this.chartType = 'bar';
    this.autoRefresh = false;
  }

  async loadData(source, url) {
    try {
      let data;
      
      if (source === 'local') {
        const response = await fetch(url);
        data = await response.json();
      } else if (source === 'api') {
        const response = await fetch(url);
        data = await response.json();
      } else if (source === 'csv') {
        const response = await fetch(url);
        const text = await response.text();
        data = this.parseCSV(text);
      }
      
      this.data = Array.isArray(data) ? data : [data];
      this.render();
      this.updateStats();
    } catch (error) {
      console.error('Error loading data:', error);
      alert('Failed to load data: ' + error.message);
    }
  }

  parseCSV(text) {
    const lines = text.split('\n').filter(l => l.trim());
    const headers = lines[0].split(',').map(h => h.trim());
    const data = [];
    
    for (let i = 1; i < lines.length; i++) {
      const values = lines[i].split(',').map(v => v.trim());
      const obj = {};
      headers.forEach((header, idx) => {
        obj[header] = isNaN(values[idx]) ? values[idx] : parseFloat(values[idx]);
      });
      data.push(obj);
    }
    
    return data;
  }

  importData(data) {
    this.data = Array.isArray(data) ? data : [data];
    this.render();
    this.updateStats();
  }

  importCSV(csvText) {
    const data = this.parseCSV(csvText);
    this.importData(data);
  }

  render() {
    this.container.innerHTML = '';
    
    const chartType = document.getElementById('chart-type').value;
    this.chartType = chartType;
    
    switch (chartType) {
      case 'bar':
        this.renderBarChart();
        break;
      case 'scatter':
        this.renderScatterPlot();
        break;
      case 'surface':
        this.renderSurfacePlot();
        break;
      case 'network':
        this.renderNetworkGraph();
        break;
    }
  }

  renderBarChart() {
    if (!this.data.length) return;
    
    const maxValue = Math.max(...this.data.map(d => {
      const val = typeof d.value === 'number' ? d.value : 
                   typeof d.amount === 'number' ? d.amount :
                   typeof d.count === 'number' ? d.count : 0;
      return val;
    }));
    
    const spacing = 1.5;
    const startX = -(this.data.length - 1) * spacing / 2;
    const barWidth = 1;
    
    this.data.forEach((item, index) => {
      const value = typeof item.value === 'number' ? item.value : 
                    typeof item.amount === 'number' ? item.amount :
                    typeof item.count === 'number' ? item.count : 0;
      const height = (value / maxValue) * 5;
      const x = startX + index * spacing;
      
      // Bar
      const bar = document.createElement('a-box');
      bar.setAttribute('position', `${x} ${height/2} 0`);
      bar.setAttribute('width', barWidth);
      bar.setAttribute('height', height);
      bar.setAttribute('depth', barWidth);
      bar.setAttribute('material', `color: ${this.getColor(index)}`);
      bar.setAttribute('shadow', 'cast: true');
      
      // Label
      const label = document.createElement('a-text');
      const labelText = item.label || item.name || item.month || index;
      label.setAttribute('value', labelText);
      label.setAttribute('position', `${x} -0.5 0`);
      label.setAttribute('align', 'center');
      label.setAttribute('color', '#ffffff');
      label.setAttribute('scale', '0.8 0.8 0.8');
      
      // Value label
      const valueLabel = document.createElement('a-text');
      valueLabel.setAttribute('value', value.toString());
      valueLabel.setAttribute('position', `${x} ${height + 0.5} 0`);
      valueLabel.setAttribute('align', 'center');
      valueLabel.setAttribute('color', '#4a90e2');
      valueLabel.setAttribute('scale', '0.6 0.6 0.6');
      
      this.container.appendChild(bar);
      this.container.appendChild(label);
      this.container.appendChild(valueLabel);
    });
  }

  renderScatterPlot() {
    if (!this.data.length) return;
    
    const xField = Object.keys(this.data[0])[0];
    const yField = Object.keys(this.data[0])[1];
    
    this.data.forEach((item, index) => {
      const x = (typeof item[xField] === 'number' ? item[xField] : index) * 0.5;
      const y = (typeof item[yField] === 'number' ? item[yField] : 0) * 0.1;
      const z = Math.random() * 2 - 1;
      
      const point = document.createElement('a-sphere');
      point.setAttribute('position', `${x} ${y} ${z}`);
      point.setAttribute('radius', '0.1');
      point.setAttribute('material', `color: ${this.getColor(index)}`);
      
      this.container.appendChild(point);
    });
  }

  renderSurfacePlot() {
    if (!this.data.length) return;
    
    const gridSize = Math.ceil(Math.sqrt(this.data.length));
    
    for (let i = 0; i < gridSize; i++) {
      for (let j = 0; j < gridSize; j++) {
        const idx = i * gridSize + j;
        if (idx >= this.data.length) break;
        
        const item = this.data[idx];
        const value = typeof item.value === 'number' ? item.value : 
                      typeof item.amount === 'number' ? item.amount : 0;
        const height = value * 0.1;
        
        const cell = document.createElement('a-box');
        cell.setAttribute('position', `${(i - gridSize/2) * 0.5} ${height/2} ${(j - gridSize/2) * 0.5}`);
        cell.setAttribute('width', '0.4');
        cell.setAttribute('height', height);
        cell.setAttribute('depth', '0.4');
        cell.setAttribute('material', `color: ${this.getColor(value)}`);
        
        this.container.appendChild(cell);
      }
    }
  }

  renderNetworkGraph() {
    if (!this.data.length) return;
    
    const nodes = this.data.slice(0, Math.min(20, this.data.length));
    const radius = 3;
    
    nodes.forEach((node, index) => {
      const angle = (index / nodes.length) * Math.PI * 2;
      const x = Math.cos(angle) * radius;
      const z = Math.sin(angle) * radius;
      
      // Node
      const nodeEl = document.createElement('a-sphere');
      nodeEl.setAttribute('position', `${x} 0 ${z}`);
      nodeEl.setAttribute('radius', '0.2');
      nodeEl.setAttribute('material', `color: ${this.getColor(index)}`);
      nodeEl.setAttribute('class', 'clickable');
      
      // Label
      const label = document.createElement('a-text');
      label.setAttribute('value', node.name || node.label || index);
      label.setAttribute('position', `${x} 0.5 ${z}`);
      label.setAttribute('align', 'center');
      label.setAttribute('color', '#ffffff');
      label.setAttribute('scale', '0.5 0.5 0.5');
      
      // Connect to center
      if (index > 0) {
        const prevNode = nodes[index - 1];
        const prevAngle = ((index - 1) / nodes.length) * Math.PI * 2;
        const prevX = Math.cos(prevAngle) * radius;
        const prevZ = Math.sin(prevAngle) * radius;
        
        const line = this.createLine(prevX, 0, prevZ, x, 0, z, '#666666');
        this.container.appendChild(line);
      }
      
      this.container.appendChild(nodeEl);
      this.container.appendChild(label);
    });
  }

  createLine(x1, y1, z1, x2, y2, z2, color) {
    const direction = new THREE.Vector3().subVectors(
      new THREE.Vector3(x2, y2, z2),
      new THREE.Vector3(x1, y1, z1)
    );
    const length = direction.length();
    const midpoint = new THREE.Vector3(
      (x1 + x2) / 2,
      (y1 + y2) / 2,
      (z1 + z2) / 2
    );
    
    const line = document.createElement('a-cylinder');
    line.setAttribute('position', midpoint);
    line.setAttribute('radius', '0.02');
    line.setAttribute('height', length);
    line.setAttribute('material', `color: ${color}`);
    
    const up = new THREE.Vector3(0, 1, 0);
    const quaternion = new THREE.Quaternion();
    quaternion.setFromUnitVectors(up, direction.normalize());
    line.setAttribute('rotation', new THREE.Euler().setFromQuaternion(quaternion));
    
    return line;
  }

  getColor(index) {
    const colors = ['#e74c3c', '#3498db', '#2ecc71', '#f39c12', '#9b59b6', '#1abc9c', '#e67e22'];
    return colors[index % colors.length];
  }

  updateStats() {
    document.getElementById('data-count').textContent = this.data.length;
    document.getElementById('last-update').textContent = new Date().toLocaleTimeString();
  }

  getData() {
    return this.data;
  }

  clear() {
    this.container.innerHTML = '';
    this.data = [];
    this.updateStats();
  }
}

