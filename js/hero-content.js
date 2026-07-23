// js/hero-content.js

export function renderHeroContent(heroContainer) {
    if (!heroContainer) return;

    // Tạo thẻ section độc lập
    const section = document.createElement("section");
    section.className = "editorial-content-section";

    section.innerHTML = `
        <div class="editorial-container">
            <!-- Badge / Meta Subtitle -->
            <div class="editorial-meta">
                <span class="meta-dot" aria-hidden="true"></span>
                <span class="meta-text">NHIẾP ẢNH & KỂ CHUYỆN THỊ GIÁC</span>
            </div>

            <!-- Main Title -->
            <h1 class="editorial-title" aria-label="Bắt trọn cảm xúc qua từng khung hình">
                <span class="title-main">BẮT TRỌN <span class="title-accent">CẢM XÚC</span></span>
                <span class="title-sub">QUA TỪNG KHUNG HÌNH</span>
            </h1>

            <!-- Description Bio -->
            <div class="editorial-description">
                <p>
                    Á À Studio tập trung vào ngôn ngữ ánh sáng, cảm xúc nguyên bản và sự chân thật trong từng góc máy.
                    Nơi lưu giữ vẹn nguyên những khoảnh khắc không lời.
                </p>
            </div>

            <!-- Dual Action Buttons -->
            <div class="editorial-actions">
                <a href="#works" class="btn-editorial btn-primary">
                    <span>KHÁM PHÁ TÁC PHẨM</span>
                    <span class="btn-arrow" aria-hidden="true">→</span>
                </a>
                <a href="#outfits" class="btn-editorial btn-secondary">
                    <span>KHÁM PHÁ TRANG PHỤC</span>
                    <span class="btn-arrow" aria-hidden="true">→</span>
                </a>
            </div>

            <!-- Key Stats Grid -->
            <div class="editorial-stats">
                <div class="stat-box">
                    <span class="stat-number">500<span class="stat-plus">+</span></span>
                    <span class="stat-label">DỰ ÁN HOÀN THÀNH</span>
                </div>
                <div class="stat-divider" aria-hidden="true"></div>
                <div class="stat-box">
                    <span class="stat-number">100<span class="stat-plus">%</span></span>
                    <span class="stat-label">CẢM XÚC TỰ NHIÊN</span>
                </div>
                <div class="stat-divider" aria-hidden="true"></div>
                <div class="stat-box">
                    <span class="stat-number">05<span class="stat-plus">+</span></span>
                    <span class="stat-label">NĂM KINH NGHIỆM</span>
                </div>
            </div>
        </div>
    `;

    heroContainer.appendChild(section);
}