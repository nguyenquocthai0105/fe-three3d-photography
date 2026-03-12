import * as THREE from 'three';
import { PLYLoader } from 'three/addons/loaders/PLYLoader.js';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';

export function initScene3D() {
    const container = document.getElementById('canvas-3d');
    
    let renderer, scene, camera, spotLight;

    renderer = new THREE.WebGLRenderer({ antialias: true });
    renderer.setPixelRatio(window.devicePixelRatio);
    renderer.setSize(window.innerWidth, window.innerHeight);
    container.appendChild(renderer.domElement);

    renderer.toneMapping = THREE.NeutralToneMapping;
    renderer.toneMappingExposure = 1;
    renderer.shadowMap.enabled = false;
    renderer.shadowMap.type = THREE.PCFShadowMap;

    scene = new THREE.Scene();
    
    // Set màu nền không gian 3D thành #272627
    scene.background = new THREE.Color('#E2DEDB');

    camera = new THREE.PerspectiveCamera(40, window.innerWidth / window.innerHeight, 0.1, 100);
    camera.position.set(7, 2, 2);

    const controls = new OrbitControls(camera, renderer.domElement);
    controls.minDistance = 2;
    controls.maxDistance = 10;
    controls.maxPolarAngle = Math.PI / 2;
    controls.target.set(1.5, 1, 0);
    controls.update();

    // Fix lỗi CORS bằng jsdelivr
    const loader = new THREE.TextureLoader().setPath('https://cdn.jsdelivr.net/gh/mrdoob/three.js@master/examples/textures/');
    const filenames = ['disturb.jpg', 'colors.png', 'uv_grid_opengl.jpg'];
    const textures = { none: null };

    for (let i = 0; i < filenames.length; i++) {
        const filename = filenames[i];
        const texture = loader.load(filename);
        texture.minFilter = THREE.LinearFilter;
        texture.magFilter = THREE.LinearFilter;
        texture.generateMipmaps = false;
        texture.colorSpace = THREE.SRGBColorSpace;
        textures[filename] = texture;
    }

    const ambient = new THREE.HemisphereLight(0xffffff, 0x8d8d8d, 0.25);
    scene.add(ambient);

    spotLight = new THREE.SpotLight(0xffffff, 100);
    spotLight.name = 'spotLight';
    spotLight.map = textures['disturb.jpg'];
    spotLight.position.set(2.5, 5, 2.5);
    spotLight.angle = Math.PI / 6;
    spotLight.penumbra = 1;
    spotLight.decay = 2;
    spotLight.distance = 0;
    spotLight.castShadow = false;
    spotLight.shadow.mapSize.width = 1024;
    spotLight.shadow.mapSize.height = 1024;
    spotLight.shadow.camera.near = 2;
    spotLight.shadow.camera.far = 10;
    spotLight.shadow.focus = 1;
    spotLight.shadow.bias = -0.003;
    spotLight.shadow.intensity = 1;
    scene.add(spotLight);

    const geometry = new THREE.PlaneGeometry(10, 10);
    const material = new THREE.MeshLambertMaterial({ color: 0xbcbcbc });
    const mesh = new THREE.Mesh(geometry, material);
    mesh.position.set(0, -1, 0);
    mesh.rotation.x = -Math.PI / 2;
    mesh.receiveShadow = true;
    scene.add(mesh);

    // Fix lỗi CORS và báo cáo tải xong mô hình
    new PLYLoader().load('https://cdn.jsdelivr.net/gh/mrdoob/three.js@master/examples/models/ply/binary/Lucy100k.ply', function (geometry) {
        geometry.scale(0.0024, 0.0024, 0.0024);
        geometry.computeVertexNormals();

        const material = new THREE.MeshLambertMaterial();
        const mesh = new THREE.Mesh(geometry, material);
        mesh.rotation.y = -Math.PI / 2;
        mesh.position.y = 0.8;
        mesh.castShadow = true;
        mesh.receiveShadow = true;
        scene.add(mesh);

        // --- PHÁT TÍN HIỆU: TƯỢNG ĐÃ TẢI XONG ĐỂ TẮT LOADING ---
        window.dispatchEvent(new Event('modelLoaded'));
    });

    window.addEventListener('resize', onWindowResize);

    function onWindowResize() {
        camera.aspect = window.innerWidth / window.innerHeight;
        camera.updateProjectionMatrix();
        renderer.setSize(window.innerWidth, window.innerHeight);
    }

    function animate() {
        const time = performance.now() / 3000;
        spotLight.position.x = Math.cos(time) * 2.5;
        spotLight.position.z = Math.sin(time) * 2.5;
        renderer.render(scene, camera);
    }

    renderer.setAnimationLoop(animate);
}