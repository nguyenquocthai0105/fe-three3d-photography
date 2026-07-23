// js/main.js
import { initHero } from "./hero.js";
import { initGallery } from "./gallery.js";

document.addEventListener("DOMContentLoaded", () => {
    initHero();     // Hàm này đã bao gồm renderHeroSlider & renderHeroContent bên trong
    initGallery();  // Khởi chạy gallery tác phẩm
});