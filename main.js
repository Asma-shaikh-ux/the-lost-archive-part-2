
import * as THREE from "three";
import { PointerLockControls } from "three/addons/controls/PointerLockControls.js";

// THE LOST ARCHIVE — 3D WORLD

let scene, camera, renderer, controls;
let clock;

function createWorld() {
  // Scene
  scene = new THREE.Scene();
  scene.background = new THREE.Color(0x080d18);
  scene.fog = new THREE.Fog(0x080d18, 10, 45);

  // Camera
  camera = new THREE.PerspectiveCamera(
    75,
    window.innerWidth / window.innerHeight,
    0.1,
    1000
  );

  camera.position.set(0, 2, 8);

  // Renderer
  renderer = new THREE.WebGLRenderer({ antialias: true });
  renderer.setSize(window.innerWidth, window.innerHeight);
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFSoftShadowMap;
  renderer.outputColorSpace = THREE.SRGBColorSpace;

  document.body.appendChild(renderer.domElement);

  // First-person controls
  controls = new PointerLockControls(camera, renderer.domElement);

  document.addEventListener("click", () => {
    if (!controls.isLocked) {
      controls.lock();
    }
  });

  // Lighting
  const ambientLight = new THREE.AmbientLight(0x9aabc9, 1.2);
  scene.add(ambientLight);

  const candleLight = new THREE.PointLight(0xffc477, 35, 18);
  candleLight.position.set(0, 4, 0);
  candleLight.castShadow = true;
  scene.add(candleLight);

  // Floor
  const floorGeometry = new THREE.PlaneGeometry(40, 40);
  const floorMaterial = new THREE.MeshStandardMaterial({
    color: 0x29251f,
    roughness: 0.85
  });

  const floor = new THREE.Mesh(floorGeometry, floorMaterial);
  floor.rotation.x = -Math.PI / 2;
  floor.receiveShadow = true;
  scene.add(floor);

  // Back wall
  const wallGeometry = new THREE.BoxGeometry(40, 10, 0.5);
  const wallMaterial = new THREE.MeshStandardMaterial({
    color: 0x171b27,
    roughness: 0.9
  });

  const backWall = new THREE.Mesh(wallGeometry, wallMaterial);
  backWall.position.set(0, 5, -12);
  backWall.receiveShadow = true;
  scene.add(backWall);

  // Bookshelves
  for (let x = -8; x <= 8; x += 4) {
    createBookshelf(x, -10);
  }

  // Golden archive marker
  const markerGeometry = new THREE.TorusGeometry(1, 0.04, 12, 64);
  const markerMaterial = new THREE.MeshStandardMaterial({
    color: 0xd5a64b,
    emissive: 0x8a5c18,
    emissiveIntensity: 1.5
  });

  const marker = new THREE.Mesh(markerGeometry, markerMaterial);
  marker.position.set(0, 2, -5);
  scene.add(marker);

  clock = new THREE.Clock();

  animate();
}

function createBookshelf(x, z) {
  const shelf = new THREE.Group();

  const woodMaterial = new THREE.MeshStandardMaterial({
    color: 0x49301f,
    roughness: 0.8
  });

  const frame = new THREE.Mesh(
    new THREE.BoxGeometry(2.5, 4, 0.7),
    woodMaterial
  );

  frame.position.y = 2;
  frame.castShadow = true;
  shelf.add(frame);

  // Books
  const bookColors = [
    0x6b2930,
    0x304b46,
    0x8b6b35,
    0x343c59,
    0x704b31
  ];

  for (let row = 0; row < 4; row++) {
    for (let book = 0; book < 5; book++) {
      const material = new THREE.MeshStandardMaterial({
        color: bookColors[(book + row) % bookColors.length]
      });

      const bookMesh = new THREE.Mesh(
        new THREE.BoxGeometry(0.3, 0.75, 0.45),
        material
      );

      bookMesh.position.set(
        -0.8 + book * 0.4,
        0.65 + row * 0.9,
        0.05
      );

      shelf.add(bookMesh);
    }
  }

  shelf.position.set(x, 0, z);
  scene.add(shelf);
}

function animate() {
  requestAnimationFrame(animate);

  const elapsed = clock.getElapsedTime();

  // Slowly rotate the golden marker
  const marker = scene.children.find(
    object => object.geometry?.type === "TorusGeometry"
  );

  if (marker) {
    marker.rotation.y = elapsed * 0.5;
    marker.rotation.z = Math.sin(elapsed) * 0.1;
  }

  renderer.render(scene, camera);
}

window.addEventListener("resize", () => {
  camera.aspect = window.innerWidth / window.innerHeight;
  camera.updateProjectionMatrix();
  renderer.setSize(window.innerWidth, window.innerHeight);
});

createWorld();
