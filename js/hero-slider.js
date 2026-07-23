// js/hero-slider.js
// SECTION 1: Fullscreen Slider - fetch 6 album mới nhất từ Backend và tự chạy slideshow

import { ENDPOINTS } from "./config/api.config.js";

export async function renderHeroSlider(heroContainer) {
    const section = document.createElement("section");
    section.className = "hero-top-slider";

    section.innerHTML = `
        <div id="hero-slides-wrapper" class="slides-wrapper">
            <div class="slide-loading">
                <p>ĐANG TẢI BỘ SƯU TẬP...</p>
            </div>
        </div>

        <!-- Mũi tên điều hướng 2 bên -->
        <button class="slider-arrow prev-btn" id="prevSlideBtn" aria-label="Slide trước">‹</button>
        <button class="slider-arrow next-btn" id="nextSlideBtn" aria-label="Slide tiếp">›</button>

        <!-- Chấm tròn indicator phía dưới -->
        <div id="hero-slider-dots" class="slider-dots"></div>
    `;

    heroContainer.appendChild(section);

    // Fetch dữ liệu 6 album mới nhất từ Backend Render
    try {
        const response = await fetch(ENDPOINTS.ALBUMS);
        if (!response.ok) throw new Error("Không thể kết nối Backend Albums");

        const albums = await response.json();
        const top6Albums = albums.slice(0, 6);

        if (top6Albums.length > 0) {
            setupTopSlider(top6Albums);
        }
    } catch (error) {
        console.error("Lỗi tải Top Slider:", error);
    }
}

// Hàm khởi tạo và chạy Slider độc lập
function setupTopSlider(albums) {
    const slidesWrapper = document.getElementById("hero-slides-wrapper");
    const dotsContainer = document.getElementById("hero-slider-dots");
    const prevBtn = document.getElementById("prevSlideBtn");
    const nextBtn = document.getElementById("nextSlideBtn");

    if (!slidesWrapper) return;

    // Render ảnh đại diện từ các album
    slidesWrapper.innerHTML = albums.map((album, index) => {
        const coverImage = (album.images && album.images.length > 0)
            ? album.images[0]
            : 'assets/images/placeholder.jpg';

        return `
            <div class="top-slide-item ${index === 0 ? 'active' : ''}">
                <img src="${coverImage}" alt="${album.name}">
            </div>
        `;
    }).join("");

    // Render dots
    if (dotsContainer) {
        dotsContainer.innerHTML = albums.map((_, index) => `
            <button class="dot-item ${index === 0 ? 'active' : ''}" data-index="${index}"></button>
        `).join("");
    }

    let currentIndex = 0;
    const slides = slidesWrapper.querySelectorAll(".top-slide-item");
    const dots = dotsContainer ? dotsContainer.querySelectorAll(".dot-item") : [];

    function goToSlide(index) {
        slides[currentIndex].classList.remove("active");
        if (dots[currentIndex]) dots[currentIndex].classList.remove("active");

        currentIndex = (index + slides.length) % slides.length;

        slides[currentIndex].classList.add("active");
        if (dots[currentIndex]) dots[currentIndex].classList.add("active");
    }

    // Tự động chuyển slide sau 5s
    let autoSlideTimer = setInterval(() => goToSlide(currentIndex + 1), 5000);

    function resetTimer() {
        clearInterval(autoSlideTimer);
        autoSlideTimer = setInterval(() => goToSlide(currentIndex + 1), 5000);
    }

    // Sự kiện Nút Next/Prev
    if (nextBtn) {
        nextBtn.addEventListener("click", () => {
            goToSlide(currentIndex + 1);
            resetTimer();
        });
    }

    if (prevBtn) {
        prevBtn.addEventListener("click", () => {
            goToSlide(currentIndex - 1);
            resetTimer();
        });
    }

    // Click Dots
    dots.forEach(dot => {
        dot.addEventListener("click", (e) => {
            goToSlide(parseInt(e.target.dataset.index));
            resetTimer();
        });
    });
}