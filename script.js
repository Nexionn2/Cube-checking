// Scene setup
const canvas = document.getElementById('canvas');
const scene = new THREE.Scene();
scene.background = new THREE.Color(0x1a1a2e);

const camera = new THREE.PerspectiveCamera(
    75,
    canvas.clientWidth / canvas.clientHeight,
    0.1,
    1000
);
camera.position.z = 5;

const renderer = new THREE.WebGLRenderer({ canvas, antialias: true });
renderer.setSize(canvas.clientWidth, canvas.clientHeight);
renderer.shadowMap.enabled = true;

// Cube creation
const geometry = new THREE.BoxGeometry(2, 2, 2);
const material = new THREE.MeshStandardMaterial({
    color: 0x667eea,
    metalness: 0.4,
    roughness: 0.4
});
const cube = new THREE.Mesh(geometry, material);
cube.castShadow = true;
cube.receiveShadow = true;
scene.add(cube);

// Lighting
const ambientLight = new THREE.AmbientLight(0xffffff, 0.6);
scene.add(ambientLight);

const directionalLight = new THREE.DirectionalLight(0xffffff, 0.8);
directionalLight.position.set(5, 10, 7);
directionalLight.castShadow = true;
directionalLight.shadow.mapSize.width = 2048;
directionalLight.shadow.mapSize.height = 2048;
scene.add(directionalLight);

const pointLight = new THREE.PointLight(0x764ba2, 0.5);
pointLight.position.set(-5, 5, 5);
scene.add(pointLight);

// Mouse controls
const mouse = { x: 0, y: 0, down: false };
const rotation = { x: 0, y: 0 };
let targetRotation = { x: 0, y: 0 };

canvas.addEventListener('mousedown', () => {
    mouse.down = true;
});

canvas.addEventListener('mouseup', () => {
    mouse.down = false;
});

canvas.addEventListener('mousemove', (e) => {
    mouse.x = (e.clientX / canvas.clientWidth) * 2 - 1;
    mouse.y = -(e.clientY / canvas.clientHeight) * 2 + 1;

    if (mouse.down) {
        targetRotation.y += (e.movementX * 0.01);
        targetRotation.x += (e.movementY * 0.01);
    }
});

canvas.addEventListener('wheel', (e) => {
    e.preventDefault();
    camera.position.z += e.deltaY * 0.005;
    camera.position.z = Math.max(2, Math.min(15, camera.position.z));
});

// Handle window resize
window.addEventListener('resize', () => {
    const width = canvas.clientWidth;
    const height = canvas.clientHeight;
    camera.aspect = width / height;
    camera.updateProjectionMatrix();
    renderer.setSize(width, height);
});

// UI Controls
const sizeSlider = document.getElementById('sizeSlider');
const sizeValue = document.getElementById('sizeValue');
const speedSlider = document.getElementById('speedSlider');
const speedValue = document.getElementById('speedValue');

sizeSlider.addEventListener('input', (e) => {
    const scale = parseFloat(e.target.value);
    cube.scale.set(scale, scale, scale);
    sizeValue.textContent = scale.toFixed(1);
});

speedSlider.addEventListener('input', (e) => {
    speedValue.textContent = parseFloat(e.target.value).toFixed(1);
});

function changeCubeColor() {
    const randomColor = Math.random() * 0xffffff;
    material.color.setHex(randomColor);
}

function resetCube() {
    cube.rotation.x = 0;
    cube.rotation.y = 0;
    cube.rotation.z = 0;
    targetRotation = { x: 0, y: 0 };
    rotation = { x: 0, y: 0 };
    cube.scale.set(1, 1, 1);
    sizeSlider.value = 1;
    sizeValue.textContent = '1.0';
    speedSlider.value = 2;
    speedValue.textContent = '2.0';
    material.color.setHex(0x667eea);
    camera.position.z = 5;
}

// Animation loop
function animate() {
    requestAnimationFrame(animate);

    // Smooth rotation
    const friction = 0.1;
    rotation.x += (targetRotation.x - rotation.x) * friction;
    rotation.y += (targetRotation.y - rotation.y) * friction;

    cube.rotation.x = rotation.x;
    cube.rotation.y = rotation.y;

    // Auto-rotation speed
    const speed = parseFloat(speedSlider.value) * 0.01;
    if (!mouse.down) {
        cube.rotation.x += speed * 0.5;
        cube.rotation.y += speed;
    }

    renderer.render(scene, camera);
}

animate();
