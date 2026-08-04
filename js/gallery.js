// js/gallery.js
import { ENDPOINTS } from "./config/api.config.js";

let albumsCache = [];
let currentAlbum = null;
let currentIndex = 0;
let isAnimating = false;

export async function initGallery() {
    const galleryContainer = document.getElementById("gallery-container");
    if (!galleryContainer) return;

    galleryContainer.innerHTML = `
        <div class="gallery-loading" style="grid-column: 1/-1; text-align: center; padding: 60px 0; color: #67615B;">
            <p style="font-family: 'Montserrat', sans-serif; letter-spacing: 2px; font-size: 0.85rem;">ĐANG TẢI BỘ BẢN TÁC PHẨM...</p>
        </div>
    `;

    try {
        const response = await fetch(ENDPOINTS.ALBUMS, {
            method: "GET",
            headers: { "Content-Type": "application/json" }
        });

        if (!response.ok) {
            throw new Error(`Lỗi kết nối Backend: ${response.status}`);
        }

        const albums = await response.json();
        albumsCache = albums;

        if (!albums || albums.length === 0) {
            galleryContainer.innerHTML = `
                <div class="gallery-empty" style="grid-column: 1/-1; text-align: center; padding: 60px 0; color: #67615B;">
                    <p style="font-family: 'Quicksand', sans-serif;">Chưa có bộ ảnh nào được cập nhật.</p>
                </div>
            `;
            return;
        }

        const itemsHTML = albums.map(album => {
            const coverImage = (album.images && album.images.length > 0)
                ? album.images[0]
                : 'assets/images/placeholder.jpg';

            const photoCountText = album.photosCount || (album.images ? album.images.length : 0);

            return `
                <div class="gallery-item" data-id="${album._id}">
                    <img 
                        src="${coverImage}" 
                        alt="${album.name}" 
                        loading="lazy"
                        onerror="this.src='assets/images/placeholder.jpg';"
                    >
                    <div class="gallery-info">
                        <h3>${album.name}</h3>
                        <p>${photoCountText} HÌNH ẢNH</p>
                    </div>
                </div>
            `;
        }).join("");

        galleryContainer.innerHTML = itemsHTML;
        bindGalleryClick(galleryContainer);

    } catch (error) {
        console.error("Lỗi khi kết nối tới Backend Albums:", error);
        galleryContainer.innerHTML = `
            <div class="gallery-error" style="grid-column: 1/-1; text-align: center; padding: 40px 0; color: #7C5864;">
                <p style="font-family: 'Quicksand', sans-serif;">Không thể tải dữ liệu tác phẩm. Vui lòng kiểm tra kết nối Backend.</p>
            </div>
        `;
    }
}

// ==========================================
//   GẮN SỰ KIỆN CLICK MỞ CHI TIẾT ALBUM
// ==========================================
function bindGalleryClick(container) {
    container.addEventListener("click", (e) => {
        const item = e.target.closest(".gallery-item");
        if (!item) return;

        const albumId = item.dataset.id;
        const album = albumsCache.find(a => a._id === albumId);
        if (album) openAlbumModal(album);
    });
}

// ==========================================
//        MODAL XEM CHI TIẾT ALBUM (FULLSCREEN)
// ==========================================
function openAlbumModal(album) {
    currentAlbum = album;
    currentIndex = 0;
    closeAlbumModal(); // đảm bảo không bị trùng modal

    const modal = document.createElement("div");
    modal.className = "album-modal";
    modal.id = "album-modal";

    modal.innerHTML = `
        <div class="album-modal-header">
            <div class="album-modal-title-group">
                <h3 class="album-modal-title">${escapeHtml(album.name)}</h3>
                <span class="album-modal-counter"><span class="current-num">1</span> / ${album.images.length}</span>
            </div>
            <button class="album-modal-close" aria-label="Đóng">
                <svg width="22" height="22" viewBox="0 0 22 22" fill="none">
                    <path d="M1 1L21 21M21 1L1 21" stroke="currentColor" stroke-width="1.4" stroke-linecap="round"/>
                </svg>
            </button>
        </div>

        <div class="album-modal-stage">
            <button class="album-modal-nav prev" aria-label="Ảnh trước">
                <svg width="14" height="24" viewBox="0 0 14 24" fill="none"><path d="M12 2L2 12L12 22" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/></svg>
            </button>

            <div class="album-modal-img-wrap">
                <img class="album-modal-main-img" src="${album.images[0]}" alt="${escapeHtml(album.name)}">
            </div>

            <button class="album-modal-nav next" aria-label="Ảnh sau">
                <svg width="14" height="24" viewBox="0 0 14 24" fill="none"><path d="M2 2L12 12L2 22" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/></svg>
            </button>
        </div>

        <div class="album-modal-footer">
            <div class="album-modal-thumbs">
                ${album.images.map((img, i) => `
                    <div class="album-thumb-wrap ${i === 0 ? 'active' : ''}" data-index="${i}">
                        <img src="${img}" alt="thumb-${i}">
                    </div>
                `).join("")}
            </div>
        </div>
    `;

    document.body.appendChild(modal);
    document.body.style.overflow = "hidden";

    // Cho hiệu ứng fade-in mượt lúc mở
    requestAnimationFrame(() => modal.classList.add("is-open"));

    modal.querySelector(".album-modal-close").addEventListener("click", closeAlbumModal);
    modal.querySelector(".album-modal-nav.prev").addEventListener("click", () => changeImage(-1));
    modal.querySelector(".album-modal-nav.next").addEventListener("click", () => changeImage(1));

    modal.querySelectorAll(".album-thumb-wrap").forEach(thumb => {
        thumb.addEventListener("click", () => {
            const idx = Number(thumb.dataset.index);
            if (idx !== currentIndex) {
                currentIndex = idx;
                updateModalImage();
            }
        });
    });

    document.addEventListener("keydown", handleModalKeydown);
}

function escapeHtml(str) {
    const div = document.createElement("div");
    div.textContent = str;
    return div.innerHTML;
}

function handleModalKeydown(e) {
    if (e.key === "Escape") closeAlbumModal();
    if (e.key === "ArrowLeft") changeImage(-1);
    if (e.key === "ArrowRight") changeImage(1);
}

function changeImage(direction) {
    if (!currentAlbum || isAnimating) return;
    const total = currentAlbum.images.length;
    currentIndex = (currentIndex + direction + total) % total;
    updateModalImage();
}

function updateModalImage() {
    const modal = document.getElementById("album-modal");
    if (!modal || !currentAlbum) return;

    const mainImg = modal.querySelector(".album-modal-main-img");
    const counterNum = modal.querySelector(".current-num");

    isAnimating = true;
    mainImg.classList.add("is-fading");

    setTimeout(() => {
        mainImg.src = currentAlbum.images[currentIndex];
        mainImg.classList.remove("is-fading");
        isAnimating = false;
    }, 180);

    counterNum.textContent = currentIndex + 1;

    modal.querySelectorAll(".album-thumb-wrap").forEach((thumb, i) => {
        thumb.classList.toggle("active", i === currentIndex);
        if (i === currentIndex) {
            thumb.scrollIntoView({ behavior: "smooth", block: "nearest", inline: "center" });
        }
    });
}

function closeAlbumModal() {
    const modal = document.getElementById("album-modal");
    if (modal) {
        modal.classList.remove("is-open");
        setTimeout(() => modal.remove(), 250);
    }
    document.body.style.overflow = "";
    document.removeEventListener("keydown", handleModalKeydown);
}