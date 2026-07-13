import * as THREE from "https://unpkg.com/three@0.160.0/build/three.module.js";
export function initGallery(){

const scene = new THREE.Scene();

const camera = new THREE.PerspectiveCamera(
75,
window.innerWidth / window.innerHeight,
0.1,
1000
);

camera.position.z = 14;

const renderer = new THREE.WebGLRenderer({antialias:true});

renderer.setSize(window.innerWidth, window.innerHeight);

// render vào section portfolio
document.getElementById("portfolio").appendChild(renderer.domElement);

// const textureLoader = new THREE.TextureLoader();

// const personTexture = textureLoader.load("../assets/images/person.png");

const textureLoader = new THREE.TextureLoader();

const personTexture = textureLoader.load(
    "https://threejs.org/examples/textures/uv_grid_opengl.jpg"
);

const geometry = new THREE.PlaneGeometry(6,6);

const material = new THREE.MeshBasicMaterial({
map: personTexture,
transparent:true
});

const person = new THREE.Mesh(geometry, material);

scene.add(person);

function animate(){

requestAnimationFrame(animate);

person.lookAt(camera.position);

renderer.render(scene, camera);

}

animate();

}