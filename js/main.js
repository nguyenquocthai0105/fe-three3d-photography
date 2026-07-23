// js/main.js
import { initTopNav } from "./nav.js";
import { initHero } from "./hero.js";
import { initMusicPlayer } from "./music.js";
import { initGallery } from "./gallery.js";

// 1. Khởi tạo Nav
initTopNav();

// 2. Khởi tạo Hero Section
initHero();

// 3. Khởi tạo Trình phát nhạc
initMusicPlayer();

// 4. Khởi tạo Gallery
initGallery();

// 5. Loading screen
window.addEventListener("load", () => {
    const loading = document.getElementById("loadingScreen");
    if (loading) {
        setTimeout(() => {
            loading.style.opacity = "0";
            setTimeout(() => {
                loading.style.display = "none";
            }, 1000);
        }, 2000);
    }
});