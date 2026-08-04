// js/hero-slider.js
// SECTION 1: Fullscreen Slider - fetch danh sách ảnh Slider đã được sắp xếp từ Backend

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

  // Fetch dữ liệu ảnh Slider từ Backend Render
  try {
    const response = await fetch(ENDPOINTS.SLIDERS);
    if (!response.ok) throw new Error("Không thể kết nối Backend Sliders");

    const sliders = await response.json();

    if (Array.isArray(sliders) && sliders.length > 0) {
      setupTopSlider(sliders);
    } else {
      // Mẫu fallback nếu chưa đăng ảnh slider nào trong Admin
      const slidesWrapper = document.getElementById("hero-slides-wrapper");
      if (slidesWrapper) {
        slidesWrapper.innerHTML = sliders
          .map((slide, index) => {
            const imageUrl = slide.imageUrl || "assets/images/placeholder.jpg";
            const title = slide.title || "Á À Studio";

            return `
        <div class="top-slide-item ${index === 0 ? "active" : ""}">
            <div class="slide-bg-blur" style="background-image:url('${imageUrl}')"></div>
            <img class="slide-main-img" src="${imageUrl}" alt="${title}" loading="${index === 0 ? "eager" : "lazy"}">
        </div>
    `;
          })
          .join("");
      }
    }
  } catch (error) {
    console.error("Lỗi tải Top Slider:", error);
  }
}

// Hàm khởi tạo và chạy Slider độc lập
function setupTopSlider(sliders) {
  const slidesWrapper = document.getElementById("hero-slides-wrapper");
  const dotsContainer = document.getElementById("hero-slider-dots");
  const prevBtn = document.getElementById("prevSlideBtn");
  const nextBtn = document.getElementById("nextSlideBtn");

  if (!slidesWrapper) return;

  // Render từng ảnh slider được tải từ Admin (chuẩn theo order 1 -> 6)
  slidesWrapper.innerHTML = sliders
    .map((slide, index) => {
      const imageUrl = slide.imageUrl || "assets/images/placeholder.jpg";
      const title = slide.title || "Á À Studio";

      return `
            <div class="top-slide-item ${index === 0 ? "active" : ""}">
                <img src="${imageUrl}" alt="${title}">
            </div>
        `;
    })
    .join("");

  // Render dots chỉ khi có nhiều hơn 1 slide
  if (dotsContainer && sliders.length > 1) {
    dotsContainer.innerHTML = sliders
      .map(
        (_, index) => `
            <button class="dot-item ${index === 0 ? "active" : ""}" data-index="${index}"></button>
        `,
      )
      .join("");
  }

  let currentIndex = 0;
  const slides = slidesWrapper.querySelectorAll(".top-slide-item");
  const dots = dotsContainer ? dotsContainer.querySelectorAll(".dot-item") : [];

  function goToSlide(index) {
    if (slides.length <= 1) return;

    slides[currentIndex].classList.remove("active");
    if (dots[currentIndex]) dots[currentIndex].classList.remove("active");

    currentIndex = (index + slides.length) % slides.length;

    slides[currentIndex].classList.add("active");
    if (dots[currentIndex]) dots[currentIndex].classList.add("active");
  }

  // Tự động chuyển slide sau 5s (Nếu có > 1 slide)
  let autoSlideTimer = null;
  if (slides.length > 1) {
    autoSlideTimer = setInterval(() => goToSlide(currentIndex + 1), 5000);
  }

  function resetTimer() {
    if (autoSlideTimer) {
      clearInterval(autoSlideTimer);
      autoSlideTimer = setInterval(() => goToSlide(currentIndex + 1), 5000);
    }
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
  dots.forEach((dot) => {
    dot.addEventListener("click", (e) => {
      goToSlide(parseInt(e.target.dataset.index));
      resetTimer();
    });
  });
}
