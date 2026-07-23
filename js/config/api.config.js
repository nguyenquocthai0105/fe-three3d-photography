// js/config/api.config.js

const isLocalhost = Boolean(
    window.location.hostname === "localhost" ||
    window.location.hostname === "127.0.0.1" ||
    window.location.hostname.startsWith("192.168.")
);

export const API_BASE_URL = isLocalhost 
    ? "http://localhost:5000" 
    : "https://aa-studio-backend.onrender.com"; // URL Render thật

export const ENDPOINTS = {
    // API Sliders (MỚI: Dùng cho Hero Fullscreen Slider)
    SLIDERS: `${API_BASE_URL}/api/sliders`,

    // API Albums (Dùng cho Selected Works)
    ALBUMS: `${API_BASE_URL}/api/albums`,
    ALBUM_DETAIL: (id) => `${API_BASE_URL}/api/albums/${id}`,
    
    // API Costumes (Dùng cho Trang phục)
    COSTUMES: `${API_BASE_URL}/api/costumes`,
    
    // API Login
    LOGIN: `${API_BASE_URL}/api/auth/login`
};