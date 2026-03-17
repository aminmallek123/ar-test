// Gesture Handler for A-Frame models
// Supporte rotation, zoom, et repositionnement tactile

export function initGestureHandler(element) {
  if (!element) return;

  let initialDistance = 0;
  let initialScale = 1;
  let rotation = { x: 0, y: 0 };
  let isDragging = false;
  let lastX = 0;
  let lastY = 0;

  // Detecter deux doigts pour zoom
  element.addEventListener('touchmove', (e) => {
    if (e.touches.length === 2) {
      e.preventDefault();
      const touch1 = e.touches[0];
      const touch2 = e.touches[1];

      const distance = Math.hypot(
        touch2.clientX - touch1.clientX,
        touch2.clientY - touch1.clientY
      );

      if (initialDistance === 0) {
        initialDistance = distance;
        initialScale = getCurrentScale(element);
      } else {
        const scaleFactor = distance / initialDistance;
        const newScale = Math.max(0.1, Math.min(3, initialScale * scaleFactor));
        setScale(element, newScale);
      }
    } else if (e.touches.length === 1) {
      // Un doigt pour rotation
      e.preventDefault();
      const touch = e.touches[0];

      if (isDragging) {
        const deltaX = touch.clientX - lastX;
        const deltaY = touch.clientY - lastY;

        rotation.y += deltaX * 0.5;
        rotation.x -= deltaY * 0.5;

        setRotation(element, rotation);
      }

      lastX = touch.clientX;
      lastY = touch.clientY;
      isDragging = true;
    } else {
      initialDistance = 0;
      isDragging = false;
    }
  });

  element.addEventListener('touchend', () => {
    initialDistance = 0;
    isDragging = false;
  });

  // Support souris pour le développement
  element.addEventListener('mousedown', (e) => {
    isDragging = true;
    lastX = e.clientX;
    lastY = e.clientY;
  });

  element.addEventListener('mousemove', (e) => {
    if (isDragging && e.buttons === 1) {
      const deltaX = e.clientX - lastX;
      const deltaY = e.clientY - lastY;

      rotation.y += deltaX * 0.5;
      rotation.x -= deltaY * 0.5;

      setRotation(element, rotation);

      lastX = e.clientX;
      lastY = e.clientY;
    }
  });

  element.addEventListener('mouseup', () => {
    isDragging = false;
  });

  // Zoom à la molette
  element.addEventListener('wheel', (e) => {
    e.preventDefault();
    const currentScale = getCurrentScale(element);
    const zoomFactor = e.deltaY > 0 ? 0.9 : 1.1;
    const newScale = Math.max(0.1, Math.min(3, currentScale * zoomFactor));
    setScale(element, newScale);
  });
}

function getCurrentScale(element) {
  const scale = element.getAttribute('scale');
  if (!scale) return 1;
  const values = scale.split(' ').map(Number);
  return values[0];
}

function setScale(element, scale) {
  element.setAttribute('scale', `${scale} ${scale} ${scale}`);
}

function setRotation(element, rotation) {
  element.setAttribute('rotation', `${rotation.x} ${rotation.y} 0`);
}

export function resetModel(element) {
  if (!element) return;
  element.setAttribute('scale', '1 1 1');
  element.setAttribute('rotation', '0 0 0');
  element.setAttribute('position', '0 0 0');
}

export function getModelState(element) {
  return {
    scale: element.getAttribute('scale'),
    rotation: element.getAttribute('rotation'),
    position: element.getAttribute('position')
  };
}
