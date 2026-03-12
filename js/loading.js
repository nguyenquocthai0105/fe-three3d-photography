// js/loading.js
import { initScene3D } from "./app3d.js"; 
import { initTopNav } from "./nav.js";
import { initMusicPlayer } from "./music.js"; // 1. Import thêm logic nhạc

initScene3D();

window.addEventListener('modelLoaded', () => {
    const loading = document.getElementById("loadingScreen");
    
    if (loading) {
        loading.style.opacity = "0";
        
        setTimeout(() => {
            loading.style.display = "none";
            
            // 2. Render giao diện Nav (Vẽ viên thuốc)
            initTopNav();

            // 3. Khởi tạo Logic Nhạc (Vẽ bảng điều khiển & Gắn sự kiện click vào line)
            // Phải gọi sau initTopNav() thì mới tìm được ID #magic-line trong DOM
            initMusicPlayer();

        }, 1000);
    }
});