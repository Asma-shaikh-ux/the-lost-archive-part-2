

import * as THREE from "three";
import { PointerLockControls } from "three/addons/controls/PointerLockControls.js";
import { createArchiveMap } from "./map.js";

let scene, camera, renderer, controls, clock;
let archiveMap;

const movement = {
  forward: false,
  backward: false,
  left: false,
  right: false
};

const speed = 5;

function createWorld() {

  // CREATE THE WORLD
  scene = new THREE.Scene();
  scene.background = new THREE.Color(0x080d18);
  scene.fog = new THREE.Fog(0x080d18, 12, 45);

  // CAMERA
  camera = new THREE.PerspectiveCamera(
    75,
    window.innerWidth / window.innerHeight,
    0.1,
    1000
  );

  camera.position.set(0, 2, 8);

  // RENDERER
  renderer = new THREE.WebGLRenderer({
    antialias: true
  });

  renderer.setSize(window.innerWidth, window.innerHeight);
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFSoftShadowMap;
  renderer.outputColorSpace = THREE.SRGBColorSpace;

  renderer.domElement.style.position = "fixed";
  renderer.domElement.style.top = "0";
  renderer.domElement.style.left = "0";
  renderer.domElement.style.zIndex = "0";

  document.body.appendChild(renderer.domElement);

  // FIRST PERSON CONTROLS
  controls = new PointerLockControls(
    camera,
    renderer.domElement
  );

  const instructions = document.getElementById("instructions");
  const loading = document.getElementById("loading");

  instructions.addEventListener("click", () => {
    controls.lock();
  });

  controls.addEventListener("lock", () => {
    instructions.style.display = "none";
  });

  controls.addEventListener("unlock", () => {
    instructions.style.display = "flex";
  });

  // LIGHTING
  const ambientLight = new THREE.AmbientLight(
    0x9aabc9,
    1.2
  );

  scene.add(ambientLight);

  const candleLight = new THREE.PointLight(
    0xffc477,
    45,
    20
  );

  candleLight.position.set(0, 4, 0);
  candleLight.castShadow = true;
  scene.add(candleLight);

  // FLOOR
  const floor = new THREE.Mesh(
    new THREE.PlaneGeometry(40, 40),
    new THREE.MeshStandardMaterial({
      color: 0x29251f,
      roughness: 0.85
    })
  );

  floor.rotation.x = -Math.PI / 2;
  floor.receiveShadow = true;
  scene.add(floor);

  // BACK WALL
  const wall = new THREE.Mesh(
    new THREE.BoxGeometry(40, 10, 0.5),
    new THREE.MeshStandardMaterial({
      color: 0x171b27,
      roughness: 0.9
    })
  );

  wall.position.set(0, 5, -12);
  wall.receiveShadow = true;
  scene.add(wall);

  // BOOKSHELVES
  for (let x = -8; x <= 8; x += 4) {
    createBookshelf(x, -10);
  }

  // FLOATING GOLDEN MARKER
  const marker = new THREE.Mesh(
    new THREE.TorusGeometry(1, 0.04, 12, 64),
    new THREE.MeshStandardMaterial({
      color: 0xd5a64b,
      emissive: 0x8a5c18,
      emissiveIntensity: 1.5
    })
  );

  marker.position.set(0, 2, -5);
  marker.name = "goldenMarker";
  scene.add(marker);

  // CREATE THE FLOATING WORLD MAP
  archiveMap = createArchiveMap(
    scene,
    camera,
    renderer,
    controls
  );

  // CLOCK
  clock = new THREE.Clock();

  loading.style.display = "none";
  instructions.style.display = "flex";

  animate();
}


// CREATE BOOKSHELVES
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

  const bookColors = [
    0x6b2930,
    0x304b46,
    0x8b6b35,
    0x343c59,
    0x704b31
  ];

  for (let row = 0; row < 4; row++) {

    for (let book = 0; book < 5; book++) {

      const bookMesh = new THREE.Mesh(
        new THREE.BoxGeometry(0.3, 0.75, 0.45),
        new THREE.MeshStandardMaterial({
          color: bookColors[(book + row) % bookColors.length]
        })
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


// KEYBOARD MOVEMENT
function handleKeyDown(event) {

  switch (event.code) {

    case "KeyW":
    case "ArrowUp":
      movement.forward = true;
      break;

    case "KeyS":
    case "ArrowDown":
      movement.backward = true;
      break;

    case "KeyA":
    case "ArrowLeft":
      movement.left = true;
      break;

    case "KeyD":
    case "ArrowRight":
      movement.right = true;
      break;
  }
}


function handleKeyUp(event) {

  switch (event.code) {

    case "KeyW":
    case "ArrowUp":
      movement.forward = false;
      break;

    case "KeyS":
    case "ArrowDown":
      movement.backward = false;
      break;

    case "KeyA":
    case "ArrowLeft":
      movement.left = false;
      break;

    case "KeyD":
    case "ArrowRight":
      movement.right = false;
      break;
  }
}


document.addEventListener("keydown", handleKeyDown);
document.addEventListener("keyup", handleKeyUp);


// MAIN GAME LOOP
function animate() {

  requestAnimationFrame(animate);

  const delta = Math.min(clock.getDelta(), 0.05);
  const elapsed = clock.elapsedTime;

  // PLAYER MOVEMENT
  if (controls.isLocked) {

    const direction = new THREE.Vector3();

    direction.z =
      Number(movement.backward) -
      Number(movement.forward);

    direction.x =
      Number(movement.right) -
      Number(movement.left);

    if (direction.lengthSq() > 0) {

      direction.normalize();

      controls.moveForward(
        direction.z * speed * delta
      );

      controls.moveRight(
        direction.x * speed * delta
      );
    }

    // WORLD BOUNDARIES
    camera.position.x = THREE.MathUtils.clamp(
      camera.position.x,
      -17,
      17
    );

    camera.position.z = THREE.MathUtils.clamp(
      camera.position.z,
      -8,
      17
    );

    camera.position.y = 2;
  }

  // ANIMATE GOLDEN MARKER
  const marker = scene.getObjectByName("goldenMarker");

  if (marker) {

    marker.rotation.y = elapsed * 0.5;
    marker.rotation.z = Math.sin(elapsed) * 0.1;

    marker.position.y =
      2 + Math.sin(elapsed * 1.5) * 0.2;
  }

  renderer.render(scene, camera);
}


// RESIZE GAME WINDOW
window.addEventListener("resize", () => {

  if (!camera || !renderer) return;

  camera.aspect =
    window.innerWidth / window.innerHeight;

  camera.updateProjectionMatrix();

  renderer.setSize(
    window.innerWidth,
    window.innerHeight
  );
});


// START THE GAME
createWorld();

