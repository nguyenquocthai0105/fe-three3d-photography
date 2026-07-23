// js/hero.js

export function initHero() {
    const heroContainer = document.getElementById("hero");
    if (!heroContainer) return;

    heroContainer.classList.add("hero-editorial");

    const heroHTML = `
        <div class="hero-bg" aria-hidden="true">
            <span class="hero-blur blur-1"></span>
            <span class="hero-blur blur-2"></span>
            <span class="hero-noise"></span>
        </div>

        <div class="hero-wrapper">
            <div class="hero-meta fade-up delay-1">
                <span class="meta-dot" aria-hidden="true"></span>
                <span class="meta-text">NHIẾP ẢNH & KỂ CHUYỆN THỊ GIÁC</span>
            </div>

            <h1 class="hero-title-modern fade-up delay-2" aria-label="Bắt trọn cảm xúc qua từng khung hình">
                <span class="title-line title-dark">BẮT TRỌN <span class="title-accent">CẢM XÚC</span></span>
                <span class="title-line title-soft">QUA TỪNG KHUNG HÌNH</span>
            </h1>

            <div class="hero-bio fade-up delay-3">
                <p>
                    Á À Studio tập trung vào ngôn ngữ ánh sáng, cảm xúc nguyên bản và sự chân thật trong từng góc máy.
                    Nơi lưu giữ vẹn nguyên những khoảnh khắc không lời.
                </p>
            </div>

            <!-- Cả 2 nút đều dùng class btn-dark giống hệt nhau -->
            <div class="hero-actions fade-up delay-4">
                <a href="#works" class="btn-dark">
                    <span>KHÁM PHÁ TÁC PHẨM</span>
                    <span class="btn-arrow" aria-hidden="true">→</span>
                </a>
                <a href="#outfits" class="btn-dark">
                    <span>KHÁM PHÁ TRANG PHỤC</span>
                    <span class="btn-arrow" aria-hidden="true">→</span>
                </a>
            </div>

            <div class="hero-stats-editorial fade-up delay-5">
                <div class="stat-item">
                    <span class="stat-value">500<span aria-hidden="true">+</span></span>
                    <span class="stat-desc">DỰ ÁN HOÀN THÀNH</span>
                </div>

                <div class="stat-item">
                    <span class="stat-value">100<span aria-hidden="true">%</span></span>
                    <span class="stat-desc">CẢM XÚC TỰ NHIÊN</span>
                </div>

                <div class="stat-item">
                    <span class="stat-value">05<span aria-hidden="true">+</span></span>
                    <span class="stat-desc">NĂM KINH NGHIỆM</span>
                </div>
            </div>
        </div>

        <a href="#works" class="hero-scroll-indicator fade-up delay-6" aria-label="Cuộn xuống xem danh sách tác phẩm">
            <span class="scroll-text">CUỘN XUỐNG</span>
            <span class="scroll-arrow-icon" aria-hidden="true">↓</span>
        </a>
    `;

    heroContainer.innerHTML = heroHTML;
}