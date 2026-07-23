// js/loading.js

// Đợi DOM sẵn sàng trước khi ẩn màn hình Loading
document.addEventListener("DOMContentLoaded", () => {
    const loading = document.getElementById("loadingScreen");

    if (loading) {
        // Hiệu ứng mờ dần (Fade out)
        loading.style.transition = "opacity 0.8s ease";
        loading.style.opacity = "0";

        setTimeout(() => {
            loading.style.display = "none";
        }, 800); // Mờ xong 0.8s thì gỡ khỏi luồng hiển thị
    }
});