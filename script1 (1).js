const scene = new THREE.Scene();

const camera = new THREE.PerspectiveCamera(
    75,
    window.innerWidth / window.innerHeight,
    0.1,
    1000
);

const renderer = new THREE.WebGLRenderer({ antialias:true });
renderer.setSize(window.innerWidth, window.innerHeight * 0.6);
document.getElementById("canvas-container").appendChild(renderer.domElement);

const geometry = new THREE.CylinderGeometry(2,2,3,32);
const material = new THREE.MeshStandardMaterial({
    color:0x6b3e26
});
const cup = new THREE.Mesh(geometry, material);
scene.add(cup);

const light = new THREE.PointLight(0xffffff,1);
light.position.set(10,10,10);
scene.add(light);

const ambientLight = new THREE.AmbientLight(0xffffff,0.5);
scene.add(ambientLight);

camera.position.z = 7;

function animate(){
    requestAnimationFrame(animate);
    cup.rotation.y += 0.01;
    cup.rotation.x += 0.005;
    renderer.render(scene,camera);
}

animate();

window.addEventListener('resize',()=>{
    renderer.setSize(window.innerWidth, window.innerHeight * 0.6);
    camera.aspect = window.innerWidth / (window.innerHeight * 0.6);
    camera.updateProjectionMatrix();
});