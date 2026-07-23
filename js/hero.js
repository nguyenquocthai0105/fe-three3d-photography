// js/hero.js
import { renderHeroSlider } from "./hero-slider.js";
import { renderHeroContent } from "./hero-content.js";

export async function initHero() {
    const heroContainer = document.getElementById("hero");
    if (!heroContainer) return;

    heroContainer.innerHTML = "";

    // SECTION 1: Top Fullscreen Slider
    await renderHeroSlider(heroContainer);

    // SECTION 2: Khối Content Mới
    renderHeroContent(heroContainer);
}