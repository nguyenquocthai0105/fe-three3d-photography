// js/gallery.js
import { ENDPOINTS } from "./config/api.config.js";

export async function initGallery() {
    const galleryContainer = document.getElementById("gallery-container");
    if (!galleryContainer) return;

    // Hiển thị trạng thái đang tải dữ liệu
    galleryContainer.innerHTML = `
        <div class="gallery-loading" style="grid-column: 1/-1; text-align: center; padding: 60px 0; color: #67615B;">
            <p style="font-family: 'Montserrat', sans-serif; letter-spacing: 2px; font-size: 0.85rem;">ĐANG TẢI BỘ BỘ BẢN BẢN TÁC PHẨM...</p>
        </div>
    `;

    try {
        const response = await fetch(ENDPOINTS.ALBUMS, {
            method: "GET",
            headers: {
                "Content-Type": "application/json"
            }
        });

        if (!response.ok) {
            throw new Error(`Lỗi kết nối Backend: ${response.status}`);
        }

        const albums = await response.json();

        // Kiểm tra nếu chưa có album nào trong DB
        if (!albums || albums.length === 0) {
            galleryContainer.innerHTML = `
                <div class="gallery-empty" style="grid-column: 1/-1; text-align: center; padding: 60px 0; color: #67615B;">
                    <p style="font-family: 'Quicksand', sans-serif;">Chưa có bộ ảnh nào được cập nhật.</p>
                </div>
            `;
            return;
        }

        // Render danh sách Album từ MongoDB
        const itemsHTML = albums.map(album => {
            // Lấy ảnh đầu tiên làm Cover Photo cho Album, nếu không có thì lấy placeholder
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

    } catch (error) {
        console.error("Lỗi khi kết nối tới Backend Albums:", error);
        galleryContainer.innerHTML = `
            <div class="gallery-error" style="grid-column: 1/-1; text-align: center; padding: 40px 0; color: #7C5864;">
                <p style="font-family: 'Quicksand', sans-serif;">Không thể tải dữ liệu tác phẩm. Vui lòng kiểm tra kết nối Backend.</p>
            </div>
        `;
    }
}