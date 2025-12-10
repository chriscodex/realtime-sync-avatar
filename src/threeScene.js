import * as THREE from "three";

let scene, camera, renderer, mouth;

export function initThreeScene() {
  scene = new THREE.Scene();
  scene.background = new THREE.Color(0xffffff);

  camera = new THREE.PerspectiveCamera(
    75,
    window.innerWidth / window.innerHeight,
    0.1,
    1000
  );
  camera.position.z = 3;

  renderer = new THREE.WebGLRenderer({ antialias: true });
  renderer.setSize(window.innerWidth, window.innerHeight);
  document.getElementById("three-container").appendChild(renderer.domElement);

  // Luz suave
  const light = new THREE.AmbientLight(0xffffff, 1.2);
  scene.add(light);

  // --- CABEZA ---
  const faceGeom = new THREE.SphereGeometry(1, 32, 32);
  const faceMat = new THREE.MeshStandardMaterial({
    color: 0xf2c9a0,
    roughness: 0.4,
    metalness: 0.0,
  });
  const face = new THREE.Mesh(faceGeom, faceMat);
  scene.add(face);

  // --- OJOS ---
  const eyeGeom = new THREE.SphereGeometry(0.13, 16, 16);
  const eyeMat = new THREE.MeshBasicMaterial({ color: 0x000000 });

  const leftEye = new THREE.Mesh(eyeGeom, eyeMat);
  const rightEye = new THREE.Mesh(eyeGeom, eyeMat);

  leftEye.position.set(-0.35, 0.3, 0.9);
  rightEye.position.set(0.35, 0.3, 0.9);

  face.add(leftEye);
  face.add(rightEye);

  // --- BOCA ---
  const mouthGeom = new THREE.PlaneGeometry(0.6, 0.15);
  const mouthMat = new THREE.MeshBasicMaterial({
    color: 0x000000,
    side: THREE.DoubleSide,
  });

  mouth = new THREE.Mesh(mouthGeom, mouthMat);
  mouth.position.set(0, -0.3, 1.01);
  face.add(mouth);

  animate();
}

function animate() {
  requestAnimationFrame(animate);
  renderer.render(scene, camera);
}

// Recibe un valor de 0 a 1 y escala la boca
export function updateMouth(value) {
  if (mouth) {
    const minScale = 0.2;
    const maxScale = 1.8;

    const scaleY = minScale + value * (maxScale - minScale);

    mouth.scale.set(1, scaleY, 1); // se estira simétricamente
  }
}
