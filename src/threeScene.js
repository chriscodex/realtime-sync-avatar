import * as THREE from "three";

let scene, camera, renderer, mouth;

export function initThreeScene() {
  scene = new THREE.Scene();
  scene.background = new THREE.Color(0xffffff); // fondo blanco para que todo se vea

  camera = new THREE.PerspectiveCamera(
    75,
    window.innerWidth / window.innerHeight,
    0.1,
    1000
  );

  renderer = new THREE.WebGLRenderer({ antialias: true });
  renderer.setSize(window.innerWidth, window.innerHeight);

  // en lugar de pegarlo al body a pelo, si quieres, luego lo movemos a un div
  document.body.appendChild(renderer.domElement);

  // Cara (esfera)
  const faceGeom = new THREE.SphereGeometry(1, 32, 32);
  const faceMat = new THREE.MeshBasicMaterial({ color: 0xf0c0a0 });
  const face = new THREE.Mesh(faceGeom, faceMat);
  scene.add(face);

  // Boca más grande y visible
  const mouthGeom = new THREE.PlaneGeometry(0.6, 0.2);
  const mouthMat = new THREE.MeshBasicMaterial({
    color: 0x000000,
    side: THREE.DoubleSide, // para asegurarnos que se vea
  });
  mouth = new THREE.Mesh(mouthGeom, mouthMat);
  mouth.position.y = -0.3;
  mouth.position.z = 0.95; // ligeramente hacia adelante de la esfera
  face.add(mouth);

  camera.position.z = 3;

  animate();
}

function animate() {
  requestAnimationFrame(animate);
  renderer.render(scene, camera);
}

export function updateMouth(mouthOpen) {
  if (mouth) {
    // que se note bastante el cambio
    const minScale = 0.2;
    const maxScale = 2;
    const scaleY = minScale + mouthOpen * (maxScale - minScale);

    mouth.scale.y = scaleY;
  }
}
