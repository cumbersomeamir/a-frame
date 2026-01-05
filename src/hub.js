// Hub scene navigation
document.addEventListener('DOMContentLoaded', () => {
  const tiles = document.querySelectorAll('.scene-tile');
  
  tiles.forEach(tile => {
    tile.addEventListener('click', (e) => {
      const sceneFile = tile.getAttribute('data-scene');
      if (sceneFile) {
        window.location.href = sceneFile;
      }
    });
  });
});

