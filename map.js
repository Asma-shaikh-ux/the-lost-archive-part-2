

import * as THREE from "three";

export function createArchiveMap(scene, camera, renderer, controls) {
  const mapGroup = new THREE.Group();

  const panel = new THREE.Mesh(
    new THREE.BoxGeometry(2.8, 1.9, 0.06),
    new THREE.MeshStandardMaterial({
      color: 0x101c2d,
      transparent: true,
      opacity: 0.94,
      emissive: 0x142b43,
      emissiveIntensity: 0.7
    })
  );

  panel.position.set(0, 0, -2.5);
  mapGroup.add(panel);

  const routePoints = [
    new THREE.Vector3(-1, 0.5, -2.44),
    new THREE.Vector3(-0.45, 0.25, -2.44),
    new THREE.Vector3(0.15, 0.45, -2.44),
    new THREE.Vector3(0.8, 0.05, -2.44),
    new THREE.Vector3(0.35, -0.45, -2.44)
  ];

  const route = new THREE.Line(
    new THREE.BufferGeometry().setFromPoints(routePoints),
    new THREE.LineBasicMaterial({ color: 0xd9aa4d })
  );

  mapGroup.add(route);

  const destinations = [
    {
      name: "The Imperial Secret",
      description: "A forgotten palace holds the first secret.",
      position: [-1, 0.5, -2.38]
    },
    {
      name: "The Sun God's Secret",
      description: "An ancient Egyptian mystery awaits.",
      position: [-0.45, 0.25, -2.38]
    },
    {
      name: "The Forgotten Tomb",
      description: "Something important was left behind.",
      position: [0.15, 0.45, -2.38]
    },
    {
      name: "The Hunter's Journal",
      description: "A mysterious investigator left a record.",
      position: [0.8, 0.05, -2.38]
    },
    {
      name: "The Unwritten Chapter",
      description: "The final destination of the archive.",
      position: [0.35, -0.45, -2.38]
    }
  ];

  const markers = [];

  destinations.forEach((destination, index) => {
    const marker = new THREE.Mesh(
      new THREE.SphereGeometry(0.13, 24, 24),
      new THREE.MeshStandardMaterial({
        color: index === 0 ? 0xffd36a : 0x8b713e,
        emissive: index === 0 ? 0xffb52e : 0x493719,
        emissiveIntensity: 2
      })
    );

    marker.position.set(...destination.position);
    marker.userData.destination = destination;

    mapGroup.add(marker);
    markers.push(marker);
  });

  mapGroup.visible = false;
  camera.add(mapGroup);
  scene.add(camera);

  const message = document.createElement("div");

  Object.assign(message.style, {
    position: "fixed",
    bottom: "35px",
    left: "50%",
    transform: "translateX(-50%)",
    padding: "14px 24px",
    background: "rgba(8, 13, 24, 0.97)",
    border: "1px solid #c49a45",
    color: "#e8d7b0",
    fontFamily: "Georgia, serif",
    textAlign: "center",
    zIndex: "20",
    display: "none",
    pointerEvents: "none"
  });

  document.body.appendChild(message);

  const raycaster = new THREE.Raycaster();

function toggleMap() {
  mapGroup.visible = !mapGroup.visible;
  message.style.display = "none";

  const instructions = document.getElementById("instructions");

  if (mapGroup.visible) {
    controls.unlock();
    instructions.style.display = "none";
  } else {
    controls.lock();
  }
}

  window.addEventListener("keydown", (event) => {
    if (event.code === "KeyM" && !event.repeat) {
      toggleMap();
    }
  });

  renderer.domElement.addEventListener("click", (event) => {
    if (!mapGroup.visible) return;

    const rect = renderer.domElement.getBoundingClientRect();

    const mouse = new THREE.Vector2(
      ((event.clientX - rect.left) / rect.width) * 2 - 1,
      -((event.clientY - rect.top) / rect.height) * 2 + 1
    );

    raycaster.setFromCamera(mouse, camera);

    const hits = raycaster.intersectObjects(markers);

    if (hits.length > 0) {
      const destination = hits[0].object.userData.destination;

      message.innerHTML =
        "<strong>" + destination.name + "</strong><br><br>" +
        destination.description;

      message.style.display = "block";
    }
  });

  return mapGroup;
}

