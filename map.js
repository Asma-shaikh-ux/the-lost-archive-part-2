
export function createArchiveMap(scene, camera, renderer, controls) {

  const mapGroup = new THREE.Group();

  // Floating map panel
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

  // Map route
  const routePoints = [
    new THREE.Vector3(-1, 0.5, -2.44),
    new THREE.Vector3(-0.45, 0.25, -2.44),
    new THREE.Vector3(0.15, 0.45, -2.44),
    new THREE.Vector3(0.8, 0.05, -2.44),
    new THREE.Vector3(0.35, -0.45, -2.44)
  ];

  const routeGeometry = new THREE.BufferGeometry()
    .setFromPoints(routePoints);

  const route = new THREE.Line(
    routeGeometry,
    new THREE.LineBasicMaterial({
      color: 0xd9aa4d
    })
  );

  mapGroup.add(route);

  // Five destinations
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
      new THREE.SphereGeometry(0.105, 24, 24),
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

  // Map starts hidden
  mapGroup.visible = false;

  // Attach the map to the player's camera
  camera.add(mapGroup);
  scene.add(camera);

  // Message display
  const message = document.createElement("div");

  message.style.position = "fixed";
  message.style.bottom = "35px";
  message.style.left = "50%";
  message.style.transform = "translateX(-50%)";
  message.style.padding = "12px 22px";
  message.style.background = "rgba(8, 13, 24, 0.95)";
  message.style.border = "1px solid #c49a45";
  message.style.color = "#e8d7b0";
  message.style.fontFamily = "Georgia, serif";
  message.style.textAlign = "center";
  message.style.zIndex = "5";
  message.style.display = "none";

  document.body.appendChild(message);

  // Aim and click detection
  const raycaster = new THREE.Raycaster();
  const center = new THREE.Vector2(0, 0);

  function toggleMap() {
    mapGroup.visible = !mapGroup.visible;

    if (!mapGroup.visible) {
      message.style.display = "none";
    }
  }

  window.addEventListener("keydown", (event) => {
    if (event.code === "KeyM" && !event.repeat) {
      toggleMap();
    }
  });

  renderer.domElement.addEventListener("click", () => {

    if (!controls.isLocked || !mapGroup.visible) return;

    raycaster.setFromCamera(center, camera);

    const hits = raycaster.intersectObjects(markers);

    if (hits.length > 0) {
      const destination = hits[0].object.userData.destination;

      message.innerHTML =
        "<strong>" + destination.name + "</strong><br>" +
        destination.description;

      message.style.display = "block";
    }
  });

  return mapGroup;
}
